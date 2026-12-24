# AXT CORE Language Support for Visual Studio Code

Official VS Code language-support extension for AXT CORE source files (`.xtcr`).

## Features

- CORE syntax highlighting using the bundled TextMate grammar
- Embedded-language scopes for the language families declared by the grammar
- CORE language configuration: comments, brackets, auto-closing pairs, indentation, and folding markers
- Snippets for CORE documents, HTML/CSS/JavaScript blocks, variables, emit expressions, and MCI
- Commands to insert a starter document, open the online documentation, and show language information

## Install from source

1. Clone this repository.
2. Open it in Visual Studio Code.
3. Press F5 to launch an Extension Development Host.
4. Open or create a `.xtcr` file.

For a distributable VSIX package, install the VS Code Extension Manager CLI and run:

```sh
npm install
npm test
npx @vscode/vsce package
```

The generated VSIX can be installed with:

```sh
code --install-extension axt-core-language-support-0.2.0.vsix
```

## Commands

- **CORE: Insert Starter Template** — inserts a small CORE web document into the active `.xtcr` editor.
- **CORE: Open Documentation** — opens the public CORE documentation.
- **CORE: Show Language Information** — displays the extension's supported scope.

## Runtime boundary

This extension provides editor language support. It does not bundle the CORE runtime, execute source code, or claim that every embedded language is executable by CORE. Use the [CORE implementation](https://github.com/ebidarya630-bit/core) for parsing, analysis, and runtime APIs.

## Repository family map

See the [official AXT CORE repository family map](https://github.com/ebidarya630-bit/core/blob/main/docs/repositories.md) for how the implementation, program showcase, and editor tooling fit together.

## Related repositories

- [AXT CORE implementation](https://github.com/ebidarya630-bit/core)
- [CORE TextMate grammar and VS Code extension](https://github.com/ebidarya630-bit/axt-core-grammar)
- [CORE Showcase](https://github.com/ebidarya630-bit/axt-core-showcase)

## License

MIT. See [LICENSE](LICENSE).
