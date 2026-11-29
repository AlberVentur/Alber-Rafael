// Renderiza una foto 3D por opción en public/cartas/<op>.jpg
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const ops = (process.argv[2] || "animales,idiomas,dragon,robot,pizza,seguirme").split(",");
const chromiumOptions = { gl: "swangle" }, browserExecutable = process.env.BROWSER || null;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
fs.mkdirSync("public/cartas", { recursive: true });
for (const op of ops) {
  const inputProps = { op };
  const composition = await selectComposition({ browserExecutable, serveUrl, id: "Carta", chromiumOptions, inputProps });
  await renderStill({ browserExecutable, composition, serveUrl, frame: 0, output: `public/cartas/${op}.jpg`, imageFormat: "jpeg", jpegQuality: 92, chromiumOptions, inputProps, timeoutInMilliseconds: 240000 });
  console.log("carta", op);
}
