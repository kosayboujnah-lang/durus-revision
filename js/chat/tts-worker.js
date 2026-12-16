// Study assistant voice worker: runs the free voice models off the main thread so the page never freezes.
//   ar    : tiny-voca-arabic v2.1 + CATT diacritizer (Apache-2.0), see ar-tts.js
//   piper : Piper voices for French / English (rhasspy/piper-voices on Hugging Face), phonemes by piper-phonemize (WASM)
// Models are downloaded once and kept in the browser cache (Cache API).
import * as ort from 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort.wasm.min.mjs';
import { createArabicTTS, trimClip } from './ar-tts.js';
import { createPiperPhonemize } from './vendor/piper_phonemize.js';

ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/';
ort.env.wasm.numThreads = 1;
const CACHE = 'durus-voice-models-v1';
const PIPER_WASM = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize';
const AR_MODEL = 'https://huggingface.co/oddadmix/tiny-voca-arabic-v2.1/resolve/main/onnx/model.onnx';
const CATT = new URL('../../models/catt', import.meta.url).href;

async function fetchBytes(url, onProgress) {
  const cache = 'caches' in self ? await caches.open(CACHE) : null;
  const hit = cache && (await cache.match(url));
  if (hit) { onProgress && onProgress(1); return new Uint8Array(await hit.arrayBuffer()); }
  const res = await fetch(url);
  if (!res.ok) throw new Error('model ' + res.status);
  const total = +res.headers.get('content-length') || 0;
  const reader = res.body.getReader(); const parts = []; let got = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); got += value.length; if (total && onProgress) onProgress(got / total); }
  const blob = new Blob(parts);
  if (cache) { try { await cache.put(url, new Response(blob)); } catch (e) { /* storage full: keep going */ } }
  return new Uint8Array(await blob.arrayBuffer());
}

let arTTS = null;
const piper = new Map();
async function piperSession(url, onProgress) {
  if (!piper.has(url)) piper.set(url, (async () => {
    const config = JSON.parse(new TextDecoder().decode(await fetchBytes(url + '.json')));
    const s = await ort.InferenceSession.create(await fetchBytes(url, onProgress), { executionProviders: ['wasm'] });
    return { s, config };
  })().catch((e) => { piper.delete(url); throw e; }));
  return piper.get(url);
}
function phonemize(text, voice) {
  return new Promise((resolve, reject) => {
    createPiperPhonemize({
      print: (d) => resolve(JSON.parse(d).phoneme_ids), printErr: (m) => reject(new Error(m)),
      locateFile: (u) => (u.endsWith('.wasm') ? PIPER_WASM + '.wasm' : u.endsWith('.data') ? PIPER_WASM + '.data' : u),
    }).then((m) => m.callMain(['-l', voice, '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data'])).catch(reject);
  });
}
function sentences(text, max = 240) {
  const out = []; let cur = '';
  for (const s of text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?…;:])\s+/)) {
    if ((cur + ' ' + s).trim().length > max && cur) { out.push(cur.trim()); cur = s; } else cur += ' ' + s;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const cancelled = new Set();
self.onmessage = async ({ data }) => {
  const { id, cmd } = data;
  if (cmd === 'cancel') { cancelled.add(id); return; }
  const progress = (p) => self.postMessage({ id, type: 'progress', p });
  try {
    if (data.engine === 'ar') {
      arTTS = arTTS || createArabicTTS(ort, { catt: CATT, model: AR_MODEL, fetchBytes });
      for await (const pcm of arTTS.speak(data.text, { voice: data.speaker || 0, speed: data.speed || 1, onProgress: progress })) {
        if (cancelled.has(id)) break;
        if (pcm.length) self.postMessage({ id, type: 'chunk', pcm, rate: 24000 }, [pcm.buffer]);
      }
    } else {
      const { s, config } = await piperSession(data.model, progress);
      const inf = config.inference || {};
      for (const part of sentences(data.text)) {
        if (cancelled.has(id)) break;
        const ids = await phonemize(part, config.espeak.voice);
        const feeds = {
          input: new ort.Tensor('int64', BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
          input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
          scales: new ort.Tensor('float32', Float32Array.from([inf.noise_scale ?? 0.667, (inf.length_scale ?? 1) / (data.speed || 1), inf.noise_w ?? 0.8]), [3]),
        };
        if (config.num_speakers > 1) feeds.sid = new ort.Tensor('int64', BigInt64Array.from([BigInt(data.speaker || 0)]), [1]);
        const { output } = await s.run(feeds);
        const pcm = trimClip(Float32Array.from(output.data), config.audio.sample_rate);
        if (pcm.length) self.postMessage({ id, type: 'chunk', pcm, rate: config.audio.sample_rate }, [pcm.buffer]);
      }
    }
    self.postMessage({ id, type: 'done' });
  } catch (e) {
    self.postMessage({ id, type: 'error', message: String((e && e.message) || e) });
  } finally { cancelled.delete(id); }
};
