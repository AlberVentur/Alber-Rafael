window.renderAt = function (t) {
  reset(t);
  const ey = silbon.userData;
  const bo = lip('b', t), mo = lip('m', t), dO = lip('d', t);
  let bf = 0.7, mf = 0.6, df = 0.1, bLook = saccade(t, 1), mLook = saccade(t, 2), dLook = saccade(t, 3);
  breathe(boy, torso, t, 1.9); breathe(mother, mTorso, t, 1.5); breathe(father, fTorso, t, t > 27 ? 2.6 : 1.3, t > 27 ? 0.03 : 0.018);
  function hammock(boyTalk, momTalk) {
    hamFaces();
    talkHead(head, 'b', t, { x: 0.05, y: 0, z: -0.12 }, 1);
    talkHead(mHead, 'm', t, { x: 0, y: 0, z: 0.45 }, 2);
    // listener looks toward speaker
    if (momTalk) bLook = lerp(bLook, 0.9, 0.7); if (boyTalk) mLook = lerp(mLook, -0.9, 0.7);
    armM.rotation.set(-0.25, 0, -0.15 + 0.03 * nz(t, 4)); armW.rotation.set(-0.35, 0, 0.2);
  }
  if (t < 2.6) {                                     // A: far down the road
    const u = t / 2.6, sz = lerp(-30, -27, u); silbon.position.set(pathX(sz), 0, sz); silbonWalk(t, 4.2);
    if (t > 1.1) ey.eyeMat.emissiveIntensity = 7 * ease((t - 1.1) / 0.5);
    cam(DOOR_X + 0.2, 1.6, DZ - 1.0, pathX(sz) - 1.2, lerp(0.9, 1.3, u), sz, lerp(28, 22, u));
  } else if (t < 5.0) {                              // B: Pedrito whispers
    hammock(true, false); const hp = headPos(head);
    cam(hp.x + 0.03, hp.y + 0.55, hp.z + 0.05, hp.x, hp.y, hp.z, lerp(34, 30, K(2.6, 5, t)), true);
  } else if (t < 8.45) {                             // C: mother hushes him
    hammock(false, true); mf = 0.5;
    cam(HX + 0.02, lerp(1.72, 1.6, K(5, 8.45, t)), 9.75, HX + 0.02, 0.85, 9.72, 40, true);
  } else if (t < 9.4) {                              // D: the lamp goes out
    cam(-1.05, 1.0, 9.75, -0.75, 0.85, 9.15, 40);
  } else if (t < 13.2) {                             // E: the father arrives, drunk and staggering
    const u = K(9.4, 13.0, t), fz = lerp(DZ - 4.2, DZ - 1.4, u), walking = t < 12.9;
    const ph = (t - 9.4) * 5.2 + 0.6 * Math.sin(t * 1.3);
    father.position.set(DOOR_X + 0.16 * Math.sin(t * 1.9) + 0.05 * nz(t, 7), walking ? Math.abs(Math.sin(ph)) * 0.035 : 0, fz);
    father.rotation.set(0.05, 0.2 * Math.sin(t * 1.9 + 0.4), 0.09 * Math.sin(t * 1.9 + 1.2));
    if (walking) legsWalk(fLegs, ph, 0.38 * (1 - u * 0.4)); else legsIdle(fLegs, t, 3);
    father.userData['arm-1'].rotation.set(Math.sin(ph) * 0.35, 0, -0.18 - 0.1 * Math.sin(t * 1.9));
    father.userData['arm-1'].userData.fo.rotation.x = -0.25 - Math.max(0, Math.sin(ph)) * 0.3;
    const g = talkHead(fHead, 'd', t, { x: -0.12, y: 0, z: 0.1 * Math.sin(t * 1.7) }, 3);
    father.userData['arm1'].rotation.set(-1.0 - g.es * 0.9 + Math.sin(t * 2.5) * 0.12, 0, 0.3 + g.es * 0.2); father.userData['arm1'].userData.fo.rotation.x = -0.7 + g.es * 0.3;
    if (t > 12.9) { father.userData['arm-1'].rotation.set(-1.45, 0, 0.1); father.userData['arm-1'].userData.fo.rotation.x = -0.25 - Math.max(0, Math.sin((t - 12.9) * 25)) * 0.35; }  // knocking
    df = -0.1;
    cam(DOOR_X - 0.35, 1.75, DZ - 0.35, father.position.x, 1.8, fz, 36);
  } else if (t < 17.0 || IN(24.6, 27.5, t)) {        // F/I: mother inside by the door
    const a = t < 17 ? 13.2 : 24.6, k = K(a, a + 3.6, t);
    mother.position.set(DOOR_X - 0.15, 0, DZ + 1.15); mother.rotation.y = Math.PI + 0.25; sway(mother, t, 5, 0.015); mf = 1;
    const g = talkHead(mHead, 'm', t, { x: 0.02, y: 0.1, z: 0 }, 5);
    if (t < 17) { gestureArm(armW, Math.max(0.35, g.es), t, 6, 1); armM.rotation.set(-0.5 - g.es * 0.5, 0, -0.25); armM.userData.fo.rotation.x = -0.6; }
    else { armW.rotation.set(-1.05, 0, -0.35); armW.userData.fo.rotation.x = -1.7; armM.rotation.set(-0.95, 0, 0.25); armM.userData.fo.rotation.x = -1.6; }   // hands to her mouth
    mLook = t < 17 ? 0.3 * mLook - 0.4 : 0.15 * mLook;
    moonFill.intensity = 1.6; gapLight.intensity = 0.9;
    const near = t < 17 ? lerp(0.95, 0.75, k) : lerp(0.75, 0.55, k);
    cam(DOOR_X + 0.15, 1.6, DZ + 1.15 - near, DOOR_X - 0.15, 1.58, DZ + 1.15, t < 17 ? 34 : 30);
  } else if (t < 21.8) {                             // G: he laughs at the legend
    const k = K(17, 21.8, t), fz = DZ - 1.4;
    father.position.set(DOOR_X, 0, fz); father.rotation.set(0.04, Math.PI + 0.15, 0.06 * Math.sin(t * 1.6)); sway(father, t, 8, 0.035); legsIdle(fLegs, t, 8);
    const g = talkHead(fHead, 'd', t, { x: -0.25, y: 0, z: 0.08 * Math.sin(t * 1.4) }, 8);
    const laugh = Math.max(0, Math.sin((t - 17) * 9)) * clamp01(g.es * 2) * 0.06;
    fHead.rotation.x -= laugh * 2; father.position.y += laugh * 0.3;
    father.userData['arm1'].rotation.set(-1.7 - g.es * 0.5 + 0.1 * Math.sin(t * 2), 0, 0.25); father.userData['arm1'].userData.fo.rotation.x = -0.5;
    gestureArm(father.userData['arm-1'], g.es, t, 9, -1, { x: -0.1, z: -0.12 });
    df = -0.2; dLook *= 0.4;
    cam(DOOR_X + 0.5, 1.85, fz - lerp(1.7, 1.35, k), DOOR_X, 1.88, fz, 34);
  } else if (t < 24.6) {                             // H: "papá... ya no se escucha"
    hammock(true, false); const hp = headPos(head); bf = 1; bLook = 0.8 * Math.sin(t * 0.7);
    cam(hp.x + 0.03, hp.y + 0.5, hp.z + 0.05, hp.x, hp.y, hp.z, lerp(32, 26, K(21.8, 24.6, t)), true);
  } else if (t < 30.4) {                             // J: something touches his shoulder
    const k = K(27.5, 30.4, t), fz = DZ - 1.9; df = 1;
    father.position.set(DOOR_X, 0, fz); father.rotation.set(0, Math.PI, 0); legsIdle(fLegs, t, 11);
    const freeze = ease(clamp01((t - 28.4) / 0.4));
    talkHead(fHead, 'd', t, { x: 0.05, y: 0.3 * freeze, z: 0 }, 11);
    father.userData['arm1'].rotation.set(-0.3 + 0.2 * freeze, 0, 0.15); father.userData['arm1'].userData.fo.rotation.x = -0.5 + Math.sin(t * 25) * 0.04 * freeze;   // trembling bottle hand
    father.userData['arm-1'].rotation.set(-0.1, 0, -0.15 - 0.05 * Math.sin(t * 22) * freeze);
    dLook = lerp(dLook * 0.3, 0.9, freeze);
    silbon.position.set(DOOR_X + 0.12, 0, fz + 0.95); silbon.rotation.y = Math.PI; silbonWalk(30, 0);
    silbon.userData.arms[0].rotation.set(lerp(0, -1.0, ease(clamp01((t - 27.4) / 1.0))), 0, -0.15); silbon.userData.head.rotation.set(0.35 + 0.05 * Math.sin(t * 1.3), 0.1 * nz(t, 13), 0.15 * ease(clamp01((t - 29) / 1)));
    ey.eyeMat.emissiveIntensity = t > 28.6 ? 9 * ease((t - 28.6) / 0.3) : 0; ey.eyeLight.intensity = t > 28.6 ? 0.2 : 0;
    cam(DOOR_X + 0.3 + Math.sin(t * 11) * 0.003, 1.95, fz - lerp(1.5, 1.15, k), DOOR_X + 0.05, 2.05, fz + 0.4, 40);
  } else {                                           // K: its eyes over his shoulder
    const k = K(30.4, 31.6, t), fz = DZ - 1.9;
    father.position.set(DOOR_X, 0, fz); father.rotation.set(0, Math.PI, 0); fHead.rotation.set(0.05, 0.3, 0); df = 1;
    silbon.position.set(DOOR_X + 0.12, 0, fz + 0.95); silbon.rotation.y = Math.PI; silbonWalk(30, 0);
    silbon.userData.arms[0].rotation.set(-1.0, 0, -0.15); silbon.userData.head.rotation.set(0.35, 0, 0.15 + 0.1 * k); ey.eyeMat.emissiveIntensity = 10; ey.eyeLight.intensity = 0.15;
    cam(DOOR_X + 0.15, 2.3, fz + lerp(0.05, 0.25, k), DOOR_X + 0.12, 2.38, fz + 0.95, lerp(34, 24, k));
  }
  drawFace(bo, blink(t), bf + clamp01(envAt('b', t)) * 0.2, bLook);
  momFace.draw(mo, blink(t, 0.4), mf + clamp01(envAt('m', t)) * 0.3, mLook);
  dadFace.draw(dO, blink(t, 0.8), df + clamp01(envAt('d', t)) * 0.2, dLook);
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/jpeg', 0.94);
};
