// «Vivo en un pueblo sobre una tortuga gigante»: Short vertical 1080x1920, 10 s, estilo de bloques propio, con la cadena de post de la skill (tinta → desenfoque → bloom →
// mapeo NEUTRAL → corrección de color). La voz se añade después con ffmpeg.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World } from "./world";
import { InkPass, noInkFallback } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./grade";
import { smooth, RED } from "./story";
import { PALABRAS } from "./palabras";

const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const { camera, scene, gl, size } = useThree();
  const world = useMemo(() => new World(), []);
  const fx = useMemo(() => {
    const bloom = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 0.95, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
    const mip = bloom.mipmapBlurPass, setSize = mip.setSize.bind(mip); mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
    return { ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom, tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day) };
  }, [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera)); c.addPass(fx.ink); c.addPass(new EffectPass(camera, fx.lens.pre)); c.addPass(new EffectPass(camera, fx.lens.main)); c.addPass(new EffectPass(camera, fx.bloom, fx.tone, fx.grade));
    return c;
  }, [gl, scene, camera, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size.width, size.height]);
  useFrame(() => { composer.render(); }, 1);
  const cam = camera as THREE.PerspectiveCamera;
  const target = world.update(f, cam, scene);
  noInkFallback(world.root);
  cam.getWorldDirection(fwd); fpt.copy(target);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = 5;
  gradeFor(fx.grade, "day");
  return <primitive object={world.root} dispose={null} />;
};

/** subtítulos de una palabra, grandes y al centro, con «pop»; palabras clave en rojo (como la referencia) */
const Subs: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  let k = -1; for (let i = 0; i < PALABRAS.length; i++) if (t >= PALABRAS[i].t0 - 0.02) k = i;
  if (k < 0) return null;
  const w = PALABRAS[k], next = PALABRAS[k + 1], end = next ? Math.min(next.t0, w.t1 + 0.6) : w.t1 + 0.5;
  if (t > end) return null;
  const word = w.w.replace(/[.,!?¿¡]/g, ""), red = RED.has(word.toLowerCase()), pop = smooth((t - w.t0) / 0.08);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <g transform={`translate(540,1180) scale(${0.82 + 0.18 * pop})`}>
          <text y={8} textAnchor="middle" fontFamily="Arial Rounded MT Bold, Arial, sans-serif" fontWeight="bold" fontSize={108} fill="#000000" opacity={0.35}>{word.toLowerCase()}</text>
          <text textAnchor="middle" fontFamily="Arial Rounded MT Bold, Arial, sans-serif" fontWeight="bold" fontSize={108} fill={red ? "#ff2a2a" : "#ffffff"} stroke="#000000" strokeWidth={14} paintOrder="stroke">{word.toLowerCase()}</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const TortugaShort: React.FC = () => {
  void Subs;
  return (
    <AbsoluteFill style={{ background: "#7cc0f4" }}>
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.1, far: 3000 }}>
          <Inner />
        </ThreeCanvas>
      </AbsoluteFill>
      {/* sin subtítulos (pedido del usuario) */}
    </AbsoluteFill>
  );
};
