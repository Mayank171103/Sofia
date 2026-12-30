// "Sofia": an original 3D guide built from primitives, so there are no model files to download.
export async function createGuide(canvas, still) {
  const THREE = await import('three');
  const { MeshSurfaceSampler } = await import('three/examples/jsm/math/MeshSurfaceSampler.js');
  const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { return null; }
  const small = matchMedia('(pointer: coarse)').matches || innerWidth < 800; // phones and tablets get a lighter model
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.45;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100); camera.position.z = 14;
  const violet = new THREE.DirectionalLight('#8b5cf6', 3); violet.position.set(-5, 3, 2);
  const orange = new THREE.DirectionalLight('#fb923c', 3); orange.position.set(5, -1, 1);
  scene.add(violet, orange, new THREE.AmbientLight('#ffffff', 0.25));

  // Phones and tablets skip the costly gloss layers.
  const paint = ({ clearcoat, clearcoatRoughness, sheen, sheenColor, ...basic }) => {
    if (small) return new THREE.MeshStandardMaterial(basic);
    const m = new THREE.MeshPhysicalMaterial(basic);
    Object.assign(m, { clearcoat: clearcoat ?? 0, clearcoatRoughness: clearcoatRoughness ?? 0, sheen: sheen ?? 0 });
    if (sheenColor) m.sheenColor.set(sheenColor);
    return m;
  };
  const shell = paint({ color: '#f1ecfb', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.15 });
  const dark = paint({ color: '#12081f', roughness: 0.08, clearcoat: 1 });
  const hairMat = paint({ color: '#7c3aed', roughness: 0.3, clearcoat: 1, sheen: 1, sheenColor: '#fb923c' });
  const glow = new THREE.MeshBasicMaterial({ color: '#ffb066', toneMapped: false });
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#7df3ff', toneMapped: false });
  const add = (parent, geo, mat, pos, scale) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); if (scale) m.scale.set(...scale); parent.add(m); return m; };
  const ball = (r) => new THREE.SphereGeometry(r, small ? 28 : 64, small ? 20 : 48);

  const robot = new THREE.Group(); scene.add(robot);
  const head = new THREE.Group(); head.position.y = 0.85; robot.add(head);
  add(head, ball(1.25), shell, [0, 0, 0], [1.08, 0.98, 1]);
  // Visor: a front-facing cap slightly outside the head.
  add(head, new THREE.SphereGeometry(1.27, 64, 48, Math.PI / 2 - 0.92, 1.84, 1.08, 1.12), dark, [0, 0, 0], [1.08, 0.98, 1.02]);
  const eyes = [-0.4, 0.4].map((x) => add(head, new THREE.CapsuleGeometry(0.11, 0.16, 8, 24), eyeMat, [x, -0.04, 1.3]));
  const smile = add(head, new THREE.TorusGeometry(0.16, 0.028, 12, 40, Math.PI), eyeMat, [0, -0.36, 1.27]);
  // Hair: a crown cap, a side sweep and a swirl ponytail that echoes the logo.
  add(head, new THREE.SphereGeometry(1.32, 64, 32, 0, Math.PI * 2, 0, 0.98), hairMat, [0, 0.02, -0.05], [1.09, 1, 1.03]).rotation.x = -0.28;
  const curve = new THREE.CatmullRomCurve3([[0.5, 1.15, -0.5], [1.55, 1.2, -0.6], [2.0, 0.35, -0.5], [1.65, -0.55, -0.4], [1.95, -1.0, -0.3]].map((p) => new THREE.Vector3(...p)));
  const tail = new THREE.Group(); head.add(tail);
  for (let i = 0; i <= 40; i++) { const k = i / 40; add(tail, ball(0.36 * (1 - k * k) + 0.04), hairMat).position.copy(curve.getPoint(k)); }
  [-1, 1].forEach((s) => {
    add(head, new THREE.CylinderGeometry(0.34, 0.34, 0.24, 48), shell, [s * 1.36, -0.05, 0]).rotation.z = Math.PI / 2;
    add(head, new THREE.TorusGeometry(0.22, 0.045, 16, 48), glow, [s * 1.49, -0.05, 0]).rotation.y = Math.PI / 2;
  });
  add(robot, new THREE.CylinderGeometry(0.22, 0.28, 0.3, 32), dark, [0, -0.42, 0]);
  const profile = [[0, -2.05], [0.3, -1.98], [0.62, -1.6], [0.74, -1.15], [0.66, -0.75], [0.4, -0.55], [0, -0.5]].map((p) => new THREE.Vector2(...p));
  add(robot, new THREE.LatheGeometry(profile, 64), shell);
  add(robot, new THREE.TorusGeometry(0.17, 0.045, 16, 48), glow, [0, -1.05, 0.73]);
  const arms = [-1, 1].map((s) => {
    const arm = new THREE.Group(); arm.position.set(s * 0.82, -0.72, 0); robot.add(arm);
    add(arm, new THREE.CapsuleGeometry(0.16, 0.6, 8, 24), shell, [s * 0.2, -0.42, 0]).rotation.z = s * 0.45;
    add(arm, ball(0.2), shell, [s * 0.42, -0.92, 0]);
    return arm;
  });
  const ring = add(robot, new THREE.TorusGeometry(0.85, 0.025, 12, 96), glow, [0, -2.5, 0]); ring.rotation.x = Math.PI / 2;

  // A constellation behind her that lights up in the automation chapter.
  const count = small ? 70 : 140; let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5);
  const pts = Array.from({ length: count }, () => new THREE.Vector3(rnd() * 30, rnd() * 18, rnd() * 8 - 8));
  const net = new THREE.Group(); scene.add(net);
  net.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), new THREE.PointsMaterial({ color: '#c4a7ff', size: 0.09 })));
  const links = []; pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => a.distanceTo(b) < 3.6 && links.push(a, b)));
  const lineMat = new THREE.LineBasicMaterial({ color: '#a855f7', transparent: true, opacity: 0.12 });
  net.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(links), lineMat));

  let wide = true, w = 1, h = 1;
  const resize = () => {
    w = canvas.clientWidth; h = canvas.clientHeight; wide = w / h > 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2)); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
  let mx = 0, my = 0;
  const move = (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  addEventListener('pointermove', move, { passive: true });

  // Per chapter: [x, y, scale] as fractions of the visible area. x/y are offsets from centre.
  const WIDE = [[0.25, -0.02, 1], [0.3, -0.2, 0.7], [-0.27, 0, 0.95], [0.38, 0.2, 0.42], [0.27, -0.03, 0.95], [0, 0.2, 0.62]];
  const TALL = [[0, 0.17, 0.7], [0.26, -0.3, 0.45], [0.27, 0.22, 0.42], [0.27, 0.23, 0.38], [0.27, 0.22, 0.42], [0, 0.18, 0.64]];
  // Short sideways screens (phones in landscape) keep her clear of the words.
  const SHORT = [[0.33, -0.06, 0.9], [0.36, -0.2, 0.6], [-0.3, -0.05, 0.85], [0.43, 0.2, 0.25], [0.35, -0.05, 0.8], [0.33, -0.06, 0.85]];
  const goal = new THREE.Vector3(); let first = true, last = 0, room = null;

  const render = (t, chapter, calm, slot = room) => {
    room = slot;
    const worried = chapter === 1 && !calm;
    const vh = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z, vw = vh * camera.aspect;
    let [x, y, s] = (wide ? (h < 560 ? SHORT : WIDE) : TALL)[chapter];
    let size = s * (wide ? Math.min(1, camera.aspect / 1.55) : 0.85);
    if (!wide && slot && chapter !== 1) {
      // Fit her (about 4.9 units tall, 4.4 wide) inside the free space; hide her if there is none.
      const unit = h / vh, free = slot.bottom - slot.top;
      size = free < 70 ? 0 : Math.min(free / (4.9 * unit), (w * (chapter === 0 || chapter === 5 ? 0.6 : 0.42)) / (4.4 * unit), 1);
      x = chapter === 0 || chapter === 5 ? 0 : 0.24;
      y = 0.5 - (slot.top + free / 2) / h + (0.15 * size) / vh;
    }
    goal.set(x * vw, y * vh + Math.sin(t * 1.6) * 0.14, 0);
    const dt = Math.max(0, Math.min(0.1, t - last)); last = t;
    const k = still || first ? 1 : 1 - Math.exp(-dt * 4.5); // same glide speed at any frame rate
    first = false;
    robot.position.lerp(goal, k);
    robot.scale.setScalar(robot.scale.x + (size - robot.scale.x) * k);
    robot.rotation.y += (mx * 0.5 - x * 0.7 - robot.rotation.y) * k;
    head.rotation.x += (my * 0.35 - head.rotation.x) * k; head.rotation.y += (mx * 0.45 - head.rotation.y) * k;
    head.rotation.z += ((worried ? Math.sin(t * 11) * 0.05 : Math.sin(t * 0.8) * 0.05) - head.rotation.z) * 0.2;
    const blink = !still && t % 3.6 < 0.13 ? 0.12 : 1;
    eyes.forEach((e, i) => { e.scale.y = blink * (worried ? 1.35 : 1); e.rotation.z = worried ? (i ? -0.35 : 0.35) : 0; });
    smile.rotation.z = worried ? 0 : Math.PI; smile.position.y = worried ? -0.46 : -0.34;
    eyeMat.color.set(worried ? '#ff8a5c' : '#7df3ff');
    const wave = chapter === 0 || chapter === 5;
    arms[1].rotation.z = wave ? 2.1 + Math.sin(t * 5) * 0.25 : worried ? 2.4 : 0.1;
    arms[0].rotation.z = worried ? -2.4 : -0.1 - Math.sin(t * 1.3) * 0.08;
    tail.rotation.z = Math.sin(t * 2) * 0.05;
    ring.scale.setScalar(1 + Math.sin(t * 3) * 0.08);
    lineMat.opacity += ((chapter === 2 ? 0.55 : 0.12) - lineMat.opacity) * 0.05;
    net.rotation.y = Math.sin(t * 0.08) * 0.25 + mx * 0.1; net.position.y = chapter * 0.25;
    renderer.render(scene, camera);
  };
  const dispose = () => { ro.disconnect(); removeEventListener('pointermove', move); scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); pmrem.dispose(); renderer.dispose(); };
  // Screen positions (CSS px) and colours of points on Sofia's surface, in her opening pose.
  const silhouette = (n) => {
    first = true; render(performance.now() / 1000, 0); scene.updateMatrixWorld(true); // snap to the opening pose
    const parts = []; robot.traverse((o) => { if (!o.isMesh || o === ring) return; o.geometry.computeBoundingSphere(); const s = o.getWorldScale(new THREE.Vector3()).x; parts.push({ o, area: (o.geometry.boundingSphere.radius * s) ** 2 }); });
    const total = parts.reduce((s, p) => s + p.area, 0), box = canvas.getBoundingClientRect(), v = new THREE.Vector3(), out = [];
    for (const { o, area } of parts) {
      const sampler = new MeshSurfaceSampler(o).build();
      const color = o.material === dark ? '#4c2a85' : o.material === hairMat ? '#a855f7' : o.material === glow ? '#ffb066' : o.material === eyeMat ? '#7df3ff' : '#e9e2fb';
      for (let i = Math.max(3, Math.round((n * area) / total)); i > 0; i--) {
        sampler.sample(v); o.localToWorld(v);
        const depth = v.z; v.project(camera);
        out.push({ x: box.left + ((v.x + 1) / 2) * box.width, y: box.top + ((1 - v.y) / 2) * box.height, z: depth, color });
      }
    }
    return out.sort((a, b) => a.z - b.z); // nearer points are painted last
  };
  return { render, silhouette, dispose };
}
