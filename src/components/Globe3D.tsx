import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Real-textured Earth (day map + drifting cloud layer) with a soft fresnel
 * atmosphere and small planes flying great-circle arcs between cities.
 * Textures: three.js example planet textures via jsDelivr (CORS *).
 */

const TEX = 'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets';

type LatLon = { name: string; lat: number; lon: number };
const CITIES: Record<string, LatLon> = {
  lagos: { name: 'Lagos', lat: 6.45, lon: 3.39 },
  london: { name: 'London', lat: 51.5, lon: -0.12 },
  dubai: { name: 'Dubai', lat: 25.2, lon: 55.27 },
  newyork: { name: 'New York', lat: 40.71, lon: -74.0 },
  singapore: { name: 'Singapore', lat: 1.35, lon: 103.8 },
  johannesburg: { name: 'Johannesburg', lat: -26.2, lon: 28.05 },
};

const ROUTES: [string, string][] = [
  ['lagos', 'london'],
  ['lagos', 'dubai'],
  ['london', 'newyork'],
  ['dubai', 'singapore'],
  ['lagos', 'johannesburg'],
];

function latLonToVec3(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function makePlane(): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const accent = new THREE.MeshBasicMaterial({ color: 0xff7a59 });

  const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.075, 3, 8), body);
  fuselage.rotation.x = Math.PI / 2; // capsule axis -> Z, nose toward +Z
  g.add(fuselage);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.035, 10), accent);
  nose.rotation.x = Math.PI / 2;
  nose.position.z = 0.065;
  g.add(nose);

  const wings = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.005, 0.03), body);
  wings.position.set(0, 0, -0.005);
  g.add(wings);

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.005, 0.018), accent);
  tail.position.set(0, 0.012, -0.055);
  g.add(tail);

  g.scale.setScalar(2.1);
  return g;
}

export default function Globe3D({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 4.8;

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

    // --- lights: warm key light + cool rim ---
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const key = new THREE.DirectionalLight(0xfff2dd, 1.5);
    key.position.set(3, 2, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7dd3d8, 0.5);
    rim.position.set(-4, -1, -3);
    scene.add(rim);

    // --- Earth surface ---
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0x8fc9de,
      shininess: 12,
      specular: new THREE.Color(0x222222),
    });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 64), earthMat);
    group.add(earth);

    // --- cloud layer, drifts slightly faster than the surface ---
    const cloudMat = new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.5, depthWrite: false });
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 48, 48), cloudMat);
    group.add(clouds);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load(`${TEX}/earth_atmos_2048.jpg`, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      earthMat.map = tex;
      earthMat.color.set(0xffffff);
      earthMat.needsUpdate = true;
    });
    loader.load(`${TEX}/earth_clouds_1024.png`, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      cloudMat.map = tex;
      cloudMat.needsUpdate = true;
    });

    // --- atmosphere: fresnel glow ---
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(R * 1.16, 48, 48),
      new THREE.ShaderMaterial({
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.2);
            gl_FragColor = vec4(0.35, 0.65, 0.85, 1.0) * intensity;
          }`,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    );
    group.add(halo);

    // --- flight routes: great-circle arcs with planes ---
    interface Flight { curve: THREE.Curve<THREE.Vector3>; plane: THREE.Group; speed: number; offset: number }
    const flights: Flight[] = [];
    const arcMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.7 });
    const cityDotMat = new THREE.MeshBasicMaterial({ color: 0xff7a59 });

    ROUTES.forEach(([fromKey, toKey], i) => {
      const a = CITIES[fromKey];
      const b = CITIES[toKey];
      const va = latLonToVec3(a.lat, a.lon, R);
      const vb = latLonToVec3(b.lat, b.lon, R);
      const angle = va.angleTo(vb);
      const alt = 0.06 + angle * 0.16;

      const pts: THREE.Vector3[] = [];
      const qa = new THREE.Quaternion();
      const qb = new THREE.Quaternion();
      const up = new THREE.Vector3(0, 1, 0);
      qa.setFromUnitVectors(up, va.clone().normalize());
      qb.setFromUnitVectors(up, vb.clone().normalize());
      for (let s = 0; s <= 48; s++) {
        const t = s / 48;
        const q = qa.clone().slerp(qb, t);
        const dir = up.clone().applyQuaternion(q);
        pts.push(dir.multiplyScalar(R * (1.015 + alt * Math.sin(Math.PI * t))));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(64)), arcMat);
      group.add(line);

      const plane = makePlane();
      group.add(plane);
      flights.push({ curve, plane, speed: 0.0055 + (i % 3) * 0.0016, offset: i * 0.37 });

      for (const v of [va, vb]) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), cityDotMat);
        dot.position.copy(v.clone().multiplyScalar(1.015));
        group.add(dot);
      }
    });

    // --- faint distant stars (static, not rotating with the globe) ---
    const starCount = 220;
    const starPos = new Float32Array(starCount * 3);
    let s = 7;
    const srand = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < starCount; i++) {
      const v = new THREE.Vector3(srand() * 2 - 1, srand() * 2 - 1, srand() * 2 - 1).normalize()
        .multiplyScalar(7 + srand() * 4);
      starPos[i * 3] = v.x; starPos[i * 3 + 1] = v.y; starPos[i * 3 + 2] = v.z;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.035, color: 0x9db8c8, transparent: true, opacity: 0.55, depthWrite: false }));
    scene.add(stars);

    // pointer parallax
    let tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.6;
      ty = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener('pointermove', onMove);

    const tmpTarget = new THREE.Vector3();
    let raf = 0;
    let t = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!reduced) t += 0.0035;
      group.rotation.y = t + 4.45 + tx * 0.8; // start facing Africa/Europe (texture-aligned)
      group.rotation.x = 0.28 + ty * 0.6;
      clouds.rotation.y = t * 0.18;

      for (const f of flights) {
        const p = reduced ? f.offset : (t * f.speed * 60 + f.offset) % 1;
        const pos = f.curve.getPointAt(p);
        const ahead = f.curve.getPointAt(Math.min(1, p + 0.015));
        f.plane.position.copy(pos);
        tmpTarget.copy(ahead);
        f.plane.lookAt(group.localToWorld(tmpTarget.clone()));
      }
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
        const mat = m.material as THREE.Material & { map?: THREE.Texture | null } | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else if (mat) { if (mat.map) mat.map.dispose(); mat.dispose(); }
      });
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
