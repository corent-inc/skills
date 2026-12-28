// Checks every skill against the Agent Skills format (agentskills.io/specification),
// that its links work, and that the README lists it. Needs nothing but Node.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const say = (where, what) => problems.push(`${relative(root, where)}: ${what}`);
const read = (f) => readFileSync(f, "utf8");
const readme = read(join(root, "README.md"));
const names = readdirSync(join(root, "skills"));

for (const name of names) {
  const file = join(root, "skills", name, "SKILL.md");
  if (!existsSync(file)) { say(file, "is missing"); continue; }
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(read(file)) ?? [];
  if (!head) { say(file, "has no frontmatter"); continue; }
  const fields = {};
  for (const line of head.split("\n")) {
    const [, key, value] = /^([a-z-]+): (.+)$/.exec(line) ?? [];
    if (!key) say(file, `this frontmatter line is not "key: value": ${line}`);
    else if (/: | #/.test(value) || /^["'[{>|*&!%@`]/.test(value)) say(file, `${key} must be plain text without ": " or " #"`);
    fields[key] = value;
  }
  if (fields.name !== name) say(file, "the name must match the folder");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) say(file, "the name must be lowercase words with single hyphens, 64 characters at most");
  if (!fields.description || fields.description.length > 1024) say(file, "the description must be 1 to 1,024 characters");
  if (!/\bUse (when|for)\b/.test(fields.description ?? "")) say(file, 'the description must say when to use it ("Use when ...")');
  if ((fields.compatibility ?? "").length > 500) say(file, "compatibility must be 500 characters at most");
  if (body.split("\n").length > 500) say(file, "is over 500 lines: move detail into references/");
  if (!readme.includes(`skills/${name}/SKILL.md`)) say(file, "is not in the README");
}
const pages = [join(root, "README.md"), ...names.flatMap((n) => readdirSync(join(root, "skills", n), { recursive: true }).filter((f) => f.endsWith(".md")).map((f) => join(root, "skills", n, f)))];
for (const page of pages) {
  const text = read(page);
  if (/[\u2013\u2014]/.test(text)) say(page, "has a long dash");
  for (const [, link] of text.matchAll(/\]\(([^)#]+)[^)]*\)/g))
    if (!/^(https?:|mailto:)/.test(link) && !existsSync(resolve(dirname(page), link))) say(page, `links to ${link}, which does not exist`);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`${names.length} skills are fine.`);
