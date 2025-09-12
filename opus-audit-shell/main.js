import { Puter } from 'https://cdn.jsdelivr.net/npm/puter.js/+esm';

const puter = new Puter();

window.onload = () => {
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.id = 'fileInput';

  const promptInput = document.createElement('textarea');
  promptInput.id = 'promptInput';
  promptInput.placeholder = 'Enter audit prompt...';
  promptInput.value = 'Hi, I am building an algo trading app. Please audit this file for issues affecting win rate, code quality, and architecture. Use severity tags (CRITICAL, HIGH, MEDIUM, LOW).';

  const auditBtn = document.createElement('button');
  auditBtn.textContent = 'Run Audit';

  const output = document.createElement('pre');
  output.id = 'auditOutput';

  document.body.appendChild(fileInput);
  document.body.appendChild(promptInput);
  document.body.appendChild(auditBtn);
  document.body.appendChild(output);

  auditBtn.onclick = async () => {
    const file = fileInput.files[0];
    const prompt = promptInput.value;

    if (!file || !prompt) {
      output.textContent = 'Please select a file and enter a prompt.';
      return;
    }

    output.textContent = 'Uploading file and invoking Opus...';

    try {
      const uploadedPath = await puter.upload(file);

      const response = await puter.ai.chat([
        {
          role: 'user',
          content: [
            { type: 'file', puter_path: uploadedPath },
            { type: 'text', text: prompt }
          ]
        }
      ], {
        model: 'claude-opus-4',
        stream: true,
        max_tokens: 3000
      });

      output.textContent = '';
      for await (const part of response) {
        output.textContent += part.text;
      }
    } catch (err) {
      output.textContent = 'Error: ' + err.message;
    }
  };
};
