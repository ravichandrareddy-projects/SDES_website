import { useEffect, useRef, type RefObject } from 'react';
import {
  BufferGeometry, Float32BufferAttribute, Group,
  OctahedronGeometry, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, OrthographicCamera,
  Scene, Vector2, Vector3, WebGLRenderer, SRGBColorSpace,
} from 'three';
import { createEgo } from './egoModel';

const BLADE_SWING_MS = 950;

function network() {
  const group = new Group();
  const nodes: Vector3[] = [];
  const lines: number[] = [];
  const routes: [Vector3, Vector3][] = [];
  const diamond = new OctahedronGeometry(0.033);
  const dots = new MeshBasicMaterial({ color: '#56edb1', transparent: true, opacity: 0.54 });
  const signalMaterial = new MeshBasicMaterial({ color: '#afffe0' });

  for (let column = 0; column < 10; column++) {
    for (let row = 0; row < 7; row++) {
      const i = column * 7 + row;
      const x = (column - 4.8) * 0.93 + Math.sin(i * 4.32) * 0.37;
      const y = (row - 3) * 0.79 + Math.cos(i * 5.73) * 0.29;
      const z = -2.5 + Math.sin(i * 3.79) * 1.48;
      const position = new Vector3(x, y, z);
      const node = new Mesh(diamond, dots);
      node.position.copy(position);
      group.add(node);
      if (column) routes.push([nodes[i - 7], position]);
      if (row && i % 3 !== 0) routes.push([nodes[i - 1], position]);
      if (column && row && i % 4 === 0) routes.push([nodes[i - 8], position]);
      nodes.push(position);
    }
  }
  for (const [a, b] of routes) lines.push(a.x, a.y, a.z, b.x, b.y, b.z);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(lines, 3));
  group.add(new LineSegments(geometry, new LineBasicMaterial({ color: '#278b67', transparent: true, opacity: 0.25 })));

  const signals = Array.from({ length: 16 }, () => {
    const signal = new Mesh(diamond, signalMaterial);
    signal.scale.setScalar(1.24);
    group.add(signal);
    return signal;
  });

  return { group, signals, routes, materials: [dots, signalMaterial] };
}

type EgoStageProps = {
  strike?: RefObject<number | null>;
  motion: boolean;
  variant: 'hero' | 'demo';
};

export default function EgoStage({ strike, motion, variant }: EgoStageProps) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      host.dataset.engine = 'fallback';
      return;
    }

    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio, 1.25), 1.75));
    renderer.outputColorSpace = SRGBColorSpace;
    host.appendChild(renderer.domElement);
    host.dataset.engine = 'webgl';
    const scene = new Scene();
    const camera = new OrthographicCamera(-750, 750, 540, -540, 1, 6200);
    camera.position.set(0, 0, 3300);
    const ego = createEgo();
    const pivot = new Group();
    ego.body.position.set(-880, 560, 0);
    pivot.add(ego.body);
    scene.add(pivot);
    const transfer = network();
    transfer.group.scale.setScalar(201);
    transfer.group.position.z = -800;
    scene.add(transfer.group);
    const bind = ego.weapon.position.clone().sub(ego.sleeve.position);
    const bindLength = bind.length();
    bind.normalize();
    const reach = new Vector3();
    const contact = new Vector2();
    const target = new Vector2();
    const pointer = new Vector2();
    const animationArea = host.parentElement ?? host;
    const track = (event: PointerEvent) => {
      if (!motion || event.pointerType === 'touch') return;
      const rect = animationArea.getBoundingClientRect();
      target.set((event.clientX - rect.left) / rect.width - 0.5, (event.clientY - rect.top) / rect.height - 0.5);
    };
    const reset = () => target.set(0, 0);
    animationArea.addEventListener('pointermove', track);
    animationArea.addEventListener('pointerleave', reset);

    function render(timestamp: number) {
      const t = timestamp / 1000;
      pointer.lerp(target, 0.08);
      const elapsed = strike?.current == null ? Infinity : timestamp - strike.current;
      const sweeping = motion && elapsed >= 0 && elapsed < BLADE_SWING_MS;
      let wind = 0;
      if (sweeping) {
        const p = elapsed / BLADE_SWING_MS;
        if (p < 0.21) wind = -0.28 * Math.sin(p / 0.21 * Math.PI / 2);
        else if (p < 0.52) wind = -0.28 + 1.83 * Math.sin((p - 0.21) / 0.31 * Math.PI / 2);
        else wind = 1.55 * Math.pow(1 - (p - 0.52) / 0.48, 2);
      }
      const time = motion ? t : 0;
      const breath = Math.sin(time * 1.24);
      const swing = wind / 1.38;
      ego.material.uniforms.clock.value = time;
      ego.material.uniforms.strike.value = Math.max(0, swing);
      pivot.rotation.y = pointer.x * .124 - .072 * swing;
      pivot.rotation.z = swing * .024;
      // Travel with the cut so the arm doesn't have to span the entire stage.
      pivot.position.x = Math.min(0, contact.x - 815) * swing;
      pivot.position.y = breath * 4 + Math.min(0, contact.y + 740) * swing;
      ego.head.rotation.y = pointer.x * .10 - swing * .045;
      ego.head.rotation.x = pointer.y * .09 + swing * .08;
      ego.face.rotation.y = pointer.x * .26 - swing * .17;
      ego.face.rotation.x = pointer.y * .18 + swing * .15;
      ego.face.position.y = -328 + breath * 2;
      ego.claw.rotation.z = breath * .021 + swing * .21;
      ego.weapon.rotation.z = .012 * Math.sin(time * .86) + swing * 1.08;
      ego.weapon.rotation.y = swing * .14;
      ego.weapon.position.set(
        1225 + (contact.x - 1225) * swing - pivot.position.x,
        -651 + (contact.y + 651) * swing - pivot.position.y + 7 * breath + 85 * Math.sin(swing * Math.PI),
        316 + swing * 134
      );
      // Keep the armored sleeve joined to the grip during the wind-up and follow-through.
      reach.copy(ego.weapon.position).sub(ego.sleeve.position);
      ego.sleeve.scale.setScalar(reach.length() / bindLength);
      ego.sleeve.quaternion.setFromUnitVectors(bind, reach.normalize());
      transfer.group.rotation.y = pointer.x * 0.12;
      transfer.group.rotation.x = pointer.y * 0.10;
      transfer.signals.forEach((signal, i) => {
        const position = (motion ? t * (0.17 + (i % 3) * 0.033) : 0) + i * 0.41;
        const route = transfer.routes[(i * 11 + Math.floor(position) * 7) % transfer.routes.length];
        signal.position.copy(route[0]).lerp(route[1], position % 1);
      });
      renderer.render(scene, camera);
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      const aspect = w / h;
      const demo = variant === 'demo';
      const compact = demo && window.matchMedia('(max-width: 670px)').matches;
      const height = Math.max(1110, (demo ? 1500 : 1190) / aspect);
      const width = height * aspect;
      const center = demo ? .59 : .50;
      camera.left = -width * center;
      camera.right = width * (1-center);
      camera.top = compact ? 650 : 580;
      camera.bottom = camera.top - height;
      // Aim the cutting edge at the actual tile across phone and desktop layouts.
      const tile = animationArea.querySelector('.ego-target-stage')?.getBoundingClientRect();
      const rect = host.getBoundingClientRect();
      if (tile) contact.set(
        camera.left + width * (tile.left + tile.width * .5 - rect.left) / rect.width - ego.body.position.x + 710,
        camera.top - height * (tile.top + tile.height * .5 - rect.top) / rect.height - ego.body.position.y - 30
      );
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      render(performance.now());
    };
    const resizer = new ResizeObserver(resize);
    const visible = new IntersectionObserver(([entry]) => {
      renderer.setAnimationLoop(entry.isIntersecting && motion ? render : null);
    });
    resizer.observe(host);
    visible.observe(host);
    resize();

    return () => {
      resizer.disconnect();
      visible.disconnect();
      animationArea.removeEventListener('pointermove', track);
      animationArea.removeEventListener('pointerleave', reset);
      renderer.setAnimationLoop(null);
      const geometries = new Set<BufferGeometry>();
      scene.traverse((object) => {
        if (object instanceof Mesh || object instanceof LineSegments) geometries.add(object.geometry);
        if (object instanceof LineSegments) object.material.dispose();
      });
      geometries.forEach((geometry) => geometry.dispose());
      transfer.materials.forEach((material) => material.dispose());
      ego.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      delete host.dataset.engine;
    };
  }, [motion, strike, variant]);

  return <div ref={container} className="ego-stage" aria-hidden="true">
    <div className="ego-stage-signal">EGO</div>
  </div>;
}

