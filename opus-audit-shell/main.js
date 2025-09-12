import { Puter } from 'puter.js';

const puter = new Puter();

export default {
  name: 'Opus Audit Shell',
  description: 'Audit repo files using Claude Opus inside Puter sandbox',
  async run({ file, prompt }) {
    if (!file || !prompt) {
      return 'Please select a file and enter a prompt.';
    }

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

    let output = '';
    for await (const part of response) {
      output += part.text;
    }

    return output;
  }
};
