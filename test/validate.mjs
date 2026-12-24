import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [source, packageSource, license] = await Promise.all([
  read("../syntaxes/core.tmLanguage.json"),
  read("../package.json"),
  read("../LICENSE")
]);

const grammar = JSON.parse(source);
const pkg = JSON.parse(packageSource);

assert.equal(grammar.scopeName, "source.core");
assert.deepEqual(grammar.fileTypes, ["xtcr"], "Only the unique primary .xtcr extension may be advertised by the Linguist grammar.");
assert.equal(pkg.license, "MIT");
assert.ok(pkg.name && pkg.version);
assert.equal(pkg.contributes.languages[0].scopeName, grammar.scopeName);
assert.deepEqual(pkg.contributes.languages[0].extensions, [".xtcr"]);
assert.equal(pkg.contributes.grammars[0].path, "./syntaxes/core.tmLanguage.json");
assert.match(license, /MIT License/);

for (const name of ["comments", "mci", "interpolation", "expression", "tag", "tag-attributes"]) {
  assert.ok(grammar.repository[name], `Missing grammar repository entry: ${name}`);
}

const foreignTags = ["html","css","javascript","js","typescript","ts","jsx","tsx","python","py","java","kotlin","swift","go","rust","rs","c","cpp","csharp","cs","php","ruby","rb","sql","bash","sh","shell","zsh","powershell","ps1","psm1","lua","perl","r","scala","dart","elixir","haskell","objectivec","objc","assembly","asm","solidity","sol","graphql","json","json5","jsonc","yaml","yml","toml","xml","markdown","md","mdx","dockerfile","angular","vue","less","scss","flow","svelte","properties","astro","jinja","jinja2","twig","zig","wgsl","protobuf","proto"];
const embeddedEntries = Object.entries(grammar.repository).filter(([name]) => name.startsWith("embedded-"));
assert.equal(embeddedEntries.length, 53, "Every supported embedded language family must have one grammar entry.");
for (const tag of foreignTags) {
  const matching = embeddedEntries.find(([, entry]) => {
    const alternatives = entry.begin.match(/^\(<\)\(([^)]+)\)/)?.[1]?.split("|") ?? [];
    return alternatives.includes(tag);
  });
  assert.ok(matching, `Missing embedded-language highlighting for lexer tag <${tag}>.`);
}
for (const [name, entry] of embeddedEntries) {
  assert.ok(entry.name.startsWith("meta.embedded."), `${name} needs an embedded scope.`);
  assert.ok(entry.begin && entry.end, `${name} needs opening and closing delimiters.`);
  assert.ok(entry.patterns.some(pattern => typeof pattern.include === "string"), `${name} must delegate to a TextMate language scope.`);
}

const regexes = [];
function visit(value) {
  if (!value || typeof value !== "object") return;
  for (const key of ["match", "begin", "end"]) {
    if (typeof value[key] === "string") regexes.push(value[key]);
  }
  for (const child of Object.values(value)) visit(child);
}
visit(grammar);
for (const pattern of regexes) {
  assert.doesNotThrow(() => new RegExp(pattern), `Invalid regex: ${pattern}`);
}

const findEmbedded = tag => embeddedEntries.find(([, entry]) => {
  const aliases = entry.begin.match(/^\(<\)\(([^)]+)\)/)?.[1]?.split("|") ?? [];
  return aliases.includes(tag);
})?.[1];
for (const [tag, sample] of [
  ["html", "<main>Hello</main>"], ["css", "main { color: mint; }"],
  ["javascript", "const answer = 42;"], ["python", "print('CORE')"],
  ["rust", "fn main() {}"], ["json", "{\"ok\":true}"], ["yaml", "ok: true"]
]) {
  const entry = findEmbedded(tag);
  assert.ok(entry, `No grammar for ${tag}`);
  const aliases = entry.begin.match(/^\(<\)\(([^)]+)\)/)[1];
  const opening = new RegExp(entry.begin);
  const closing = new RegExp(entry.end);
  assert.ok(opening.test(`<${tag}>`), `Opening tag not recognized for ${tag}`);
  assert.ok(closing.test(`</${tag}>`), `Closing tag not recognized for ${tag}`);
  assert.ok(sample.length > 0);
}

assert.ok(grammar.repository.mci.patterns.some(pattern => pattern.name === "string.quoted.double.core"), "MCI quoted selector must be highlighted.");
assert.ok(grammar.repository.interpolation.begin.includes("\\{\\{"), "CORE interpolation opener must be recognized.");
console.log(`AXT CORE grammar valid: .xtcr only, MIT license, ${embeddedEntries.length} embedded-language families, ${regexes.length} regular expressions.`);
