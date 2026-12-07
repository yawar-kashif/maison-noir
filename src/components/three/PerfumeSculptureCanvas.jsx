import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { IMAGES } from '../../data/products';

const EDITIONS = [
  {
    id: 'amber',
    name: 'Nocturne d’Ambre',
    notes: 'Smoked Oud · Frankincense',
    liquidColor: '#8B4513',
    attenuation: '#A0522D',
    metalColor: '#C5A87A',
    swatch: '#8B4513',
  },
  {
    id: 'obsidian',
    name: 'Cuir Obsidian',
    notes: 'Black Leather · Vetiver',
    liquidColor: '#2B211B',
    attenuation: '#3D2F27',
    metalColor: '#B49A70',
    swatch: '#1F1B18',
  },
  {
    id: 'bergamot',
    name: 'Lumière d’Or',
    notes: 'Calabrian Bergamot · Iris',
    liquidColor: '#C99E52',
    attenuation: '#D4AC63',
    metalColor: '#D6BE93',
    swatch: '#C99E52',
  },
];

const CAMERA_PRESETS = {
  front: { label: 'Front', position: [0, 0.55, 4.35], target: [0, 0.2, 0] },
  profile: { label: 'Profile', position: [3.2, 0.85, 2.85], target: [0, 0.2, 0] },
  crown: { label: 'Crown', position: [1.4, 2.35, 2.55], target: [0, 0.75, 0] },
};

const _targetVec = new THREE.Vector3();
const _lookVec = new THREE.Vector3();

function detectWebGLSupport() {
  if (typeof window === 'undefined') return { supported: false, isSoftwareGl: true };
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function createLabelTexture(editionName, editionNotes, maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F3EFE6';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle cotton paper grain
  ctx.fillStyle = 'rgba(23, 23, 23, 0.025)';
  for (let i = 0; i < 1600; i += 1) {
    const x = (i * 73) % canvas.width;
    const y = (i * 137) % canvas.height;
    ctx.fillRect(x, y, 2, 1);
  }

  // Hairline border
  ctx.strokeStyle = '#B49A70';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  ctx.fillStyle = '#171717';
  ctx.textAlign = 'center';

  ctx.font = '600 22px Georgia, serif';
  ctx.fillText('MAISON NOIR', canvas.width / 2, 128);

  ctx.fillStyle = '#B49A70';
  ctx.fillRect(canvas.width / 2 - 42, 154, 84, 2);

  ctx.fillStyle = '#171717';
  ctx.font = '500 36px Georgia, serif';
  ctx.fillText(editionName.toUpperCase(), canvas.width / 2, 260);

  ctx.fillStyle = '#77736D';
  ctx.font = '500 18px sans-serif';
  ctx.fillText('EXTRAIT DE PARFUM', canvas.width / 2, 315);

  ctx.fillStyle = '#4A4640';
  ctx.font = '400 20px Georgia, serif';
  ctx.fillText(editionNotes, canvas.width / 2, 410);

  ctx.fillStyle = '#77736D';
  ctx.font = '500 16px sans-serif';
  ctx.fillText('100 ML · 3.4 FL. OZ · PARIS', canvas.width / 2, 540);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy || 4, 8);
  texture.needsUpdate = true;
  return texture;
}

function createTravertineTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#DDD5C7';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 6) {
    const shade = 212 + Math.sin(y * 0.08) * 10;
    ctx.fillStyle = `rgb(${shade}, ${shade - 8}, ${shade - 20})`;
    ctx.fillRect(0, y, 512, 4);
  }

  ctx.fillStyle = 'rgba(130, 118, 102, 0.25)';
  for (let i = 0; i < 420; i += 1) {
    const x = (i * 97) % 512;
    const y = (i * 53) % 512;
    const w = 8 + (i % 24);
    ctx.fillRect(x, y, w, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy || 4, 8);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function StudioEnvironmentSetup({ isSoftwareGl }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      envTarget.dispose();
      scene.environment = null;
    };
  }, [gl, scene, isSoftwareGl]);

  return null;
}

function PerfumeBottleAssembly({
  edition,
  explodeAmount,
  isSoftwareGl,
  autoRotate,
  cameraPreset,
  onUserInteract,
}) {
  const { gl, camera } = useThree();
  const groupRef = useRef(null);
  const capGroupRef = useRef(null);
  const controlsRef = useRef(null);
  const presetActiveRef = useRef(false);
  const maxAnisotropy = gl.capabilities.getMaxAnisotropy();

  useEffect(() => {
    presetActiveRef.current = true;
  }, [cameraPreset]);

  const geometries = useMemo(() => {
    // 1. Flacon glass outer silhouette (LatheGeometry)
    const outerPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.76, 0.0),
      new THREE.Vector2(0.82, 0.06),
      new THREE.Vector2(0.84, 1.32),
      new THREE.Vector2(0.76, 1.54),
      new THREE.Vector2(0.32, 1.68),
      new THREE.Vector2(0.32, 1.92),
      new THREE.Vector2(0.24, 1.92),
    ];
    const glassGeo = new THREE.LatheGeometry(outerPoints, 64);
    glassGeo.computeVertexNormals();

    // 2. Inner liquid chamber
    const liquidPoints = [
      new THREE.Vector2(0.0, 0.16),
      new THREE.Vector2(0.68, 0.16),
      new THREE.Vector2(0.72, 0.22),
      new THREE.Vector2(0.72, 1.24),
      new THREE.Vector2(0.62, 1.34),
      new THREE.Vector2(0.0, 1.34),
    ];
    const liquidGeo = new THREE.LatheGeometry(liquidPoints, 48);
    liquidGeo.computeVertexNormals();

    // 3. Weighted brushed brass cap
    const capPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.41, 0.0),
      new THREE.Vector2(0.42, 0.04),
      new THREE.Vector2(0.42, 0.64),
      new THREE.Vector2(0.39, 0.68),
      new THREE.Vector2(0.0, 0.68),
    ];
    const capGeo = new THREE.LatheGeometry(capPoints, 48);
    capGeo.computeVertexNormals();

    // 4. Curved internal dip-tube
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.85, 0),
      new THREE.Vector3(0.02, 1.15, 0.02),
      new THREE.Vector3(0.14, 0.55, 0.08),
      new THREE.Vector3(0.46, 0.2, 0.18),
    ]);
    const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.022, 12, false);

    // 5. Curved front label cylinder arc
    const labelGeo = new THREE.CylinderGeometry(
      0.846,
      0.846,
      0.92,
      36,
      1,
      true,
      -Math.PI * 0.26,
      Math.PI * 0.52
    );

    return { glassGeo, liquidGeo, capGeo, tubeGeo, labelGeo };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const labelTexture = useMemo(
    () => createLabelTexture(edition.name, edition.notes, maxAnisotropy),
    [edition.name, edition.notes, maxAnisotropy]
  );

  const travertineTexture = useMemo(
    () => createTravertineTexture(maxAnisotropy),
    [maxAnisotropy]
  );

  useEffect(() => {
    return () => {
      labelTexture.dispose();
    };
  }, [labelTexture]);

  useEffect(() => {
    return () => {
      travertineTexture.dispose();
    };
  }, [travertineTexture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (capGroupRef.current) {
      const targetY = 1.9 + explodeAmount * 0.85;
      capGroupRef.current.position.y = THREE.MathUtils.damp(
        capGroupRef.current.position.y,
        targetY,
        6.5,
        dt
      );
    }

    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += dt * 0.22;
    }

    if (presetActiveRef.current && controlsRef.current) {
      const preset = CAMERA_PRESETS[cameraPreset] || CAMERA_PRESETS.front;
      _targetVec.set(...preset.position);
      _lookVec.set(...preset.target);

      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetVec.x, 5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetVec.y, 5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetVec.z, 5, dt);

      controlsRef.current.target.x = THREE.MathUtils.damp(
        controlsRef.current.target.x,
        _lookVec.x,
        5,
        dt
      );
      controlsRef.current.target.y = THREE.MathUtils.damp(
        controlsRef.current.target.y,
        _lookVec.y,
        5,
        dt
      );
      controlsRef.current.target.z = THREE.MathUtils.damp(
        controlsRef.current.target.z,
        _lookVec.z,
        5,
        dt
      );
      controlsRef.current.update();

      if (camera.position.distanceTo(_targetVec) < 0.025) {
        presetActiveRef.current = false;
      }
    }
  });

  return (
    <>
      <StudioEnvironmentSetup isSoftwareGl={isSoftwareGl} />

      <hemisphereLight args={['#F5F2EB', '#3C3630', 0.65]} />
      <directionalLight
        position={[4.5, 6.2, 4.2]}
        intensity={2.1}
        color="#FFF3DF"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-4.5, 3.0, -3.5]} intensity={1.15} color="#D8CFC2" />
      <pointLight position={[0, 1.4, -2.5]} intensity={1.4} color="#FFE4B5" />

      <group ref={groupRef} position={[0, -0.78, 0]}>
        {/* Grounded Travertine Stone Plinth */}
        <mesh position={[0, -0.16, 0]} receiveShadow>
          <cylinderGeometry args={[1.45, 1.52, 0.32, 64]} />
          <meshStandardMaterial
            map={travertineTexture}
            roughness={0.84}
            metalness={0.04}
          />
        </mesh>

        {/* Soft Contact Grounding Disc */}
        <mesh position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.98, 48]} />
          <meshBasicMaterial color="#171717" transparent opacity={0.22} depthWrite={false} />
        </mesh>

        {/* Inner Fragrance Liquid */}
        <mesh geometry={geometries.liquidGeo} renderOrder={1}>
          <meshPhysicalMaterial
            color={edition.liquidColor}
            roughness={0.12}
            metalness={0.0}
            clearcoat={0.9}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Curved Glass Dip Tube */}
        <mesh geometry={geometries.tubeGeo} renderOrder={2}>
          <meshPhysicalMaterial
            color="#EFECE4"
            roughness={0.15}
            metalness={0.1}
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Heavy Optical Glass Flacon */}
        <mesh geometry={geometries.glassGeo} castShadow renderOrder={3}>
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.06}
            metalness={0.0}
            ior={1.54}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            transmission={isSoftwareGl ? 0 : 0.88}
            thickness={0.85}
            attenuationColor={edition.attenuation}
            attenuationDistance={1.4}
            transparent
            opacity={isSoftwareGl ? 0.36 : 1}
            depthWrite={false}
          />
        </mesh>

        {/* Front Cotton-Paper Apothecary Label */}
        <mesh geometry={geometries.labelGeo} position={[0, 0.72, 0]} renderOrder={4}>
          <meshStandardMaterial
            map={labelTexture}
            roughness={0.88}
            metalness={0.02}
            polygonOffset
            polygonOffsetFactor={-1}
            polygonOffsetUnits={-1}
          />
        </mesh>

        {/* Brushed Champagne Gold Collar */}
        <mesh position={[0, 1.8, 0]} castShadow>
          <cylinderGeometry args={[0.33, 0.34, 0.24, 48]} />
          <meshPhysicalMaterial
            color={edition.metalColor}
            metalness={0.92}
            roughness={0.22}
            anisotropy={0.8}
          />
        </mesh>

        {/* Atomizer Spray Nozzle */}
        <mesh position={[0, 1.98, 0]}>
          <cylinderGeometry args={[0.13, 0.14, 0.16, 32]} />
          <meshPhysicalMaterial
            color={edition.metalColor}
            metalness={0.95}
            roughness={0.16}
          />
        </mesh>
        <mesh position={[0, 2.0, 0.135]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.02, 20]} />
          <meshStandardMaterial color="#171717" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Weighted Brushed-Brass Cap (animates vertically with explodeAmount) */}
        <group ref={capGroupRef} position={[0, 1.9, 0]}>
          <mesh geometry={geometries.capGeo} castShadow>
            <meshPhysicalMaterial
              color={edition.metalColor}
              metalness={0.94}
              roughness={0.2}
              anisotropy={0.85}
              clearcoat={0.35}
            />
          </mesh>
          <mesh position={[0, 0.685, 0]}>
            <cylinderGeometry args={[0.31, 0.31, 0.015, 36]} />
            <meshStandardMaterial color="#171717" roughness={0.42} metalness={0.5} />
          </mesh>
        </group>
      </group>

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom
        minDistance={2.8}
        maxDistance={6.2}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI / 2 - 0.05}
        enableDamping={!isSoftwareGl}
        dampingFactor={0.07}
        onStart={() => {
          presetActiveRef.current = false;
          onUserInteract?.();
        }}
      />
    </>
  );
}

function StaticFallbackView({ edition }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#181715]">
      <img
        src={IMAGES.parfumFlacon}
        alt={`${edition.name} artisanal fragrance flacon`}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-6 right-6 text-[#F5F2EB]">
        <p className="text-xs tracking-[0.2em] uppercase text-[#B49A70]">
          Atelier Fragrance Study
        </p>
        <p className="font-serif text-2xl mt-1">{edition.name}</p>
      </div>
    </div>
  );
}

export default function PerfumeSculptureCanvas() {
  const [editionId, setEditionId] = useState('amber');
  const [explodeAmount, setExplodeAmount] = useState(0.25);
  const [autoRotate, setAutoRotate] = useState(true);
  const [cameraPreset, setCameraPreset] = useState('front');
  const [dockVisible, setDockVisible] = useState(true);

  const webglStatus = useMemo(() => detectWebGLSupport(), []);
  const edition = useMemo(
    () => EDITIONS.find((item) => item.id === editionId) || EDITIONS[0],
    [editionId]
  );

  const fallback = <StaticFallbackView edition={edition} />;

  return (
    <div className="relative w-full h-[540px] sm:h-[620px] lg:h-[680px] bg-[#161513] overflow-hidden border border-[#2C2925]">
      {/* Minimal Top-Left Spec Label (Zero Viewport Occlusion) */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#B49A70]">
          3D Object Study · Interactive
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F2EB] mt-1">
          {edition.name}
        </h3>
        <p className="text-xs text-[#A39E96] mt-0.5">{edition.notes}</p>
      </div>

      {/* 3D Canvas Viewport */}
      {webglStatus.supported ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              shadows={!webglStatus.isSoftwareGl}
              dpr={webglStatus.isSoftwareGl ? 1 : [1, 2]}
              camera={{ position: [0, 0.55, 4.35], fov: 36 }}
              gl={{
                antialias: !webglStatus.isSoftwareGl,
                powerPreference: 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
              }}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            >
              <color attach="background" args={['#161513']} />
              <fog attach="fog" args={['#161513', 6, 13]} />
              <PerfumeBottleAssembly
                edition={edition}
                explodeAmount={explodeAmount}
                isSoftwareGl={webglStatus.isSoftwareGl}
                autoRotate={autoRotate}
                cameraPreset={cameraPreset}
                onUserInteract={() => setAutoRotate(false)}
              />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}

      {/* Collapsible Bottom Control Dock (Solid/Translucent without backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[min(900px,94%)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockVisible((prev) => !prev)}
          className="mb-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#1D1B18]/95 border border-[#35312B] text-[11px] tracking-[0.16em] uppercase text-[#D8D1C5] hover:text-[#F5F2EB] transition-colors whitespace-nowrap"
        >
          {dockVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{dockVisible ? 'Hide Controls' : 'Show Controls'}</span>
        </button>

        {dockVisible && (
          <div className="w-full bg-[#191714]/95 border border-[#332F29] px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-[#F5F2EB]">
            {/* Edition Finish Swatches */}
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] tracking-[0.16em] uppercase text-[#9E978E] whitespace-nowrap">
                Elixir
              </span>
              <div className="flex items-center gap-2">
                {EDITIONS.map((item) => {
                  const active = item.id === editionId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setEditionId(item.id)}
                      title={item.name}
                      aria-label={`Select ${item.name}`}
                      className={`w-6 h-6 rounded-full border transition-transform ${
                        active
                          ? 'border-[#B49A70] scale-110 ring-1 ring-[#B49A70]'
                          : 'border-[#4A453E] hover:scale-105'
                      }`}
                      style={{ backgroundColor: item.swatch }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Cap Elevation / Exploded Inspection Slider */}
            <div className="flex items-center gap-3 min-w-[180px] flex-1 max-w-[240px]">
              <label
                htmlFor="cap-elevation-slider"
                className="text-[11px] tracking-[0.16em] uppercase text-[#9E978E] whitespace-nowrap"
              >
                Atomizer
              </label>
              <input
                id="cap-elevation-slider"
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={explodeAmount}
                onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
                className="w-full accent-[#B49A70] cursor-pointer"
              />
            </div>

            {/* Camera Angle Presets & Orbit Reset */}
            <div className="flex items-center gap-1.5">
              {Object.entries(CAMERA_PRESETS).map(([key, preset]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCameraPreset(key)}
                  className={`px-2.5 py-1 text-[11px] tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
                    cameraPreset === key
                      ? 'bg-[#B49A70] text-[#111111] font-medium'
                      : 'text-[#C8C2B8] hover:text-[#F5F2EB] border border-[#35312B]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setCameraPreset('front');
                  setExplodeAmount(0);
                  setAutoRotate(true);
                }}
                aria-label="Reset 3D view"
                title="Reset View"
                className="p-1.5 border border-[#35312B] text-[#C8C2B8] hover:text-[#F5F2EB] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
