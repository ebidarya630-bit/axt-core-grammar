const vscode = require("vscode");

const STARTER = `<core>
  <html>
    <main>
      <h1>Hello from AXT CORE!</h1>
    </main>
  </html>
  <css>
    body { font-family: sans-serif; }
  </css>
  <javascript>
    console.log("CORE is ready");
  </javascript>
</core>
`;

function activate(context) {
  const insertStarter = vscode.commands.registerTextEditorCommand(
    "core.insertStarterTemplate",
    async (editor) => {
      if (editor.document.languageId !== "core") {
        vscode.window.showWarningMessage("Open a .xtcr document before inserting a CORE template.");
        return;
      }
      if (editor.document.getText().trim().length > 0) {
        const choice = await vscode.window.showWarningMessage(
          "This document is not empty. Insert the starter template at the cursor?",
          "Insert", "Cancel"
        );
        if (choice !== "Insert") return;
      }
      await editor.insertSnippet(new vscode.SnippetString(STARTER));
    }
  );

  const openDocs = vscode.commands.registerCommand("core.openDocumentation", async () => {
    await vscode.env.openExternal(vscode.Uri.parse(
      "https://github.com/ebidarya630-bit/core/tree/main/docs"
    ));
  });

  const showInfo = vscode.commands.registerCommand("core.showLanguageInfo", () => {
    vscode.window.showInformationMessage(
      "AXT CORE (.xtcr): tag-based language support is active. Syntax highlighting and snippets are provided by this extension; use the CORE runtime to analyze and execute programs."
    );
  });

  context.subscriptions.push(insertStarter, openDocs, showInfo);
}

function deactivate() {}

module.exports = { activate, deactivate };
