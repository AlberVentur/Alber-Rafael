// Foto 3D de una opción de «¿Qué prefieres?» (prop «op»), con la cadena de post de la skill.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, getInputProps } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { Escena, Op } from "./world";
import { Escena2, Op2 } from "./world2";
const OPS2 = ["invisible", "volar", "respirar", "teletransporte", "brocoli", "pizzavida", "helado", "playa", "montana", "cactus", "espacio", "fondomar", "unicornio", "dinosaurio", "calcetines", "suscribirte", "videojuego", "bateria", "perrohabla", "gatovuela", "jabon", "gigante", "hormiga", "castillo", "nave", "gusanos", "futbol", "cantante", "sintareas", "vacaciones", "pescado", "pinguino", "mono", "dulces", "hamburguesas", "aguahelada", "varita", "alfombra", "casaarbol", "casaagua", "cebolla", "dia", "noche", "tobogan", "piscinacuarto", "espaguetis", "cochevolador", "barcopirata", "pasado", "futuro", "mostaza", "rapido", "fuerte", "parque", "zoo", "lodo", "isla", "ciudadgigante", "tiburon", "aguila", "arena", "laser", "congelar", "helicoptero", "montanarusa", "tomate", "chocolate", "pizzatodo", "chefrobot", "nevera", "lecheagria", "peces", "pajaros", "tortugagigante", "conejogigante", "zorrillo", "maestro", "director", "recreo", "salirtemprano", "tareasfinde", "hada", "genio", "nubes", "volcan", "sapo", "mundial", "olimpiadas", "patinescohete", "resortes", "legos", "marte", "luna", "alien", "perrorobot", "cucarachas", "navidad", "cumpleanos", "muneconieve", "bolasnieve", "carbon", "alas", "sirena", "plantas", "clima", "pastelsardinas", "juguetes", "cuartodulces", "camaelastica", "cine", "arana", "campamento", "hotel", "globo", "submarino", "vacatareas", "elefante", "jirafa", "pulpo", "loro", "serpiente", "dron", "gafasvr", "patinetavoladora", "mochilacohete", "sininternet", "vampiro", "lobo", "casaembrujada", "barcofantasma", "babas", "pirata", "crucero", "tesoro", "islasecreta", "algas", "tocarbateria", "guitarra", "estadio", "baile", "mismacancion", "restaurante", "heladeria", "palillos", "manos", "calcetinfrito", "vaca", "caballo", "sandias", "huevosoro", "cerdos", "bombero", "doctor", "chef", "piloto", "banos", "verano", "invierno", "delfines", "surf", "mayonesa", "trexbebe", "pterodactilo", "epocadinos", "fosiles", "huevopodrido", "esquiar", "patinar", "trineo", "motonieve", "poste", "mariposa", "mariquita", "abeja", "saltamontes", "hormiguero"];
import { InkPass, noInkFallback } from "../zanzibar/ink";
import { LensBlur } from "../zanzibar/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "../zanzibar/grade";

export const CW3 = 1290, CH3 = 840;
const fwd = new THREE.Vector3();
const Inner: React.FC<{ op: Op | Op2 }> = ({ op }) => {
  const { camera, scene, gl, size } = useThree();
  const world = useMemo(() => (OPS2.includes(op) ? new Escena2(op as Op2) : new Escena(op as Op)), [op]);
  const fx = useMemo(() => {
    const bloom = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
    return { ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom, tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day) };
  }, [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const composer = useMemo(() => { const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType }); c.addPass(new RenderPass(scene, camera)); c.addPass(fx.ink); c.addPass(new EffectPass(camera, fx.lens.pre)); c.addPass(new EffectPass(camera, fx.lens.main)); c.addPass(new EffectPass(camera, fx.bloom, fx.tone, fx.grade)); return c; }, [gl, scene, camera, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size.width, size.height]);
  useFrame(() => { composer.render(); }, 1);
  const cam = camera as THREE.PerspectiveCamera;
  const target = world.update(cam, scene); noInkFallback(world.root);
  cam.getWorldDirection(fwd); fx.lens.focus = Math.max(0.3, target.clone().sub(cam.position).dot(fwd)); fx.lens.cInf = 9;
  gradeFor(fx.grade, "day");
  return <primitive object={world.root} dispose={null} />;
};
export const CartaFoto: React.FC = () => {
  const op = ((getInputProps() as { op?: string }).op ?? "animales") as Op | Op2;
  return (
    <AbsoluteFill style={{ background: "#9fd0f4" }}>
      <ThreeCanvas width={CW3} height={CH3} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 36, near: 0.1, far: 1000 }}><Inner op={op} /></ThreeCanvas>
    </AbsoluteFill>
  );
};
