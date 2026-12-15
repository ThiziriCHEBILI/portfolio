const fs = require("node:fs");
const path = require("node:path");
const writeDist = require("./dist.js");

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

// 1. Lire les données et le modèle
const content = readJsonFile(path.join(__dirname, "data", "content.json"));
let html = readTextFile(path.join(__dirname, "index.html"));

const aboutHtml = content.about
  .map(
    (paragraph) =>
      "<p>" +
      escapeHtml(paragraph).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") +
      "</p>",
  )
  .join("\n");

// 2. Remplir les trous
html = html
  .replaceAll("{{NAME}}", escapeHtml(content.profile.name))
  .replaceAll("{{JOB}}", escapeHtml(content.profile.job))
  .replaceAll("{{TAGLINE}}", escapeHtml(content.profile.tagline))
  .replaceAll("{{ABOUT}}", aboutHtml);

// 3. Écrire le résultat dans dist/
writeDist(html);
