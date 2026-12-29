import {
  AmbientLight,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  QuadraticBezierCurve3,
  Raycaster,
  RingGeometry,
  Scene,
  ShadowMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

/*
 * The branch map as a relief model. It starts flat, exactly over the drawn map, then
 * tips back while the regions rise outward from the head office, the pins drop in and
 * lines run from the head office to each branch.
 */
const depth = 0.24;
const lift = 0.3;
const tilt = -0.78;
const colours = {
  land: new Color("#e2d8c2"),
  branch: new Color("#d3bf8c"),
  active: new Color("#977c3b"),
};

export type MapCity = {
  city: string;
  /** position on the drawn map, in percent */
  x: number;
  y: number;
  region: number;
  /** label that follows the pin */
  label: HTMLElement;
};

export type MapScene = { setActive: (city: string) => void; dispose: () => void };

const outBack = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
const outQuart = (t: number) => 1 - Math.pow(1 - t, 4);
const span = (t: number, from: number, length: number) =>
  MathUtils.clamp((t - from) / length, 0, 1);

export function mountMap(
  host: HTMLElement,
  {
    regions,
    viewBox,
    cities,
    active,
    onPick,
    onReady,
  }: {
    regions: string[];
    viewBox: string;
    cities: MapCity[];
    active: string;
    onPick: (city: string) => void;
    onReady: () => void;
  },
): MapScene {
  const [vx = 0, vy = 0, vw = 1, vh = 1] = viewBox.split(" ").map(Number);
  const W = vw / 100;
  const H = vh / 100;
  const bleed = 1.24;

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.style.cssText =
    "position:absolute;inset:-12%;width:124%;height:124%;touch-action:pan-y;pointer-events:none";
  host.prepend(canvas);

  const scene = new Scene();
  scene.add(new AmbientLight("#fffaf0", 1.9));
  const sun = new DirectionalLight("#ffffff", 2.1);
  sun.position.set(-4, 5, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 7;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 25 });
  scene.add(sun);

  const camera = new PerspectiveCamera(30, W / H, 0.1, 100);
  const flatDistance = (H * bleed) / (2 * Math.tan(MathUtils.degToRad(15)));
  const map = new Group();
  scene.add(map);

  const ground = new Mesh(new PlaneGeometry(16, 14), new ShadowMaterial({ opacity: 0.16 }));
  ground.receiveShadow = true;
  ground.position.z = -0.02;
  map.add(ground);

  const at = (c: MapCity) => new Vector2((c.x / 100 - 0.5) * W, (0.5 - c.y / 100) * H);
  const hq = cities.find((c) => c.city === active) ?? cities[0];
  const origin = hq ? at(hq) : new Vector2();

  const loader = new SVGLoader();
  const land = regions.map((d, i) => {
    const parsed = loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
    const shapes = parsed.paths.flatMap((p) => SVGLoader.createShapes(p));
    const geometry = new ExtrudeGeometry(shapes, {
      depth: depth * 100,
      bevelThickness: 2,
      bevelSize: 1.6,
      bevelOffset: -2.4,
      bevelSegments: 2,
      curveSegments: 1,
    });
    // drawing units, y down → scene units, y up; two flips keep the faces outward
    geometry.translate(-vx - vw / 2, -vy - vh / 2, 2);
    geometry.rotateX(Math.PI);
    geometry.translate(0, 0, depth * 100 + 4);
    geometry.scale(0.01, 0.01, 0.01);
    geometry.computeBoundingBox();
    const middle = geometry.boundingBox?.getCenter(new Vector3()) ?? new Vector3();
    const city = cities.find((c) => c.region === i);
    const base = city ? colours.branch : colours.land;
    const mesh = new Mesh(
      geometry,
      new MeshStandardMaterial({ color: base.clone(), roughness: 0.62, metalness: 0.08 }),
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    map.add(mesh);
    const far = Math.hypot(middle.x - origin.x, middle.y - origin.y);
    return { mesh, base, city: city?.city, delay: 0.35 + far * 0.16, raised: 0 };
  });

  const deep = new MeshStandardMaterial({ color: "#735c26", roughness: 0.35, metalness: 0.4 });
  const stem = new CylinderGeometry(0.022, 0.022, 0.5, 12)
    .rotateX(Math.PI / 2)
    .translate(0, 0, 0.25);
  const head = new SphereGeometry(0.12, 32, 24).translate(0, 0, 0.56);
  const ring = new RingGeometry(0.9, 1, 64);
  const pins = cities.map((c, i) => {
    const pin = new Group();
    const p = at(c);
    pin.position.set(p.x, p.y, 0);
    for (const g of [stem, head]) {
      const part = new Mesh(g, deep);
      part.castShadow = true;
      pin.add(part);
    }
    const pulse = new Mesh(
      ring,
      new MeshBasicMaterial({ color: "#fcfaf6", transparent: true, depthWrite: false }),
    );
    pulse.position.z = 0.03;
    pin.add(pulse);
    map.add(pin);
    return { c, pin, pulse, delay: 1.5 + i * 0.18 };
  });

  // a small bead runs along each line
  const tubeSteps = 80;
  const lineMaterial = new MeshStandardMaterial({ color: "#735c26", roughness: 0.5 });
  const beadMaterial = new MeshBasicMaterial({ color: "#fcfaf6" });
  const beadShape = new SphereGeometry(0.055, 20, 16);
  const routes = cities
    .filter((c) => c !== hq)
    .map((c, i) => {
      const to = at(c);
      const reach = origin.distanceTo(to);
      const z = depth + 0.58;
      const curve = new QuadraticBezierCurve3(
        new Vector3(origin.x, origin.y, z),
        new Vector3((origin.x + to.x) / 2, (origin.y + to.y) / 2, z + reach * 0.62),
        new Vector3(to.x, to.y, z),
      );
      const geometry = new TubeGeometry(curve, tubeSteps, 0.02, 8);
      geometry.setDrawRange(0, 0);
      const line = new Mesh(geometry, lineMaterial);
      line.castShadow = true;
      const bead = new Mesh(beadShape, beadMaterial);
      bead.visible = false;
      map.add(line, bead);
      return { city: c.city, curve, geometry, bead, delay: 2.1 + i * 0.35 };
    });

  let current = active;
  const mouse = { x: 0, y: 0, here: false };
  const lean = new Vector2();
  const ray = new Raycaster();
  const spot = new Vector2();

  const pick = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    spot.set(
      ((e.clientX - box.left) / box.width) * 2 - 1,
      1 - ((e.clientY - box.top) / box.height) * 2,
    );
    ray.setFromCamera(spot, camera);
    const hit = ray.intersectObjects(
      land.map((l) => l.mesh),
      false,
    )[0];
    const city = land.find((l) => l.mesh === hit?.object)?.city;
    if (city) onPick(city);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.here = true;
  };
  const onLeave = () => {
    mouse.here = false;
  };
  const onHostMove = (e: PointerEvent) => {
    if (e.pointerType === "mouse") pick(e);
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  host.addEventListener("pointermove", onHostMove, { passive: true });
  host.addEventListener("click", pick as (e: MouseEvent) => void);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (w && h) renderer.setSize(w * bleed, h * bleed, false);
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  resize();

  const tip = new Vector3();
  let start = 0;
  let last = 0;
  const frame = (now: number) => {
    if (!start) {
      start = now;
      onReady();
    }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = (now - start) / 1000;
    const settle = outQuart(span(t, 0.2, 2));

    const box = host.getBoundingClientRect();
    const reach = (v: number) => MathUtils.clamp(v, -1, 1);
    const aimX = mouse.here
      ? reach((mouse.x - box.left - box.width / 2) / (innerWidth / 2))
      : Math.sin(t * 0.45) * 0.45;
    const aimY = mouse.here ? reach((mouse.y - box.top - box.height / 2) / (innerHeight / 2)) : 0;
    lean.x = MathUtils.damp(lean.x, aimX, 5, dt);
    lean.y = MathUtils.damp(lean.y, aimY, 5, dt);
    map.rotation.x = settle * (tilt + lean.y * 0.22);
    map.rotation.z = settle * lean.x * 0.2;
    map.position.y = settle * -0.25;
    camera.position.z = flatDistance - settle * 0.5;

    for (const l of land) {
      const grown = outBack(span(t, l.delay, 1));
      const lit = l.city === current && t > 1.4;
      l.raised = MathUtils.damp(l.raised, lit ? 1 : 0, 7, dt);
      l.mesh.scale.z = Math.max(0.02, grown) * (1 + l.raised * (lift / depth));
      l.mesh.material.color.lerp(lit ? colours.active : l.base, 1 - Math.exp(-7 * dt));
    }
    for (const { c, pin, pulse, delay } of pins) {
      const region = land[c.region];
      const landed = span(t, delay, 0.7);
      const raised = region?.raised ?? 0;
      pin.visible = landed > 0;
      pin.position.z = depth + 0.05 + raised * lift + (1 - outBack(landed)) * 2.2;
      const beat = (t * 0.6) % 1;
      pulse.scale.setScalar(0.12 + beat * 0.55);
      pulse.material.opacity = landed === 1 ? raised * (1 - beat) : 0;

      tip.set(0, 0, 0.82);
      pin.localToWorld(tip).project(camera);
      c.label.style.left = `${(tip.x * bleed * 50 + 50).toFixed(2)}%`;
      c.label.style.top = `${(50 - tip.y * bleed * 50).toFixed(2)}%`;
      c.label.style.opacity = String(outQuart(landed));
    }
    for (const r of routes) {
      const drawn = outQuart(span(t, r.delay, 1.4));
      r.geometry.setDrawRange(0, Math.floor(drawn * tubeSteps) * 8 * 6);
      const run = ((t - r.delay - 1.4) * 0.38) % 1.25;
      r.bead.visible = t > r.delay + 1.4 && run <= 1;
      if (r.bead.visible) r.curve.getPoint(MathUtils.smoothstep(run, 0, 1), r.bead.position);
    }
    map.updateMatrixWorld();
    renderer.render(scene, camera);
  };

  // the opening waits until the map is properly in view; afterwards draw only on screen
  const seen = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      last = performance.now();
      const run = start ? entry.isIntersecting : entry.intersectionRatio >= 0.4;
      renderer.setAnimationLoop(run ? frame : null);
    },
    { threshold: [0, 0.4] },
  );
  seen.observe(host);

  return {
    setActive: (city) => {
      current = city;
    },
    dispose: () => {
      seen.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointermove", onHostMove);
      host.removeEventListener("click", pick as (e: MouseEvent) => void);
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.geometry.dispose();
        (o.material as MeshStandardMaterial).dispose();
      });
      sun.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
