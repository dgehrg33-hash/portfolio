'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface WebGLUniverseProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeChapterRef: React.MutableRefObject<number>;
}

export default function WebGLUniverse({
  scrollProgressRef,
  activeChapterRef,
}: WebGLUniverseProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return;
    }

    // Probe WebGL2 availability and software renderer (SwiftShader/llvmpipe)
    let isSoftwareGl = false;
    let hasWebGL = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (gl) {
        hasWebGL = true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      hasWebGL = false;
    }

    if (!hasWebGL) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x07080b, 1);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07080b, 0.045);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 12);

    // Studio environment reflection for liquid silver metallic monogram
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Three-point lighting with warm/cool contrast
    const keyLight = new THREE.DirectionalLight(0xeef4ff, 2.2);
    keyLight.position.set(6, 8, 9);
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0x60a5fa, 0x0b0d14, 0.95);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x7c6cf0, 3.5, 28);
    rimLight.position.set(-5, -3, 6);
    scene.add(rimLight);

    // 1. Custom GLSL Liquid Shader Backdrop Plane
    const liquidGeo = new THREE.PlaneGeometry(42, 26, 1, 1);
    const liquidUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    };

    const liquidMat = new THREE.ShaderMaterial({
      uniforms: liquidUniforms,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uScroll;
        uniform vec2 uResolution;
        varying vec2 vUv;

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

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = p * 2.02 + vec2(1.7, 9.2);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 uv = vUv;
          float aspect = uResolution.x / max(uResolution.y, 1.0);
          vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

          vec2 mouseOffset = uMouse * 0.35;
          float t = uTime * 0.14;

          vec2 q = vec2(
            fbm(p * 1.6 + vec2(t, uScroll * 1.4)),
            fbm(p * 1.6 + vec2(-t * 0.8, 3.4))
          );

          float f = fbm(p * 1.8 + 1.4 * q + mouseOffset);

          // Cursor liquid ripple
          float cursorDist = length(p - uMouse * vec2(aspect * 0.5, 0.5));
          float cursorGlow = exp(-cursorDist * 3.8) * 0.22;

          vec3 obsidian = vec3(0.027, 0.031, 0.043);
          vec3 graphite = vec3(0.068, 0.082, 0.118);
          vec3 cobalt = vec3(0.145, 0.32, 0.68);
          vec3 violet = vec3(0.29, 0.24, 0.62);
          vec3 silver = vec3(0.68, 0.75, 0.86);

          vec3 col = mix(obsidian, graphite, smoothstep(0.25, 0.78, f));
          float ribbon = smoothstep(0.48, 0.66, f) - smoothstep(0.66, 0.84, f);
          col += mix(cobalt, violet, sin(uScroll * 3.14 + f) * 0.5 + 0.5) * ribbon * 0.34;
          col += silver * pow(max(f, 0.0), 4.0) * 0.14;
          col += mix(cobalt, silver, 0.4) * cursorGlow;

          // Vignette for crisp typography contrast
          float vig = smoothstep(1.25, 0.35, length(p));
          col *= mix(0.65, 1.0, vig);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.z = -12;
    scene.add(liquidMesh);

    // 2. Sculpted 3D Digital 'A' Monogram Group (Composite 5-part metallic architecture)
    const monogramGroup = new THREE.Group();
    const silverMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbe3ef,
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });
    const cobaltAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      metalness: 0.65,
      roughness: 0.22,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
    });

    const legGeo = new THREE.BoxGeometry(0.22, 3.6, 0.22);
    const leftLeg = new THREE.Mesh(legGeo, silverMat);
    leftLeg.position.set(-0.76, 0, 0);
    leftLeg.rotation.z = -0.39;

    const rightLeg = new THREE.Mesh(legGeo, silverMat);
    rightLeg.position.set(0.76, 0, 0);
    rightLeg.rotation.z = 0.39;

    const crossbarGeo = new THREE.BoxGeometry(1.42, 0.14, 0.18);
    const crossbar = new THREE.Mesh(crossbarGeo, silverMat);
    crossbar.position.set(0, -0.35, 0.05);

    const apexGeo = new THREE.OctahedronGeometry(0.2, 0);
    const apexNode = new THREE.Mesh(apexGeo, cobaltAccentMat);
    apexNode.position.set(0, 1.75, 0.08);

    const haloGeo = new THREE.TorusGeometry(2.35, 0.022, 16, 72);
    const haloRing = new THREE.Mesh(haloGeo, silverMat);
    haloRing.rotation.x = Math.PI * 0.34;
    haloRing.rotation.y = -0.28;

    monogramGroup.add(leftLeg, rightLeg, crossbar, apexNode, haloRing);
    const initialMobile = window.innerWidth < 1024;
    monogramGroup.position.set(initialMobile ? 0 : 3.2, initialMobile ? 1.9 : 0.2, initialMobile ? -2.5 : 0);
    scene.add(monogramGroup);

    // 3. Interactive Particle Constellation (morphs across chapters)
    const particleCount = isMobile ? 360 : 840;
    const positions = new Float32Array(particleCount * 3);
    const seeds = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const theta = (i / particleCount) * Math.PI * 2 * 7.0;
      const radius = 2.5 + ((i * 17) % 100) / 16.0;
      positions[i3] = Math.cos(theta) * radius;
      positions[i3 + 1] = (((i * 31) % 100) / 100 - 0.5) * 11.0;
      positions[i3 + 2] = Math.sin(theta) * radius * 0.65 - 2.0;

      seeds[i3] = Math.random();
      seeds[i3 + 1] = Math.random();
      seeds[i3 + 2] = Math.random();
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));

    const particleUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: renderer.getPixelRatio() },
    };

    const particleMat = new THREE.ShaderMaterial({
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 aSeed;
        uniform float uTime;
        uniform float uScroll;
        uniform vec2 uMouse;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vTone;

        void main() {
          vec3 pos = position;
          float phase = aSeed.x * 6.2831 + uTime * (0.28 + aSeed.y * 0.25);

          // Scroll morphing between orbital ring, wave lattice, and constellation
          float morphWave = sin(uScroll * 6.2831 + aSeed.z * 3.14);
          pos.x += cos(phase) * (0.45 + morphWave * 0.85);
          pos.y += sin(phase * 0.85) * 0.45 + (uScroll - 0.5) * 3.2 * (aSeed.y - 0.5);
          pos.z += sin(phase * 1.15) * 0.65;

          // Subtle pointer repulsion/attraction
          vec2 delta = pos.xy - uMouse * vec2(7.0, 4.5);
          float dist = length(delta);
          float push = exp(-dist * 0.45) * 1.1;
          pos.xy += normalize(delta + vec2(0.0001)) * push;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = (18.0 + aSeed.z * 16.0) * uPixelRatio / max(-mvPosition.z, 1.0);

          vAlpha = 0.25 + 0.55 * (0.5 + 0.5 * sin(phase * 1.4));
          vTone = aSeed.y;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying float vTone;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float soft = pow(1.0 - d * 2.0, 2.0);
          vec3 silver = vec3(0.86, 0.90, 0.96);
          vec3 blue = vec3(0.38, 0.65, 0.98);
          vec3 col = mix(silver, blue, vTone);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse tracking (smoothed in loop)
    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      liquidUniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let isDisposed = false;
    const startTime = performance.now();
    let prevTime = startTime;
    const readyRaf = window.requestAnimationFrame(() => setWebglReady(true));

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (isDisposed) return;

      if (document.hidden) {
        prevTime = performance.now();
        frameId = window.setTimeout(() => {
          if (!isDisposed) tick();
        }, 250);
        return;
      }

      const now = performance.now();
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      prevTime = now;
      const scroll = scrollProgressRef.current;

      currentMouse.lerp(targetMouse, 1 - Math.exp(-5.0 * dt));

      liquidUniforms.uTime.value = elapsed;
      liquidUniforms.uMouse.value.copy(currentMouse);
      liquidUniforms.uScroll.value = scroll;

      particleUniforms.uTime.value = elapsed;
      particleUniforms.uMouse.value.copy(currentMouse);
      particleUniforms.uScroll.value = scroll;

      // Smooth monogram choreography across scroll & cursor (elevated & recessed on mobile)
      const isNarrow = window.innerWidth < 1024;
      const heroPresence = Math.max(0, 1 - scroll * 3.2);
      const targetX = isNarrow ? 0 : 3.25 - scroll * 4.5;
      const targetY = isNarrow
        ? 2.25 + Math.sin(elapsed * 0.9) * 0.12 + scroll * 3.0
        : 0.25 + Math.sin(elapsed * 0.9) * 0.18 + scroll * 3.5;
      const targetZ = isNarrow ? -2.8 : 0;

      monogramGroup.position.x = THREE.MathUtils.damp(monogramGroup.position.x, targetX, 4, dt);
      monogramGroup.position.y = THREE.MathUtils.damp(monogramGroup.position.y, targetY, 4, dt);
      monogramGroup.position.z = THREE.MathUtils.damp(monogramGroup.position.z, targetZ, 4, dt);
      monogramGroup.rotation.y = elapsed * 0.24 + currentMouse.x * 0.38 + scroll * Math.PI * 1.2;
      monogramGroup.rotation.x = currentMouse.y * 0.22 + Math.sin(elapsed * 0.6) * 0.08;
      monogramGroup.scale.setScalar(
        isNarrow ? 0.42 + heroPresence * 0.16 : 0.65 + heroPresence * 0.42
      );
      haloRing.rotation.z = elapsed * 0.35;

      // Subtle camera parallax
      camera.position.x = THREE.MathUtils.damp(camera.position.x, currentMouse.x * 0.55, 3, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, currentMouse.y * 0.35, 3, dt);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(readyRaf);
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);

      liquidGeo.dispose();
      liquidMat.dispose();
      legGeo.dispose();
      crossbarGeo.dispose();
      apexGeo.dispose();
      haloGeo.dispose();
      silverMat.dispose();
      cobaltAccentMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, [scrollProgressRef, activeChapterRef]);

  return (
    <div
      aria-hidden="true"
      data-testid="webgl-universe-backdrop"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07080b]"
      style={{
        background:
          'radial-gradient(ellipse 75% 60% at 72% 28%, rgba(59, 130, 246, 0.16), transparent 62%), radial-gradient(ellipse 65% 55% at 22% 74%, rgba(124, 108, 240, 0.11), transparent 60%), #07080b',
      }}
    >
      <div
        ref={mountRef}
        className={`h-full w-full transition-opacity duration-500 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
