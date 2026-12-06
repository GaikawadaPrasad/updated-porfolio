import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroWorkbench3DProps {
  shouldAnimate: boolean;
  onPulse?: (impulseCount: number) => void;
}

interface ProceduralTextures {
  albedo: THREE.CanvasTexture;
  emissive: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
}

/**
 * Generates paired 1024x1024 albedo, emissive, and roughness maps for the
 * precision PCB carrier and central silicon die with copper micro-traces.
 */
function createWorkbenchTextures(): ProceduralTextures {
  const size = 1024;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d')!;

  const emissiveCanvas = document.createElement('canvas');
  emissiveCanvas.width = size;
  emissiveCanvas.height = size;
  const eCtx = emissiveCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  // Base obsidian ceramic substrate
  aCtx.fillStyle = '#14171d';
  aCtx.fillRect(0, 0, size, size);

  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#686868';
  rCtx.fillRect(0, 0, size, size);

  // Subtle concentric calibration tracks
  aCtx.strokeStyle = 'rgba(242, 241, 237, 0.08)';
  aCtx.lineWidth = 2;
  for (let r = 140; r <= 440; r += 60) {
    aCtx.beginPath();
    aCtx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    aCtx.stroke();
  }

  // Radial copper bus traces leading into central die
  const angles = 24;
  for (let i = 0; i < angles; i++) {
    const theta = (i / angles) * Math.PI * 2;
    const innerR = 175;
    const midR = 290 + (i % 3) * 28;
    const outerR = 445;

    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const cosOffset = Math.cos(theta + 0.07);
    const sinOffset = Math.sin(theta + 0.07);

    // Albedo copper trace
    aCtx.strokeStyle = i % 3 === 0 ? '#e59a3c' : 'rgba(229, 154, 60, 0.55)';
    aCtx.lineWidth = i % 3 === 0 ? 5 : 3;
    aCtx.beginPath();
    aCtx.moveTo(size / 2 + cos * innerR, size / 2 + sin * innerR);
    aCtx.lineTo(size / 2 + cos * midR, size / 2 + sin * midR);
    aCtx.lineTo(size / 2 + cosOffset * outerR, size / 2 + sinOffset * outerR);
    aCtx.stroke();

    // Smooth metallic specular along traces in roughness map (darker = glossier)
    rCtx.strokeStyle = '#222222';
    rCtx.lineWidth = 5;
    rCtx.beginPath();
    rCtx.moveTo(size / 2 + cos * innerR, size / 2 + sin * innerR);
    rCtx.lineTo(size / 2 + cos * midR, size / 2 + sin * midR);
    rCtx.lineTo(size / 2 + cosOffset * outerR, size / 2 + sinOffset * outerR);
    rCtx.stroke();

    // Active bus lines carry subtle warm emissive trace pulse
    if (i % 4 === 0) {
      eCtx.strokeStyle = '#c9781f';
      eCtx.lineWidth = 3;
      eCtx.beginPath();
      eCtx.moveTo(size / 2 + cos * innerR, size / 2 + sin * innerR);
      eCtx.lineTo(size / 2 + cos * midR, size / 2 + sin * midR);
      eCtx.stroke();
    }

    // Gold SMD pad via at endpoint
    const vx = size / 2 + cosOffset * outerR;
    const vy = size / 2 + sinOffset * outerR;
    aCtx.fillStyle = '#f0ad54';
    aCtx.beginPath();
    aCtx.arc(vx, vy, 5.5, 0, Math.PI * 2);
    aCtx.fill();
  }

  // Central silicon die bed
  aCtx.fillStyle = '#0c0e12';
  aCtx.beginPath();
  aCtx.roundRect(352, 352, 320, 320, 28);
  aCtx.fill();
  aCtx.strokeStyle = '#e59a3c';
  aCtx.lineWidth = 4;
  aCtx.stroke();

  // Inner emissive circuit core grid
  eCtx.fillStyle = '#402106';
  eCtx.beginPath();
  eCtx.roundRect(392, 392, 240, 240, 18);
  eCtx.fill();
  eCtx.strokeStyle = '#f0ad54';
  eCtx.lineWidth = 4;
  eCtx.stroke();

  // Silkscreen annotations
  aCtx.fillStyle = '#f2f1ed';
  aCtx.font = '700 28px monospace';
  aCtx.textAlign = 'center';
  aCtx.fillText('PG-SYS // MK4', size / 2, 494);
  aCtx.fillStyle = '#a4a9b5';
  aCtx.font = '500 18px monospace';
  aCtx.fillText('WEBGL · FULL-STACK · MCU', size / 2, 534);

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = 8;

  const emissive = new THREE.CanvasTexture(emissiveCanvas);
  emissive.colorSpace = THREE.SRGBColorSpace;
  emissive.anisotropy = 4;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.anisotropy = 4;

  return { albedo, emissive, roughness };
}

/**
 * Generates an octagonal rounded carrier shape for extruded chamfered substrate geometry.
 */
function createOctagonShape(radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const sides = 8;
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

export function HeroWorkbench3D({ shouldAnimate, onPulse }: HeroWorkbench3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pulseCountRef = useRef(0);
  const [contextLost, setContextLost] = useState(false);

  const shouldAnimateRef = useRef(shouldAnimate);
  shouldAnimateRef.current = shouldAnimate;

  const onPulseRef = useRef(onPulse);
  onPulseRef.current = onPulse;

  const triggerImpulseRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Synthesized studio IBL environment map for authentic anodized metal & glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.9;

    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.35, 6.4);

    // Three-point studio lighting + dual symmetric copper core glow
    const ambient = new THREE.AmbientLight(0xdbe2f2, 0.55);
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.7);
    keyLight.position.set(4.5, 5.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -3.2;
    keyLight.shadow.bias = -0.0005;

    const rimLight = new THREE.DirectionalLight(0x7aa5e8, 1.55);
    rimLight.position.set(-5, -2.5, -4);

    const coreLightFront = new THREE.PointLight(0xe59a3c, 2.4, 6.5, 1.5);
    coreLightFront.position.set(0, 0, 0.8);
    const coreLightBack = new THREE.PointLight(0xe59a3c, 2.0, 6.5, 1.5);
    coreLightBack.position.set(0, 0, -0.8);
    scene.add(ambient, keyLight, rimLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const assembly = new THREE.Group();
    assembly.add(coreLightFront, coreLightBack);
    scene.add(assembly);

    const tex = createWorkbenchTextures();
    textures.push(tex.albedo, tex.emissive, tex.roughness);

    // 1. Machined Octagonal Chassis Plate (dark titanium alloy, half-depth ~0.105)
    const chassisGeo = new THREE.ExtrudeGeometry(createOctagonShape(1.42), {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    chassisGeo.center();
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x242934,
      roughness: 0.3,
      metalness: 0.88,
    });
    const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
    chassisMesh.castShadow = true;
    chassisMesh.receiveShadow = true;
    assembly.add(chassisMesh);
    geometries.push(chassisGeo);
    materials.push(chassisMat);

    // Shared geometries & materials mounted symmetrically on front (+Z) and rear (-Z)
    const pcbGeo = new THREE.CircleGeometry(1.18, 64);
    const pcbMat = new THREE.MeshStandardMaterial({
      map: tex.albedo,
      emissive: new THREE.Color(0xf0ad54),
      emissiveMap: tex.emissive,
      emissiveIntensity: 1.35,
      roughnessMap: tex.roughness,
      roughness: 0.5,
      metalness: 0.55,
    });

    const lathePoints = [
      new THREE.Vector2(0.76, 0),
      new THREE.Vector2(1.02, 0),
      new THREE.Vector2(1.06, 0.06),
      new THREE.Vector2(0.98, 0.12),
      new THREE.Vector2(0.8, 0.12),
      new THREE.Vector2(0.76, 0.04),
    ];
    const collarGeo = new THREE.LatheGeometry(lathePoints, 48);
    collarGeo.rotateX(Math.PI / 2);
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x3b414f,
      roughness: 0.24,
      metalness: 0.92,
    });

    const finCount = 16;
    const finGeo = new THREE.BoxGeometry(0.065, 0.24, 0.09);
    const finMat = new THREE.MeshStandardMaterial({
      color: 0xe59a3c,
      roughness: 0.2,
      metalness: 0.94,
    });

    const boltCount = 8;
    const boltGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.12, 6);
    boltGeo.rotateX(Math.PI / 2);
    const boltMat = new THREE.MeshStandardMaterial({
      color: 0xc2c8d4,
      roughness: 0.22,
      metalness: 0.95,
    });

    const innerCoreGeo = new THREE.OctahedronGeometry(0.36, 1);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: 0x261708,
      emissive: new THREE.Color(0xe59a3c),
      emissiveIntensity: 1.5,
      roughness: 0.2,
      metalness: 0.65,
      flatShading: true,
    });

    const coilGeo = new THREE.TorusGeometry(0.54, 0.024, 14, 64);
    const coilMat = new THREE.MeshStandardMaterial({
      color: 0xf0ad54,
      emissive: new THREE.Color(0xd98423),
      emissiveIntensity: 0.65,
      roughness: 0.18,
      metalness: 0.92,
    });

    const domeGeo = new THREE.SphereGeometry(0.76, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.36);
    domeGeo.rotateX(Math.PI / 2);
    const domeMat = new THREE.MeshPhysicalMaterial({
      color: 0x161b24,
      metalness: 0.06,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 0.95,
      ior: 1.52,
      transparent: true,
      opacity: 0.38,
    });

    geometries.push(pcbGeo, collarGeo, finGeo, boltGeo, innerCoreGeo, coilGeo, domeGeo);
    materials.push(pcbMat, collarMat, finMat, boltMat, innerCoreMat, coilMat, domeMat);

    const dummy = new THREE.Object3D();
    const innerCoreMeshes: THREE.Mesh[] = [];
    const coilMeshes: THREE.Mesh[] = [];

    for (const side of [1, -1] as const) {
      const faceGroup = new THREE.Group();
      if (side === -1) faceGroup.rotation.y = Math.PI;

      const pcbMesh = new THREE.Mesh(pcbGeo, pcbMat);
      pcbMesh.position.z = 0.115;
      pcbMesh.receiveShadow = true;
      faceGroup.add(pcbMesh);

      const collarMesh = new THREE.Mesh(collarGeo, collarMat);
      collarMesh.position.z = 0.12;
      collarMesh.castShadow = true;
      collarMesh.receiveShadow = true;
      faceGroup.add(collarMesh);

      const instancedFins = new THREE.InstancedMesh(finGeo, finMat, finCount);
      instancedFins.castShadow = true;
      for (let i = 0; i < finCount; i++) {
        const a = (i / finCount) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * 1.14, Math.sin(a) * 1.14, 0.15);
        dummy.rotation.set(0, 0, a + Math.PI / 2);
        dummy.updateMatrix();
        instancedFins.setMatrixAt(i, dummy.matrix);
      }
      instancedFins.instanceMatrix.needsUpdate = true;
      faceGroup.add(instancedFins);

      const instancedBolts = new THREE.InstancedMesh(boltGeo, boltMat, boltCount);
      for (let i = 0; i < boltCount; i++) {
        const a = (i / boltCount) * Math.PI * 2 + Math.PI / 8;
        dummy.position.set(Math.cos(a) * 1.24, Math.sin(a) * 1.24, 0.13);
        dummy.rotation.set(0, 0, a);
        dummy.updateMatrix();
        instancedBolts.setMatrixAt(i, dummy.matrix);
      }
      instancedBolts.instanceMatrix.needsUpdate = true;
      faceGroup.add(instancedBolts);

      const coreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
      coreMesh.position.z = 0.25;
      faceGroup.add(coreMesh);
      innerCoreMeshes.push(coreMesh);

      const coilMesh = new THREE.Mesh(coilGeo, coilMat);
      coilMesh.position.z = 0.24;
      faceGroup.add(coilMesh);
      coilMeshes.push(coilMesh);

      const domeMesh = new THREE.Mesh(domeGeo, domeMat);
      domeMesh.position.z = -0.17;
      faceGroup.add(domeMesh);

      assembly.add(faceGroup);
    }

    // 8. Primary Brushed-Copper Gyroscope Ring + 24 Vernier Tick Markers
    const outerRingGeo = new THREE.TorusGeometry(1.74, 0.032, 18, 128);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0xe59a3c,
      roughness: 0.18,
      metalness: 0.94,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.castShadow = true;
    assembly.add(outerRing);
    geometries.push(outerRingGeo);
    materials.push(outerRingMat);

    const tickCount = 24;
    const tickGeo = new THREE.BoxGeometry(0.02, 0.09, 0.04);
    const tickMat = new THREE.MeshStandardMaterial({
      color: 0xf4c783,
      roughness: 0.2,
      metalness: 0.95,
    });
    const instancedTicks = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 1.74, Math.sin(a) * 1.74, 0);
      dummy.rotation.set(0, 0, a + Math.PI / 2);
      dummy.updateMatrix();
      instancedTicks.setMatrixAt(i, dummy.matrix);
    }
    instancedTicks.instanceMatrix.needsUpdate = true;
    outerRing.add(instancedTicks);
    geometries.push(tickGeo);
    materials.push(tickMat);

    // 9. Secondary Orthogonal Gunmetal Gimbal Ring
    const gimbalGeo = new THREE.TorusGeometry(2.08, 0.022, 14, 128);
    const gimbalMat = new THREE.MeshStandardMaterial({
      color: 0x7a8291,
      roughness: 0.28,
      metalness: 0.88,
    });
    const gimbalRing = new THREE.Mesh(gimbalGeo, gimbalMat);
    gimbalRing.rotation.x = Math.PI / 3;
    gimbalRing.castShadow = true;
    assembly.add(gimbalRing);
    geometries.push(gimbalGeo);
    materials.push(gimbalMat);

    // 10. Volumetric Pulse Shockwave Ring
    const pulseGeo = new THREE.RingGeometry(1.66, 1.76, 64);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xf0ad54,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
    assembly.add(pulseRing);
    geometries.push(pulseGeo);
    materials.push(pulseMat);

    // 11. Instanced Orbital Signal Telemetry Nodes (single draw call)
    const nodeCount = 120;
    const nodeGeo = new THREE.OctahedronGeometry(0.032, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.72,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeSeeds: { radius: number; theta: number; phi: number; speed: number }[] = [];
    const ivoryColor = new THREE.Color(0xf2f1ed);
    const copperColor = new THREE.Color(0xf0ad54);

    for (let i = 0; i < nodeCount; i++) {
      const radius = 2.28 + (i % 7) * 0.16;
      const theta = (i / nodeCount) * Math.PI * 2;
      const phi = ((i * 1.6180339) % 1) * Math.PI - Math.PI / 2;
      const speed = 0.09 + (i % 5) * 0.032;
      nodeSeeds.push({ radius, theta, phi, speed });

      dummy.position.set(
        radius * Math.cos(phi) * Math.cos(theta),
        radius * Math.sin(phi) * 0.65,
        radius * Math.cos(phi) * Math.sin(theta)
      );
      dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, dummy.matrix);
      instancedNodes.setColorAt(i, i % 4 === 0 ? copperColor : ivoryColor);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    scene.add(instancedNodes);
    geometries.push(nodeGeo);
    materials.push(nodeMat);

    // Interactive physics & momentum state
    let rotX = 0.22;
    let rotY = -0.38;
    let velX = 0;
    let velY = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let dragDistance = 0;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let pulseProgress = 0;

    const injectMomentum = () => {
      velY += 0.15;
      velX += (Math.random() - 0.5) * 0.05;
      pulseProgress = 1;
      pulseCountRef.current += 1;
      onPulseRef.current?.(pulseCountRef.current);
      if (!shouldAnimateRef.current) {
        rotY += Math.PI / 4;
        assembly.rotation.set(rotX, rotY, 0);
        renderer.render(scene, camera);
      }
    };
    triggerImpulseRef.current = injectMomentum;

    const domEl = renderer.domElement;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      domEl.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = domEl.getBoundingClientRect();
      pointerOffsetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerOffsetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      dragDistance += Math.hypot(dx, dy);
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      rotY += dx * 0.008;
      rotX += dy * 0.008;
      velY = dx * 0.0045;
      velX = dy * 0.0045;

      if (!shouldAnimateRef.current) {
        assembly.rotation.set(rotX, rotY, 0);
        renderer.render(scene, camera);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        domEl.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
      if (dragDistance < 6) {
        injectMomentum();
      }
    };

    domEl.addEventListener('pointerdown', handlePointerDown);
    domEl.addEventListener('pointermove', handlePointerMove);
    domEl.addEventListener('pointerup', handlePointerUp);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    domEl.addEventListener('webglcontextlost', handleContextLost);
    domEl.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      if (!container) return;
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Initial static render
    assembly.rotation.set(rotX, rotY, 0);
    renderer.render(scene, camera);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let isVisible = true;

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(container);

    const renderLoop = (now: number) => {
      rafId = requestAnimationFrame(renderLoop);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isVisible || !shouldAnimateRef.current) return;

      elapsed += dt;

      if (!isDragging) {
        rotY += 0.24 * dt + velY;
        rotX += velX;
        velX *= 0.93;
        velY *= 0.94;
        rotX += (0.18 - rotX) * 0.02;
      }

      // Smooth camera depth advance tied to scroll + subtle pointer parallax
      const scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.9));
      const targetCamZ = 6.4 - scrollRatio * 1.45;
      const targetCamY = 0.35 - scrollRatio * 0.5;
      const targetCamX = pointerOffsetX * 0.35;

      camera.position.x += (targetCamX - camera.position.x) * 0.06;
      camera.position.y += (targetCamY - pointerOffsetY * 0.22 - camera.position.y) * 0.06;
      camera.position.z += (targetCamZ - camera.position.z) * 0.06;
      camera.lookAt(0, 0, 0);

      assembly.rotation.set(rotX, rotY, 0);
      outerRing.rotation.z = elapsed * 0.32;
      outerRing.rotation.x = Math.sin(elapsed * 0.5) * 0.14;
      gimbalRing.rotation.y = -elapsed * 0.44;
      gimbalRing.rotation.x = Math.PI / 3 + Math.cos(elapsed * 0.35) * 0.12;
      for (const m of innerCoreMeshes) {
        m.rotation.z = -elapsed * 0.65;
        m.rotation.y = elapsed * 0.45;
      }
      for (const c of coilMeshes) {
        c.rotation.z = elapsed * 0.85;
      }

      // Subtle core pulse + impulse shockwave flare
      const idleGlow = 1.35 + Math.sin(elapsed * 2.4) * 0.25;
      innerCoreMat.emissiveIntensity = idleGlow + pulseProgress * 1.8;
      coreLightFront.intensity = 2.2 + pulseProgress * 3.4;
      coreLightBack.intensity = 1.8 + pulseProgress * 3.0;

      if (pulseProgress > 0.01) {
        const scale = 1 + (1 - pulseProgress) * 0.65;
        pulseRing.scale.set(scale, scale, 1);
        pulseMat.opacity = pulseProgress * 0.75;
        pulseProgress *= 0.91;
      } else {
        pulseMat.opacity = 0;
      }

      const spinBoost = pulseProgress * 0.7;
      for (let i = 0; i < nodeCount; i++) {
        const seed = nodeSeeds[i];
        const angle = seed.theta + elapsed * seed.speed + spinBoost;
        dummy.position.set(
          seed.radius * Math.cos(seed.phi) * Math.cos(angle),
          seed.radius * Math.sin(seed.phi) * 0.65,
          seed.radius * Math.cos(seed.phi) * Math.sin(angle)
        );
        dummy.rotation.set(elapsed + i, elapsed * 0.55, 0);
        dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visObserver.disconnect();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      domEl.removeEventListener('pointermove', handlePointerMove);
      domEl.removeEventListener('pointerup', handlePointerUp);
      domEl.removeEventListener('webglcontextlost', handleContextLost);
      domEl.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      roomEnv.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      {contextLost ? (
        <div className="flex h-full min-h-[300px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)] p-6 text-center text-sm text-[var(--text-secondary)]">
          WebGL preview unavailable in this browser context. Hardware &amp; project specs remain interactive below.
        </div>
      ) : (
        <div
          ref={containerRef}
          className="h-full min-h-[320px] w-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D compute core. Click to spin with momentum or drag to inspect."
        />
      )}

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <span className="font-mono-tech rounded bg-[var(--bg-deep)]/90 px-2.5 py-1 text-[11px] leading-tight text-[var(--text-muted)] ring-1 ring-[var(--border-subtle)] sm:text-xs">
          Drag to orbit · Click for impulse
        </span>
        <button
          type="button"
          onClick={() => triggerImpulseRef.current?.()}
          className="pointer-events-auto inline-flex min-h-[32px] shrink-0 whitespace-nowrap items-center rounded bg-[var(--bg-raised)] px-3 text-xs font-medium text-[var(--text-primary)] ring-1 ring-[var(--border-subtle)] transition-colors hover:ring-[var(--border-hover)]"
        >
          Spin core
        </button>
      </div>
    </div>
  );
}
