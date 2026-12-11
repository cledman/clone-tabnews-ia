import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { spawn, execSync } from 'child_process';

describe('Next.js App Integration & E2E Tests', () => {
  let serverProcess;
  const port = 3034;
  const baseUrl = `http://localhost:${port}`;

  beforeAll(async () => {
    // 1. Build the application
    console.log('Building application...');
    execSync('npm run build', { stdio: 'inherit' });

    // 2. Start the production server
    console.log('Starting production server...');
    serverProcess = spawn('npx', ['next', 'start', '-p', port.toString()], {
      stdio: 'pipe',
      shell: true,
    });

    // Wait for server to be ready by polling
    await new Promise((resolve, reject) => {
      const startTime = Date.now();
      const timeout = 30000; // 30s timeout

      const checkServer = async () => {
        try {
          const res = await fetch(baseUrl);
          if (res.status >= 200 && res.status < 500) {
            resolve();
            return;
          }
        } catch {
          // Server not up yet
        }

        if (Date.now() - startTime > timeout) {
          reject(new Error('Server failed to start within timeout'));
          return;
        }

        setTimeout(checkServer, 500);
      };

      checkServer();
    });
  }, 60000);

  afterAll(async () => {
    // 5. Shutdown the server at the end
    if (serverProcess) {
      console.log('Stopping production server...');
      serverProcess.kill('SIGTERM');
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  });

  it('home page returns 200 and shows "em construção"', async () => {
    const res = await fetch(baseUrl);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html.toLowerCase()).toContain('em construção');
  });

  it('GET /api/v1/status returns 200 and correct database status', async () => {
    const res = await fetch(`${baseUrl}/api/v1/status`);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.updated_at).toBeDefined();

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toEqual(parsedUpdatedAt);

    expect(body.dependencies.database.version).toBeDefined();
    expect(typeof body.dependencies.database.version).toBe('string');

    expect(body.dependencies.database.max_connections).toBeDefined();
    expect(typeof body.dependencies.database.max_connections).toBe('number');

    expect(body.dependencies.database.opened_connections).toBeDefined();
    expect(typeof body.dependencies.database.opened_connections).toBe('number');
    expect(body.dependencies.database.opened_connections).toBeGreaterThanOrEqual(1);
  });

  it('non-existent route returns 404', async () => {
    const res = await fetch(`${baseUrl}/endereco-inexistente-${Date.now()}`);
    expect(res.status).toBe(404);
  });

  it('status route check without expect', async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
