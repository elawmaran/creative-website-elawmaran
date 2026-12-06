/**
 * THE CREATIVE UNIVERSE: procedural 3D hero.
 * A liquid-metal core (custom noise displacement on a physical material),
 * glass + chrome orbital rings, floating geometric sculptures and a particle field.
 * Reacts to pointer (parallax + local surface ripple), click (pulse) and scroll (camera dolly).
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';


const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
uniform float uTime; uniform float uAmp; uniform vec3 uPointer; uniform float uHover; uniform float uPulse;
float field(vec3 p){
  float n = snoise(p*1.05 + vec3(0.0,0.0,uTime*0.16))*0.62 + snoise(p*2.7 - vec3(uTime*0.11))*0.2;
  float d = distance(p, uPointer);
  n += uHover*0.55*exp(-d*d*4.0);
  n += uPulse*0.5*sin(length(p)*9.0 - uTime*6.0)*exp(-d*d*1.2);
  return n*uAmp;
}
vec3 displaceP(vec3 p, vec3 n){ return p + n*field(p); }
vec3 orthoV(vec3 v){ return normalize(abs(v.x) > abs(v.z) ? vec3(-v.y, v.x, 0.0) : vec3(0.0, -v.z, v.y)); }
`;

export function initHero(canvas, { lite = false, reduced = false, onReady, Q = {} } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  // lights: warm key, cool rim
  const key = new THREE.DirectionalLight(0xffc887, 2.2); key.position.set(-4, 5, 4); scene.add(key);
  const rim = new THREE.PointLight(0x45d3e6, 30, 20, 2); rim.position.set(3.5, -1.5, -3); scene.add(rim);
  const fill = new THREE.PointLight(0xe9a85a, 8, 14, 2); fill.position.set(-3, -3, 2); scene.add(fill);

  const world = new THREE.Group(); scene.add(world);
  const disposables = [envTex];
  const track = (...o) => (disposables.push(...o), o[0]);

  /* Core: liquid chrome */
  const uniforms = { uTime: { value: 0 }, uAmp: { value: Q.amp ?? 0.42 }, uPointer: { value: new THREE.Vector3(9, 9, 9) }, uHover: { value: 0 }, uPulse: { value: 0 } };
  const coreGeo = track(new THREE.IcosahedronGeometry(1.25, lite ? 40 : 80));
  const coreMat = track(new THREE.MeshPhysicalMaterial({ color: 0xc3c7ce, metalness: 1, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08, iridescence: Q.irid ?? 0.25, iridescenceIOR: 1.6, envMapIntensity: Q.env ?? 1.15 }));
  coreMat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${NOISE}`)
      .replace('#include <beginnormal_vertex>', `
        vec3 dN = normalize(normal);
        vec3 dP = displaceP(position, dN);
        vec3 tA = orthoV(dN); vec3 tB = normalize(cross(dN, tA));
        float eps = 0.012;
        vec3 n1 = displaceP(position + tA*eps, dN);
        vec3 n2 = displaceP(position + tB*eps, dN);
        vec3 objectNormal = ${Q.keepNormal ? 'dN' : Q.flip ? '-normalize(cross(n1 - dP, n2 - dP))' : 'normalize(cross(n1 - dP, n2 - dP))'};`)
      .replace('#include <begin_vertex>', 'vec3 transformed = dP;');
  };
  const core = new THREE.Mesh(coreGeo, coreMat);
  const coreHit = new THREE.Mesh(track(new THREE.SphereGeometry(1.4, 24, 16)), track(new THREE.MeshBasicMaterial({ visible: false })));
  const coreGroup = new THREE.Group(); coreGroup.add(core, coreHit); world.add(coreGroup);

  /* Rings */
  const chrome = track(new THREE.MeshPhysicalMaterial({ color: 0xd9dce2, metalness: 1, roughness: 0.12, clearcoat: 1 }));
  const amberMat = track(new THREE.MeshStandardMaterial({ color: 0x2a1a08, emissive: 0xe9a85a, emissiveIntensity: 1.8, metalness: 0.4, roughness: 0.35 }));
  const cyanMat = track(new THREE.MeshStandardMaterial({ color: 0x06272c, emissive: 0x45d3e6, emissiveIntensity: 1.6, metalness: 0.3, roughness: 0.3 }));
  const glass = track(lite
    ? new THREE.MeshPhysicalMaterial({ color: 0xbfe9ef, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.28, clearcoat: 1, envMapIntensity: 1.4 })
    : new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.06, transmission: 1, thickness: 0.6, ior: 1.45, clearcoat: 1, attenuationColor: new THREE.Color(0x9fe6ef), attenuationDistance: 2.5, envMapIntensity: 1.3 }));

  const rings = new THREE.Group(); world.add(rings);
  const ringA = new THREE.Mesh(track(new THREE.TorusGeometry(2.05, 0.012, 12, 220)), chrome); ringA.rotation.set(1.25, 0.2, 0);
  const ringB = new THREE.Mesh(track(new THREE.TorusGeometry(2.45, 0.006, 8, 240)), amberMat); ringB.rotation.set(1.6, -0.5, 0.3);
  const ringC = new THREE.Mesh(track(new THREE.TorusGeometry(1.75, 0.09, 32, 160)), glass); ringC.rotation.set(0.35, 0.9, 0);
  rings.add(ringA, ringB, ringC);

  /* Floating sculptures on orbits */
  const sculptDefs = [
    [new THREE.OctahedronGeometry(0.2, 0), chrome, 2.8, 0.0, 0.32, 0.5],
    [new THREE.TetrahedronGeometry(0.16, 0), chrome, 3.2, 1.9, -0.25, 0.38],
    [new THREE.BoxGeometry(0.17, 0.17, 0.17), glass, 2.55, 3.6, 0.5, 0.44],
    [new THREE.IcosahedronGeometry(0.11, 0), amberMat, 2.95, 4.8, -0.45, 0.62],
    [new THREE.TorusGeometry(0.13, 0.04, 12, 40), chrome, 3.45, 2.7, 0.15, 0.3],
    [new THREE.DodecahedronGeometry(0.09, 0), cyanMat, 2.35, 5.6, 0.1, 0.7],
  ];
  const sculptures = sculptDefs.map(([g, m, r, phase, tilt, speed]) => {
    track(g);
    const mesh = new THREE.Mesh(g, m);
    world.add(mesh);
    return { mesh, r, phase, tilt, speed, spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.8) };
  });

  /* Particles */
  const count = lite ? 700 : 2200;
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3), size = new Float32Array(count), seed = new Float32Array(count);
  const cSilver = new THREE.Color(0xdfe2e8), cAmber = new THREE.Color(0xe9a85a), cCyan = new THREE.Color(0x45d3e6);
  for (let i = 0; i < count; i++) {
    const r = 2.6 + Math.pow(Math.random(), 0.6) * 7.5;
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.55, r * Math.sin(ph) * Math.sin(th)], i * 3);
    const roll = Math.random();
    (roll < 0.07 ? cAmber : roll < 0.13 ? cCyan : cSilver).toArray(col, i * 3);
    size[i] = Math.random() * 1.6 + 0.4; seed[i] = Math.random() * 100;
  }
  const pGeo = track(new THREE.BufferGeometry());
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  pGeo.setAttribute('size', new THREE.BufferAttribute(size, 1));
  pGeo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const pMat = track(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: uniforms.uTime, uPx: { value: renderer.getPixelRatio() } },
    vertexShader: `attribute float size; attribute float seed; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uTime; uniform float uPx;
      void main(){ vec3 p = position; p.y += sin(uTime*0.25 + seed)*0.12; vec4 mv = modelViewMatrix*vec4(p,1.0);
        gl_Position = projectionMatrix*mv; gl_PointSize = size*uPx*(22.0/-mv.z);
        vA = 0.35 + 0.65*(0.5+0.5*sin(uTime*1.3 + seed*3.0)); vC = color; }`,
    fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(vC, a*vA*0.75); }`,
  }));
  const particles = new THREE.Points(pGeo, pMat); scene.add(particles);

  /* Layout: keep the sculpture clear of the typography */
  const layout = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const narrow = w < 760;
    world.position.set(narrow ? 0.4 : Math.min(3.0, 1.38 * camera.aspect), narrow ? 1.35 : 0.2, 0);
    world.scale.setScalar(narrow ? 0.72 : w < 1100 ? 0.85 : 1);
  };
  layout();
  const ro = new ResizeObserver(layout); ro.observe(canvas);

  /* Interaction */
  const pointer = new THREE.Vector2(), target = new THREE.Vector2(), ndc = new THREE.Vector2(-9, -9);
  const ray = new THREE.Raycaster();
  let hovering = false;
  const onMove = (e) => {
    target.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  const onDown = () => { if (hovering) uniforms.uPulse.value = 1; };
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('pointerdown', onDown, { passive: true });

  let scrollP = 0;
  const onScroll = () => { scrollP = Math.min(1, scrollY / (canvas.clientHeight || innerHeight)); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Loop with visibility + offscreen pausing */
  const clock = new THREE.Clock();
  let running = false, visible = true, raf = 0, intro = 0, t = 0;
  const local = new THREE.Vector3();
  const frame = () => {
    raf = 0;
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    uniforms.uTime.value = t;
    intro = Math.min(1, intro + dt * 0.45);
    const ease = 1 - Math.pow(1 - intro, 3);

    pointer.lerp(target, 0.05);
    // pointer → surface
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(coreHit, false)[0];
    hovering = !!hit;
    canvas.style.cursor = hovering ? 'pointer' : '';
    if (hit) { local.copy(hit.point); core.worldToLocal(local); uniforms.uPointer.value.lerp(local, 0.25); }
    uniforms.uHover.value += ((hit ? 1 : 0) - uniforms.uHover.value) * 0.06;
    uniforms.uPulse.value *= 0.965;
    uniforms.uAmp.value += (((Q.amp ?? 0.2) + scrollP * 0.12) - uniforms.uAmp.value) * 0.03;

    coreGroup.rotation.y = t * 0.12 + pointer.x * 0.35 + scrollP * 1.4;
    coreGroup.rotation.x = -pointer.y * 0.25 + scrollP * 0.4;
    coreGroup.scale.setScalar(0.6 + 0.4 * ease);
    rings.rotation.y = t * 0.08 + pointer.x * 0.2;
    rings.rotation.z = Math.sin(t * 0.2) * 0.08 + scrollP * 0.6;
    ringA.rotation.z = t * 0.15; ringB.rotation.z = -t * 0.1; ringC.rotation.z = t * 0.05;

    sculptures.forEach((s) => {
      const a = s.phase + t * s.speed * 0.35;
      s.mesh.position.set(Math.cos(a) * s.r * (0.85 + 0.15 * ease), Math.sin(a * 1.3) * s.tilt * 2 + Math.sin(t + s.phase) * 0.08, Math.sin(a) * s.r * 0.6);
      s.mesh.rotation.x += s.spin.x * dt; s.mesh.rotation.y += s.spin.y * dt;
    });
    particles.rotation.y = t * 0.015 + pointer.x * 0.05;

    camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.3 - scrollP * 0.8 - camera.position.y) * 0.04;
    camera.position.z = 9 + scrollP * 3.2;
    camera.lookAt(world.position.x * 0.35, world.position.y * 0.5 - scrollP * 0.6, 0);
    rim.intensity = 30 + Math.sin(t * 0.7) * 8;

    renderer.render(scene, camera);
    if (!reduced) raf = requestAnimationFrame(frame);
  };
  const play = () => { if (running) return; running = true; clock.getDelta(); raf = requestAnimationFrame(frame); };
  const pause = () => { running = false; cancelAnimationFrame(raf); raf = 0; };

  if (reduced) {
    intro = 1; t = 4; running = true; frame(); running = false;
    // re-render on resize only
    ro.disconnect(); new ResizeObserver(() => { layout(); running = true; frame(); running = false; }).observe(canvas);
  } else {
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible && !document.hidden ? play() : pause(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', () => (document.hidden || !visible ? pause() : play()));
    play();
  }
  // first frame compiled → reveal
  requestAnimationFrame(() => onReady?.());

  const dispose = () => {
    pause(); ro.disconnect();
    removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onDown); removeEventListener('scroll', onScroll);
    disposables.forEach((d) => d.dispose?.());
    renderer.dispose();
  };
  addEventListener('pagehide', dispose, { once: true });
  return { dispose };
}
