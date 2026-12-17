import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { SpiceMotifFloat } from './MotionReveal';

const COMPARTMENTS = [
  {
    tier: 'Top Compartment',
    name: 'Dal Tadka',
    detail: 'Tempered yellow lentils with ghee, cumin & whole red chilli',
  },
  {
    tier: 'Second Compartment',
    name: 'Jeera Rice',
    detail: 'Fluffy aged basmati rice tossed with toasted cumin & coriander',
  },
  {
    tier: 'Third Compartment',
    name: 'Phulka & Sabzi',
    detail: 'Soft whole-wheat chapatis beside spiced seasonal vegetable sabzi',
  },
  {
    tier: 'Base Compartment',
    name: 'Aam Ka Achar & Salad',
    detail: 'Homemade spiced mango pickle, crisp red onion & lime wedge',
  },
];

// Reusable math objects outside animation loop (zero GC)
const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 0.35, 0);

function createSteelTextures() {
  const size = 256;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = '#404040';
  rCtx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    const shade = 52 + Math.floor(Math.sin(y * 0.7) * 14 + (Math.random() - 0.5) * 20);
    rCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    rCtx.fillRect(0, y, size, 1);
  }
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 1);
  return roughnessMap;
}

function createFoodTexture(
  kind: 'dal' | 'rice' | 'roti_sabzi' | 'pickle_salad',
  maxAniso: number,
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  if (kind === 'dal') {
    const grad = ctx.createRadialGradient(cx - 30, cy - 30, 20, cx, cy, 240);
    grad.addColorStop(0, '#F3B82E');
    grad.addColorStop(0.55, '#DC8D15');
    grad.addColorStop(1, '#B3620C');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 420; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 235;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 224, 130, 0.35)' : 'rgba(145, 72, 12, 0.25)';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2 + Math.random() * 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = '#9C2518';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0.2, 2.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - 10, cy + 12, 50, 3.1, 5.2);
    ctx.stroke();

    for (let i = 0; i < 45; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 140;
      ctx.fillStyle = i % 3 === 0 ? '#2D1E12' : '#4E2C12';
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4, 2, a, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'rice') {
    ctx.fillStyle = '#F3EFE4';
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 1200; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 240;
      const gx = cx + Math.cos(a) * r;
      const gy = cy + Math.sin(a) * r;
      const rot = Math.random() * Math.PI;
      ctx.fillStyle = i % 4 === 0 ? '#EAE2CF' : i % 7 === 0 ? '#FFFFFF' : '#F8F5EC';
      ctx.beginPath();
      ctx.ellipse(gx, gy, 7, 2.4, rot, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 75; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 210;
      const gx = cx + Math.cos(a) * r;
      const gy = cy + Math.sin(a) * r;
      ctx.fillStyle = '#53351C';
      ctx.beginPath();
      ctx.ellipse(gx, gy, 5.5, 1.8, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'roti_sabzi') {
    ctx.fillStyle = '#D5DADF';
    ctx.fillRect(0, 0, size, size);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 240, Math.PI * 0.5, Math.PI * 1.5);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#C6611E';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = i % 3 === 0 ? '#E8A838' : i % 5 === 0 ? '#3E6B3E' : '#9E3818';
      ctx.beginPath();
      ctx.arc(Math.random() * cx, Math.random() * size, 8 + Math.random() * 14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 240, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#DFC191';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 38; i++) {
      ctx.fillStyle = 'rgba(110, 62, 24, 0.55)';
      ctx.beginPath();
      ctx.arc(cx + Math.random() * 210, cy + (Math.random() - 0.5) * 340, 5 + Math.random() * 11, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else {
    ctx.fillStyle = '#D5DADF';
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = '#A62B21';
    ctx.beginPath();
    ctx.arc(cx - 70, cy, 115, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 55; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#D97B1E' : '#4C1B14';
      ctx.beginPath();
      ctx.arc(cx - 70 + (Math.random() - 0.5) * 140, cy + (Math.random() - 0.5) * 140, 4 + Math.random() * 8, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 5; i++) {
      const sx = cx + 65 + (i % 2) * 35;
      const sy = cy - 70 + i * 38;
      ctx.fillStyle = '#9BC86A';
      ctx.beginPath();
      ctx.arc(sx, sy, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#DFF0C8';
      ctx.beginPath();
      ctx.arc(sx, sy, 26, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#9C3B5B';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx + 55, cy + 50, 36, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

export function TiffinHero3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeTierIdx, setActiveTierIdx] = useState<number>(0);
  const [webglFailed, setWebglFailed] = useState(false);

  // Track scroll progress within the sticky 3D tiffin stage
  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const maxScroll = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
      const raw = THREE.MathUtils.clamp(-rect.top / maxScroll, 0, 1);
      progressRef.current = raw;
      setScrollProgress(raw);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Initialize Three.js Scene once with transparent background so DABBA backdrop shows behind it
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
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
        alpha: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(0, 1.85, 6.0);
    camera.lookAt(0, 0.35, 0);

    // Studio environment reflection for realistic brushed stainless steel
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemiLight = new THREE.HemisphereLight('#FFFBF2', '#CBB9A0', 0.78);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF3DC', 2.2);
    keyLight.position.set(4.5, 7.5, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#FFE2B8', 1.3);
    rimLight.position.set(-4.5, 3.8, -4.0);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight('#FFFFFF', 2.4, 4.5, 3.2);
      softbox.position.set(3.2, 4.2, 3.0);
      softbox.lookAt(0, 0.4, 0);
      scene.add(softbox);
    }

    // Soft radial contact shadow plane beneath the tiffin
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const sGrad = sCtx.createRadialGradient(128, 128, 16, 128, 128, 124);
    sGrad.addColorStop(0, 'rgba(31, 26, 22, 0.34)');
    sGrad.addColorStop(0.55, 'rgba(31, 26, 22, 0.14)');
    sGrad.addColorStop(1, 'rgba(31, 26, 22, 0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);
    const contactShadowTex = new THREE.CanvasTexture(shadowCanvas);
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -1.1;
    scene.add(contactShadow);

    // Materials
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const steelRoughMap = createSteelTextures();

    const brushedSteelMat = new THREE.MeshPhysicalMaterial({
      color: '#DCE1E6',
      metalness: 0.94,
      roughness: 0.22,
      roughnessMap: steelRoughMap,
      clearcoat: 0.25,
      clearcoatRoughness: 0.25,
      envMapIntensity: 1.35,
    });

    const polishedRimMat = new THREE.MeshPhysicalMaterial({
      color: '#EEF2F5',
      metalness: 0.98,
      roughness: 0.12,
      envMapIntensity: 1.48,
    });

    const innerSteelMat = new THREE.MeshStandardMaterial({
      color: '#C7CDD4',
      metalness: 0.88,
      roughness: 0.28,
      side: THREE.DoubleSide,
    });

    const brassAccentMat = new THREE.MeshStandardMaterial({
      color: '#C88A2E',
      metalness: 0.86,
      roughness: 0.24,
    });

    const tierRadius = 1.02;
    const tierHeight = 0.52;
    const tierProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(tierRadius - 0.08, 0.0),
      new THREE.Vector2(tierRadius - 0.03, 0.06),
      new THREE.Vector2(tierRadius, 0.1),
      new THREE.Vector2(tierRadius, tierHeight - 0.04),
      new THREE.Vector2(tierRadius + 0.045, tierHeight - 0.015),
      new THREE.Vector2(tierRadius + 0.045, tierHeight),
      new THREE.Vector2(tierRadius - 0.025, tierHeight),
      new THREE.Vector2(tierRadius - 0.03, 0.08),
      new THREE.Vector2(0.0, 0.08),
    ];
    const tierGeo = new THREE.LatheGeometry(tierProfile, 64);
    tierGeo.computeVertexNormals();

    const foodTextures = {
      dal: createFoodTexture('dal', maxAniso),
      rice: createFoodTexture('rice', maxAniso),
      roti_sabzi: createFoodTexture('roti_sabzi', maxAniso),
      pickle_salad: createFoodTexture('pickle_salad', maxAniso),
    };

    const tiffinRoot = new THREE.Group();
    tiffinRoot.position.y = -1.08;
    scene.add(tiffinRoot);

    const tierConfigs: Array<{
      kind: 'dal' | 'rice' | 'roti_sabzi' | 'pickle_salad';
      baseY: number;
      openPos: THREE.Vector3;
    }> = [
      { kind: 'pickle_salad', baseY: 0.0, openPos: new THREE.Vector3(-1.45, 0.05, 0.35) },
      { kind: 'roti_sabzi', baseY: 0.5, openPos: new THREE.Vector3(-0.48, 0.58, -0.35) },
      { kind: 'rice', baseY: 1.0, openPos: new THREE.Vector3(0.48, 1.08, 0.32) },
      { kind: 'dal', baseY: 1.5, openPos: new THREE.Vector3(1.42, 1.54, -0.25) },
    ];

    const tierGroups: THREE.Group[] = [];

    tierConfigs.forEach((cfg) => {
      const g = new THREE.Group();
      g.position.set(0, cfg.baseY, 0);

      const bowl = new THREE.Mesh(tierGeo, brushedSteelMat);
      bowl.castShadow = !isSoftwareGl;
      bowl.receiveShadow = !isSoftwareGl;
      g.add(bowl);

      const rimRing = new THREE.Mesh(
        new THREE.TorusGeometry(tierRadius + 0.015, 0.024, 14, 64),
        polishedRimMat,
      );
      rimRing.rotation.x = Math.PI / 2;
      rimRing.position.y = tierHeight - 0.01;
      g.add(rimRing);

      const foodMat = new THREE.MeshStandardMaterial({
        map: foodTextures[cfg.kind],
        roughness: cfg.kind === 'dal' ? 0.24 : 0.65,
        metalness: cfg.kind === 'dal' ? 0.06 : 0.0,
      });
      const foodDisc = new THREE.Mesh(new THREE.CircleGeometry(tierRadius - 0.04, 56), foodMat);
      foodDisc.rotation.x = -Math.PI / 2;
      foodDisc.position.y = tierHeight - 0.11;
      foodDisc.receiveShadow = !isSoftwareGl;
      g.add(foodDisc);

      if (cfg.kind === 'dal') {
        const chilliCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.22, tierHeight - 0.08, -0.1),
          new THREE.Vector3(-0.04, tierHeight - 0.06, 0.05),
          new THREE.Vector3(0.16, tierHeight - 0.08, -0.02),
        ]);
        const chilli = new THREE.Mesh(
          new THREE.TubeGeometry(chilliCurve, 12, 0.032, 8, false),
          new THREE.MeshStandardMaterial({ color: '#9D1D14', roughness: 0.35 }),
        );
        g.add(chilli);

        const herbMat = new THREE.MeshStandardMaterial({ color: '#2E6A3A', roughness: 0.6 });
        for (let i = 0; i < 6; i++) {
          const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), herbMat);
          leaf.scale.set(1.2, 0.2, 0.8);
          leaf.position.set(
            Math.cos(i * 1.1) * 0.28,
            tierHeight - 0.09,
            Math.sin(i * 1.1) * 0.24,
          );
          g.add(leaf);
        }
      } else if (cfg.kind === 'rice') {
        const riceDome = new THREE.Mesh(
          new THREE.SphereGeometry(0.82, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.36),
          new THREE.MeshStandardMaterial({
            map: foodTextures.rice,
            roughness: 0.78,
          }),
        );
        riceDome.scale.set(1.05, 0.36, 1.05);
        riceDome.position.y = tierHeight - 0.22;
        g.add(riceDome);

        const herb = new THREE.Mesh(
          new THREE.SphereGeometry(0.07, 8, 6),
          new THREE.MeshStandardMaterial({ color: '#2E6A3A', roughness: 0.6 }),
        );
        herb.scale.set(1.4, 0.2, 0.9);
        herb.position.set(0.05, tierHeight - 0.01, 0.04);
        g.add(herb);
      } else if (cfg.kind === 'roti_sabzi') {
        const divider = new THREE.Mesh(
          new THREE.BoxGeometry(0.03, 0.28, tierRadius * 1.84),
          innerSteelMat,
        );
        divider.position.set(0, tierHeight - 0.22, 0);
        g.add(divider);

        const chapatiMat = new THREE.MeshStandardMaterial({
          color: '#E0C08D',
          roughness: 0.85,
        });
        for (let c = 0; c < 3; c++) {
          const chapati = new THREE.Mesh(
            new THREE.CylinderGeometry(0.38, 0.39, 0.025, 28, 1, false, 0, Math.PI),
            chapatiMat,
          );
          chapati.position.set(0.24, tierHeight - 0.1 + c * 0.032, 0);
          chapati.rotation.y = -Math.PI / 2 + (c - 1) * 0.12;
          g.add(chapati);
        }
      } else if (cfg.kind === 'pickle_salad') {
        const katori = new THREE.Mesh(
          new THREE.CylinderGeometry(0.42, 0.36, 0.24, 32, 1, true),
          innerSteelMat,
        );
        katori.position.set(-0.34, tierHeight - 0.18, 0);
        g.add(katori);
      }

      tiffinRoot.add(g);
      tierGroups.push(g);
    });

    // Top Lid
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 2.0, 0);
    const lidProfile = [
      new THREE.Vector2(tierRadius + 0.055, -0.06),
      new THREE.Vector2(tierRadius + 0.055, 0.02),
      new THREE.Vector2(tierRadius + 0.01, 0.07),
      new THREE.Vector2(0.65, 0.14),
      new THREE.Vector2(0.0, 0.16),
    ];
    const lidGeo = new THREE.LatheGeometry(lidProfile, 64);
    lidGeo.computeVertexNormals();
    const lidMesh = new THREE.Mesh(lidGeo, polishedRimMat);
    lidMesh.castShadow = !isSoftwareGl;
    lidGroup.add(lidMesh);

    const lidKnob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.11, 0.09, 24),
      brassAccentMat,
    );
    lidKnob.position.y = 0.19;
    lidGroup.add(lidKnob);
    tiffinRoot.add(lidGroup);

    // Side Locking Frame Straps + Twin Spring Clasps + Carrying Handle
    const leftStrapPivot = new THREE.Group();
    leftStrapPivot.position.set(-(tierRadius + 0.075), 0.12, 0);
    const strapGeo = new THREE.BoxGeometry(0.055, 2.05, 0.18);
    const leftStrap = new THREE.Mesh(strapGeo, polishedRimMat);
    leftStrap.position.y = 1.02;
    leftStrapPivot.add(leftStrap);
    const leftLatch = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.22), brassAccentMat);
    leftLatch.position.set(-0.02, 1.94, 0);
    leftStrapPivot.add(leftLatch);
    tiffinRoot.add(leftStrapPivot);

    const rightStrapPivot = new THREE.Group();
    rightStrapPivot.position.set(tierRadius + 0.075, 0.12, 0);
    const rightStrap = new THREE.Mesh(strapGeo, polishedRimMat);
    rightStrap.position.y = 1.02;
    rightStrapPivot.add(rightStrap);
    const rightLatch = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.22), brassAccentMat);
    rightLatch.position.set(0.02, 1.94, 0);
    rightStrapPivot.add(rightLatch);
    tiffinRoot.add(rightStrapPivot);

    const handleArchPivot = new THREE.Group();
    handleArchPivot.position.set(0, 2.15, 0);
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-(tierRadius + 0.075), -0.05, 0),
      new THREE.Vector3(-(tierRadius + 0.02), 0.34, 0),
      new THREE.Vector3(0, 0.44, 0),
      new THREE.Vector3(tierRadius + 0.02, 0.34, 0),
      new THREE.Vector3(tierRadius + 0.075, -0.05, 0),
    ]);
    const handleArch = new THREE.Mesh(
      new THREE.TubeGeometry(archCurve, 32, 0.045, 12, false),
      polishedRimMat,
    );
    handleArchPivot.add(handleArch);
    tiffinRoot.add(handleArchPivot);

    // Warm Rising Steam ShaderMaterial
    const steamMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float sway = sin(pos.y * 3.2 - uTime * 1.6) * 0.11 * uv.y;
          pos.x += sway;
          pos.z += cos(pos.y * 2.5 - uTime * 1.2) * 0.06 * uv.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uOpacity;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          float n1 = noise(vec2(vUv.x * 3.5, vUv.y * 2.4 - uTime * 0.55));
          float n2 = noise(vec2(vUv.x * 6.0 + 1.7, vUv.y * 4.5 - uTime * 0.9));
          float wisp = smoothstep(0.32, 0.85, n1 * 0.65 + n2 * 0.35);
          float edgeX = smoothstep(0.0, 0.38, vUv.x) * smoothstep(1.0, 0.62, vUv.x);
          float edgeY = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
          float alpha = wisp * edgeX * edgeY * uOpacity * 0.45;
          gl_FragColor = vec4(0.98, 0.95, 0.90, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    tierGroups.forEach((tg, idx) => {
      if (idx === 0) return;
      for (let p = 0; p < 2; p++) {
        const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.45, 8, 14), steamMat);
        plane.position.set(0, tierHeight + 0.6, 0);
        plane.rotation.y = p * (Math.PI / 2) + 0.3;
        tg.add(plane);
      }
    });

    // Floating 3D Ingredients around the Tiffin
    const spiceGroup = new THREE.Group();
    tiffinRoot.add(spiceGroup);

    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.09, 0.08, 0.04, 0.19);
    leafShape.quadraticCurveTo(0, 0.24, -0.04, 0.19);
    leafShape.quadraticCurveTo(-0.09, 0.08, 0, 0);
    const leafGeo = new THREE.ShapeGeometry(leafShape);
    const leafMat = new THREE.MeshStandardMaterial({
      color: '#2F723B',
      roughness: 0.55,
      side: THREE.DoubleSide,
    });
    const cardamomMat = new THREE.MeshStandardMaterial({ color: '#6E8F43', roughness: 0.5 });
    const spiceChilliMat = new THREE.MeshStandardMaterial({ color: '#A62B21', roughness: 0.38 });
    const aniseMat = new THREE.MeshStandardMaterial({ color: '#5E3820', roughness: 0.72 });

    interface FloatingItem {
      mesh: THREE.Object3D;
      targetOffset: THREE.Vector3;
      phase: number;
      rotSpeed: number;
    }
    const floatingItems: FloatingItem[] = [];

    const spiceSpecs = [
      { type: 'leaf', pos: new THREE.Vector3(2.2, 2.35, 0.4) },
      { type: 'leaf', pos: new THREE.Vector3(-2.1, 1.95, 0.65) },
      { type: 'leaf', pos: new THREE.Vector3(0.7, 2.55, -0.75) },
      { type: 'leaf', pos: new THREE.Vector3(-1.1, 2.4, -0.5) },
      { type: 'chilli', pos: new THREE.Vector3(1.95, 1.6, -0.8) },
      { type: 'chilli', pos: new THREE.Vector3(-1.85, 1.15, 0.9) },
      { type: 'cardamom', pos: new THREE.Vector3(0.1, 2.45, 0.95) },
      { type: 'cardamom', pos: new THREE.Vector3(1.15, 1.2, 1.05) },
      { type: 'anise', pos: new THREE.Vector3(-0.75, 1.85, 1.05) },
      { type: 'anise', pos: new THREE.Vector3(2.3, 2.0, -0.35) },
    ];

    spiceSpecs.forEach((spec, idx) => {
      let obj: THREE.Object3D;
      if (spec.type === 'leaf') {
        const m = new THREE.Mesh(leafGeo, leafMat);
        m.scale.setScalar(0.88 + (idx % 3) * 0.16);
        obj = m;
      } else if (spec.type === 'chilli') {
        const c = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.12, 0, 0),
          new THREE.Vector3(0, 0.05, 0.02),
          new THREE.Vector3(0.12, -0.02, 0),
        ]);
        obj = new THREE.Mesh(new THREE.TubeGeometry(c, 10, 0.024, 8, false), spiceChilliMat);
      } else if (spec.type === 'cardamom') {
        obj = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.06, 6, 10), cardamomMat);
      } else {
        const grp = new THREE.Group();
        for (let p = 0; p < 6; p++) {
          const arm = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.08, 6), aniseMat);
          arm.rotation.z = Math.PI / 2;
          arm.rotation.y = (p * Math.PI * 2) / 6;
          arm.position.set(Math.cos((p * Math.PI * 2) / 6) * 0.03, 0, Math.sin((p * Math.PI * 2) / 6) * 0.03);
          grp.add(arm);
        }
        obj = grp;
      }
      obj.scale.setScalar(0.001);
      spiceGroup.add(obj);
      floatingItems.push({
        mesh: obj,
        targetOffset: spec.pos,
        phase: idx * 0.9,
        rotSpeed: 0.4 + (idx % 3) * 0.25,
      });
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let smoothedProgress = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      smoothedProgress = THREE.MathUtils.damp(smoothedProgress, progressRef.current, 6.5, dt);
      const p = smoothedProgress;

      // 1. Unlatch clips & swing straps
      const clipFactor = THREE.MathUtils.smoothstep(p, 0.12, 0.34);
      leftStrapPivot.rotation.z = THREE.MathUtils.lerp(0, 0.42, clipFactor);
      rightStrapPivot.rotation.z = THREE.MathUtils.lerp(0, -0.42, clipFactor);
      handleArchPivot.rotation.x = THREE.MathUtils.lerp(0, -1.15, clipFactor);
      handleArchPivot.position.y = THREE.MathUtils.lerp(2.15, 2.38, clipFactor);

      // 2. Lift lid
      const lidFactor = THREE.MathUtils.smoothstep(p, 0.28, 0.56);
      lidGroup.position.set(
        THREE.MathUtils.lerp(0, 2.45, lidFactor),
        THREE.MathUtils.lerp(2.0, 2.25, lidFactor) + Math.sin(lidFactor * Math.PI) * 0.65,
        THREE.MathUtils.lerp(0, -0.55, lidFactor),
      );
      lidGroup.rotation.z = THREE.MathUtils.lerp(0, -0.35, lidFactor);
      lidGroup.rotation.x = THREE.MathUtils.lerp(0, 0.2, lidFactor);

      // 3. Compartments fan open one by one
      tierConfigs.forEach((cfg, idx) => {
        const orderIndex = 3 - idx;
        const startP = 0.34 + orderIndex * 0.085;
        const endP = startP + 0.26;
        const openT = THREE.MathUtils.smoothstep(p, startP, endP);

        tierGroups[idx].position.set(
          THREE.MathUtils.lerp(0, cfg.openPos.x, openT),
          THREE.MathUtils.lerp(cfg.baseY, cfg.openPos.y, openT),
          THREE.MathUtils.lerp(0, cfg.openPos.z, openT),
        );
        tierGroups[idx].rotation.x = THREE.MathUtils.lerp(0, 0.14, openT);
      });

      // 4. Steam
      const steamT = THREE.MathUtils.smoothstep(p, 0.42, 0.75);
      steamMat.uniforms.uTime.value = elapsed;
      steamMat.uniforms.uOpacity.value = steamT;

      // 5. Floating spices
      const spiceT = THREE.MathUtils.smoothstep(p, 0.52, 0.88);
      floatingItems.forEach((item) => {
        const s = THREE.MathUtils.lerp(0.001, 1.0, spiceT);
        item.mesh.scale.setScalar(s);
        item.mesh.position.set(
          item.targetOffset.x + Math.sin(elapsed * 0.9 + item.phase) * 0.09,
          item.targetOffset.y + Math.cos(elapsed * 1.1 + item.phase) * 0.11,
          item.targetOffset.z + Math.sin(elapsed * 0.7 + item.phase) * 0.08,
        );
        item.mesh.rotation.y = elapsed * item.rotSpeed + item.phase;
        item.mesh.rotation.x = Math.sin(elapsed * 0.8 + item.phase) * 0.35;
      });

      // 6. Camera zoom in then zoom out to reveal complete feast
      const zoomInT = THREE.MathUtils.smoothstep(p, 0.05, 0.35);
      const revealT = THREE.MathUtils.smoothstep(p, 0.65, 1.0);

      const px = pointerRef.current.x * 0.35;
      const py = pointerRef.current.y * 0.2;

      const midX = THREE.MathUtils.lerp(0, 0.25, zoomInT);
      const midY = THREE.MathUtils.lerp(1.85, 2.75, zoomInT);
      const midZ = THREE.MathUtils.lerp(6.0, 4.65, zoomInT);

      _camTargetPos.set(
        THREE.MathUtils.lerp(midX, 0.05, revealT) + px,
        THREE.MathUtils.lerp(midY, 4.1, revealT) + py,
        THREE.MathUtils.lerp(midZ, 6.85, revealT),
      );
      _camTargetLook.set(0, THREE.MathUtils.lerp(0.35, 0.45, revealT), 0);

      camera.position.x = THREE.MathUtils.damp(camera.position.x, _camTargetPos.x, 5.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _camTargetPos.y, 5.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _camTargetPos.z, 5.5, dt);
      _currentLook.lerp(_camTargetLook, 1 - Math.exp(-5.5 * dt));
      camera.lookAt(_currentLook);

      tiffinRoot.rotation.y = Math.sin(elapsed * 0.55) * 0.1 * (1 - revealT * 0.45) + px * 0.25;
      tiffinRoot.position.y = -1.08 + Math.sin(elapsed * 1.1) * 0.025 * (1 - revealT);

      const shadowScale = THREE.MathUtils.lerp(1.0, 1.75, THREE.MathUtils.smoothstep(p, 0.35, 0.8));
      contactShadow.scale.set(shadowScale, shadowScale * 0.85, 1);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material.dispose();
          }
        }
      });
      steelRoughMap.dispose();
      contactShadowTex.dispose();
      Object.values(foodTextures).forEach((t) => t.dispose());
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
  };

  const scrollCueOpacity = THREE.MathUtils.clamp(1 - scrollProgress * 6, 0, 1);
  const revealedOpacity = THREE.MathUtils.clamp((scrollProgress - 0.45) * 3.5, 0, 1);
  const brandScale = 1 + scrollProgress * 0.14;
  const brandTranslateY = -scrollProgress * 28;

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive 3D Stainless-Steel Tiffin Experience"
      className="relative w-full h-[240vh] bg-[#FAF6EE]"
    >
      <div
        onPointerMove={handlePointerMove}
        className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center"
      >
        {/* Background Layer: Warm Aura, Rotating Botanical Rings, and Main DABBA Brand Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden"
        >
          {/* Soft Warm Turmeric Studio Glow */}
          <div
            className="w-[min(78vw,680px)] h-[min(78vw,680px)] rounded-full transition-transform duration-300"
            style={{
              background:
                'radial-gradient(circle, rgba(224,159,31,0.16) 0%, rgba(200,90,23,0.06) 45%, rgba(250,246,238,0) 72%)',
              transform: `scale(${1 + scrollProgress * 0.25})`,
            }}
          />

          {/* Concentric Animated Motion Rings */}
          <svg
            viewBox="0 0 500 500"
            className="absolute w-[min(86vw,640px)] h-[min(86vw,640px)] animate-spin-slow opacity-45"
          >
            <circle
              cx="250"
              cy="250"
              r="225"
              fill="none"
              stroke="#CBBBA5"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
          </svg>
          <svg
            viewBox="0 0 500 500"
            className="absolute w-[min(68vw,480px)] h-[min(68vw,480px)] animate-spin-reverse opacity-35"
          >
            <circle
              cx="250"
              cy="250"
              r="210"
              fill="none"
              stroke="#E09F1F"
              strokeWidth="1.2"
              strokeDasharray="3 14"
            />
          </svg>

          {/* Monumental DABBA Brand Name in Animation Background */}
          <span
            className="absolute font-display font-bold tracking-[0.06em] text-[#E6DAC4] select-none leading-none whitespace-nowrap"
            style={{
              fontSize: 'clamp(5.2rem, 19vw, 17rem)',
              transform: `translateY(${brandTranslateY}px) scale(${brandScale})`,
            }}
          >
            DABBA
          </span>

          {/* Ambient Floating Spice Motion Graphics */}
          <SpiceMotifFloat
            variant="leaf"
            className="absolute top-[18%] left-[10%] w-14 h-14 opacity-80"
          />
          <SpiceMotifFloat
            variant="anise"
            className="absolute top-[22%] right-[12%] w-16 h-16 opacity-80"
          />
          <SpiceMotifFloat
            variant="cardamom"
            className="absolute bottom-[22%] left-[14%] w-12 h-12 opacity-80"
          />
          <SpiceMotifFloat
            variant="leaf"
            className="absolute bottom-[20%] right-[13%] w-12 h-12 opacity-75"
          />
        </div>

        {/* Dedicated 3D WebGL Mount Container (transparent over DABBA backdrop) */}
        <div ref={canvasMountRef} className="relative z-10 w-full h-full" />

        {/* Graceful Fallback if WebGL unavailable */}
        {webglFailed && (
          <div className="absolute inset-0 z-10 flex items-center justify-center p-8">
            <img
              src="/src/assets/images/dish_dal_tadka_rice_1797479339701.jpg"
              alt="Freshly opened DABBA tiffin meal"
              className="w-full max-w-2xl rounded-2xl shadow-lg object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {/* Opened Compartments Story Callout (appears when tiffin opens) */}
        <div
          style={{ opacity: revealedOpacity }}
          className={`absolute top-20 left-6 right-6 z-20 max-w-6xl mx-auto pointer-events-none ${
            revealedOpacity < 0.08 ? 'hidden' : 'block'
          }`}
        >
          <div className="max-w-md bg-[#FAF6EE]/95 border border-[#1F1A16]/10 rounded-2xl p-4 sm:p-5 shadow-md pointer-events-auto">
            <div className="flex items-center justify-between gap-2 text-xs text-[#A62B21] font-medium">
              <span>{COMPARTMENTS[activeTierIdx].tier}</span>
              <span className="text-[#5C5147]">Stainless-Steel Dabba</span>
            </div>
            <p className="mt-1 font-display text-xl font-bold text-[#1F1A16]">
              {COMPARTMENTS[activeTierIdx].name}
            </p>
            <p className="mt-1 text-sm text-[#5C5147] leading-snug">
              {COMPARTMENTS[activeTierIdx].detail}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {COMPARTMENTS.map((c, idx) => (
                <button
                  key={c.name}
                  onClick={() => setActiveTierIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    activeTierIdx === idx
                      ? 'bg-[#1F1A16] text-[#FAF6EE]'
                      : 'bg-[#EFE7D8] text-[#5C5147] hover:text-[#1F1A16]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Scroll Cue at bottom of animation viewport */}
        <div
          style={{ opacity: scrollCueOpacity }}
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none ${
            scrollCueOpacity < 0.05 ? 'hidden' : 'flex'
          }`}
        >
          <span className="text-xs font-medium tracking-wide text-[#5C5147]">
            Scroll to unlatch your dabba
          </span>
          <span className="w-[1.5px] h-7 bg-[#A62B21] rounded-full animate-scroll-line" />
        </div>
      </div>
    </section>
  );
}
