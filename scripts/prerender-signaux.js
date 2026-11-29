/* LinkSharp — écrit les signaux de signaux.js en dur dans le HTML.
   À lancer après chaque mise à jour de signaux.js :
     node scripts/prerender-signaux.js
   Pourquoi : sans ça, les signaux n'existent qu'après JavaScript, donc Google,
   les IA et les aperçus de liens ne les voient pas. Le rendu est celui de site.js. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "signaux.js"), "utf8"), ctx);
const data = ctx.window.SIGNAUX;
const build = require(path.join(root, "site.js"));

function between(html, name, inner, file) {
  const re = new RegExp("(<!--" + name + ":debut-->)[\\s\\S]*?(<!--" + name + ":fin-->)");
  if (!re.test(html)) throw new Error("Marqueur " + name + " introuvable dans " + file);
  return html.replace(re, (_, a, b) => a + inner + b);
}
const pages = [
  ["index.html", false, "feed"], ["en.html", true, "feed"],
  ["signaux.html", false, "page"], ["en-signals.html", true, "page"],
];
for (const [file, EN, kind] of pages) {
  const p = path.join(root, file);
  let html = fs.readFileSync(p, "utf8");
  const r = build(data, EN);
  if (kind === "feed") {
    html = between(html, "feed-week", r.week, file);
    html = between(html, "feed-list", r.list, file);
    html = between(html, "feed-mail", r.mail(0), file);
  } else {
    html = between(html, "signaux", r.page, file);
  }
  fs.writeFileSync(p, html);
  console.log("OK", file);
}
