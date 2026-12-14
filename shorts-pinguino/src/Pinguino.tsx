// «Pingüinito contra mil piratas»: Short vertical 1080x1920, 39.5 s, sin subtítulos. La voz (ElevenLabs) se monta después con ffmpeg.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "../zanzibar/ink";
import { LensBlur } from "../zanzibar/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "../zanzibar/grade";
import { Mundo, T, FPS, camAt } from "./mundo";
export { TOTAL } from "./mundo";

const fwd = new THREE.Vector3();
const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const { camera, scene, gl, size } = useThree();
  const world = useMemo(() => new Mundo(), []);
  const fx = useMemo(() => {
    const bloom = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.45, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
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
  cam.getWorldDirection(fwd);
  const wide = camAt(f / FPS).wide;
  fx.lens.focus = Math.max(0.3, target.clone().sub(cam.position).dot(fwd)); fx.lens.cInf = wide ? 0 : 7;
  gradeFor(fx.grade, "day");
  return <primitive object={world.root} dispose={null} />;
};

const FONT = "Luckiest Guy, Arial Black, sans-serif";
const cl = (x: number) => Math.max(0, Math.min(1, x));
const back = (x: number) => { const u = cl(x), c = 1.7; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
const Big: React.FC<{ t: number; t0: number; t1: number; txt: string; top: number; color: string; size: number }> = ({ t, t0, t1, txt, top, color, size }) => {
  if (t < t0 || t > t1) return null;
  const s = back((t - t0) / 0.3), o = 1 - cl((t - (t1 - 0.15)) / 0.15);
  return <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", transform: `scale(${s})`, opacity: o, fontFamily: FONT, fontSize: size, color, WebkitTextStroke: "12px #1a0f1c", paintOrder: "stroke fill", textShadow: "0 9px 0 #1a0f1c", lineHeight: 1 }}>{txt}</div>;
};

export const PinguinoShort: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const [h] = useState(() => delayRender("fuentes"));
  useEffect(() => { const ff = new FontFace("Luckiest Guy", `url(${staticFile("fonts/luckiest.woff2")})`); ff.load().then((l) => { (document.fonts as unknown as { add: (x: FontFace) => void }).add(l); continueRender(h); }).catch(() => continueRender(h)); }, [h]);
  return (
    <AbsoluteFill style={{ background: "#a8d2f4" }}>
      <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 42, near: 0.05, far: 1200 }}><Inner /></ThreeCanvas>
      <Big t={t} t0={T.horas} t1={T.manana} txt="24 HORAS" top={300} color="#ffd23a" size={150} />
      <Big t={t} t0={T.ejercito + 0.1} t1={T.tres} txt="300" top={300} color="#4cff3a" size={190} />
      <Big t={t} t0={T.comenta} t1={99} txt="¡COMENTA!" top={300} color="#ffd23a" size={150} />
    </AbsoluteFill>
  );
};
