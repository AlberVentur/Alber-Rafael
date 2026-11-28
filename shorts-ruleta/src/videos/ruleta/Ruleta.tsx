// «Elige un número»: Short vertical 1080x1920, 30 s, con la cadena de post de la skill (tinta → desenfoque → bloom →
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
import { dofAt, smooth, WIN, SPIN } from "./story";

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
  const d = dofAt(f); cam.getWorldDirection(fwd); fpt.set(...d.focus);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = d.cInf; void target;
  gradeFor(fx.grade, "day");
  return <primitive object={world.root} dispose={null} />;
};

const T: React.FC<{ y: number; size: number; fill: string; children: React.ReactNode; sw?: number }> = ({ y, size, fill, children, sw = 10 }) => (
  <text x={540} y={y} textAnchor="middle" fontFamily="Arial Rounded MT Bold, Arial, sans-serif" fontWeight="bold" fontSize={size} fill={fill} stroke="#241726" strokeWidth={sw} paintOrder="stroke">{children}</text>
);
const Overlay: React.FC<{ f: number }> = ({ f }) => {
  const a1 = smooth(f / 8) * (1 - smooth((f - 200) / 10));
  const w0 = SPIN.b + 6, pop = smooth((f - w0) / 8), a2 = pop * (1 - smooth((f - 726) / 10));
  const a3 = smooth((f - 734) / 8), press = f >= 818 && f < 826 ? 0.94 : 1, pressed = f >= 822;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <g opacity={a1}><T y={260} size={104} fill="#ffe14a">ELIGE UN NÚMERO</T><T y={350} size={64} fill="#ffffff" sw={8}>del 1 al 10</T></g>
        <g opacity={a2} transform={`translate(0,${(1 - pop) * 40})`}>
          <T y={1440} size={110} fill="#ffe14a" sw={12}>¡SALIÓ EL {WIN}!</T>
          <T y={1560} size={70} fill="#ffffff" sw={9}>¿Elegiste el {WIN}?</T><T y={1650} size={70} fill="#ffffff" sw={9}>¡Coméntalo! 💬</T>
        </g>
        <g opacity={a3}>
          <T y={1420} size={70} fill="#ffffff" sw={9}>¿Quieres más videos así?</T>
          <g transform={`translate(540,1560) scale(${(0.7 + 0.3 * a3) * press})`}>
            <rect x={-280} y={-80} width={560} height={160} rx={80} fill={pressed ? "#8a8a8a" : "#e8323a"} stroke="#241726" strokeWidth={10} />
            <text y={24} textAnchor="middle" fontFamily="Arial Rounded MT Bold, Arial, sans-serif" fontWeight="bold" fontSize={72} fill="#ffffff">{pressed ? "SIGUIENDO ✓" : "¡SÍGUEME!"}</text>
          </g>
          {f >= 802 && f < 826 && (<g transform={`translate(${700 - (f - 802) * 5},${1690 - (f - 802) * 4})`}><path d="M0,0 L0,70 L18,54 L32,84 L44,78 L30,48 L54,48 Z" fill="#ffffff" stroke="#241726" strokeWidth={6} strokeLinejoin="round" /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const RuletaShort: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#2a1a3a" }}>
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.1, far: 200 }}>
          <Inner />
        </ThreeCanvas>
      </AbsoluteFill>
      <Overlay f={f} />
    </AbsoluteFill>
  );
};
