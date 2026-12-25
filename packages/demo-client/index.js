// Synthetic demo only. Never send real patient information.
export function createDemoClient({ baseUrl = 'http://127.0.0.1:3000', fetchImpl = globalThis.fetch } = {}) {
  const base = new URL(baseUrl);
  if (!['http:', 'https:'].includes(base.protocol)) throw new TypeError('HTTP(S) required');
  const allowed = new Set(['maria', 'jordan', 'ahmed']);
  async function request(path, body) {
    const response = await fetchImpl(new URL(path, base), { ...(body === undefined ? {} : {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)}), signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('Demo API HTTP ' + response.status);
    return response.json();
  }
  return Object.freeze({
    health: () => request('/health'),
    listTools: () => request('/api/tools'),
    ask(patientId, question) {
      if (!allowed.has(patientId)) throw new TypeError('Synthetic patient required');
      if (typeof question !== 'string' || !question.trim()) throw new TypeError('Question required');
      return request('/api/ask', {patientId, question});
    }
  });
}
