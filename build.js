const fs = require("node:fs");
const path = require("node:path");
const writeDist = require("./dist.js");
const renderIcon = require("./icons.js");

// Lire un fichier texte (arrête le build si le fichier manque)
function readTextFile(filePath) {
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch (error) {
    console.error(`Impossible de lire ${filePath}`, error.message);
    process.exit(1);
  }
}

// Lire un fichier JSON (arrête le build si le JSON a une faute)
function readJsonFile(filePath) {
  try {
    return JSON.parse(readTextFile(filePath));
  } catch (error) {
    console.error(`JSON invalide : ${filePath}`, error.message);
    process.exit(1);
  }
}

// Protéger les caractères spéciaux pour ne pas casser le HTML
function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Remplacer un repère <!-- @nom --> (arrête le build s'il manque)
function insert(html, marker, content) {
  const tag = `<!-- @${marker} -->`;
  if (!html.includes(tag)) {
    console.error(`Repère introuvable dans index.html : ${tag}`);
    process.exit(1);
  }
  return html.replace(tag, content);
}

// 1. Lire les données et le modèle
const content = readJsonFile(path.join(__dirname, "data", "content.json"));
let html = readTextFile(path.join(__dirname, "index.html"));

// 2. Fabriquer le HTML de chaque section
function renderParagraph(paragraph) {
  const text = escapeHtml(paragraph).replace(
    /\*\*(.+?)\*\*/g,
    "<strong>$1</strong>",
  );
  return `<p>${text}</p>`;
}

const aboutHtml = content.about
  .map((paragraph) => renderParagraph(paragraph))
  .join("\n");

function renderSkill(skill) {
  const iconUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}.svg`;
  const image = skill.icon
    ? `<img src="${iconUrl}" alt="" width="18" height="18" loading="lazy" />`
    : "";
  return `<li class="skills__tag">${image}${escapeHtml(skill.name)}</li>`;
}

function renderSkillGroup(group) {
  const tags = group.items.map((skill) => renderSkill(skill)).join("");
  return `
    <article class="skills__card">
      <h3 class="skills__title">${escapeHtml(group.title)}</h3>
      <ul class="skills__list">${tags}</ul>
    </article>
  `;
}

const skillsHtml = content.skills
  .map((group) => renderSkillGroup(group))
  .join("\n");

function renderPractice(practice) {
  return `
    <li class="practice">
      <span class="practice__icon">${renderIcon(practice.icon)}</span>
      <h3 class="practice__title">${escapeHtml(practice.title)}</h3>
      <p class="practice__text">${escapeHtml(practice.text)}</p>
    </li>
  `;
}

const practicesHtml = content.practices
  .map((practice) => renderPractice(practice))
  .join("\n");

function renderProject(project) {
  const image = project.image
    ? `<img src="${escapeHtml(project.image)}" alt="Aperçu du projet ${escapeHtml(project.name)}" width="600" height="300" loading="lazy" />`
    : "";
  return `
    <article class="project">
      <div class="project__image">${image}</div>
      <div class="project__body">
        <h3 class="project__title">${escapeHtml(project.name)}</h3>
        <p class="project__desc">${escapeHtml(project.desc)}</p>
        <p class="project__techs">${project.techs.map((tech) => escapeHtml(tech)).join(" · ")}</p>
        <a href="${escapeHtml(project.github)}" class="project__link" target="_blank" rel="noopener">
          Voir sur GitHub<span class="sr-only"> du projet ${escapeHtml(project.name)}</span> →
        </a>
      </div>
      <span class="project__badge ${project.type === "Personnel" ? "project__badge--perso" : ""}">${escapeHtml(project.type)}</span>
    </article>
  `;
}

function renderJourneyItem(item) {
  return `
    <li class="timeline__item">
      <p class="timeline__date">${escapeHtml(item.date)}</p>
      <h3 class="timeline__title">${escapeHtml(item.title)}</h3>
      <p class="timeline__place">${escapeHtml(item.place)}</p>
      <p class="timeline__text">${escapeHtml(item.text)}</p>
    </li>`;
}

const projectsHtml = content.projects
  .map((project) => renderProject(project))
  .join("\n");

// 3. Remplir les trous
html = html
  .replaceAll("{{NAME}}", escapeHtml(content.profile.name))
  .replaceAll("{{JOB}}", escapeHtml(content.profile.job))
  .replaceAll("{{TAGLINE}}", escapeHtml(content.profile.tagline))
  .replaceAll("{{SKILLS_INTRO}}", escapeHtml(content.skillsIntro))
  .replaceAll("{{PROJECTS_INTRO}}", escapeHtml(content.projectsIntro))
  .replaceAll("{{JOURNEY_INTRO}}", escapeHtml(content.journeyIntro))
  .replaceAll("{{CONTACT_TEXT}}", escapeHtml(content.contactText));

html = insert(html, "about", aboutHtml);
html = insert(html, "skills", skillsHtml);
html = insert(html, "practices", practicesHtml);
html = insert(html, "projects", projectsHtml);
html = insert(html, "journey", content.journey.map(renderJourneyItem).join(""));

// 4. Écrire le résultat dans dist/
writeDist(html);
