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

/** A recognisable little airliner: lathe fuselage with nose/tail cone, swept
 *  extruded wings + winglets, under-wing engines, tailplane and teal fin,
 *  cockpit glass and a cabin-window line. Nose faces +Z (lookAt direction). */
function makePlane(): THREE.Group {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.25, emissive: 0x555f66 });
  const grey = new THREE.MeshStandardMaterial({ color: 0xcfe0ea, roughness: 0.45, metalness: 0.2 });
  const teal = new THREE.MeshStandardMaterial({ color: 0x0e7c86, roughness: 0.4, metalness: 0.2 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x16303c, roughness: 0.2, metalness: 0.4 });

  // fuselage — lathe profile (nose at +Y), rotated so the nose points +Z
  const profile: [number, number][] = [
    [0.001, 1.18], [0.055, 1.1], [0.1, 0.92], [0.135, 0.62], [0.148, 0.2],
    [0.148, -0.45], [0.125, -0.8], [0.085, -1.05], [0.035, -1.2], [0.001, -1.26],
  ];
  const fuselage = new THREE.Mesh(
    new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 24),
    white,
  );
  fuselage.rotation.x = Math.PI / 2;
  g.add(fuselage);

  // cockpit glass
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), dark);
  glass.position.set(0, 0.062, 0.88);
  glass.scale.set(0.75, 0.45, 1.1);
  g.add(glass);

  // cabin window lines
  for (const s of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.03, 1.15), dark);
    strip.position.set(s * 0.146, 0.045, -0.08);
    g.add(strip);
  }

  // swept main wing (extruded planform; shape Y maps to -Z after rotation)
  const ws = new THREE.Shape();
  ws.moveTo(0.1, -0.18); ws.lineTo(1.02, 0.32); ws.lineTo(1.02, 0.5); ws.lineTo(0.1, 0.42); ws.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(ws, { depth: 0.028, bevelEnabled: false });
  wingGeo.rotateX(-Math.PI / 2);
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(wingGeo, grey);
    wing.scale.x = s;
    wing.position.y = -0.055;
    g.add(wing);
    // winglet
    const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.17, 0.12), teal);
    winglet.position.set(s * 1.0, 0.03, -0.42);
    winglet.rotation.z = -s * 0.35;
    g.add(winglet);
    // engine nacelle + dark intake + pylon
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.055, 0.3, 16), white);
    engine.rotation.x = Math.PI / 2;
    engine.position.set(s * 0.46, -0.11, 0.02);
    g.add(engine);
    const intake = new THREE.Mesh(new THREE.CircleGeometry(0.05, 16), dark);
    intake.position.set(s * 0.46, -0.11, 0.175);
    g.add(intake);
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.09, 0.14), grey);
    pylon.position.set(s * 0.46, -0.03, -0.02);
    g.add(pylon);
    // tailplane (scaled wing planform at the tail)
    const tailplane = new THREE.Mesh(wingGeo, grey);
    tailplane.scale.set(s * 0.55, 1, 0.55);
    tailplane.position.set(0, 0.055, -0.82);
    g.add(tailplane);
  }

  // vertical fin, swept back, in brand teal
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.44, 0.52), teal);
  fin.position.set(0, 0.26, -1.0);
  fin.rotation.x = -0.38;
  g.add(fin);

  g.scale.setScalar(0.14);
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
    interface Flight {
      curve: THREE.Curve<THREE.Vector3>; plane: THREE.Group; speed: number; offset: number;
      trail: THREE.Line; trailPos: Float32Array;
    }
    const flights: Flight[] = [];
    const TRAIL_N = 18;
    const trailMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uColor: { value: new THREE.Color(0xffb37a) } },
      vertexShader: `
        attribute float aT;
        varying float vT;
        void main() { vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vT;
        void main() { gl_FragColor = vec4(uColor, pow(1.0 - vT, 1.8) * 0.8); }`,
    });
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

      const trailPos = new Float32Array(TRAIL_N * 3);
      const trailGeo = new THREE.BufferGeometry();
      trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
      const aT = new Float32Array(TRAIL_N);
      for (let k = 0; k < TRAIL_N; k++) aT[k] = k / (TRAIL_N - 1);
      trailGeo.setAttribute('aT', new THREE.BufferAttribute(aT, 1));
      const trail = new THREE.Line(trailGeo, trailMat);
      trail.frustumCulled = false;
      group.add(trail);

      flights.push({ curve, plane, speed: 0.0055 + (i % 3) * 0.0016, offset: i * 0.37, trail, trailPos });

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
        // getPointAt needs 0..1; the reduced-motion branch keeps offsets past 1 unwrapped.
        const p = reduced ? f.offset % 1 : (t * f.speed * 60 + f.offset) % 1;
        const pos = f.curve.getPointAt(p);
        const ahead = f.curve.getPointAt(Math.min(1, p + 0.015));
        f.plane.position.copy(pos);
        tmpTarget.copy(ahead);
        f.plane.lookAt(group.localToWorld(tmpTarget.clone()));

        // contrail: last ~1/12 of the arc behind the plane, fading out
        for (let k = 0; k < TRAIL_N; k++) {
          const back = Math.max(0, p - (k / (TRAIL_N - 1)) * 0.09);
          const tp = f.curve.getPointAt(back);
          tp.multiplyScalar(1.002);
          f.trailPos[k * 3] = tp.x; f.trailPos[k * 3 + 1] = tp.y; f.trailPos[k * 3 + 2] = tp.z;
        }
        (f.trail.geometry as THREE.BufferGeometry).attributes.position.needsUpdate = true;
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
