import fs from 'fs';
import path from 'path';

const required = ['app', 'components', 'lib', 'public', 'middleware.ts', 'next.config.js'];

const missing = required.filter((item) => !fs.existsSync(path.join(process.cwd(), item)));

if (missing.length > 0) {
  console.error('');
  console.error('ERRO: estrutura do projeto incompleta na raiz.');
  console.error('Pastas/arquivos ausentes:', missing.join(', '));
  console.error('');
  console.error('No GitHub, a raiz do repositório deve conter a pasta app/ junto com package.json.');
  console.error('Envie TODO o conteúdo desta pasta local, não apenas render.yaml e package.json.');
  console.error('');
  process.exit(1);
}

console.log('[check] Estrutura OK (app/, components/, lib/, ...)');
