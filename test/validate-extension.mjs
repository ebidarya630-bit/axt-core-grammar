import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");
const [pkgText, configText, snippetsText, extensionText, grammarText] = await Promise.all([
  read("../package.json"),
  read("../language-configuration.json"),
  read("../snippets/core.json"),
  read("../src/extension.js"),
  read("../syntaxes/core.tmLanguage.json")
]);
const pkg = JSON.parse(pkgText);
const config = JSON.parse(configText);
const snippets = JSON.parse(snippetsText);
const grammar = JSON.parse(grammarText);

assert.equal(pkg.name, "axt-core-language-support");
assert.ok(pkg.main && pkg.activationEvents.includes("onLanguage:core"));
assert.equal(pkg.contributes.languages[0].configuration, "./language-configuration.json");
assert.equal(pkg.contributes.snippets[0].path, "./snippets/core.json");
assert.equal(pkg.contributes.grammars[0].path, "./syntaxes/core.tmLanguage.json");
assert.equal(pkg.scripts["vscode:prepublish"], "npm test");
for (const command of ["core.insertStarterTemplate","core.openDocumentation","core.showLanguageInfo"]) {
  assert.ok(pkg.contributes.commands.some(item => item.command === command));
  assert.ok(extensionText.includes(command));
}
assert.ok(grammar.patterns.some(pattern => pattern.include === "#embedded-html"));
assert.ok(config.comments.blockComment);
assert.ok(config.autoClosingPairs.length >= 5);
assert.ok(config.indentationRules.increaseIndentPattern);
assert.ok(Object.keys(snippets).length >= 7);
for (const snippet of Object.values(snippets)) {
  assert.ok(Array.isArray(snippet.prefix) || typeof snippet.prefix === "string");
  assert.ok(Array.isArray(snippet.body));
}
console.log("AXT CORE VS Code extension manifest, language configuration, snippets, commands, and HTML embedded scope validated.");
