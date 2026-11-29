import { useEffect, useRef, useState } from 'react';

const STAGES = [
  { id: 'home', num: '01', label: 'Hero' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'experience', num: '03', label: 'Experience' },
  { id: 'nairochat', num: '04', label: 'NairoChat' },
  { id: 'projects', num: '05', label: 'Work' },
  { id: 'skills', num: '06', label: 'Stack' },
  { id: 'contact', num: '07', label: 'Contact' },
];

/**
 * Persistent, transparent Three.js WebGL scene with PMREM studio reflections,
 * physical brushed-graphite & silver materials, and GSAP ScrollTrigger scrub
 * choreography synchronized to native page scroll.
 */
export default function ScrollScene3D() {
  const canvasRef = useRef(null);
  const pctRef = useRef(null);
  const [supported, setSupported] = useState(true);
  const [activeStage, setActiveStage] = useState(STAGES[0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (prefersReduced || !isDesktop) {
      setSupported(false);
      return;
    }

    let disposed = false;
    let rafId = 0;
    let renderer;
    let scene;
    let camera;
    let pmrem;
    let envRT;
    let ctx;
    let handleResize;
    let handleVisibility;
    let handlePointer;
    let handleScrollPct;
    const geometries = [];
    const materials = [];

    (async () => {
      try {
        const THREE = await import('three');
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
        const gsapModule = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        const gsap = gsapModule.default || gsapModule.gsap;
        gsap.registerPlugin(ScrollTrigger);

        if (disposed) return;

        // Renderer with tone mapping for realistic studio metal highlights
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setClearColor(0x000000, 0);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;

        scene = new THREE.Scene();

        // Studio environment map for crisp Apple-like silver & graphite reflections
        pmrem = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        envRT = pmrem.fromScene(roomEnv, 0.04);
        roomEnv.dispose();
        scene.environment = envRT.texture;

        camera = new THREE.PerspectiveCamera(
          36,
          window.innerWidth / window.innerHeight,
          0.1,
          100
        );
        camera.position.set(0, 0, 8.6);

        // Neutral studio 3-point lighting
        const ambient = new THREE.AmbientLight(0xffffff, 0.85);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
        keyLight.position.set(6, 7, 8);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.2);
        rimLight.position.set(-7, -3, -5);
        scene.add(rimLight);

        const rig = new THREE.Group();
        scene.add(rig);

        /* ── STAGE 1: Hero — Brushed Silver & Graphite Sculptural Torus + Orbital Ring ── */
        const heroGroup = new THREE.Group();
        heroGroup.position.set(2.85, 0.2, -0.4);
        rig.add(heroGroup);

        const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.3, 160, 28, 2, 3);
        geometries.push(knotGeo);

        const brushedSilverMat = new THREE.MeshStandardMaterial({
          color: 0xd4d4d8,
          metalness: 0.88,
          roughness: 0.22,
          transparent: true,
          opacity: 0,
        });
        materials.push(brushedSilverMat);

        const knotMesh = new THREE.Mesh(knotGeo, brushedSilverMat);
        heroGroup.add(knotMesh);

        const wireGeo = new THREE.WireframeGeometry(knotGeo);
        geometries.push(wireGeo);

        const graphiteWireMat = new THREE.LineBasicMaterial({
          color: 0x3f3f46,
          transparent: true,
          opacity: 0,
        });
        materials.push(graphiteWireMat);

        const knotWire = new THREE.LineSegments(wireGeo, graphiteWireMat);
        knotWire.scale.setScalar(1.022);
        heroGroup.add(knotWire);

        // Precision orbital ring + 3 orbiting satellite micro-spheres
        const ringGeo = new THREE.TorusGeometry(1.88, 0.008, 12, 120);
        const satGeo = new THREE.SphereGeometry(0.055, 16, 16);
        geometries.push(ringGeo, satGeo);

        const ringMat = new THREE.MeshStandardMaterial({
          color: 0x71717a,
          metalness: 0.75,
          roughness: 0.25,
          transparent: true,
          opacity: 0,
        });
        const satMat = new THREE.MeshStandardMaterial({
          color: 0x18181b,
          metalness: 0.85,
          roughness: 0.2,
          transparent: true,
          opacity: 0,
        });
        materials.push(ringMat, satMat);

        const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
        orbitalRing.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
        for (let s = 0; s < 3; s++) {
          const angle = (s / 3) * Math.PI * 2;
          const sat = new THREE.Mesh(satGeo, satMat);
          sat.position.set(Math.cos(angle) * 1.88, Math.sin(angle) * 1.88, 0);
          orbitalRing.add(sat);
        }
        heroGroup.add(orbitalRing);

        /* ── STAGE 2: About — Dynamic 3D Mathematical Particle Network ── */
        const particleCount = 360;
        const posAttr = knotGeo.attributes.position;
        const step = Math.max(1, Math.floor(posAttr.count / particleCount));

        const basePositions = new Float32Array(particleCount * 3);
        const targetPositions = new Float32Array(particleCount * 3);
        const currentPositions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
          const idx = (i * step) % posAttr.count;
          const x = posAttr.getX(idx);
          const y = posAttr.getY(idx);
          const z = posAttr.getZ(idx);

          basePositions[i * 3] = x;
          basePositions[i * 3 + 1] = y;
          basePositions[i * 3 + 2] = z;

          const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const r = 2.1 + (i % 5) * 0.14;
          targetPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          targetPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.8;
          targetPositions[i * 3 + 2] = r * Math.cos(phi);

          currentPositions[i * 3] = x;
          currentPositions[i * 3 + 1] = y;
          currentPositions[i * 3 + 2] = z;
        }

        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
        geometries.push(particleGeo);

        const particleMat = new THREE.PointsMaterial({
          color: 0x18181b,
          size: 0.058,
          transparent: true,
          opacity: 0,
        });
        materials.push(particleMat);

        const particleSystem = new THREE.Points(particleGeo, particleMat);
        const particleGroup = new THREE.Group();
        particleGroup.position.set(2.85, 0.2, -0.4);
        particleGroup.add(particleSystem);

        const edgeIndices = [];
        for (let i = 0; i < particleCount; i += 2) {
          edgeIndices.push(i, (i + 1) % particleCount, i, (i + 7) % particleCount);
        }
        const networkLineGeo = new THREE.BufferGeometry();
        networkLineGeo.setAttribute('position', particleGeo.attributes.position);
        networkLineGeo.setIndex(edgeIndices);
        geometries.push(networkLineGeo);

        const networkLineMat = new THREE.LineBasicMaterial({
          color: 0x71717a,
          transparent: true,
          opacity: 0,
        });
        materials.push(networkLineMat);

        const networkLines = new THREE.LineSegments(networkLineGeo, networkLineMat);
        particleGroup.add(networkLines);
        rig.add(particleGroup);

        /* ── STAGE 3: Experience — Modular Brushed-Graphite & Silver Monoliths ── */
        const modulesGroup = new THREE.Group();
        modulesGroup.position.set(2.55, 0, -0.6);
        rig.add(modulesGroup);

        const boxGeo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
        geometries.push(boxGeo);

        const moduleMat = new THREE.MeshStandardMaterial({
          color: 0x27272a,
          metalness: 0.78,
          roughness: 0.26,
          transparent: true,
          opacity: 0,
        });
        materials.push(moduleMat);

        const moduleEdgeGeo = new THREE.EdgesGeometry(boxGeo);
        geometries.push(moduleEdgeGeo);

        const moduleEdgeMat = new THREE.LineBasicMaterial({
          color: 0xa1a1aa,
          transparent: true,
          opacity: 0,
        });
        materials.push(moduleEdgeMat);

        const modules = [];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 3; c++) {
            const mGroup = new THREE.Group();
            mGroup.add(new THREE.Mesh(boxGeo, moduleMat));
            mGroup.add(new THREE.LineSegments(moduleEdgeGeo, moduleEdgeMat));

            const assembled = {
              x: (c - 1) * 0.64,
              y: (r - 1.5) * 0.64,
              z: (r + c) % 2 === 0 ? 0.18 : -0.18,
            };
            const scattered = {
              x: assembled.x * 2.5 + (c - 1) * 0.7,
              y: assembled.y * 2.2 + (r % 2 === 0 ? 0.55 : -0.55),
              z: assembled.z - 1.8,
            };

            mGroup.position.set(scattered.x, scattered.y, scattered.z);
            modulesGroup.add(mGroup);
            modules.push({ group: mGroup, assembled, scattered });
          }
        }

        /* ── STAGE 4-6: NairoChat, Projects & Skills — Precision Orbital Gyroscope ── */
        const showcaseGroup = new THREE.Group();
        showcaseGroup.position.set(-2.6, 0.1, -0.5);
        rig.add(showcaseGroup);

        const outerGyroGeo = new THREE.TorusGeometry(1.75, 0.012, 14, 128);
        const innerGyroGeo = new THREE.TorusGeometry(1.22, 0.01, 14, 108);
        const coreOctaGeo = new THREE.OctahedronGeometry(0.68, 0);
        const coreOctaWireGeo = new THREE.WireframeGeometry(coreOctaGeo);
        geometries.push(outerGyroGeo, innerGyroGeo, coreOctaGeo, coreOctaWireGeo);

        const gyroRingMat = new THREE.MeshStandardMaterial({
          color: 0x71717a,
          metalness: 0.82,
          roughness: 0.24,
          transparent: true,
          opacity: 0,
        });
        const gyroCoreMat = new THREE.MeshStandardMaterial({
          color: 0xd4d4d8,
          metalness: 0.85,
          roughness: 0.22,
          transparent: true,
          opacity: 0,
        });
        const gyroWireMat = new THREE.LineBasicMaterial({
          color: 0x3f3f46,
          transparent: true,
          opacity: 0,
        });
        materials.push(gyroRingMat, gyroCoreMat, gyroWireMat);

        const outerGyro = new THREE.Mesh(outerGyroGeo, gyroRingMat);
        outerGyro.rotation.set(Math.PI * 0.28, Math.PI * 0.16, 0);
        const innerGyro = new THREE.Mesh(innerGyroGeo, gyroRingMat);
        innerGyro.rotation.set(-Math.PI * 0.35, Math.PI * 0.24, 0);
        const coreOcta = new THREE.Mesh(coreOctaGeo, gyroCoreMat);
        const coreOctaWire = new THREE.LineSegments(coreOctaWireGeo, gyroWireMat);
        coreOctaWire.scale.setScalar(1.03);

        showcaseGroup.add(outerGyro, innerGyro, coreOcta, coreOctaWire);

        /* ── STAGE 7: Contact — Precision Geodesic Icosahedron ── */
        const contactGroup = new THREE.Group();
        contactGroup.position.set(2.5, 0, -0.3);
        rig.add(contactGroup);

        const icoGeo = new THREE.IcosahedronGeometry(1.5, 1);
        geometries.push(icoGeo);

        const icoSolidMat = new THREE.MeshStandardMaterial({
          color: 0xe4e4e7,
          metalness: 0.7,
          roughness: 0.3,
          transparent: true,
          opacity: 0,
        });
        materials.push(icoSolidMat);

        const icoWireGeo = new THREE.WireframeGeometry(icoGeo);
        geometries.push(icoWireGeo);

        const icoWireMat = new THREE.LineBasicMaterial({
          color: 0x3f3f46,
          transparent: true,
          opacity: 0,
        });
        materials.push(icoWireMat);

        const icoSolid = new THREE.Mesh(icoGeo, icoSolidMat);
        const icoWire = new THREE.LineSegments(icoWireGeo, icoWireMat);
        icoWire.scale.setScalar(1.015);
        contactGroup.add(icoSolid);
        contactGroup.add(icoWire);

        const state = {
          morph: 0,
          assemble: 0,
          pointerX: 0,
          pointerY: 0,
        };

        // Smooth initial Hero sculpture reveal with realistic sculptural presence
        gsap.to(brushedSilverMat, { opacity: 0.42, duration: 1.15, ease: 'power2.out' });
        gsap.to(graphiteWireMat, { opacity: 0.32, duration: 1.25, ease: 'power2.out' });
        gsap.to([ringMat, satMat], { opacity: 0.65, duration: 1.35, ease: 'power2.out' });
        gsap.from(heroGroup.scale, {
          x: 0.82,
          y: 0.82,
          z: 0.82,
          duration: 1.15,
          ease: 'power3.out',
        });

        handlePointer = (e) => {
          state.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
          state.pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        if (window.matchMedia('(pointer: fine)').matches) {
          window.addEventListener('pointermove', handlePointer, { passive: true });
        }

        // Zero-re-render scroll percentage update via ref
        handleScrollPct = () => {
          if (!pctRef.current) return;
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const pct = scrollable > 0 ? Math.round((window.scrollY / scrollable) * 100) : 0;
          pctRef.current.textContent = `${String(Math.min(100, Math.max(0, pct))).padStart(2, '0')}%`;
        };
        handleScrollPct();
        window.addEventListener('scroll', handleScrollPct, { passive: true });

        ctx = gsap.context(() => {
          // Track active stage for HUD
          STAGES.forEach((stage) => {
            const el = document.getElementById(stage.id);
            if (!el) return;
            ScrollTrigger.create({
              trigger: el,
              start: 'top 55%',
              end: 'bottom 45%',
              onEnter: () => setActiveStage(stage),
              onEnterBack: () => setActiveStage(stage),
            });
          });

          const homeEl = document.getElementById('home');
          const aboutEl = document.getElementById('about');
          const expEl = document.getElementById('experience');
          const nairoEl = document.getElementById('nairochat');
          const projectsEl = document.getElementById('projects');
          const skillsEl = document.getElementById('skills');
          const contactEl = document.getElementById('contact');

          if (homeEl) {
            gsap.to(heroGroup.rotation, {
              x: 0.9,
              y: 1.85,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: { trigger: homeEl, start: 'top top', end: 'bottom top', scrub: 1.05 },
            });
            gsap.to(heroGroup.position, {
              x: 1.5,
              y: -0.35,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: { trigger: homeEl, start: 'top top', end: 'bottom top', scrub: 1.05 },
            });
            gsap.to(camera.position, {
              z: 7.5,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: { trigger: homeEl, start: 'top top', end: 'bottom top', scrub: 1.05 },
            });
          }

          if (aboutEl) {
            const aboutTl = gsap.timeline({
              defaults: { immediateRender: false },
              scrollTrigger: { trigger: aboutEl, start: 'top 85%', end: 'bottom 35%', scrub: 1.05 },
            });
            aboutTl
              .to([brushedSilverMat, graphiteWireMat, ringMat, satMat], { opacity: 0, duration: 0.32 }, 0)
              .to(particleMat, { opacity: 0.72, duration: 0.35 }, 0.08)
              .to(networkLineMat, { opacity: 0.28, duration: 0.4 }, 0.12)
              .to(state, { morph: 1, duration: 0.72 }, 0.08)
              .to(particleGroup.position, { x: -2.05, y: 0.08, duration: 0.85 }, 0.05)
              .to(particleGroup.rotation, { y: 1.35, x: 0.35, duration: 1 }, 0);
          }

          if (expEl) {
            const expTl = gsap.timeline({
              defaults: { immediateRender: false },
              scrollTrigger: { trigger: expEl, start: 'top 82%', end: 'bottom 35%', scrub: 1.05 },
            });
            expTl
              .to([particleMat, networkLineMat], { opacity: 0, duration: 0.28 }, 0)
              .to(moduleMat, { opacity: 0.34, duration: 0.35 }, 0.14)
              .to(moduleEdgeMat, { opacity: 0.55, duration: 0.35 }, 0.14)
              .to(state, { assemble: 1, duration: 0.85 }, 0.14)
              .to(modulesGroup.rotation, { y: -0.78, x: 0.32, duration: 1 }, 0.1);
          }

          if (nairoEl) {
            const nairoTl = gsap.timeline({
              defaults: { immediateRender: false },
              scrollTrigger: { trigger: nairoEl, start: 'top 85%', end: 'bottom 45%', scrub: 1 },
            });
            nairoTl
              .to([moduleMat, moduleEdgeMat], { opacity: 0, duration: 0.3 }, 0)
              .to(gyroRingMat, { opacity: 0.52, duration: 0.35 }, 0.18)
              .to(gyroCoreMat, { opacity: 0.32, duration: 0.35 }, 0.18)
              .to(gyroWireMat, { opacity: 0.34, duration: 0.35 }, 0.18)
              .to(showcaseGroup.rotation, { y: 1.1, x: 0.35, duration: 1 }, 0.1);
          }

          if (projectsEl) {
            const projTl = gsap.timeline({
              defaults: { immediateRender: false },
              scrollTrigger: { trigger: projectsEl, start: 'top 80%', end: 'bottom 35%', scrub: 1 },
            });
            projTl
              .to(showcaseGroup.position, { x: 2.65, y: -0.15, z: -0.2, duration: 1 }, 0)
              .to(showcaseGroup.rotation, { y: 2.6, x: -0.35, duration: 1 }, 0)
              .to(showcaseGroup.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 1 }, 0);
          }

          if (skillsEl) {
            const skillsTl = gsap.timeline({
              defaults: { immediateRender: false },
              scrollTrigger: { trigger: skillsEl, start: 'top 85%', end: 'bottom 30%', scrub: 1 },
            });
            skillsTl
              .to(showcaseGroup.position, { x: -2.4, y: 0.25, z: -0.9, duration: 1 }, 0)
              .to(showcaseGroup.rotation, { y: 3.7, x: 0.2, duration: 1 }, 0)
              .to(gyroCoreMat, { opacity: 0.18, duration: 0.5 }, 0.2);
          }

          if (contactEl) {
            const contactTl = gsap.timeline({
              defaults: { immediateRender: false },
              scrollTrigger: { trigger: contactEl, start: 'top 85%', end: 'center center', scrub: 1.05 },
            });
            contactTl
              .to([gyroRingMat, gyroCoreMat, gyroWireMat], { opacity: 0, duration: 0.35 }, 0)
              .to(icoSolidMat, { opacity: 0.36, duration: 0.55 }, 0.2)
              .to(icoWireMat, { opacity: 0.38, duration: 0.55 }, 0.2)
              .to(contactGroup.rotation, { y: 1.35, x: 0.48, duration: 1 }, 0);
          }
        });

        handleResize = () => {
          if (!renderer || !camera) return;
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
          ScrollTrigger.refresh();
        };
        window.addEventListener('resize', handleResize, { passive: true });

        let isHidden = document.hidden;
        handleVisibility = () => {
          isHidden = document.hidden;
          if (!isHidden && !disposed) {
            rafId = requestAnimationFrame(render);
          }
        };
        document.addEventListener('visibilitychange', handleVisibility);

        let prevAssemble = -1;
        let lastScrollY = window.scrollY;
        let scrollVelocity = 0;
        const clock = new THREE.Clock();

        const render = () => {
          if (disposed || isHidden) return;
          const elapsed = clock.getElapsedTime();

          // Smooth scroll-velocity rotational momentum (coasts cleanly back to calm)
          const currentY = window.scrollY;
          const delta = Math.max(-60, Math.min(60, currentY - lastScrollY));
          lastScrollY = currentY;
          scrollVelocity += (delta * 0.0025 - scrollVelocity) * 0.08;

          // Smooth idle sculptural motion + velocity momentum
          knotMesh.rotation.z = elapsed * 0.12 + scrollVelocity * 2.2;
          knotWire.rotation.z = elapsed * 0.12 + scrollVelocity * 2.2;
          orbitalRing.rotation.z = -elapsed * 0.22 - scrollVelocity * 3.5;
          outerGyro.rotation.z = elapsed * 0.14 + scrollVelocity * 2.4;
          innerGyro.rotation.x = -elapsed * 0.16 - scrollVelocity * 2.0;
          coreOcta.rotation.y = elapsed * 0.22 + scrollVelocity * 3.0;
          coreOctaWire.rotation.y = elapsed * 0.22 + scrollVelocity * 3.0;
          icoSolid.rotation.y = elapsed * 0.09 + scrollVelocity * 1.8;
          icoWire.rotation.y = elapsed * 0.09 + scrollVelocity * 1.8;

          // Subtle desktop pointer parallax
          rig.rotation.y += (state.pointerX * 0.09 - rig.rotation.y) * 0.045;
          rig.rotation.x += (-state.pointerY * 0.06 - rig.rotation.x) * 0.045;

          // Organic breathing particle network when visible
          if (particleMat.opacity > 0.01) {
            const arr = particleGeo.attributes.position.array;
            const m = state.morph;
            for (let i = 0; i < particleCount; i++) {
              const i3 = i * 3;
              const wave = Math.sin(elapsed * 0.9 + i * 0.17) * 0.045 * m;
              arr[i3] = basePositions[i3] + (targetPositions[i3] - basePositions[i3]) * m + wave;
              arr[i3 + 1] =
                basePositions[i3 + 1] + (targetPositions[i3 + 1] - basePositions[i3 + 1]) * m + wave;
              arr[i3 + 2] =
                basePositions[i3 + 2] + (targetPositions[i3 + 2] - basePositions[i3 + 2]) * m;
            }
            particleGeo.attributes.position.needsUpdate = true;
          }

          if (Math.abs(state.assemble - prevAssemble) > 0.0005) {
            prevAssemble = state.assemble;
            const a = state.assemble;
            for (let i = 0; i < modules.length; i++) {
              const { group, assembled, scattered } = modules[i];
              group.position.x = scattered.x + (assembled.x - scattered.x) * a;
              group.position.y = scattered.y + (assembled.y - scattered.y) * a;
              group.position.z = scattered.z + (assembled.z - scattered.z) * a;
            }
          }

          renderer.render(scene, camera);
          rafId = requestAnimationFrame(render);
        };

        rafId = requestAnimationFrame(render);
      } catch {
        setSupported(false);
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (ctx) ctx.revert();
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (handleVisibility) document.removeEventListener('visibilitychange', handleVisibility);
      if (handlePointer) window.removeEventListener('pointermove', handlePointer);
      if (handleScrollPct) window.removeEventListener('scroll', handleScrollPct);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      if (envRT) envRT.dispose();
      if (pmrem) pmrem.dispose();
      if (renderer) renderer.dispose();
    };
  }, []);

  if (!supported) return null;

  return (
    <>
      <canvas ref={canvasRef} className="global-webgl-canvas" aria-hidden="true" />
      <div className="scroll-telemetry-pill" aria-hidden="true">
        <span className="telemetry-num">{activeStage.num}</span>
        <span className="telemetry-sep">/</span>
        <span className="telemetry-label">{activeStage.label}</span>
        <span ref={pctRef} className="telemetry-pct">00%</span>
      </div>
    </>
  );
}
