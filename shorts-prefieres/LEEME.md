# «¿Qué prefieres?» (3 rondas)
Vertical 1080x1920 · 30 s · voz Edge TTS es-ES-AlvaroNeural · formato de pantalla dividida inspirado en el video de referencia
del usuario (medido: 37 s, 3 rondas, cámara fija, saturación 0,75), con opciones e imágenes propias.
- Ronda 1: hablar con los animales (38 %) / hablar todos los idiomas (62 %)
- Ronda 2: un dragón de mascota (57 %) / un robot que haga tus tareas (43 %)
- Ronda final: comer una pizza de calcetines sucios (1 %) / seguirme ahora mismo (99 %) → «¡SÍGUEME!»
- `cartas/`: las 6 imágenes, renderizadas en 3D con el motor de la skill (`src/cartas/`, `node src/cartas.mjs`).
- `src/prefieres/`: composición (`Prefieres.tsx`), tiempos de la voz (`voz.ts`).
- Tipografía: Luckiest Guy (licencia Apache-2.0, paquete npm @fontsource/luckiest-guy).

## Videos 1-3 (ronda final contra «Suscribirte al canal»)
- `prefieres_1_superpoderes.mp4`: invisible/volar · respirar bajo el agua/teletransportarte · gelatina de brócoli (1 %)/suscribirte (99 %)
- `prefieres_2_vida_diaria.mp4`: pizza/helado toda la vida · playa/montaña · cama de cactus (1 %)/suscribirte (99 %)
- `prefieres_3_aventura.mp4`: espacio/fondo del mar · unicornio/dinosaurio · calcetines mojados un año (1 %)/suscribirte (99 %)
- Composición: `src/prefieres2/Prefieres2.tsx` (prop `v` = A/B/C); escenas: `src/cartas/world2.ts`; voces: `voz_videos/`.
- `prefieres_4_tecnologia_mascotas.mp4`: videojuego/teléfono infinito · perro que habla/gato que vuela · sándwich de jabón (1 %)/suscribirte (99 %)
- `prefieres_5_mundo_raro.mp4`: gigante/hormiga · castillo/nave espacial · gusanos en el desayuno (1 %)/suscribirte (99 %)
- `prefieres_6_fama_escuela.mp4`: futbolista/cantante · sin tareas/vacaciones x2 · oler a pescado una semana (1 %)/suscribirte (99 %)
- `prefieres_7_mascotas_comida.mp4`: pingüino/mono · solo dulces/solo hamburguesas · agua helada todo un año (1 %)/suscribirte (99 %)
- `prefieres_8_magia_casas.mp4`: varita mágica/alfombra voladora · casa en el árbol/casa bajo el agua · helado de cebolla (1 %)/suscribirte (99 %)
- `prefieres_9_dia_noche.mp4`: siempre de día/siempre de noche · tobogán gigante/piscina en tu cuarto · bañera de espaguetis fríos (1 %)/suscribirte (99 %)
- `prefieres_10_viajes.mp4`: coche volador/barco pirata · viajar al pasado/al futuro · lavarte los dientes con mostaza (1 %)/suscribirte (99 %)
- `prefieres_11_superfuerza.mp4`: el más rápido/el más fuerte · parque de diversiones/zoológico en casa · pastel de lodo (1 %)/suscribirte (99 %)
- `prefieres_12_naturaleza_aventura.mp4`: isla desierta/ciudad gigante · montar un tiburón/un águila gigante · sándwich de arena (1 %)/suscribirte (99 %)
- `prefieres_13_superpoderes2.mp4`: láser en los ojos/congelar todo · helicóptero/montaña rusa en casa · ducharte con jugo de tomate (1 %)/suscribirte (99 %)

## Videos 14–17
- 14 Comida 2: chocolate vs pizza · chef robot vs nevera infinita · leche agria vs SUSCRIBIRTE
- 15 Animales 2: peces vs pájaros · tortuga gigante vs conejo gigante · dormir con zorrillo vs SUSCRIBIRTE
- 16 Escuela: maestro vs director · recreo 3 h vs salir a las 10 · tareas fines de semana vs SUSCRIBIRTE
- 17 Fantasía 2: hada vs genio · vivir en las nubes vs volcán · besar un sapo vs SUSCRIBIRTE

## Videos 18–20
- 18 Deportes: Mundial vs Olimpiadas · patines con cohete vs zapatillas con resortes · caminar descalzo sobre legos vs SUSCRIBIRTE
- 19 Espacio: Marte vs Luna · amigo extraterrestre vs perro robot · sopa de cucarachas vs SUSCRIBIRTE
- 20 Navidad: Navidad todos los días vs cumpleaños todos los días · muñeco de nieve gigante vs guerra de bolas de nieve · carbón de regalo vs SUSCRIBIRTE

## Videos 21–24
- 21 Poderes 3: alas vs cola de sirena · hablar con plantas vs controlar el clima · pastel de sardinas vs SUSCRIBIRTE
- 22 Casa: cuarto de juguetes vs cuarto de dulces · cama elástica vs cine en casa · araña gigante en tu cuarto vs SUSCRIBIRTE
- 23 Vacaciones: campamento vs hotel de lujo · globo vs submarino · vacaciones haciendo tareas vs SUSCRIBIRTE
- 24 Animales 3: elefante vs jirafa · pulpo vs loro que habla · dormir con una serpiente vs SUSCRIBIRTE

## Videos 25–27
- 25 Tecnología: dron vs gafas de realidad virtual · patineta voladora vs mochila cohete · un año sin internet vs SUSCRIBIRTE
- 26 Halloween: vampiro vs hombre lobo · casa embrujada vs barco fantasma · bañera de babas vs SUSCRIBIRTE
- 27 Piratas: pirata vs capitán de crucero · tesoro vs isla secreta · algas con kétchup vs SUSCRIBIRTE

## Videos 28–31
- 28 Música: batería vs guitarra · cantar en un estadio vs bailar en la tele · la misma canción para siempre vs SUSCRIBIRTE
- 29 Restaurante: restaurante propio vs heladería propia · palillos vs con las manos · calcetín frito vs SUSCRIBIRTE
- 30 Granja: vaca vs caballo · sandías gigantes vs gallina de huevos de oro · limpiar el corral de los cerdos vs SUSCRIBIRTE
- 31 Profesiones: bombero vs doctor · chef vs piloto de avión · limpiar baños todo el día vs SUSCRIBIRTE

## Videos 32–33
- 32 Verano vs invierno: siempre verano vs siempre invierno · delfines vs surf · mayonesa como protector solar vs SUSCRIBIRTE
- 33 Dinosaurios: T-rex bebé vs pterodáctilo · vivir con dinosaurios vs fósiles gigantes · huevo de dino podrido vs SUSCRIBIRTE

## Videos 34–35
- 34 Nieve: esquiar vs patinar sobre hielo · trineo con perros vs moto de nieve · lamer un poste congelado vs SUSCRIBIRTE
- 35 Bichos: mariposa gigante vs mariquita gigante · volar como abeja vs saltar como saltamontes · dormir en un hormiguero vs SUSCRIBIRTE
