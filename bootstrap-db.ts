/**
 * Inicializa schema, disciplinas oficiais e (opcionalmente) dados de demonstração.
 * Executado automaticamente antes do `next start` no Render.
 */
import { getDb, closeDb } from '../lib/db';

import runSeed from './seed';

async function bootstrap() {
  console.log('[bootstrap] Inicializando banco de dados...');
  getDb();
  closeDb();

  if (process.env.SEED_DEMO_DATA === 'true') {
    console.log('[bootstrap] SEED_DEMO_DATA=true — verificando seed de demonstração...');
    await runSeed();
  } else {
    console.log('[bootstrap] SEED_DEMO_DATA não definido — apenas schema e disciplinas oficiais.');
    getDb();
    closeDb();
  }

  console.log('[bootstrap] Concluído.');
}

bootstrap().catch((err) => {
  console.error('[bootstrap] Falha:', err);
  process.exit(1);
});
