import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CharacterMood, CharacterPose, EngineeringSimState, EnvironmentId } from '../types/mpi';
import { buildStylizedCharacter, StylizedCharacter } from '../three/characterBuilder';
import { buildAllEnvironments } from '../three/environments';
import { createProceduralTextures } from '../three/textures';
import { HOTSPOTS_3D } from '../data/curriculumData';

interface ThreeViewportProps {
  environment: EnvironmentId;
  cameraPreset: { position: [number, number, number]; target: [number, number, number] };
  heroMood: CharacterMood;
  heroPose: CharacterPose;
  showMentor: boolean;
  showClassmate: boolean;
  inspectedHotspots: string[];
  quizCorrectCount: number;
  engineeringSim: EngineeringSimState;
  isCelebration: boolean;
  onSelectHotspot: (hotspotId: string) => void;
  resetCameraTrigger: number;
}

const ENV_PALETTES: Record<EnvironmentId, { bg: number; fogDensity: number }> = {
  school_gate: { bg: 0xdbeafe, fogDensity: 0.018 },
  classroom: { bg: 0xe2e8f0, fogDensity: 0.012 },
  canteen_park: { bg: 0xd1fae5, fogDensity: 0.018 },
  home_family: { bg: 0xfef3c7, fogDensity: 0.014 },
  challenge_arena: { bg: 0x0f172a, fogDensity: 0.024 },
  reflection_garden: { bg: 0x1e1b4b, fogDensity: 0.022 },
};

// Reusable math objects outside render loop
const _pointer = new THREE.Vector2();
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

export const ThreeViewport: React.FC<ThreeViewportProps> = ({
  environment,
  cameraPreset,
  heroMood,
  heroPose,
  showMentor,
  showClassmate,
  inspectedHotspots,
  quizCorrectCount,
  engineeringSim,
  isCelebration,
  onSelectHotspot,
  resetCameraTrigger,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  // Mutable state bridge so WebGL loop stays alive across React updates
  const livePropsRef = useRef({
    environment,
    cameraPreset,
    heroMood,
    heroPose,
    showMentor,
    showClassmate,
    inspectedHotspots,
    quizCorrectCount,
    engineeringSim,
    isCelebration,
    onSelectHotspot,
  });

  livePropsRef.current = {
    environment,
    cameraPreset,
    heroMood,
    heroPose,
    showMentor,
    showClassmate,
    inspectedHotspots,
    quizCorrectCount,
    engineeringSim,
    isCelebration,
    onSelectHotspot,
  };

  const cameraGlideRef = useRef(true);
  const heroCharRef = useRef<StylizedCharacter | null>(null);
  const mentorCharRef = useRef<StylizedCharacter | null>(null);
  const mateCharRef = useRef<StylizedCharacter | null>(null);

  // Re-trigger smooth camera glide whenever scene preset or explicit reset changes
  useEffect(() => {
    cameraGlideRef.current = true;
  }, [cameraPreset.position[0], cameraPreset.position[1], cameraPreset.position[2], environment, resetCameraTrigger]);

  // Sync character moods/poses immediately
  useEffect(() => {
    if (heroCharRef.current) {
      heroCharRef.current.setMood(heroMood);
      heroCharRef.current.setPose(heroPose);
    }
    if (mentorCharRef.current) {
      mentorCharRef.current.setMood(isCelebration ? 'proud' : 'happy');
      mentorCharRef.current.setPose(isCelebration ? 'celebrate' : 'talk');
    }
    if (mateCharRef.current) {
      mateCharRef.current.setMood(heroMood === 'thinking' ? 'thinking' : 'happy');
      mateCharRef.current.setPose('idle');
    }
  }, [heroMood, heroPose, isCelebration]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software WebGL detection via renderer string
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    // 2. Scene, Camera, RoomEnvironment
    const scene = new THREE.Scene();
    const initEnv = ENV_PALETTES[livePropsRef.current.environment];
    scene.background = new THREE.Color(initEnv.bg);
    scene.fog = new THREE.FogExp2(initEnv.bg, initEnv.fogDensity);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 120);
    camera.position.set(...livePropsRef.current.cameraPreset.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 13.5;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minPolarAngle = 0.25;
    controls.target.set(...livePropsRef.current.cameraPreset.target);
    controls.addEventListener('start', () => {
      cameraGlideRef.current = false;
    });

    // 3. Three-Point Studio / Outdoor Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x475569, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.45);
    keyLight.position.set(6, 10, 7);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 8;
    keyLight.shadow.camera.bottom = -8;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-6, 5, -6);
    scene.add(rimLight);

    // 4. Procedural Textures, Environments, and Characters
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createProceduralTextures(maxAniso);
    const world = buildAllEnvironments(textures);
    (Object.values(world.groups) as THREE.Group[]).forEach((g) => scene.add(g));

    // Hero Character: Raka (SMP Student)
    const raka = buildStylizedCharacter(
      {
        skin: 0xf1c27d,
        shirt: 0xf8fafc,
        pants: 0x1e3a8a,
        hair: 0x1e293b,
        capColor: 0x0f172a,
        accent: 0x0f766e,
        hasBackpack: true,
      },
      textures.contactShadow,
    );
    raka.group.position.set(-0.7, 0, 1.5);
    raka.group.rotation.y = 0.25;
    scene.add(raka.group);
    heroCharRef.current = raka;

    // Mentor Character: Pak Arif (PAI Teacher)
    const pakArif = buildStylizedCharacter(
      {
        skin: 0xe0ac69,
        shirt: 0x0f766e,
        pants: 0x1e293b,
        hair: 0x334155,
        capColor: 0x0f172a,
        accent: 0xf59e0b,
        hasGlasses: true,
        scale: 1.07,
      },
      textures.contactShadow,
    );
    pakArif.group.position.set(1.5, 0, 0.9);
    pakArif.group.rotation.y = -0.45;
    scene.add(pakArif.group);
    mentorCharRef.current = pakArif;

    // Classmate Character: Dito
    const dito = buildStylizedCharacter(
      {
        skin: 0xf1c27d,
        shirt: 0xf1f5f9,
        pants: 0x1e40af,
        hair: 0x292524,
        accent: 0xd97706,
      },
      textures.contactShadow,
    );
    dito.group.position.set(1.85, 0, 1.8);
    dito.group.rotation.y = -0.7;
    scene.add(dito.group);
    mateCharRef.current = dito;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 5. Raycaster for clickable 3D hotspots (Layer 1)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let lastHoverCheck = 0;

    const getVisibleHitBoxes = () => {
      const envGroup = world.groups[livePropsRef.current.environment];
      return world.interactiveProps
        .filter((p) => p.group.parent === envGroup)
        .map((p) => p.hitBox);
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(getVisibleHitBoxes(), false);
      if (hits.length > 0) {
        const hid = hits[0].object.userData.hotspotId as string;
        const meta = HOTSPOTS_3D.find((h) => h.id === hid);
        renderer.domElement.style.cursor = 'pointer';
        setHoveredLabel(meta ? meta.title : null);
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredLabel(null);
      }
    };

    let downPos = { x: 0, y: 0 };
    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist > 8) return; // Ignore orbit drags
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(getVisibleHitBoxes(), false);
      if (hits.length > 0) {
        const hid = hits[0].object.userData.hotspotId as string;
        livePropsRef.current.onSelectHotspot(hid);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // 6. Resize handling
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // 7. Software-WebGL-safe animation loop
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    const bgTargetColor = new THREE.Color();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const props = livePropsRef.current;

      // Update background & fog color smoothly
      const palette = ENV_PALETTES[props.environment];
      bgTargetColor.setHex(palette.bg);
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(bgTargetColor, 1 - Math.exp(-4 * delta));
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(scene.background as THREE.Color);
        scene.fog.density = THREE.MathUtils.damp(scene.fog.density, palette.fogDensity, 4, delta);
      }

      // Position characters cleanly per environment
      if (props.environment === 'classroom') {
        raka.group.position.set(-1.1, 0, 2.1);
        pakArif.group.position.set(1.3, 0, -1.3);
      } else if (props.environment === 'canteen_park') {
        raka.group.position.set(-1.2, 0, 1.3);
        pakArif.group.position.set(1.5, 0, 0.2);
        dito.group.position.set(0.3, 0, 1.45);
      } else if (props.environment === 'challenge_arena') {
        raka.group.position.set(-0.9, 0, 1.3);
        pakArif.group.position.set(1.1, 0, 0.9);
      } else if (props.environment === 'reflection_garden') {
        raka.group.position.set(-0.7, 0.1, 1.2);
        pakArif.group.position.set(1.1, 0.1, 0.8);
      } else if (props.environment === 'home_family') {
        raka.group.position.set(-1.3, 0, 1.1);
      } else {
        raka.group.position.set(-0.7, 0, 1.5);
        pakArif.group.position.set(1.3, 0, 1.0);
      }

      pakArif.group.visible = props.showMentor;
      dito.group.visible = props.showClassmate;

      raka.update(elapsed, delta);
      if (pakArif.group.visible) pakArif.update(elapsed + 1.2, delta);
      if (dito.group.visible) dito.update(elapsed + 2.4, delta);

      world.update(
        elapsed,
        props.environment,
        props.inspectedHotspots,
        props.quizCorrectCount,
        props.engineeringSim,
      );
      world.celebrationParticles.visible = props.isCelebration;

      // Smooth damped camera transition
      if (cameraGlideRef.current) {
        _targetCamPos.set(...props.cameraPreset.position);
        _targetLookAt.set(...props.cameraPreset.target);
        const alpha = 1 - Math.exp(-4.2 * delta);
        camera.position.lerp(_targetCamPos, alpha);
        controls.target.lerp(_targetLookAt, alpha);
        if (camera.position.distanceTo(_targetCamPos) < 0.04 && controls.target.distanceTo(_targetLookAt) < 0.04) {
          cameraGlideRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-teal-950 via-slate-900 to-slate-950 p-6 text-white">
        <div className="max-w-md rounded-2xl border border-slate-700 bg-slate-900/95 p-6 text-center">
          <h2 className="font-display text-xl font-bold text-amber-300">Mode Visual 2D Aktif</h2>
          <p className="mt-2 text-sm text-slate-300">
            Perangkat atau peramban saat ini tidak mengaktifkan akselerasi WebGL 3D. Seluruh materi, simulasi, misi,
            dan kuis tetap berjalan penuh secara interaktif.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-slate-950">
      <div ref={mountRef} className="h-full w-full" aria-label="Dunia Virtual 3D Misi Integritas" />
      {hoveredLabel && (
        <div className="pointer-events-none fixed left-1/2 top-20 z-20 -translate-x-1/2 rounded-lg border border-amber-400/50 bg-slate-950/90 px-3.5 py-1.5 text-xs font-medium text-amber-200 shadow-lg">
          Klik objek 3D: {hoveredLabel}
        </div>
      )}
    </div>
  );
};
