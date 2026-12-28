// Hjälp för världar som målar om hela bilden innan den visas, och för speglande golv och vatten.
import * as THREE from '../three.module.min.js';

const tri = new THREE.BufferGeometry();
tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const platt = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

export class Pass {                                         // ett steg som ritar över hela bildytan
  constructor(frag, uniforms, val = {}){
    this.uniforms = uniforms;
    this.mat = new THREE.ShaderMaterial({uniforms, depthTest: false, depthWrite: false, ...val,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: frag});
    const m = new THREE.Mesh(tri, this.mat); m.frustumCulled = false; this.scen = new THREE.Scene(); this.scen.add(m);
  }
  rita(renderer, mal = null){ renderer.setRenderTarget(mal); renderer.render(this.scen, platt); renderer.setRenderTarget(null); }
  rensa(){ this.mat.dispose(); }
}

export const yta2d = (b, h, val = {}) => new THREE.WebGLRenderTarget(Math.max(2, Math.round(b)), Math.max(2, Math.round(h)), {depthBuffer: false, ...val});

// Speglar scenen i ett vågrätt plan
export class Spegel {
  constructor(y){ this.y = y; this.kam = new THREE.PerspectiveCamera(); this.matris = new THREE.Matrix4(); this.mal = yta2d(4, 4, {depthBuffer: true}); }
  storlek(b, h){ this.mal.setSize(Math.max(2, Math.round(b)), Math.max(2, Math.round(h))); }
  rita(renderer, scen, kamera){
    const k = this.kam, y = this.y, p = kamera.getWorldPosition(new THREE.Vector3()), f = kamera.getWorldDirection(new THREE.Vector3()), u = new THREE.Vector3(0, 1, 0).applyQuaternion(kamera.quaternion);
    k.position.set(p.x, 2 * y - p.y, p.z); k.up.set(u.x, -u.y, u.z); k.lookAt(k.position.x + f.x, k.position.y - f.y, k.position.z + f.z);
    k.near = kamera.near; k.far = kamera.far; k.updateMatrixWorld(); k.projectionMatrix.copy(kamera.projectionMatrix);
    this.matris.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse);
    // Klipp bort allt som ligger under ytan
    const plan = new THREE.Plane(new THREE.Vector3(0, 1, 0), -y).applyMatrix4(k.matrixWorldInverse), c = new THREE.Vector4(plan.normal.x, plan.normal.y, plan.normal.z, plan.constant), e = k.projectionMatrix.elements;
    const q = new THREE.Vector4((Math.sign(c.x) + e[8]) / e[0], (Math.sign(c.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    c.multiplyScalar(2 / c.dot(q)); e[2] = c.x; e[6] = c.y; e[10] = c.z + 1 - .003; e[14] = c.w;
    renderer.setRenderTarget(this.mal); renderer.clear(); renderer.render(scen, k); renderer.setRenderTarget(null);
  }
  rensa(){ this.mal.dispose(); }
}
