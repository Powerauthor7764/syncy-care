import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createDemoClient} from '../packages/demo-client/index.js';
test('client sends synthetic question to expected endpoint', async () => {
 const client = createDemoClient({fetchImpl: async (url, options) => {
  assert.equal(url.pathname, '/api/ask');
  assert.deepEqual(JSON.parse(options.body), {patientId:'maria',question:'Today?'});
  return new Response(JSON.stringify({policy:'GREEN'}));
 }});
 assert.equal((await client.ask('maria','Today?')).policy,'GREEN');
 assert.throws(()=>client.ask('unknown','Today?'), /Synthetic/);
});
test('client rejects HTTP errors', async () => {
 const client=createDemoClient({fetchImpl:async()=>new Response('',{status:503})});
 await assert.rejects(client.health(), /503/);
});
