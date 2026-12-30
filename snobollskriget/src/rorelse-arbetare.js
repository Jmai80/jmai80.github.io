/* Hittar kroppens leder i kamerabilden. Körs i en egen tråd så att spelet inte hackar.
   Byggs till ../rorelse/arbetare.js. Använder MediaPipe 0.10.35, den sista versionen som inte skickar användningsstatistik. Uppgradera inte utan att kolla det. */
import { PoseLandmarker } from '@mediapipe/tasks-vision';
// Säkerhet: tråden får bara hämta filer från den egna sajten
const hamta = self.fetch.bind(self); self.fetch = (u, o) => new URL(u.url || u, location.href).origin === location.origin ? hamta(u, o) : Promise.reject(Error('Spärrad adress'));
let p = null;
self.onmessage = async ({ data: d }) => {
  try {
    if (d.typ === 'start') { const b = d.bas; p = await PoseLandmarker.createFromOptions({ wasmLoaderPath: b + 'vision_wasm_internal.js', wasmBinaryPath: b + 'vision_wasm_internal.wasm' }, { baseOptions: { modelAssetPath: b + 'kropp.task', delegate: 'CPU' }, runningMode: 'VIDEO', numPoses: d.antal || 1, minPoseDetectionConfidence: .5, minPosePresenceConfidence: .5, minTrackingConfidence: .5 }); self.postMessage({ typ: 'klar' }); }
    else if (d.typ === 'bild') { const r = p.detectForVideo(d.bild, d.t); d.bild.close(); self.postMessage({ typ: 'kropp', t: d.t, kroppar: r.landmarks.map(l => l.map(q => [q.x, q.y, q.visibility ?? 1])) }); }
  } catch (e) { d.bild?.close?.(); self.postMessage({ typ: 'fel', text: e.message || String(e), start: d.typ === 'start' }); }
};
