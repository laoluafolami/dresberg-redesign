import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Rotating particle globe with wireframe sphere, atmosphere glow and
 * orbiting rings — the 3D hero centrepiece (Three.js).
 * Continent-ish clusters are faked with seeded noise on fibonacci points.
 */
export default function Globe3D({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 3.95;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const group = new THREE.Group();
    scene.add(group);
    const R = 1.35;

    // --- inner sphere (subtle dark glass) ---
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(R, 48, 48),
      new THREE.MeshPhongMaterial({ color: 0x8fe3d4, shininess: 18, transparent: true, opacity: 0.38 }),
    );
    group.add(sphere);

    // wireframe latitude/longitude
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(R * 1.002, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x0d9488, wireframe: true, transparent: true, opacity: 0.22 }),
    );
    group.add(wire);

    // --- particle points on sphere (fibonacci + noise clusters) ---
    const COUNT = 2600;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const teal = new THREE.Color('#0d9488');
    const blue = new THREE.Color('#f59e0b');
    const gold = new THREE.Color('#ff7a59');
    let seed = 42;
    const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

    // a few "continent" centres (lat/lon-ish unit vectors)
    const centres = [
      new THREE.Vector3(0.6, 0.5, 0.62),
      new THREE.Vector3(-0.75, 0.35, 0.55),
      new THREE.Vector3(-0.2, -0.55, 0.8),
      new THREE.Vector3(0.85, -0.25, -0.45),
      new THREE.Vector3(-0.55, -0.4, -0.72),
      new THREE.Vector3(0.1, 0.8, -0.6),
    ].map((v) => v.normalize());

    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const p = new THREE.Vector3(Math.cos(theta) * rad, y, Math.sin(theta) * rad);

      // keep points near continent centres denser + brighter
      let boost = 0;
      for (const c of centres) boost = Math.max(boost, p.dot(c));
      const keep = rand() < 0.35 + Math.max(0, boost) * 0.65;
      const r = keep ? R : R * (0.98 + rand() * 0.02);
      positions[i * 3] = p.x * r;
      positions[i * 3 + 1] = p.y * r;
      positions[i * 3 + 2] = p.z * r;

      const col = boost > 0.75 ? gold : rand() > 0.5 ? teal : blue;
      const dim = 0.35 + Math.max(0, boost) * 0.65;
      colors[i * 3] = col.r * dim;
      colors[i * 3 + 1] = col.g * dim;
      colors[i * 3 + 2] = col.b * dim;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const points = new THREE.Points(
      pointsGeo,
      new THREE.PointsMaterial({ size: 0.034, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false }),
    );
    group.add(points);

    // --- ambient sparkle shell floating around the globe ---
    const SPARKS = 340;
    const sparkPos = new Float32Array(SPARKS * 3);
    const sparkCol = new Float32Array(SPARKS * 3);
    const sparkPalette = [new THREE.Color('#f59e0b'), new THREE.Color('#ff7a59'), new THREE.Color('#0d9488')];
    for (let i = 0; i < SPARKS; i++) {
      const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize()
        .multiplyScalar(R * (1.55 + rand() * 0.85));
      sparkPos[i * 3] = v.x; sparkPos[i * 3 + 1] = v.y; sparkPos[i * 3 + 2] = v.z;
      const c = sparkPalette[i % 3];
      const dim = 0.45 + rand() * 0.55;
      sparkCol[i * 3] = c.r * dim; sparkCol[i * 3 + 1] = c.g * dim; sparkCol[i * 3 + 2] = c.b * dim;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
    const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false }));
    group.add(sparks);

    // --- atmosphere halo (back-side fresnel-ish) ---
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(R * 1.18, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.12, side: THREE.BackSide }),
    );
    group.add(halo);

    // --- orbiting rings ---
    const rings: THREE.Mesh[] = [];
    const ringDefs = [
      { r: R * 1.45, color: 0x0d9488, tilt: [1.2, 0.4, 0] as const, tube: 0.006 },
      { r: R * 1.62, color: 0xf59e0b, tilt: [0.4, 1.0, 0.6] as const, tube: 0.005 },
      { r: R * 1.3, color: 0xff7a59, tilt: [1.9, -0.5, 0.8] as const, tube: 0.004 },
    ];
    for (const d of ringDefs) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(d.r, d.tube, 8, 120),
        new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: 0.75 }),
      );
      ring.rotation.set(d.tilt[0], d.tilt[1], d.tilt[2]);
      group.add(ring);
      rings.push(ring);
      // satellite dot on ring
      const sat = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 12, 12),
        new THREE.MeshBasicMaterial({ color: d.color }),
      );
      sat.position.set(d.r, 0, 0);
      ring.add(sat);
    }

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const dir = new THREE.DirectionalLight(0xffffff, 1.6);
    dir.position.set(3, 2, 4);
    scene.add(dir);

    // pointer parallax
    let tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.6;
      ty = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener('pointermove', onMove);

    let raf = 0;
    let t = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!reduced) t += 0.0035;
      group.rotation.y = t + tx * 0.8;
      group.rotation.x = 0.28 + ty * 0.6;
      rings.forEach((ring, i) => {
        ring.rotation.z = t * (0.6 + i * 0.25);
      });
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      mount.removeChild(renderer.domElement);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[];
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
