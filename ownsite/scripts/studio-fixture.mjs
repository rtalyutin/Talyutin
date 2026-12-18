import { once } from 'node:events';
import { createServer } from 'node:http';
import { openDatabase } from '../db.mjs';
import { createHandler } from '../server.mjs';

// Test and capture the actual entry point without using deployment configuration or persistent data.
export async function startLocalStudio(env = {}) {
  const database = openDatabase(':memory:');
  const server = createServer(createHandler(database, { STUDIO_HOME: '1', ...env }));
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
  } catch (error) {
    database.close();
    throw error;
  }
  return {
    origin: 'http://127.0.0.1:' + server.address().port,
    async close() {
      await new Promise((resolve) => server.close(resolve));
      database.close();
    },
  };
}
