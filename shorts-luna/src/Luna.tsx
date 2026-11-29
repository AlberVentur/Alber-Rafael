// «Vivo en un pueblo donde la luna baja a dormir en la plaza»: Short vertical 1080x1920, 40 s, estilo de bloques propio, con la cadena de post de la skill (tinta → desenfoque → bloom →
// mapeo NEUTRAL → corrección de color). La voz se añade después con ffmpeg.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World } from "./world";
import { InkPass, noInkFallback } from "../tortuga/ink";
import { LensBlur } from "../tortuga/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "../tortuga/grade";
import { smooth } from "./story";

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

/** cierre: «¡COMENTA!» y «¡SÍGUEME!» (botones genéricos, sin logos) */
const CTA: React.FC<{ f: number }> = ({ f }) => {
  const a = smooth((f - 1128) / 8), b = smooth((f - 1150) / 8), press = f >= 1180 && f < 1188 ? 0.94 : 1, pressed = f >= 1184;
  if (f < 1128) return null;
  const btn = (y: number, op: number, label: string, col: string, s = 1) => (
    <g opacity={op} transform={`translate(540,${y}) scale(${(0.7 + 0.3 * op) * s})`}>
      <rect x={-270} y={-75} width={540} height={150} rx={75} fill={col} stroke="#141018" strokeWidth={10} />
      <text y={24} textAnchor="middle" fontFamily="Arial Rounded MT Bold, Arial, sans-serif" fontWeight="bold" fontSize={66} fill="#ffffff">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        {btn(1430, a, "¡COMENTA! 💬", "#3f6fd8")}
        {btn(1610, b, pressed ? "SIGUIENDO ✓" : "¡SÍGUEME!", pressed ? "#8a8a8a" : "#e8323a", press)}
        {f >= 1166 && f < 1188 && (<g transform={`translate(${700 - (f - 1166) * 5},${1740 - (f - 1166) * 4})`}><path d="M0,0 L0,70 L18,54 L32,84 L44,78 L30,48 L54,48 Z" fill="#ffffff" stroke="#141018" strokeWidth={6} strokeLinejoin="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};

export const LunaShort: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#141c4a" }}>
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.1, far: 2500 }}>
          <Inner />
        </ThreeCanvas>
      </AbsoluteFill>
      <CTA f={f} />
    </AbsoluteFill>
  );
};
