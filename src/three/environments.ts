import * as THREE from 'three';
import { EngineeringSimState, EnvironmentId } from '../types/mpi';
import { ProceduralTextures } from './textures';

export interface InteractivePropHandle {
  id: string;
  group: THREE.Group;
  ring: THREE.Mesh;
  baseY: number;
  hitBox: THREE.Mesh;
}

export interface WorldEnvironments {
  groups: Record<EnvironmentId, THREE.Group>;
  interactiveProps: InteractivePropHandle[];
  pillarCrystals: THREE.Mesh[];
  celebrationParticles: THREE.Points;
  update: (
    elapsed: number,
    activeEnv: EnvironmentId,
    inspectedIds: string[],
    quizCorrectCount: number,
    engineeringSim: EngineeringSimState,
  ) => void;
}

function createTree(tex: ProceduralTextures): THREE.Group {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.9, metalness: 0.02 });
  const leafMat1 = new THREE.MeshStandardMaterial({ color: 0x2f855a, roughness: 0.72, metalness: 0.02 });
  const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x38a169, roughness: 0.68, metalness: 0.02 });

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2),
    new THREE.MeshBasicMaterial({ map: tex.contactShadow, transparent: true, depthWrite: false, opacity: 0.45 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  tree.add(shadow);

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.8, 12), trunkMat);
  trunk.position.y = 0.9;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  const canopy1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), leafMat1);
  canopy1.position.set(0, 2.2, 0);
  canopy1.castShadow = true;
  const canopy2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7, 1), leafMat2);
  canopy2.position.set(0.45, 2.55, 0.25);
  canopy2.castShadow = true;
  const canopy3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 1), leafMat2);
  canopy3.position.set(-0.42, 2.4, -0.2);
  canopy3.castShadow = true;
  tree.add(canopy1, canopy2, canopy3);

  return tree;
}

function createBench(woodTex: THREE.Texture): THREE.Group {
  const bench = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.65, metalness: 0.05 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.75 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.56), woodMat);
  seat.position.y = 0.48;
  seat.castShadow = true;
  seat.receiveShadow = true;
  bench.add(seat);

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.07), woodMat);
  backrest.position.set(0, 0.78, -0.24);
  backrest.rotation.x = -0.14;
  backrest.castShadow = true;
  bench.add(backrest);

  [-0.78, 0.78].forEach((x) => {
    const legF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.08), metalMat);
    legF.position.set(x, 0.23, 0.2);
    legF.castShadow = true;
    const legB = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.08), metalMat);
    legB.position.set(x, 0.46, -0.22);
    legB.castShadow = true;
    bench.add(legF, legB);
  });
  return bench;
}

function createDeskSet(woodTex: THREE.Texture): THREE.Group {
  const set = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.58, metalness: 0.04 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.32, metalness: 0.7 });

  const top = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.75), woodMat);
  top.position.y = 0.75;
  top.castShadow = true;
  top.receiveShadow = true;
  set.add(top);

  const legGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.73, 8);
  [
    [-0.52, -0.3],
    [0.52, -0.3],
    [-0.52, 0.3],
    [0.52, 0.3],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, steelMat);
    leg.position.set(lx, 0.365, lz);
    leg.castShadow = true;
    set.add(leg);
  });

  // Chair tucked slightly back
  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.48), woodMat);
  chairSeat.position.set(0, 0.45, 0.62);
  chairSeat.castShadow = true;
  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.05), woodMat);
  chairBack.position.set(0, 0.68, 0.84);
  chairBack.castShadow = true;
  set.add(chairSeat, chairBack);
  return set;
}

function registerInteractiveProp(
  list: InteractivePropHandle[],
  parent: THREE.Group,
  id: string,
  meshGroup: THREE.Group,
  pos: [number, number, number],
  hitRadius = 0.65,
) {
  const wrapper = new THREE.Group();
  wrapper.position.set(pos[0], pos[1], pos[2]);
  wrapper.add(meshGroup);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.6,
    roughness: 0.3,
    metalness: 0.4,
    transparent: true,
    opacity: 0.85,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(hitRadius * 0.65, 0.028, 10, 28), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.18;
  wrapper.add(ring);

  // Simplified invisible collision proxy on raycaster layer 1
  const hitBox = new THREE.Mesh(
    new THREE.SphereGeometry(hitRadius, 12, 12),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hitBox.position.y = 0.12;
  hitBox.layers.set(1);
  hitBox.userData.hotspotId = id;
  wrapper.add(hitBox);

  parent.add(wrapper);
  list.push({ id, group: wrapper, ring, baseY: pos[1], hitBox });
}

export function buildAllEnvironments(tex: ProceduralTextures): WorldEnvironments {
  const interactiveProps: InteractivePropHandle[] = [];
  const pillarCrystals: THREE.Mesh[] = [];

  // =========================================================================
  // 1. SCHOOL GATE & COURTYARD (Scenes 1, 2, 3)
  // =========================================================================
  const schoolGate = new THREE.Group();
  const extendedGrass = new THREE.Mesh(
    new THREE.CircleGeometry(45, 48),
    new THREE.MeshStandardMaterial({ map: tex.grass, roughness: 0.92, metalness: 0.0 }),
  );
  extendedGrass.rotation.x = -Math.PI / 2;
  extendedGrass.position.y = -0.02;
  extendedGrass.receiveShadow = true;
  schoolGate.add(extendedGrass);

  const courtyard = new THREE.Mesh(
    new THREE.BoxGeometry(11, 0.06, 9),
    new THREE.MeshStandardMaterial({ map: tex.courtyardTile, roughness: 0.85, metalness: 0.02 }),
  );
  courtyard.position.set(0, 0.01, 0.5);
  courtyard.receiveShadow = true;
  schoolGate.add(courtyard);

  // School Gate Arch
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.7, metalness: 0.05 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.4, metalness: 0.2 });
  [-2.6, 2.6].forEach((px) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.4, 0.65), pillarMat);
    pillar.position.set(px, 1.7, -3.2);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.25, 0.82), trimMat);
    cap.position.set(px, 3.45, -3.2);
    cap.castShadow = true;
    schoolGate.add(pillar, cap);
  });

  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.9, 0.55), trimMat);
  archBeam.position.set(0, 3.65, -3.2);
  archBeam.castShadow = true;
  schoolGate.add(archBeam);

  const gateBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 0.75),
    new THREE.MeshStandardMaterial({ map: tex.gateBanner, roughness: 0.4, metalness: 0.1 }),
  );
  gateBanner.position.set(0, 3.65, -2.91);
  schoolGate.add(gateBanner);

  // Information Board for Scene 2
  const boardGroup = new THREE.Group();
  boardGroup.position.set(-2.5, 0, -0.4);
  boardGroup.rotation.y = 0.45;
  const boardStand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.6, 10), trimMat);
  boardStand.position.y = 0.8;
  boardStand.castShadow = true;
  const boardFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 1.1, 0.08),
    new THREE.MeshStandardMaterial({ map: tex.wood, roughness: 0.55 }),
  );
  boardFrame.position.y = 1.65;
  boardFrame.castShadow = true;
  const boardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.9),
    new THREE.MeshStandardMaterial({ map: tex.chalkboard, roughness: 0.5 }),
  );
  boardFace.position.set(0, 1.65, 0.045);
  boardGroup.add(boardStand, boardFrame, boardFace);
  schoolGate.add(boardGroup);

  // Garden Bench & Lost Wallet (Hotspot Scene 3)
  const parkBench = createBench(tex.wood);
  parkBench.position.set(2.3, 0, 0.5);
  parkBench.rotation.y = -0.35;
  schoolGate.add(parkBench);

  const walletGroup = new THREE.Group();
  const walletBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.07, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.52, metalness: 0.08 }),
  );
  walletBody.castShadow = true;
  const walletCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.02, 0.1),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.35 }),
  );
  walletCard.position.set(0.08, 0.045, 0.04);
  walletGroup.add(walletBody, walletCard);
  registerInteractiveProp(interactiveProps, schoolGate, 'dompet_taman', walletGroup, [2.15, 0.72, 0.55], 0.55);

  // Perimeter Trees
  [
    [-5.2, -2.8],
    [5.4, -2.5],
    [-6.0, 2.2],
    [6.2, 2.6],
    [0.2, -6.5],
    [-4.2, -6.2],
    [4.4, -6.0],
  ].forEach(([tx, tz], idx) => {
    const t = createTree(tex);
    t.position.set(tx, 0, tz);
    t.scale.setScalar(0.9 + (idx % 3) * 0.14);
    schoolGate.add(t);
  });

  // =========================================================================
  // 2. CLASSROOM 3D (Scenes 4, 5)
  // =========================================================================
  const classroom = new THREE.Group();
  const classFloor = new THREE.Mesh(
    new THREE.BoxGeometry(11, 0.08, 9),
    new THREE.MeshStandardMaterial({ map: tex.classroomFloor, roughness: 0.65, metalness: 0.05 }),
  );
  classFloor.position.y = -0.04;
  classFloor.receiveShadow = true;
  classroom.add(classFloor);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f0, roughness: 0.85, metalness: 0.0 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(11, 4.2, 0.2), wallMat);
  backWall.position.set(0, 2.1, -4.3);
  backWall.receiveShadow = true;
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.2, 9), wallMat);
  leftWall.position.set(-5.4, 2.1, 0);
  leftWall.receiveShadow = true;
  classroom.add(backWall, leftWall);

  // Chalkboard
  const chalkFrame = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 2.1, 0.12),
    new THREE.MeshStandardMaterial({ map: tex.wood, roughness: 0.55 }),
  );
  chalkFrame.position.set(0, 2.25, -4.15);
  chalkFrame.castShadow = true;
  const chalkFace = new THREE.Mesh(
    new THREE.PlaneGeometry(4.1, 1.85),
    new THREE.MeshStandardMaterial({ map: tex.chalkboard, roughness: 0.72 }),
  );
  chalkFace.position.set(0, 2.25, -4.08);
  classroom.add(chalkFrame, chalkFace);

  // Student Desks
  [
    [-2.4, 0.8],
    [0, 0.8],
    [2.4, 0.8],
    [-2.4, 2.6],
    [2.4, 2.6],
  ].forEach(([dx, dz]) => {
    const desk = createDeskSet(tex.wood);
    desk.position.set(dx, 0, dz);
    classroom.add(desk);
  });

  // Teacher Pedestal & 3 Interactive Concept Artifacts (Scene 4)
  // 1) Timbangan Integritas
  const scaleGroup = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.85 });
  const baseScale = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.08, 16), goldMat);
  const poleScale = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 10), goldMat);
  poleScale.position.y = 0.28;
  const beamScale = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.035, 0.04), goldMat);
  beamScale.position.y = 0.54;
  const panL = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.05, 16), goldMat);
  panL.position.set(-0.28, 0.36, 0);
  const panR = panL.clone();
  panR.position.set(0.28, 0.36, 0);
  scaleGroup.add(baseScale, poleScale, beamScale, panL, panR);
  registerInteractiveProp(interactiveProps, classroom, 'timbangan_integritas', scaleGroup, [-2.4, 0.92, 0.8]);

  // 2) Cermin Konsistensi
  const mirrorGroup = new THREE.Group();
  const mirrorRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.045, 12, 24),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.3, metalness: 0.65 }),
  );
  mirrorRim.position.y = 0.32;
  const mirrorGlass = new THREE.Mesh(
    new THREE.CircleGeometry(0.26, 24),
    new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.08, metalness: 0.9, clearcoat: 1.0 }),
  );
  mirrorGlass.position.set(0, 0.32, 0.01);
  const mirrorStand = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.06, 16), goldMat);
  mirrorGroup.add(mirrorRim, mirrorGlass, mirrorStand);
  registerInteractiveProp(interactiveProps, classroom, 'cermin_konsistensi', mirrorGroup, [0, 0.92, 0.8]);

  // 3) Kompas Moral
  const compassGroup = new THREE.Group();
  const compassBody = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.08, 24), goldMat);
  compassBody.rotation.x = Math.PI / 4;
  compassBody.position.y = 0.22;
  const needle = new THREE.Mesh(
    new THREE.ConeGeometry(0.06, 0.3, 6),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.4 }),
  );
  needle.position.y = 0.24;
  needle.rotation.x = Math.PI / 4;
  compassGroup.add(compassBody, needle);
  registerInteractiveProp(interactiveProps, classroom, 'kompas_moral', compassGroup, [2.4, 0.92, 0.8]);

  // Scene 5 Pojok Amanah props (Left side of classroom)
  const amanahTable = createDeskSet(tex.wood);
  amanahTable.position.set(-2.3, 0, -2.1);
  classroom.add(amanahTable);

  const boxGroup = new THREE.Group();
  const safeBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.32, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45, metalness: 0.35 }),
  );
  safeBox.position.y = 0.16;
  safeBox.castShadow = true;
  const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.04), goldMat);
  lockPlate.position.set(0, 0.16, 0.18);
  boxGroup.add(safeBox, lockPlate);
  registerInteractiveProp(interactiveProps, classroom, 'kotak_titipan', boxGroup, [-2.55, 0.9, -2.05]);

  const piketGroup = new THREE.Group();
  const piketBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.6, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 }),
  );
  piketBoard.position.y = 0.32;
  const piketPaper = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.46, 0.07),
    new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.85 }),
  );
  piketPaper.position.y = 0.32;
  piketGroup.add(piketBoard, piketPaper);
  registerInteractiveProp(interactiveProps, classroom, 'jadwal_piket', piketGroup, [-1.95, 0.9, -2.1]);

  const mushafGroup = new THREE.Group();
  const mushafCover = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.1, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.4, metalness: 0.35 }),
  );
  mushafCover.position.y = 0.08;
  const mushafPages = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.07, 0.28),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 }),
  );
  mushafPages.position.y = 0.08;
  mushafGroup.add(mushafCover, mushafPages);
  registerInteractiveProp(interactiveProps, classroom, 'mushaf_amanah', mushafGroup, [0.4, 0.9, -2.0]);

  // =========================================================================
  // 3. CANTEEN & PARK (Scenes 6, 8)
  // =========================================================================
  const canteenPark = new THREE.Group();
  const parkGround = new THREE.Mesh(
    new THREE.CircleGeometry(45, 48),
    new THREE.MeshStandardMaterial({ map: tex.grass, roughness: 0.92 }),
  );
  parkGround.rotation.x = -Math.PI / 2;
  parkGround.position.y = -0.02;
  parkGround.receiveShadow = true;
  canteenPark.add(parkGround);

  const patio = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.08, 8),
    new THREE.MeshStandardMaterial({ map: tex.courtyardTile, roughness: 0.78 }),
  );
  patio.receiveShadow = true;
  canteenPark.add(patio);

  // Honesty Canteen Booth
  const counterMat = new THREE.MeshStandardMaterial({ map: tex.wood, roughness: 0.58 });
  const counterBase = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.05, 1.2), counterMat);
  counterBase.position.set(0, 0.525, -2.2);
  counterBase.castShadow = true;
  counterBase.receiveShadow = true;
  canteenPark.add(counterBase);

  [-1.95, 1.95].forEach((cx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 12), counterMat);
    post.position.set(cx, 1.4, -2.6);
    post.castShadow = true;
    canteenPark.add(post);
  });

  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.16, 1.8),
    new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.65 }),
  );
  awning.position.set(0, 2.85, -2.1);
  awning.rotation.x = 0.18;
  awning.castShadow = true;
  canteenPark.add(awning);

  const signBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.9),
    new THREE.MeshStandardMaterial({ map: tex.honestySign, roughness: 0.45 }),
  );
  signBoard.position.set(0, 2.45, -1.75);
  canteenPark.add(signBoard);

  // Honesty Cash Box (Scene 6 Hotspot)
  const honestyBoxGroup = new THREE.Group();
  const clearBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.36, 0.35),
    new THREE.MeshPhysicalMaterial({
      color: 0xd1fae5,
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.72,
    }),
  );
  clearBox.position.y = 0.18;
  const slotLid = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.04, 0.37), goldMat);
  slotLid.position.y = 0.37;
  honestyBoxGroup.add(clearBox, slotLid);
  registerInteractiveProp(interactiveProps, canteenPark, 'kotak_kejujuran', honestyBoxGroup, [-0.9, 1.15, -2.0]);

  // Dalil Plaque (Scene 6 Hotspot)
  const plaqueGroup = new THREE.Group();
  const plaqueStone = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.65, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.38, metalness: 0.25 }),
  );
  plaqueStone.position.y = 0.35;
  const plaqueGold = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.5, 0.11), goldMat);
  plaqueGold.position.y = 0.35;
  plaqueGroup.add(plaqueStone, plaqueGold);
  registerInteractiveProp(interactiveProps, canteenPark, 'prasasti_jujur', plaqueGroup, [1.1, 1.15, -2.0]);

  const canteenBench = createBench(tex.wood);
  canteenBench.position.set(2.4, 0, 1.2);
  canteenBench.rotation.y = -0.5;
  canteenPark.add(canteenBench);

  [
    [-4.8, -2.2],
    [4.8, -2.0],
    [-5.5, 2.8],
    [5.6, 3.0],
  ].forEach(([tx, tz]) => {
    const tr = createTree(tex);
    tr.position.set(tx, 0, tz);
    canteenPark.add(tr);
  });

  // =========================================================================
  // 4. HOME / FAMILY LIVING ROOM (Scene 9)
  // =========================================================================
  const homeFamily = new THREE.Group();
  const homeFloor = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.08, 8.5),
    new THREE.MeshStandardMaterial({ map: tex.wood, roughness: 0.55, metalness: 0.05 }),
  );
  homeFloor.position.y = -0.04;
  homeFloor.receiveShadow = true;
  homeFamily.add(homeFloor);

  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.03, 3.2),
    new THREE.MeshStandardMaterial({ map: tex.homeRug, roughness: 0.92 }),
  );
  rug.position.set(0, 0.02, 0.4);
  rug.receiveShadow = true;
  homeFamily.add(rug);

  const homeWallMat = new THREE.MeshStandardMaterial({ color: 0xfef7ed, roughness: 0.85 });
  const hWallB = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 0.2), homeWallMat);
  hWallB.position.set(0, 2, -4);
  hWallB.receiveShadow = true;
  homeFamily.add(hWallB);

  // Sofa
  const sofaMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.82 });
  const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 0.95), sofaMat);
  sofaBase.position.set(0, 0.24, -1.8);
  sofaBase.castShadow = true;
  const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 0.25), sofaMat);
  sofaBack.position.set(0, 0.65, -2.18);
  sofaBack.castShadow = true;
  homeFamily.add(sofaBase, sofaBack);

  // Coffee Table
  const coffeeTable = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.08, 0.85),
    new THREE.MeshStandardMaterial({ map: tex.wood, roughness: 0.42 }),
  );
  coffeeTable.position.set(0, 0.42, -0.35);
  coffeeTable.castShadow = true;
  homeFamily.add(coffeeTable);

  // =========================================================================
  // 5. CHALLENGE ARENA (Scenes 7, 10)
  // =========================================================================
  const challengeArena = new THREE.Group();
  const arenaFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(7.2, 7.6, 0.24, 36),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.35 }),
  );
  arenaFloor.position.y = -0.12;
  arenaFloor.receiveShadow = true;
  challengeArena.add(arenaFloor);

  const centerRing = new THREE.Mesh(
    new THREE.RingGeometry(1.8, 2.05, 48),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.5, side: THREE.DoubleSide }),
  );
  centerRing.rotation.x = -Math.PI / 2;
  centerRing.position.y = 0.02;
  challengeArena.add(centerRing);

  const pillarAngles = [-2.2, -0.75, 0.75, 2.2];
  const pillarColors = [0x0ea5e9, 0x10b981, 0xf59e0b, 0x8b5cf6];
  pillarAngles.forEach((ang, idx) => {
    const px = Math.sin(ang) * 3.4;
    const pz = -Math.cos(ang) * 2.6 - 0.6;
    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.55, 1.3 + (idx === 1 || idx === 2 ? 0.3 : 0), 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.6 }),
    );
    ped.position.set(px, ped.geometry.parameters.height / 2, pz);
    ped.castShadow = true;
    ped.receiveShadow = true;
    challengeArena.add(ped);

    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 0),
      new THREE.MeshPhysicalMaterial({
        color: pillarColors[idx],
        emissive: pillarColors[idx],
        emissiveIntensity: 0.25,
        roughness: 0.15,
        metalness: 0.3,
        clearcoat: 1.0,
      }),
    );
    crystal.position.set(px, ped.geometry.parameters.height + 0.65, pz);
    crystal.castShadow = true;
    challengeArena.add(crystal);
    pillarCrystals.push(crystal);
  });

  // STEM Engineering 3D Bridge / Truss Integrity Model (Center-back of Challenge Arena)
  const bridgeGroup = new THREE.Group();
  bridgeGroup.position.set(0, 0.05, -0.8);
  const abutmentMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.4 });
  [-1.95, 1.95].forEach((ax) => {
    const abutment = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.85, 1.1), abutmentMat);
    abutment.position.set(ax, 0.425, 0);
    abutment.castShadow = true;
    abutment.receiveShadow = true;
    bridgeGroup.add(abutment);
  });

  const bridgeDeckMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.25,
    roughness: 0.35,
    metalness: 0.55,
  });
  const bridgeDeckGroup = new THREE.Group();
  bridgeDeckGroup.position.set(0, 0.88, 0);
  const deckBeam = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.14, 0.95), bridgeDeckMat);
  deckBeam.castShadow = true;
  bridgeDeckGroup.add(deckBeam);

  // Truss Side Rails
  [-0.42, 0.42].forEach((rz) => {
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 0.06), goldMat);
    topRail.position.set(0, 0.52, rz);
    bridgeDeckGroup.add(topRail);
    [-1.2, -0.4, 0.4, 1.2].forEach((sx) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.52, 8), goldMat);
      strut.position.set(sx, 0.26, rz);
      bridgeDeckGroup.add(strut);
    });
  });

  // Load weight block resting on bridge center
  const loadBlockMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.4,
    roughness: 0.25,
    metalness: 0.75,
  });
  const loadBlock = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.48, 0.55), loadBlockMat);
  loadBlock.position.set(0, 0.32, 0);
  loadBlock.castShadow = true;
  bridgeDeckGroup.add(loadBlock);

  bridgeGroup.add(bridgeDeckGroup);
  challengeArena.add(bridgeGroup);

  // =========================================================================
  // 6. REFLECTION GARDEN & COMMITMENT MONUMENT (Scenes 11, 12)
  // =========================================================================
  const reflectionGarden = new THREE.Group();
  const refGround = new THREE.Mesh(
    new THREE.CircleGeometry(45, 48),
    new THREE.MeshStandardMaterial({ map: tex.grass, roughness: 0.92 }),
  );
  refGround.rotation.x = -Math.PI / 2;
  refGround.position.y = -0.02;
  refGround.receiveShadow = true;
  reflectionGarden.add(refGround);

  const stoneDeck = new THREE.Mesh(
    new THREE.CylinderGeometry(5.5, 5.8, 0.14, 32),
    new THREE.MeshStandardMaterial({ map: tex.courtyardTile, roughness: 0.72 }),
  );
  stoneDeck.position.y = 0.05;
  stoneDeck.receiveShadow = true;
  reflectionGarden.add(stoneDeck);

  // Monument of Integrity
  const monBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.25, 0.6, 8),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.38, metalness: 0.4 }),
  );
  monBase.position.set(0, 0.42, -2.2);
  monBase.castShadow = true;
  const monObelisk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.56, 2.2, 8),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.35, metalness: 0.2 }),
  );
  monObelisk.position.set(0, 1.8, -2.2);
  monObelisk.castShadow = true;
  const monStar = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.65, roughness: 0.2, metalness: 0.85 }),
  );
  monStar.position.set(0, 3.25, -2.2);
  reflectionGarden.add(monBase, monObelisk, monStar);

  // Warm Garden Lanterns
  [
    [-2.8, -1.6],
    [2.8, -1.6],
    [-3.4, 1.2],
    [3.4, 1.2],
  ].forEach(([lx, lz]) => {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, 1.1, 10),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.7 }),
    );
    post.position.set(lx, 0.65, lz);
    const lantern = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.34, 0.28),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.9, roughness: 0.3 }),
    );
    lantern.position.set(lx, 1.32, lz);
    reflectionGarden.add(post, lantern);
  });

  // Celebration Golden Particles for Scene 12
  const pCount = 120;
  const pPositions = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 9;
    pPositions[i * 3 + 1] = Math.random() * 4.5 + 0.4;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 0.5;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const celebrationParticles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0xfbbf24, size: 0.1, transparent: true, opacity: 0.85 }),
  );
  reflectionGarden.add(celebrationParticles);

  const groups: Record<EnvironmentId, THREE.Group> = {
    school_gate: schoolGate,
    classroom,
    canteen_park: canteenPark,
    home_family: homeFamily,
    challenge_arena: challengeArena,
    reflection_garden: reflectionGarden,
  };

  const update = (
    elapsed: number,
    activeEnv: EnvironmentId,
    inspectedIds: string[],
    quizCorrectCount: number,
    engineeringSim: EngineeringSimState,
  ) => {
    (Object.keys(groups) as EnvironmentId[]).forEach((k) => {
      groups[k].visible = k === activeEnv;
    });

    // Gentle hover & pulse of interactive 3D props
    interactiveProps.forEach((prop, idx) => {
      const inspected = inspectedIds.includes(prop.id);
      prop.group.position.y = prop.baseY + Math.sin(elapsed * 2.3 + idx) * 0.04;
      prop.group.rotation.y = Math.sin(elapsed * 1.1 + idx) * 0.14;
      const ringMat = prop.ring.material as THREE.MeshStandardMaterial;
      ringMat.color.setHex(inspected ? 0x10b981 : 0xf59e0b);
      ringMat.emissive.setHex(inspected ? 0x059669 : 0xd97706);
      ringMat.emissiveIntensity = inspected ? 0.45 : 0.65 + Math.sin(elapsed * 3.5) * 0.25;
      const scale = inspected ? 0.92 : 1.0 + Math.sin(elapsed * 3 + idx) * 0.06;
      prop.ring.scale.setScalar(scale);
    });

    // Rotate & illuminate Arena Crystals
    pillarCrystals.forEach((c, idx) => {
      c.rotation.y = elapsed * 0.9 + idx * 0.6;
      c.position.y += Math.sin(elapsed * 2 + idx) * 0.0012;
      const mat = c.material as THREE.MeshPhysicalMaterial;
      const lit = quizCorrectCount >= (idx + 1) * 2;
      mat.emissiveIntensity = lit ? 1.1 : 0.25;
    });

    // Engineering STEM Bridge Stress Animation
    const integrityAvg =
      (engineeringSim.honestyQuality + engineeringSim.amanahBuild + engineeringSim.auditAccuracy) / 3;
    const isStrong = integrityAvg >= 80;
    const isMedium = integrityAvg >= 50 && integrityAvg < 80;

    if (isStrong) {
      bridgeDeckMat.color.setHex(0x10b981);
      bridgeDeckMat.emissive.setHex(0x059669);
      bridgeDeckMat.emissiveIntensity = engineeringSim.loadTestActive ? 0.65 : 0.25;
    } else if (isMedium) {
      bridgeDeckMat.color.setHex(0xf59e0b);
      bridgeDeckMat.emissive.setHex(0xd97706);
      bridgeDeckMat.emissiveIntensity = 0.45;
    } else {
      bridgeDeckMat.color.setHex(0xef4444);
      bridgeDeckMat.emissive.setHex(0xb91c1c);
      bridgeDeckMat.emissiveIntensity = 0.6;
    }

    if (engineeringSim.loadTestActive) {
      const sag = isStrong ? 0.01 : ((100 - integrityAvg) / 100) * 0.24;
      const jitter = isStrong ? 0 : Math.sin(elapsed * 28) * ((100 - integrityAvg) / 100) * 0.06;
      bridgeDeckGroup.position.y = 0.88 - sag;
      bridgeDeckGroup.rotation.z = jitter;
      loadBlock.position.y = 0.34 + Math.abs(Math.sin(elapsed * 3)) * (isStrong ? 0.02 : 0.05);
    } else {
      bridgeDeckGroup.position.y = 0.88;
      bridgeDeckGroup.rotation.z = 0;
      loadBlock.position.y = 0.32;
    }

    // Monument Star & Celebration particles
    monStar.rotation.y = elapsed * 0.8;
    monStar.position.y = 3.25 + Math.sin(elapsed * 1.8) * 0.08;
    celebrationParticles.rotation.y = elapsed * 0.12;
  };

  return {
    groups,
    interactiveProps,
    pillarCrystals,
    celebrationParticles,
    update,
  };
}
