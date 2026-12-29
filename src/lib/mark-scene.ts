import {
  AmbientLight,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Shape,
  Vector2,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*
 * The logo's three crescents as solid gold. Each is an outer arc closed by an inner
 * one; the numbers are measured from LOGO03.png (angles in degrees, y pointing down).
 */
const R = 204.5;
const r = 176;
const crescents = [
  { outer: [665.5, 208.5, 12, -233], inner: [690, 277, 148, 352] },
  { outer: [504.5, 450, -11, 234.5], inner: [532, 382, 214, 10] },
  { outer: [780.5, 451, 206.5, 451.5], inner: [717.5, 489, 71, -133] },
] as const;
const centre = [643, 330] as const;

function arc([cx, cy, from, to]: readonly [number, number, number, number], radius: number) {
  const steps = 120;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = MathUtils.degToRad(from + ((to - from) * i) / steps);
    return new Vector2(
      (cx + radius * Math.cos(a) - centre[0]) / 100,
      (centre[1] - cy - radius * Math.sin(a)) / 100,
    );
  });
}

export type MarkScene = {
  /** Bring one crescent forward and quieten the others; null shows the mark whole. */
  setActive: (part: number | null) => void;
  dispose: () => void;
};

export function mountMark(
  host: HTMLElement,
  { active = null, onReady }: { active?: number | null; onReady: () => void },
): MarkScene {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:-20%;width:140%;height:140%;pointer-events:none";
  host.append(canvas);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.75;
  scene.add(new AmbientLight("#fff4dc", 0.6));
  const key = new DirectionalLight("#ffffff", 0.9);
  key.position.set(3, 5, 6);
  scene.add(key);

  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  const mark = new Group();
  scene.add(mark);

  const gold = new Color("#b89a5a");
  const quiet = new Color("#e3d5b3");
  const parts = crescents.map(({ outer, inner }, i) => {
    const shape = new Shape([...arc(outer, R), ...arc(inner, r).slice(1, -1)]);
    const flat = new ExtrudeGeometry(shape, {
      depth: 0.34,
      bevelThickness: 0.09,
      bevelSize: 0.05,
      bevelOffset: -0.03,
      bevelSegments: 6,
      curveSegments: 1,
    });
    flat.translate(0, 0, -0.17);
    const geometry = toCreasedNormals(flat, 0.6);
    flat.dispose();
    // the two faces stay perfectly flat; only the edges are rounded
    const { position, normal } = geometry.attributes;
    for (let v = 0; position && normal && v < position.count; v += 3) {
      const z = position.getZ(v);
      if (Math.abs(z) > 0.255 && z === position.getZ(v + 1) && z === position.getZ(v + 2)) {
        for (let k = 0; k < 3; k++) normal.setXYZ(v + k, 0, 0, Math.sign(z));
      }
    }
    const material = new MeshPhysicalMaterial({
      color: gold.clone(),
      metalness: 0.72,
      roughness: 0.48,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
    });
    const mesh = new Mesh(geometry, material);
    // direction from the middle of the mark to this crescent
    const away = new Vector2(outer[0] - centre[0], centre[1] - outer[1]).normalize();
    mesh.userData = { away, i };
    mark.add(mesh);
    return mesh;
  });

  let current = active;
  // with a mouse the mark turns to face the cursor and nothing else moves it;
  // without one (touch, or the cursor off the page) it sways and follows the scroll
  const pointer = { x: 0, y: 0, here: false };
  const facing = new Vector2(-0.42, 0.16);
  let guided = 0;
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.here = true;
  };
  const onLeave = () => {
    pointer.here = false;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w * 1.4, h * 1.4, false);
    camera.aspect = w / h;
    // face on, the solid mark covers the flat one exactly; the canvas bleeds 20% past
    // the host on every side so the crescents can part without being cut
    camera.position.z =
      (8.79 * 1.4) / (2 * Math.tan(MathUtils.degToRad(15))) / Math.min(1, camera.aspect);
    camera.updateProjectionMatrix();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  resize();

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
    const turn = MathUtils.clamp((t - 0.35) / 2.4, 0, 1);
    const settle = 1 - Math.pow(1 - turn, 4);
    const opening = Math.sin(Math.PI * Math.sqrt(settle));
    // how far the mark has travelled from the middle of the window to past its top
    const box = host.getBoundingClientRect();
    const passed = MathUtils.clamp(-(box.top - 120) / innerHeight, -0.2, 1);

    const following = current !== null;
    const reach = (v: number) => MathUtils.clamp(v, -1, 1);
    const aimX = pointer.here
      ? reach((pointer.x - box.left - box.width / 2) / (innerWidth * 0.55)) * 1.05
      : -0.42 + Math.sin(t * 0.6) * 0.3;
    const aimY = pointer.here
      ? reach((pointer.y - box.top - box.height / 2) / (innerHeight * 0.55)) * 0.8
      : 0.16 + Math.cos(t * 0.45) * 0.08;
    const pace = pointer.here ? 11 : 2.5;
    facing.x = MathUtils.damp(facing.x, aimX, pace, dt);
    facing.y = MathUtils.damp(facing.y, aimY, pace, dt);
    guided = MathUtils.damp(guided, pointer.here || following ? 1 : 0, 4, dt);
    const drift = passed * (1 - guided);
    // starts face on, exactly over the flat mark, then makes one full turn into its pose
    mark.rotation.y = settle * (facing.x - Math.PI * 2) + drift * 1.5;
    mark.rotation.x = settle * facing.y;
    mark.rotation.z = -drift * 0.9;

    for (const mesh of parts) {
      const { away, i } = mesh.userData as { away: Vector2; i: number };
      const lit = !following || current === i;
      const apart = opening * 0.9 + (following ? 0 : Math.max(0, passed) * 1.1);
      mesh.position.x = away.x * apart;
      mesh.position.y = away.y * apart;
      mesh.position.z = MathUtils.damp(mesh.position.z, following && lit ? 0.9 : 0, 5, dt);
      mesh.material.color.lerp(lit ? gold : quiet, 1 - Math.exp(-6 * dt));
      mesh.material.metalness = MathUtils.damp(mesh.material.metalness, lit ? 0.72 : 0.25, 6, dt);
    }
    renderer.render(scene, camera);
  };

  // draw only while on screen
  const seen = new IntersectionObserver(([entry]) => {
    last = performance.now();
    renderer.setAnimationLoop(entry?.isIntersecting ? frame : null);
  });
  seen.observe(host);

  return {
    setActive: (part) => {
      current = part;
    },
    dispose: () => {
      seen.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      renderer.setAnimationLoop(null);
      for (const mesh of parts) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
