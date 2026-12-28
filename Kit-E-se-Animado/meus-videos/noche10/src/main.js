// Versão para vídeo longo: cada cena só é montada quando o tempo chega nela, e a anterior é descartada
// (montar as 45 cenas de uma vez estoura a memória). A semente do acaso é fixa por cena, para que
// qualquer trecho renderizado separadamente fique idêntico.
import { Stage } from './motor/core.js';
import { CENAS } from './cenas.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
// COLOR GRADING: curva de contraste, split toning (sombras azul verdoso / luces cálidas), lift/gain y saturación
const GRADE2 = { uniforms: { tDiffuse: { value: null } },
  vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: `varying vec2 vUv;uniform sampler2D tDiffuse;
  float lu(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;
    c=mix(c,c*c*(3.-2.*c),.38);
    float l=lu(c);
    c+=vec3(-.025,.025,.07)*(1.-smoothstep(0.,.5,l))+vec3(.075,.03,-.045)*smoothstep(.42,1.,l);
    c=c*vec3(1.03,1.0,.98)+vec3(.006,.012,.028)*(1.-c);
    c=mix(vec3(lu(c)),c,1.12);
    gl_FragColor=vec4(clamp(c,0.,1.),1.);}` };
function dispose(scene) { scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((mt) => { for (const k in mt) { const v = mt[k]; if (v && v.isTexture) v.dispose(); } mt.dispose(); }); if (o.shadow && o.shadow.map) o.shadow.map.dispose(); }); }
window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady.film = (async () => {
  await Promise.all(["900 40px Fraunces", "700 40px Caveat", "700 40px Inter", "800 40px Inter", "600 40px Inter", "700 40px 'IBM Plex Mono'", "600 40px 'IBM Plex Mono'"].map(f => document.fonts.load(f))).catch(() => {});
  const st = new Stage(document.getElementById('film3d')); st.composer.addPass(new ShaderPass(GRADE2));
  let cur = -1, shot = null;
  const pick = (t) => { let i = CENAS.findIndex(([, a, b]) => t >= a && t < b); if (i < 0) i = CENAS.length - 1; return i; };
  const render0 = st.render.bind(st);
  st.render = (t) => { const i = pick(t); if (i !== cur) { if (shot) { dispose(shot.scene); st.r.renderLists.dispose(); } window.__srv = 1 + i * 7919; const [cena, a, b] = CENAS[i]; shot = cena(a, b); st.shots = [shot]; cur = i; } render0(t); };
  window.addEventListener('hf-seek', (e) => st.render(e.detail.time)); st.render(0);
})();
