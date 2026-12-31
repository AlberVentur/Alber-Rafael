// Terreno por parcelas con tres niveles de detalle y materiales PBR mezclados (arena, roca, barro).
import * as T from "../lib/three.js";
import { LADO } from "./mundo.js";

export const uClima = { uMojado: { value: 0 }, uTiempo: { value: 0 } };

export function crearTerreno(mundo, tex) {
  const mat = new T.MeshStandardMaterial({ roughness: .96, metalness: 0 });
  const U = {
    tArena: tex("gravelly_sand", 1), tRoca: tex("rock_face_03", 1), tBarro: tex("mud_cracked_dry_03", 1),
    nArena: tex("gravelly_sand_n"), nOnda: tex("aerial_beach_01_n"), nRoca: tex("rock_face_03_n"), nBarro: tex("mud_cracked_dry_03_n")
  };
  mat.onBeforeCompile = s => {
    for (const k in U) s.uniforms[k] = { value: U[k] };
    Object.assign(s.uniforms, uClima);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float barro;varying float vB;varying vec3 vP;varying vec3 vN2;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvB=barro;vP=(modelMatrix*vec4(position,1.)).xyz;vN2=normal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vB;varying vec3 vP;varying vec3 vN2;
uniform sampler2D tArena,tRoca,tBarro,nArena,nOnda,nRoca,nBarro;uniform float uMojado;
float gRoca,gBarro,gDist;vec3 gW;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`)
      .replace("#include <map_fragment>", `
vec3 N0=normalize(vN2);gDist=length(cameraPosition-vP);
float man=vn(vP.xz*.045)*.6+vn(vP.xz*.21)*.4;
gRoca=smoothstep(.2,.34,1.-N0.y+(man-.5)*.12);
gBarro=smoothstep(.35,.62,vB+(man-.5)*.45)*(1.-gRoca);
vec2 uv=vP.xz;
vec3 a1=texture2D(tArena,uv*.33).rgb,a2=texture2D(tArena,uv.yx*.047+.3).rgb;
vec3 arena=mix(a1,a2,smoothstep(12.,70.,gDist)*.75+.2)*vec3(1.92,1.78,1.72);
arena=mix(arena,vec3(dot(arena,vec3(.33)))*vec3(1.14,1.,.8),.35)*mix(.86,1.1,man);
gW=pow(abs(N0),vec3(4.));gW/=gW.x+gW.y+gW.z;
vec3 roca=texture2D(tRoca,vP.zy*vec2(.09,.09)).rgb*gW.x+texture2D(tRoca,vP.xy*.09).rgb*gW.z+texture2D(tRoca,vP.xz*.09).rgb*gW.y;
roca*=mix(vec3(1.25,1.05,.88),vec3(.95,.72,.55),smoothstep(.35,.65,vn(vec2(vP.y*.55+man*1.5,3.))));
vec3 barro=mix(texture2D(tBarro,uv*.28).rgb,texture2D(tBarro,uv*.071).rgb,.35)*vec3(.92,.86,.78);
vec3 col=mix(mix(arena,barro,gBarro),roca*1.25,gRoca);
col*=mix(1.,.5,uMojado*(1.-gRoca*.4));
diffuseColor.rgb*=col;`)
      .replace("#include <roughnessmap_fragment>", `float roughnessFactor=mix(roughness,mix(.42,.2,smoothstep(.45,.75,man)*gBarro),uMojado*.85);`)
      .replace("#include <normal_fragment_maps>", `
float cercaF=1.-smoothstep(25.,140.,gDist);
vec2 o=texture2D(nOnda,uv*.16).xy*2.-1.;vec2 g=texture2D(nArena,uv*.33).xy*2.-1.;
vec2 b2=texture2D(nBarro,uv*.28).xy*2.-1.;
vec2 tn=mix(o*1.15*(.4+man)+g*.7,b2*1.2,gBarro)*(1.-gRoca)*cercaF;
vec2 rx=texture2D(nRoca,vP.zy*.09).xy*2.-1.,rz=texture2D(nRoca,vP.xy*.09).xy*2.-1.;
vec3 nw=N0+vec3(tn.x,0.,tn.y)+gRoca*1.3*(vec3(0.,rx.y,rx.x)*gW.x+vec3(rz.x,rz.y,0.)*gW.z);
normal=normalize((viewMatrix*vec4(normalize(nw),0.)).xyz);`);
  };

  const N = 14, L = LADO / N, grupo = new T.Group(), parcelas = [];
  const NIV = [96, 40, 14];
  const malla = (cx, cz, n) => {
    const m = n + 3, pos = new Float32Array(m * m * 3), nor = new Float32Array(m * m * 3), bar = new Float32Array(m * m), idx = [], p = L / n;
    const hs = new Float32Array((m + 2) * (m + 2));
    for (let j = 0; j < m + 2; j++) for (let i = 0; i < m + 2; i++) hs[j * (m + 2) + i] = mundo.altura(cx + (i - 2) * p, cz + (j - 2) * p);
    for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
      const k = j * m + i, ii = Math.min(Math.max(i - 1, 0), n), jj = Math.min(Math.max(j - 1, 0), n), falda = i === 0 || j === 0 || i === m - 1 || j === m - 1;
      const q = (jj + 2) * (m + 2) + ii + 2, x = cx + ii * p, z = cz + jj * p;
      pos[k * 3] = ii * p; pos[k * 3 + 1] = hs[q] - (falda ? p * 1.2 + 1 : 0); pos[k * 3 + 2] = jj * p;
      const a = hs[q - 1] - hs[q + 1], b = hs[q - m - 2] - hs[q + m + 2], w = Math.hypot(a, 2 * p, b);
      nor[k * 3] = a / w; nor[k * 3 + 1] = 2 * p / w; nor[k * 3 + 2] = b / w; bar[k] = mundo.barro(x, z);
      if (i < m - 1 && j < m - 1) idx.push(k, k + m, k + 1, k + 1, k + m, k + m + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(pos, 3)); g.setAttribute("normal", new T.BufferAttribute(nor, 3)); g.setAttribute("barro", new T.BufferAttribute(bar, 1));
    g.setIndex(idx); g.computeBoundingSphere();
    const o = new T.Mesh(g, mat); o.position.set(cx, 0, cz); o.receiveShadow = true; o.castShadow = false; o.matrixAutoUpdate = false; o.updateMatrix(); return o;
  };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) parcelas.push({ x: -LADO / 2 + i * L, z: -LADO / 2 + j * L, n: -1, m: [] });
  return {
    grupo, mat,
    // Crea como mucho una parcela por cuadro para que no dé tirones
    actualizar(px, pz, todo) {
      let hechas = 0;
      const orden = parcelas.map(c => { const dx = Math.max(c.x - px, 0, px - c.x - L), dz = Math.max(c.z - pz, 0, pz - c.z - L); return [Math.hypot(dx, dz), c]; }).sort((a, b) => a[0] - b[0]);
      for (const [d, c] of orden) {
        const q = d < 70 ? 0 : d < 330 ? 1 : 2, n = c.n >= 0 && c.n < q && d < (q === 1 ? 110 : 400) ? c.n : q;
        if (n === c.n) continue;
        if (!c.m[n]) { if (hechas && !todo) continue; c.m[n] = malla(c.x, c.z, NIV[n]); hechas++; }
        if (c.n >= 0) { grupo.remove(c.m[c.n]); if (c.n === 0) { c.m[0].geometry.dispose(); c.m[0] = null; } }
        grupo.add(c.m[n]); c.n = n;
      }
    }
  };
}
