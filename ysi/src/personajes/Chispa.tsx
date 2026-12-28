import React, {useLayoutEffect, useRef} from 'react';
import {dibujaChispa, PoseC} from '../tresd/chispa';
const K = 1; 
/** Chispa en escena: (x,y) es el suelo bajo su cuerpo. dir=-1 lo voltea hacia la izquierda. */
export const Chispa: React.FC<PoseC & {t: number; x?: number; y?: number; s?: number; dir?: 1 | -1; r?: number; sombra?: boolean; children?: React.ReactNode}> = ({t, x = 0, y = 0, s = 0.6, dir = 1, r = 0, sombra = true, children, ...p}) => {
  const lz = useRef<HTMLCanvasElement>(null), caja = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    const cv = lz.current!, m = caja.current!.getCTM()!, es = Math.hypot(m.a, m.b) * K, inv = m.inverse(), q = [[0, 0], [1920, 0], [0, 1080], [1920, 1080]].map(([a, b]) => [inv.a * a + inv.c * b + inv.e, inv.b * a + inv.d * b + inv.f]), al = p.alas !== undefined;
    const x0 = Math.max(al ? -440 : -330, Math.min(...q.map((v) => v[0])) - 4), x1 = Math.min(al ? 440 : 330, Math.max(...q.map((v) => v[0])) + 4), y0 = Math.max(al ? -640 : -540, Math.min(...q.map((v) => v[1])) - 4), y1 = Math.min(150, Math.max(...q.map((v) => v[1])) + 4), fo = cv.parentElement as unknown as SVGForeignObjectElement, ok = x1 > x0 && y1 > y0 && es > 0.001;
    fo.style.display = ok ? '' : 'none'; if (!ok) return; for (const [k, v] of [['x', x0], ['y', y0], ['width', x1 - x0], ['height', y1 - y0]] as const) fo.setAttribute(k, `${v}`); cv.style.width = `${x1 - x0}px`; cv.style.height = `${y1 - y0}px`; dibujaChispa(p, t, cv, [x0, y0, x1 - x0, y1 - y0], es);
  });
  return <g ref={caja} transform={`translate(${x} ${y}) rotate(${r}) scale(${s * dir} ${s})`}>{sombra && <ellipse cx={-4} cy={2} rx={190} ry={30} fill="url(#sombraPiso)" />}<foreignObject width={10} height={10}><canvas ref={lz} style={{display: 'block'}} /></foreignObject>{children}</g>;
};
