import { vi } from 'vitest';
(globalThis as any).jest = vi;
const fake = async (host: string, opts?: any) => {
  const ip = /^(localhost|127\.)/.test(host) ? '127.0.0.1' : (/internal|metadata|10\.|192\.168/.test(host) ? '10.0.0.1' : '93.184.216.34');
  const r = { address: ip, family: 4 };
  return opts && (opts.all) ? [r] : r;
};
vi.mock('node:dns/promises', async (orig) => { const m: any = await orig(); return { ...m, default: { ...m, lookup: fake, resolve4: async () => ['93.184.216.34'] }, lookup: fake, resolve4: async () => ['93.184.216.34'] }; });
vi.mock('dns/promises', async (orig) => { const m: any = await orig(); return { ...m, default: { ...m, lookup: fake, resolve4: async () => ['93.184.216.34'] }, lookup: fake, resolve4: async () => ['93.184.216.34'] }; });
