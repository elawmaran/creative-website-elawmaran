/**
 * Lightweight GLB/GLTF inspection viewer.
 * Loads one asset at a time (on selection), disposes the previous one.
 * Built-in procedural "material study" works without any model files.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const MATS = {
  chrome: () => new THREE.MeshPhysicalMaterial({ color: 0xd6d9de, metalness: 1, roughness: 0.12, clearcoat: 1 }),
  gold: () => new THREE.MeshPhysicalMaterial({ color: 0xe0a24e, metalness: 1, roughness: 0.22, clearcoat: 0.6, sheen: 0.2 }),
  ceramic: () => new THREE.MeshPhysicalMaterial({ color: 0xeeeae2, metalness: 0, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.15 }),
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.04, transmission: 1, thickness: 1.2, ior: 1.5, attenuationColor: new THREE.Color(0x8fdde8), attenuationDistance: 1.6 }),
};

export function initViewer(root, { models = [], lite = false, reduced = false } = {}) {
  const canvas = root.querySelector('[data-viewer-canvas]');
  const status = root.querySelector('[data-viewer-status]');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env; pmrem.dispose();
  const key = new THREE.DirectionalLight(0xffd3a0, 1.6); key.position.set(3, 4, 2); scene.add(key);
  const rim = new THREE.DirectionalLight(0x45d3e6, 1.2); rim.position.set(-3, 1, -3); scene.add(rim);

  // floor shadow disc
  const floorTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  })();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.05; scene.add(floor);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 200);
  const home = new THREE.Vector3(2.6, 1.3, 3.6);
  camera.position.copy(home);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.enablePan = false;
  controls.minDistance = 1.6; controls.maxDistance = 9; controls.autoRotate = !reduced; controls.autoRotateSpeed = 1.2;
  controls.target.set(0, 0, 0);

  let current = null, matName = 'chrome', wire = false, loading = 0;
  const owned = new Set();

  const disposeObject = (obj) => {
    obj?.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((mm) => { Object.values(mm).forEach((v) => v?.isTexture && v.dispose()); mm.dispose(); });
    });
  };
  const setCurrent = (obj) => {
    if (current) { scene.remove(current); disposeObject(current); }
    current = obj; scene.add(obj); applyWire(); render();
  };
  const applyWire = () => current?.traverse((o) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => (m.wireframe = wire)); });

  const procedural = () => {
    const g = new THREE.Group();
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.62, 0.22, lite ? 160 : 320, lite ? 24 : 48, 2, 3), MATS[matName]());
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, 0.12, 64), new THREE.MeshPhysicalMaterial({ color: 0x1b1c20, metalness: 0.6, roughness: 0.35 }));
    base.position.y = -0.98; knot.position.y = 0.05;
    knot.userData.swappable = true;
    g.add(knot, base);
    return g;
  };

  const fitToView = (obj) => {
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
    const s = 2.1 / Math.max(size.x, size.y, size.z || 1);
    obj.scale.multiplyScalar(s);
    obj.position.sub(center.multiplyScalar(s));
    obj.position.y += 0.0;
    const b2 = new THREE.Box3().setFromObject(obj); floor.position.y = b2.min.y - 0.01;
  };

  let GLTFLoaderP = null;
  const loadModel = async (m) => {
    const my = ++loading;
    status.textContent = `Loading ${m.title}…`; status.classList.remove('is-hidden');
    try {
      GLTFLoaderP ??= import('three/addons/loaders/GLTFLoader.js');
      const { GLTFLoader } = await GLTFLoaderP;
      const gltf = await new GLTFLoader().loadAsync(m.src, (e) => { if (e.total) status.textContent = `Loading ${m.title}… ${Math.round((e.loaded / e.total) * 100)}%`; });
      if (my !== loading) { disposeObject(gltf.scene); return; }
      const obj = gltf.scene;
      if (m.scale) obj.scale.multiplyScalar(m.scale);
      fitToView(obj);
      setCurrent(obj);
      status.classList.add('is-hidden');
    } catch (e) {
      console.error(e);
      status.textContent = `Couldn’t load “${m.title}”. Check the file path in content.js.`;
    }
  };

  const showProcedural = () => { loading++; floor.position.y = -1.05; setCurrent(procedural()); status.classList.add('is-hidden'); };

  // UI
  const list = root.querySelector('[data-viewer-list]');
  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-model]');
    if (!b) return;
    list.querySelectorAll('[data-model]').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-checked', String(x === b)); });
    const isProc = b.dataset.model === 'procedural';
    root.querySelector('[data-viewer-mats]').style.opacity = isProc ? '' : '0.4';
    if (isProc) showProcedural(); else loadModel(models[+b.dataset.model]);
  });
  root.querySelector('[data-viewer-mats]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mat]');
    if (!b) return;
    matName = b.dataset.mat;
    root.querySelectorAll('[data-mat]').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    current?.traverse((o) => { if (o.userData.swappable) { o.material.dispose(); o.material = MATS[matName](); o.material.wireframe = wire; } });
    render();
  });
  const wireBtn = root.querySelector('[data-viewer-wire]');
  wireBtn.addEventListener('click', () => { wire = !wire; wireBtn.classList.toggle('is-active', wire); wireBtn.setAttribute('aria-pressed', String(wire)); applyWire(); render(); });
  const spinBtn = root.querySelector('[data-viewer-spin]');
  if (reduced) { spinBtn.classList.remove('is-active'); spinBtn.setAttribute('aria-pressed', 'false'); }
  spinBtn.addEventListener('click', () => { controls.autoRotate = !controls.autoRotate; spinBtn.classList.toggle('is-active', controls.autoRotate); spinBtn.setAttribute('aria-pressed', String(controls.autoRotate)); kick(); });
  root.querySelector('[data-viewer-reset]').addEventListener('click', () => { camera.position.copy(home); controls.target.set(0, 0, 0); controls.update(); render(); });

  // sizing + render loop (only while visible / interacting)
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); render();
  };
  new ResizeObserver(resize).observe(canvas);
  let visible = false, raf = 0;
  function render() { renderer.render(scene, camera); }
  const loop = () => { raf = 0; const changed = controls.update(); render(); if (visible && (controls.autoRotate || changed)) raf = requestAnimationFrame(loop); };
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(loop); };
  controls.addEventListener('start', kick);
  controls.addEventListener('change', kick);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }).observe(canvas);

  showProcedural();
  resize();
  status.classList.add('is-hidden');
  addEventListener('pagehide', () => { disposeObject(current); disposeObject(floor); env.dispose(); controls.dispose(); renderer.dispose(); }, { once: true });
}
