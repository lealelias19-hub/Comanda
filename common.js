// Gerado automaticamente: bicos de 'bicos.xlsx'
const BICOS = [{"ref": "001", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "002", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "003", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "004", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "005", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "006", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "007", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "008", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "009", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "010", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "011", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "012", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "013", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "014", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "015", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "016", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "017", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "018", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "019", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "020", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "021", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "022", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "023", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "024", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "025", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "026", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "027", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "028", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "029", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "030", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "031", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "055", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "056", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "057", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "058", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "059", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "060", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "061", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "062", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "063", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "064", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "065", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "066", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "067", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "068", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}, {"ref": "069", "fuel": "S10", "name": "OLEO DIESEL B S10 ADITIVADO"}, {"ref": "070", "fuel": "S500", "name": "OLEO DIESEL B S500 ADITIVADO"}]
;

const SALT = 'comanda-posto-v1';

function bicoLabel(ref) { return String(parseInt(ref, 10)).padStart(2, '0'); }
function bicoInfo(ref) { return BICOS.find(b => b.ref === ref); }
function getBicoPairs() {
  const g = {};
  BICOS.forEach(b => { const k = Math.ceil(parseInt(b.ref, 10) / 2); (g[k] = g[k] || []).push(b); });
  return Object.keys(g).map(Number).sort((a, b) => a - b).map(k => g[k]);
}
function parseBicos(text) {
  const m = String(text || '').match(/bicos[:=]([0-9,]+)/i);
  if (!m) return [];
  return m[1].split(',').filter(Boolean).map(r => String(parseInt(r, 10)).padStart(3, '0')).filter(r => bicoInfo(r));
}
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const b64 = {
  enc: buf => btoa(String.fromCharCode(...new Uint8Array(buf))),
  dec: str => Uint8Array.from(atob(str), c => c.charCodeAt(0))
};

async function deriveKey(password) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: new TextEncoder().encode(SALT), iterations: 150000, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function tokenFor(password) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('comanda-token:' + password));
  return Array.from(new Uint8Array(h)).map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 40);
}
// Envia um pedido para a planilha Google do posto
async function enviarPedido(token, pedido) {
  if (!API_URL) throw new Error('API_URL vazio');
  const r = await fetch(API_URL, { method: 'POST', body: JSON.stringify({ token, pedido }) });
  const d = await r.json();
  if (!d.ok) throw new Error(d.erro || 'falhou');
  return d;
}
async function buscarPedidos(token, since) {
  const r = await fetch(`${API_URL}?token=${encodeURIComponent(token)}&since=${since || 0}`, { cache: 'no-store' });
  const d = await r.json();
  if (!d.ok) throw new Error(d.erro || 'falhou');
  return d;
}
async function encryptJson(key, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(obj)));
  return JSON.stringify({ v: 1, iv: b64.enc(iv), ct: b64.enc(ct) });
}
async function decryptJson(key, text) {
  const o = JSON.parse(text);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64.dec(o.iv) }, key, b64.dec(o.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}
async function decryptGzipJson(key, o) {
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64.dec(o.iv) }, key, b64.dec(o.ct));
  const stream = new Blob([pt]).stream().pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(stream).text());
}
// Confere a senha tentando abrir a lista de clientes
async function unlock(password) {
  const key = await deriveKey(password);
  const blob = await fetch('clientes.enc.json', { cache: 'no-cache' }).then(r => r.json());
  const clients = await decryptGzipJson(key, blob); // lança erro se a senha estiver errada
  return { key, clients, token: await tokenFor(password) };
}
const CHECK = {"iv": "2sfna7YNgv+XTqtj", "ct": "3idkOGtGDiPSMgKH18WMfKswuZc="};
// Confere a senha sem precisar baixar nada (usado pelo painel)
async function unlockKey(password) {
  const key = await deriveKey(password);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64.dec(CHECK.iv) }, key, b64.dec(CHECK.ct));
  if (JSON.parse(new TextDecoder().decode(pt)) !== 'ok') throw new Error('senha');
  return { key, token: await tokenFor(password) };
}

// ---------- Preços por litro ----------
// Para mudar o preço, edite o arquivo precos.json do site (o app busca de lá).
const PRECOS_PADRAO = { S10: 8.23, S500: 8.13, ARLA: 3.38, PIX: { S10: 6.50, S500: 6.20 }, CARTAO: { S10: 6.59, S500: 6.29 } };
let PRECOS = Object.assign({}, PRECOS_PADRAO, JSON.parse(localStorage.getItem('cmd_precos') || '{}'));
async function carregarPrecos() {
  try {
    const p = await fetch('https://lealelias19-hub.github.io/Comanda/precos.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.json());
    if (p && p.S10) { PRECOS = Object.assign({}, PRECOS_PADRAO, p); localStorage.setItem('cmd_precos', JSON.stringify(PRECOS)); }
  } catch (e) {}
  return PRECOS;
}
function reais(v) { return 'R$ ' + Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function litrosFmt(v) { return Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' L'; }

// ---------- Resumo / pago ----------
async function buscarResumo(token, nome) {
  const r = await fetch(`${API_URL}?token=${encodeURIComponent(token)}&resumo=${encodeURIComponent(nome)}`, { cache: 'no-store' });
  const d = await r.json();
  if (!d.ok) throw new Error(d.erro || 'falhou');
  if (!Array.isArray(d.resumo)) throw new Error('planilha-antiga');
  return d.resumo;
}
async function marcarImpresso(token, id) {
  const r = await fetch(API_URL, { method: 'POST', body: JSON.stringify({ token, acao: 'impresso', id }) });
  return r.json();
}

// Lista de abastecimentos de um pedido (pedidos antigos têm só um)
function abastecimentosDe(p) {
  if (Array.isArray(p.abastecimentos) && p.abastecimentos.length) return p.abastecimentos;
  return p.bico && Number(p.litros) ? [{ bico: p.bico, combustivel: p.combustivel, litros: Number(p.litros), precoLitro: p.precoLitro || 0, valor: p.valorCombustivel || 0 }] : [];
}
function bicosTxt(p) {
  const a = abastecimentosDe(p);
  if (!a.length) return '';
  return (a.length > 1 ? 'Bicos ' : 'Bico ') + a.map(x => bicoLabel(x.bico)).join('+');
}
