// Checks content.js so a typo in a version or a `for` tag is caught before publishing.
// Run with:  node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const CONTENT = require("../content.js");
const { filterContent, FILTERED_KEYS } = require("../versions.js");

const root = path.join(__dirname, "..");
const SECTIONS = ["profile", "toolkits", "administration", "media", "photography", "films", "experience", "technology"];
const versions = CONTENT.versions || [];
const ids = versions.map((v) => v.id);
// Windows ignores capital letters in file names; GitHub Pages does not. Check every part's exact spelling.
function existsExact(rel) {
  let dir = root;
  for (const part of rel.split("/")) {
    if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(part)) return false;
    dir = path.join(dir, part);
  }
  return true;
}

test("the five starting versions exist with clean, unique ids", () => {
  for (const id of ["finance", "admin", "guest", "it", "stage"]) assert.ok(ids.includes(id), `missing version "${id}"`);
  assert.equal(new Set(ids).size, ids.length, "two versions share an id");
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, `id "${id}" may only use a-z, 0-9 and -`);
});

test("each version lists only real sections", () => {
  for (const v of versions) for (const s of v.sections || [])
    assert.ok(SECTIONS.includes(s), `version "${v.id}" lists unknown section "${s}". Use one of: ${SECTIONS.join(", ")}`);
});

test("every `for` tag names an existing version", () => {
  for (const key of FILTERED_KEYS) (CONTENT[key] || []).forEach((item, i) => {
    for (const t of item.for || [])
      assert.ok(ids.includes(t), `${key}[${i}] "${item.role || item.title || item.caption || item.label}" has unknown tag "${t}"`);
  });
});

test("no version ends up without roles or skills", () => {
  for (const v of versions) {
    const out = filterContent(CONTENT, v);
    assert.ok(out.experience.length >= 1, `version "${v.id}" shows no experience`);
    assert.ok(out.expertise.length >= 1, `version "${v.id}" shows no skills`);
  }
});

test("each version's CV file exists (or the full CV is offered)", () => {
  for (const v of versions) {
    if (v.cv && existsExact(v.cv)) continue;
    console.warn(`version "${v.id}" has no CV yet, the full CV will be offered`);
  }
});

test("each version has a label, headline, availability line and a non-empty sections list", () => {
  for (const v of versions) {
    for (const k of ["label", "heroTitle", "availability"]) assert.ok(v[k], `version "${v.id}" is missing ${k}`);
    assert.ok(Array.isArray(v.sections) && v.sections.length, `version "${v.id}" needs sections: ["profile", ...]`);
  }
});

test("each version's CV is its own file (a copied cv: line would offer the wrong CV)", () => {
  const seen = new Set();
  for (const v of versions) {
    if (!v.cv) continue;
    assert.ok(!seen.has(v.cv), `two versions share the CV file ${v.cv}. Delete the cv: line in the copied version`);
    seen.add(v.cv);
    assert.match(v.cv, /^assets\/docs\/Joseph_Omondi_Otieno_[A-Za-z_]+_CV\.pdf$/, `version "${v.id}" points at ${v.cv}`);
  }
});

test("existsExact is case-sensitive like GitHub Pages", () => {
  assert.equal(existsExact("assets/career/2023-10-office-door.jpg"), true);
  assert.equal(existsExact("assets/career/2023-10-Office-Door.jpg"), false);
  assert.equal(existsExact("Assets/career/2023-10-office-door.jpg"), false);
});

test("every role photo exists (exact spelling and capitals)", () => {
  for (const x of CONTENT.experience) if (x.photo)
    assert.ok(existsExact(x.photo), `role "${x.role}" photo not found (check spelling and capital letters): ${x.photo}`);
});

test("photos with a camera also have their settings (true details only)", () => {
  (CONTENT.photos || []).forEach((p, i) => {
    if (p.camera) assert.ok(p.settings, `photo ${i} "${p.caption}" names a camera but has no settings; take both from the original file or leave both out`);
  });
});

test("every CV in the library exists, with its preview, and no referee is published", () => {
  const list = JSON.parse(require("node:fs").readFileSync(require("node:path").join(__dirname, "../assets/docs/cv-list.js"), "utf8").match(/\[[\s\S]*\]/)[0]);
  assert.equal(list.length, 9);
  for (const c of list) for (const f of [c.pdf, c.preview]) assert.ok(existsExact(f), f);
  const data = require("node:fs").readFileSync(require("node:path").join(__dirname, "../tools/cv/data.json"), "utf8");
  // referee names live outside the repository; compare against them when that file is present
  const fs = require("node:fs"), file = require("node:path").join(__dirname, "../../private/referees.json");
  if (fs.existsSync(file)) for (const r of JSON.parse(fs.readFileSync(file, "utf8"))) assert.ok(!data.includes(r.name), "a referee is named in data.json");
});
