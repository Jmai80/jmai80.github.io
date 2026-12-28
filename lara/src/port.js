// Ett staffli med en tavla på, som man kan kliva in i. Så syns en riktning inne i den värld som den växte ur.
import * as THREE from '../three.module.min.js';
import {lada, lem} from './former.js';

// Staffliets delar. Bara det som sticker ut runt duken, så att inga penseldrag hamnar framför bilden.
export const stafflidelar = (b, h, y0) => [
  lem([-b * .42, 0, .12], [-b * .27, y0 - .08, .03], .032, .026), lem([b * .42, 0, .12], [b * .27, y0 - .08, .03], .032, .026), lem([0, 0, -.8], [0, y0 - .1, -.42], .03, .026),
  lem([0, y0 + h + .06, -.06], [0, y0 + h + .34, -.09], .028, .024), lada(0, y0 - .06, .05, b * 1.08, .06, .16),
  lada(0, y0 + h + .03, 0, b + .12, .06, .08), lada(-b / 2 - .03, y0 + h / 2, 0, .06, h, .08), lada(b / 2 + .03, y0 + h / 2, 0, .06, h, .08),
];

export function gorPort({scen, bild, mal, x, y, z, ry, b, h, y0}){
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.ShaderMaterial({uniforms: {t: {value: bild, behall: true}, uFinns: {value: bild ? 1 : 0}, uHover: {value: 0}}, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 u; uniform sampler2D t; uniform float uFinns, uHover; void main(){ vec3 c = gl_FrontFacing ? mix(vec3(.91, .87, .78), texture2D(t, u).rgb, uFinns) : vec3(.70, .62, .50); vec2 q = min(u, 1. - u) * vec2(1.5, 1.); c = c * (1. + .1 * uHover) + uHover * vec3(.5, .45, .3) * exp(-min(q.x, q.y) * 40.); gl_FragColor = vec4(c, 1.); }'}));
  mesh.position.set(x, y + y0 + h / 2, z).add(new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)).multiplyScalar(.05)); mesh.rotation.y = ry; scen.add(mesh); mesh.updateMatrixWorld();
  const n = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
  return {mesh, b, h, mal, pos: mesh.position.clone(), vag: mesh.position.clone().addScaledVector(n, h * 2.4), hover: v => mesh.material.uniforms.uHover.value = v};
}
