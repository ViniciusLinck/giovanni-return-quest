import { expect, it } from 'vitest';
import { createServer } from 'vite';

it('preserva o export App na transformação do servidor de desenvolvimento', async () => {
  const server = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom' });
  try {
    const module = await server.transformRequest('/src/App.jsx');
    expect(module?.code).toMatch(/export\s+(?:function|const|class)\s+App\b/);
  } finally {
    await server.close();
  }
});
