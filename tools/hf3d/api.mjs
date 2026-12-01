// 使い方: node api.mjs <space>  → その Space の API 一覧を表示
import { Client } from '@gradio/client';
const space = process.argv[2];
try {
  const c = await Client.connect(space);
  const api = await c.view_api();
  for (const [name, ep] of Object.entries(api.named_endpoints)) {
    console.log(name, JSON.stringify(ep.parameters.map(p => [p.parameter_name, p.python_type?.type, p.parameter_default])), '->', JSON.stringify(ep.returns.map(r => r.python_type?.type)));
  }
} catch (e) { console.log('ERR', e.message); }
process.exit(0);
