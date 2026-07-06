const vscode = require('vscode');

async function getBaseUrl() {
  const config = vscode.workspace.getConfiguration('cloute');
  return config.get('baseUrl') || 'http://localhost:8080';
}

async function pingServer() {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/health`);
  return res.json();
}

async function activate(context) {
  const ping = vscode.commands.registerCommand('clouteExtension.ping', async () => {
    try {
      const data = await pingServer();
      vscode.window.showInformationMessage(`Cloute connected: ${JSON.stringify(data)}`);
    } catch (error) {
      vscode.window.showErrorMessage(`Cloute connection failed: ${error.message}`);
    }
  });

  const chat = vscode.commands.registerCommand('clouteExtension.chat', async () => {
    const prompt = await vscode.window.showInputBox({ prompt: 'Ask your local AI', placeHolder: 'Type a prompt' });
    if (!prompt) {
      return;
    }

    try {
      const baseUrl = await getBaseUrl();
      const res = await fetch(`${baseUrl}/v1/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'local-model',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7
        })
      });

      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content || JSON.stringify(data, null, 2);
      const doc = await vscode.workspace.openTextDocument({ content: reply, language: 'markdown' });
      await vscode.window.showTextDocument(doc, { preview: false });
    } catch (error) {
      vscode.window.showErrorMessage(`Cloute chat failed: ${error.message}`);
    }
  });

  context.subscriptions.push(ping, chat);
  vscode.window.showInformationMessage('Cloute extension ready. Use Cloute: Chat with Local AI to start.');
}

function deactivate() {}

module.exports = { activate, deactivate };
