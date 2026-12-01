// Builds the CV in Dutch and English as PDFs in /public.
// Usage: npm run cv   (set CHROME_PATH if Brave/Chrome is somewhere else)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { content } from "./content.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const out = path.join(here, ".build");
fs.mkdirSync(out, { recursive: true });

const browser =
  process.env.CHROME_PATH ??
  [
    "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ].find((p) => fs.existsSync(p));
if (!browser) throw new Error("No Chromium browser found; set CHROME_PATH.");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// A plain, single-column text CV: black on white, a system font, no sidebar.
// Single-column text also reads cleanly in the applicant tracking systems companies use.
function render(c, phone) {
  const section = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`;
  const entries = (items) =>
    items
      .map(
        (e) => `<div class="entry">
  <div class="row"><h3>${esc(e.title)}</h3><span class="when">${esc(e.when)}</span></div>
  ${e.where ? `<p class="where">${esc(e.where)}</p>` : ""}
  ${e.points?.length ? `<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
</div>`,
      )
      .join("");
  const projects = `<ul class="plain">${c.projects
    .map((p) => `<li><strong>${esc(p.title)}</strong> <span class="muted">(${esc(p.stack)})</span> — ${esc(p.text)}</li>`)
    .join("")}</ul>`;
  const skills = `<ul class="plain">${c.skills.map((s) => `<li><strong>${esc(s.label)}:</strong> ${esc(s.value)}</li>`).join("")}</ul>`;
  const contactItems = [...c.contact];
  if (phone) contactItems.splice(1, 0, { text: phone, href: `tel:${phone.replace(/\s/g, "")}` });
  const contact = contactItems.map((l) => (l.href ? `<a href="${l.href}">${esc(l.text)}</a>` : esc(l.text))).join(" · ");

  return `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>${esc(c.name)} — CV</title>
<style>
@page{size:A4;margin:13mm 17mm}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:9.6pt;line-height:1.4;color:#111}
a{color:#111;text-decoration:none}
h1{font-size:20pt;font-weight:700;letter-spacing:-.01em}
.role{font-size:11pt;margin-top:1mm}
.contact{font-size:9pt;color:#444;margin-top:2mm}
.avail{margin-top:3mm;font-size:9.5pt}
section{margin-top:4.2mm}
h2{font-size:10pt;font-weight:700;text-transform:uppercase;letter-spacing:.05em;border-bottom:.6pt solid #111;padding-bottom:1mm;margin-bottom:2mm}
.entry{margin-bottom:3mm}.entry:last-child{margin-bottom:0}
.row{display:flex;justify-content:space-between;align-items:baseline;gap:4mm}
h3{font-size:10pt;font-weight:700}
.when{font-size:9pt;color:#444;white-space:nowrap}
.where,.muted{color:#444}
.where{font-size:9pt}
ul{padding-left:4.5mm;margin-top:.8mm}
li{margin-bottom:.8mm}
ul.plain{margin-top:0}
</style></head><body>
<header>
  <h1>${esc(c.name)}</h1>
  <p class="role">${esc(c.role)}</p>
  <p class="contact">${contact}</p>
  <p class="avail"><strong>${esc(c.labels.availability)}:</strong> ${esc(c.availability)}</p>
</header>
${section(c.labels.profile, `<p>${esc(c.intro)}</p>`)}
${section(c.labels.experience, entries(c.experience))}
${section(c.labels.projects, projects)}
${section(c.labels.education, entries(c.education))}
${section(c.labels.skills, skills)}
${section(c.labels.languages, `<p>${c.languages.map(esc).join(" · ")}${c.other?.length ? ` · ${c.other.map(esc).join(" · ")}` : ""}</p>`)}
</body></html>`;
}

// CV_PHONE="+32 …" npm run cv also writes a version with your phone number to cv/.build/,
// which git ignores: send that one with applications, the public PDFs stay without it.
const phone = process.env.CV_PHONE?.trim();

for (const c of content) {
  const builds = [{ html: `cv-${c.lang}.html`, pdf: path.join(root, "public", `senne-cools-cv-${c.lang}.pdf`) }];
  if (phone) builds.push({ html: `cv-${c.lang}-phone.html`, pdf: path.join(out, `senne-cools-cv-${c.lang}-met-telefoon.pdf`), phone });
  for (const b of builds) {
    const html = path.join(out, b.html);
    fs.writeFileSync(html, render(c, b.phone));
    execFileSync(browser, [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--print-to-pdf=${b.pdf}`,
      pathToFileURL(html).href,
    ], { stdio: "ignore" });
    console.log("wrote", path.relative(root, b.pdf));
  }
}
