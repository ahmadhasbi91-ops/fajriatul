import * as THREE from 'three';
import { CharacterMood, CharacterPose } from '../types/mpi';

export interface StylizedCharacter {
  group: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftBrow: THREE.Mesh;
  rightBrow: THREE.Mesh;
  mouth: THREE.Mesh;
  leftEye: THREE.Mesh;
  rightEye: THREE.Mesh;
  setMood: (mood: CharacterMood) => void;
  setPose: (pose: CharacterPose) => void;
  update: (elapsed: number, delta: number) => void;
}

export interface CharacterPalette {
  skin: number;
  shirt: number;
  pants: number;
  hair: number;
  capColor?: number;
  accent: number;
  hasGlasses?: boolean;
  hasBackpack?: boolean;
  scale?: number;
}

export function buildStylizedCharacter(
  palette: CharacterPalette,
  shadowTexture: THREE.Texture,
): StylizedCharacter {
  const root = new THREE.Group();
  const baseScale = palette.scale ?? 1;
  root.scale.setScalar(baseScale);

  const skinMat = new THREE.MeshStandardMaterial({ color: palette.skin, roughness: 0.65, metalness: 0.02 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: palette.shirt, roughness: 0.78, metalness: 0.04 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: palette.pants, roughness: 0.85, metalness: 0.02 });
  const hairMat = new THREE.MeshStandardMaterial({ color: palette.hair, roughness: 0.7, metalness: 0.05 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.12 });
  const accentMat = new THREE.MeshStandardMaterial({ color: palette.accent, roughness: 0.42, metalness: 0.15 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.1 });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.0 });

  // Soft contact shadow grounded at y=0.015
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.15, 1.15),
    new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false, opacity: 0.5 }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.015;
  root.add(shadowPlane);

  // Body container so bobbing moves whole character except contact shadow
  const bodyRoot = new THREE.Group();
  root.add(bodyRoot);

  // Legs (hip pivots at y = 0.68)
  const buildLeg = (xOffset: number) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOffset, 0.68, 0);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.36, 6, 12), pantsMat);
    thigh.position.y = -0.26;
    thigh.castShadow = true;
    legPivot.add(thigh);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.13, 0.32), shoeMat);
    shoe.position.set(0, -0.61, 0.05);
    shoe.castShadow = true;
    legPivot.add(shoe);

    return legPivot;
  };

  const leftLeg = buildLeg(-0.15);
  const rightLeg = buildLeg(0.15);
  bodyRoot.add(leftLeg, rightLeg);

  // Torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.42, 8, 16), shirtMat);
  torso.position.y = 0.98;
  torso.scale.set(1.05, 1.0, 0.78);
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyRoot.add(torso);

  // Collar & tie/badge accent
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 0.09, 16), accentMat);
  collar.position.set(0, 1.29, 0.02);
  collar.castShadow = true;
  bodyRoot.add(collar);

  // Optional student backpack
  if (palette.hasBackpack) {
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.18), accentMat);
    pack.position.set(0, 1.01, -0.24);
    pack.castShadow = true;
    bodyRoot.add(pack);
    const packPocket = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.05), pantsMat);
    packPocket.position.set(0, 0.93, -0.34);
    bodyRoot.add(packPocket);
  }

  // Arms (shoulder pivots at y = 1.2)
  const buildArm = (xOffset: number) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(xOffset, 1.2, 0);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.26, 6, 12), shirtMat);
    sleeve.position.y = -0.18;
    sleeve.castShadow = true;
    armPivot.add(sleeve);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), skinMat);
    hand.position.y = -0.38;
    hand.castShadow = true;
    armPivot.add(hand);

    return armPivot;
  };

  const leftArm = buildArm(-0.33);
  const rightArm = buildArm(0.33);
  bodyRoot.add(leftArm, rightArm);

  // Head group (neck pivot at y = 1.38)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.38, 0);
  bodyRoot.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.12, 12), skinMat);
  neck.position.y = 0.03;
  headGroup.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 24), skinMat);
  head.position.y = 0.28;
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.06, 12, 12);
  const leftEar = new THREE.Mesh(earGeo, skinMat);
  leftEar.position.set(-0.27, 0.26, 0);
  const rightEar = new THREE.Mesh(earGeo, skinMat);
  rightEar.position.set(0.27, 0.26, 0);
  headGroup.add(leftEar, rightEar);

  // Hair cap
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.295, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat,
  );
  hairCap.position.set(0, 0.3, -0.02);
  hairCap.rotation.x = -0.16;
  hairCap.castShadow = true;
  headGroup.add(hairCap);

  // Optional Peci / Songkok
  if (palette.capColor !== undefined) {
    const capMat = new THREE.MeshStandardMaterial({ color: palette.capColor, roughness: 0.72, metalness: 0.05 });
    const peci = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.16, 20), capMat);
    peci.position.set(0, 0.53, -0.01);
    peci.rotation.x = -0.08;
    peci.castShadow = true;
    headGroup.add(peci);
  }

  // Eyes (sclera + pupil)
  const buildEye = (xOffset: number) => {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), eyeWhiteMat);
    sclera.position.set(xOffset, 0.3, 0.245);
    sclera.scale.set(1, 1.15, 0.6);
    headGroup.add(sclera);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), eyeMat);
    pupil.position.set(xOffset, 0.3, 0.272);
    headGroup.add(pupil);
    return pupil;
  };
  const leftEye = buildEye(-0.095);
  const rightEye = buildEye(0.095);

  // Optional glasses (for Pak Arif)
  if (palette.hasGlasses) {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.25, metalness: 0.75 });
    const leftRim = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.01, 8, 20), frameMat);
    leftRim.position.set(-0.095, 0.3, 0.275);
    const rightRim = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.01, 8, 20), frameMat);
    rightRim.position.set(0.095, 0.3, 0.275);
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.012), frameMat);
    bridge.position.set(0, 0.3, 0.275);
    headGroup.add(leftRim, rightRim, bridge);
  }

  // Eyebrows for clear mood expression
  const browGeo = new THREE.BoxGeometry(0.085, 0.02, 0.02);
  const leftBrow = new THREE.Mesh(browGeo, hairMat);
  leftBrow.position.set(-0.095, 0.375, 0.265);
  const rightBrow = new THREE.Mesh(browGeo, hairMat);
  rightBrow.position.set(0.095, 0.375, 0.265);
  headGroup.add(leftBrow, rightBrow);

  // Expressive mouth
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.5 });
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 16, Math.PI), mouthMat);
  mouth.position.set(0, 0.19, 0.262);
  mouth.rotation.z = Math.PI; // smile curve
  headGroup.add(mouth);

  let currentMood: CharacterMood = 'happy';
  let currentPose: CharacterPose = 'idle';

  const setMood = (mood: CharacterMood) => {
    currentMood = mood;
    if (mood === 'happy' || mood === 'proud') {
      leftBrow.rotation.z = 0.08;
      rightBrow.rotation.z = -0.08;
      leftBrow.position.y = 0.382;
      rightBrow.position.y = 0.382;
      mouth.rotation.z = Math.PI;
      mouth.scale.set(mood === 'proud' ? 1.2 : 1.0, 1.0, 1.0);
    } else if (mood === 'thinking') {
      leftBrow.rotation.z = -0.22;
      rightBrow.rotation.z = 0.12;
      leftBrow.position.y = 0.365;
      rightBrow.position.y = 0.385;
      mouth.rotation.z = 0;
      mouth.scale.set(0.7, 0.4, 1.0);
    } else if (mood === 'surprised') {
      leftBrow.rotation.z = 0;
      rightBrow.rotation.z = 0;
      leftBrow.position.y = 0.398;
      rightBrow.position.y = 0.398;
      mouth.rotation.z = 0;
      mouth.scale.set(0.65, 1.2, 1.0);
    } else {
      leftBrow.rotation.z = 0;
      rightBrow.rotation.z = 0;
      leftBrow.position.y = 0.375;
      rightBrow.position.y = 0.375;
      mouth.rotation.z = Math.PI;
      mouth.scale.set(0.85, 0.6, 1.0);
    }
  };

  const setPose = (pose: CharacterPose) => {
    currentPose = pose;
  };

  setMood('happy');

  const update = (elapsed: number, delta: number) => {
    const dt = Math.min(delta, 0.05);
    const blinkCycle = elapsed % 4.2;
    const eyeScaleY = blinkCycle > 4.05 ? 0.15 : 1.0;
    leftEye.scale.y = eyeScaleY;
    rightEye.scale.y = eyeScaleY;

    let targetBodyY = Math.sin(elapsed * 2.2) * 0.015;
    let targetHeadX = Math.sin(elapsed * 1.4) * 0.03;
    let targetHeadY = Math.sin(elapsed * 0.9) * 0.06;
    let targetHeadZ = 0;
    let targetLArmX = 0.06;
    let targetLArmZ = 0.1;
    let targetRArmX = -0.06;
    let targetRArmZ = -0.1;
    let targetLLegX = 0;
    let targetRLegX = 0;

    if (currentPose === 'talk') {
      targetHeadX = Math.sin(elapsed * 6.5) * 0.07;
      targetRArmX = -0.65 + Math.sin(elapsed * 5.2) * 0.25;
      targetRArmZ = -0.22;
      targetLArmX = -0.25 + Math.cos(elapsed * 4.5) * 0.12;
      targetLArmZ = 0.15;
    } else if (currentPose === 'celebrate') {
      targetBodyY = Math.abs(Math.sin(elapsed * 5.5)) * 0.16;
      targetLArmZ = 2.55 + Math.sin(elapsed * 7) * 0.18;
      targetRArmZ = -2.55 - Math.sin(elapsed * 7) * 0.18;
      targetHeadX = -0.1;
    } else if (currentPose === 'think') {
      targetHeadZ = 0.14;
      targetHeadY = -0.18;
      targetRArmX = -1.25;
      targetRArmZ = 0.35;
      targetLArmZ = 0.15;
    } else if (currentPose === 'walk') {
      const stride = Math.sin(elapsed * 6.5) * 0.45;
      targetBodyY = Math.abs(Math.sin(elapsed * 6.5)) * 0.04;
      targetLLegX = stride;
      targetRLegX = -stride;
      targetLArmX = -stride * 0.8;
      targetRArmX = stride * 0.8;
    } else if (currentMood === 'happy') {
      targetRArmZ = -0.22 + Math.sin(elapsed * 2.8) * 0.08;
    }

    const damp = (curr: number, target: number, lambda = 9) => THREE.MathUtils.damp(curr, target, lambda, dt);

    bodyRoot.position.y = damp(bodyRoot.position.y, targetBodyY);
    headGroup.rotation.x = damp(headGroup.rotation.x, targetHeadX);
    headGroup.rotation.y = damp(headGroup.rotation.y, targetHeadY);
    headGroup.rotation.z = damp(headGroup.rotation.z, targetHeadZ);
    leftArm.rotation.x = damp(leftArm.rotation.x, targetLArmX);
    leftArm.rotation.z = damp(leftArm.rotation.z, targetLArmZ);
    rightArm.rotation.x = damp(rightArm.rotation.x, targetRArmX);
    rightArm.rotation.z = damp(rightArm.rotation.z, targetRArmZ);
    leftLeg.rotation.x = damp(leftLeg.rotation.x, targetLLegX);
    rightLeg.rotation.x = damp(rightLeg.rotation.x, targetRLegX);
  };

  return {
    group: root,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftBrow,
    rightBrow,
    mouth,
    leftEye,
    rightEye,
    setMood,
    setPose,
    update,
  };
}
