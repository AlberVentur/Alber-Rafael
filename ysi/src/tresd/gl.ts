/** Motor 3D de dibujo: mallas propias en WebGL con la pintura de la prueba de Blender (tela, sombra morada, luz de borde y contorno). Ejes: x derecha, y abajo, z hacia la cámara. */
export type V3 = [number, number, number];
export type Malla = {n: number; pos: Float32Array; nor: Float32Array; uv: Float32Array; fr: Float32Array; idx: Uint32Array; /** Malla sin cara trasera. */ abierta?: boolean; vao?: WebGLVertexArrayObject; bufs?: WebGLBuffer[]};
/** Matriz 3x3 por filas + traslación. */
export type Mat = {r: number[]; t: V3};
export type Tinte = {c: string; s: string; l: string; tela?: number; borde?: number; brillo?: number};
export const ID: Mat = {r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0]};
export const mul = (a: Mat, b: Mat): Mat => { const r: number[] = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(a.r[i * 3] * b.r[j] + a.r[i * 3 + 1] * b.r[j + 3] + a.r[i * 3 + 2] * b.r[j + 6]); return {r, t: ap(a, b.t)}; };
export const ap = (m: Mat, p: V3): V3 => [0, 1, 2].map((i) => m.r[i * 3] * p[0] + m.r[i * 3 + 1] * p[1] + m.r[i * 3 + 2] * p[2] + m.t[i]) as V3;
export const mov = (x: number, y: number, z = 0): Mat => ({r: ID.r, t: [x, y, z]});
export const esc = (k: number): Mat => ({r: [k, 0, 0, 0, k, 0, 0, 0, k], t: [0, 0, 0]});
const g = Math.PI / 180;
export const rz = (a: number): Mat => { const c = Math.cos(a * g), s = Math.sin(a * g); return {r: [c, -s, 0, s, c, 0, 0, 0, 1], t: [0, 0, 0]}; };
export const ry = (a: number): Mat => { const c = Math.cos(a * g), s = Math.sin(a * g); return {r: [c, 0, s, 0, 1, 0, -s, 0, c], t: [0, 0, 0]}; };
export const rx = (a: number): Mat => { const c = Math.cos(a * g), s = Math.sin(a * g); return {r: [1, 0, 0, 0, c, s, 0, -s, c], t: [0, 0, 0]}; };
const lin = (h: string) => [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 uv; layout(location=3) in vec3 fr;
uniform mat3 R; uniform vec3 T; uniform vec4 ojo; uniform float linea,corteV; out vec3 vn; out vec2 vuv; out vec3 vf;
void main(){ mat3 M=R; vec3 q=M*p+T; vec3 m=normalize(M*n); q+=m*linea; if(linea>0.) q.z-=linea*(corteV>0.?2.:.3); vn=m; vuv=uv; vf=fr; gl_Position=vec4((q.x-ojo.x)*ojo.z*2.-1., 1.-(q.y-ojo.y)*ojo.w*2., -q.z/1500., 1.); }`;
const FS = `#version 300 es
precision highp float; in vec3 vn; in vec2 vuv; in vec3 vf; uniform vec3 C,S,L; uniform float corte,linea,tela,borde,brillo,hayTex; uniform sampler2D ruido,tex; out vec4 o;
void main(){ if(linea>0.){ if(vn.z>corte) discard; o=vec4(.106,.051,.259,1.); return; }
 vec3 n=normalize(vn); float d=dot(n,vec3(-.6206,-.6406,.4504)); vec3 c=C,s=S,l=L; float plano=0.;
 if(hayTex>.5 && vf.z>0.){ vec4 t=texture(tex,vf.xy); if(t.a>.004){ vec3 k=pow(t.rgb,vec3(2.2)); c=mix(c,k,t.a); s=mix(s,k*vec3(.42,.36,.56),t.a); l=mix(l,min(k*1.12+.01,1.),t.a); plano=t.a; } }
 float lu=texture(ruido,vuv*.11).r-.5; float k=clamp((d+lu*.30+1.)*.5,0.,1.); vec3 a=mix(s,c,.45);
 vec3 q=k<.36?mix(s,a,k/.36):k<.5?mix(a,c,(k-.36)/.14):k<.8?c:mix(c,l,(k-.8)/.2);
 q*=1.+tela*(texture(ruido,vuv*1.7).g-.5)*2.; q*=1.+lu*.10;
 float f=1.-pow(abs(n.z),.44); q=mix(q,vec3(1.,.896,.624),clamp(f*smoothstep(.15,.9,d)*borde,0.,1.));
 float e=pow(max(0.,dot(n,normalize(vec3(-.40,-.52,.75)))),40.); q+=e*brillo;
 o=vec4(pow(clamp(q,0.,1.),vec3(1./2.2)),1.); }`;
class Motor {
  cv = document.createElement('canvas'); gl: WebGL2RenderingContext; u: Record<string, WebGLUniformLocation | null> = {}; tex: WebGLTexture; din: WebGLBuffer[] = []; dvao: WebGLVertexArrayObject;
  constructor() {
    const gl = this.cv.getContext('webgl2', {antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true}); if (!gl) throw new Error('Sin WebGL2'); this.gl = gl;
    const pr = gl.createProgram()!; for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) { const sh = gl.createShader(t)!; gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? ''); gl.attachShader(pr, sh); }
    gl.linkProgram(pr); gl.useProgram(pr); for (const k of ['R', 'T', 'ojo', 'linea', 'corte', 'corteV', 'C', 'S', 'L', 'tela', 'borde', 'brillo', 'hayTex', 'ruido', 'tex']) this.u[k] = gl.getUniformLocation(pr, k);
    gl.uniform1i(this.u.ruido, 0); gl.uniform1i(this.u.tex, 1); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    // ruido repetible: r = manchas suaves, g = trama de tela
    const N = 256, d = new Uint8Array(N * N * 4); let se = 7; const al = () => (se = (se * 16807) % 2147483647) / 2147483647; const capa = (m: number) => { const v = Array.from({length: m * m}, al); return (x: number, y: number) => { const a = (x / N) * m, b = (y / N) * m, i = Math.floor(a), j = Math.floor(b), h = (t: number) => t * t * (3 - 2 * t), u = h(a - i), w = h(b - j), q = (p: number, r: number) => v[(r % m) * m + (p % m)]; return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - w) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * w; }; };
    const A = [capa(4), capa(9), capa(19), capa(90), capa(128)]; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; d[i] = 255 * (0.55 * A[0](x, y) + 0.3 * A[1](x, y) + 0.15 * A[2](x, y)); d[i + 1] = 255 * (0.5 * A[3](x, y) + 0.5 * A[4](x, y)); d[i + 3] = 255; }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    this.tex = gl.createTexture()!; gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tex); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    this.dvao = gl.createVertexArray()!; this.din = Array.from({length: 5}, () => gl.createBuffer()!);
  }
  empieza(w: number, h: number, x: number, y: number, an: number, al: number) { const gl = this.gl; if (this.cv.width < w || this.cv.height < h) { this.cv.width = Math.max(this.cv.width, w); this.cv.height = Math.max(this.cv.height, h); } gl.viewport(0, this.cv.height - h, w, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform4f(this.u.ojo, x, y, 1 / an, 1 / al); }
  textura(c: HTMLCanvasElement) { const gl = this.gl; gl.activeTexture(gl.TEXTURE1); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); }
  private sube(m: Malla, vao: WebGLVertexArrayObject, b: WebGLBuffer[], uso: number) { const gl = this.gl; gl.bindVertexArray(vao); [m.pos, m.nor, m.uv, m.fr].forEach((a, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, b[i]); gl.bufferData(gl.ARRAY_BUFFER, a, uso); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, i === 2 ? 2 : 3, gl.FLOAT, false, 0, 0); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b[4]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.idx, uso); }
  /** linea: grosor del contorno (0 = sin contorno). fija: la malla no cambia y se guarda en memoria. */
  pinta(m: Malla, t: Tinte, {en = ID, linea = 5, tex = false, fija = false}: {en?: Mat; linea?: number; tex?: boolean; fija?: boolean} = {}) {
    const gl = this.gl, u = this.u; if (fija) { if (!m.vao) { m.vao = gl.createVertexArray()!; m.bufs = Array.from({length: 5}, () => gl.createBuffer()!); this.sube(m, m.vao, m.bufs, gl.STATIC_DRAW); } gl.bindVertexArray(m.vao); } else this.sube(m, this.dvao, this.din, gl.DYNAMIC_DRAW);
    gl.uniformMatrix3fv(u.R, true, en.r); gl.uniform3fv(u.T, en.t); gl.uniform3fv(u.C, lin(t.c)); gl.uniform3fv(u.S, lin(t.s)); gl.uniform3fv(u.L, lin(t.l)); gl.uniform1f(u.tela, t.tela ?? 0); gl.uniform1f(u.borde, t.borde ?? 0.35); gl.uniform1f(u.brillo, t.brillo ?? 0); gl.uniform1f(u.hayTex, tex ? 1 : 0);
    gl.uniform1f(u.linea, 0); gl.drawElements(gl.TRIANGLES, m.idx.length, gl.UNSIGNED_INT, 0); if (linea) { gl.uniform1f(u.linea, linea); gl.uniform1f(u.corte, m.abierta ? 0.5 : 0.02); gl.uniform1f(u.corteV, m.abierta ? 0.5 : 0); gl.drawElements(gl.TRIANGLES, m.idx.length, gl.UNSIGNED_INT, 0); }
  }
}
let uno: Motor | null = null; export const motor = () => (uno ??= new Motor());
