// 카드의 찢긴 종이 외곽선(clip-path)을 만든다. 실행: node scripts/paper-edges.mjs
// 외곽 한 점은 "비율 + px" 로 적어, 카드 크기가 달라져도 굴곡 깊이가 그대로 유지된다.
import { writeFileSync } from "node:fs";

/** 종이 면(::before)이 카드보다 바깥으로 나간 폭(px). site.module.css 의 .paper::before inset 과 같아야 한다 */
const PAD = 14;

const random = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

/** 부드럽게 이어지는 1차원 노이즈(-1~1). step 은 물결 간격(px) */
const noise = (rand, length, step) => {
  const v = Array.from({ length: Math.ceil(length / step) + 2 }, () => rand() * 2 - 1);
  return (x) => {
    const i = Math.floor(x / step);
    const t = x / step - i;
    const s = t * t * (3 - 2 * t);
    return v[i] * (1 - s) + v[i + 1] * s;
  };
};

const px = (n) => `${Number(n.toFixed(1))}px`;

function edge({ seed, w, h, gap }) {
  const rand = random(seed);
  const side = (length) => {
    const wave = noise(rand, length, 80);
    const crinkle = noise(rand, length, 15);
    const grain = noise(rand, length, 4);
    const n = Math.round(length / gap);
    return Array.from({ length: n }, (_, i) => {
      const t = i / n;
      const x = t * length;
      return { t, d: PAD + wave(x) * 3.4 + crinkle(x) * 1.3 + grain(x) * 1.1 };
    });
  };
  const near = (d) => px(d);
  const far = (d) => `calc(100% - ${px(d)})`;
  const along = (t) => `calc(${Number((t * 100).toFixed(2))}% + ${px(PAD - 2 * PAD * t)})`;
  const outer = [
    ...side(w).map(({ t, d }) => `${along(t)} ${near(d)}`),
    ...side(h).map(({ t, d }) => `${far(d)} ${along(t)}`),
    ...side(w).map(({ t, d }) => `${along(1 - t)} ${far(d)}`),
    ...side(h).map(({ t, d }) => `${near(d)} ${along(1 - t)}`),
  ];
  // 봉이 지나는 구멍: 중심은 --hole-y, 반지름은 --hole-r. 손으로 뜯은 것처럼 반지름을 px 단위로 흔든다
  const holeSteps = 96;
  const waves = [2, 3, 5].map((n, i) => ({ n, size: [1.5, 0.9, 0.9][i], shift: rand() * Math.PI * 2 }));
  const hole = Array.from({ length: holeSteps }, (_, i) => {
    const a = (i / holeSteps) * Math.PI * 2;
    const wave = waves.reduce((sum, { n, size, shift }) => sum + Math.sin(a * n + shift) * size, 0);
    const d = wave + (rand() * 2 - 1) * 1.1;
    const at = (n) => `var(--hole-r) * ${Number(n.toFixed(3))} + ${px(d * n)}`;
    return `calc(50% + ${at(Math.cos(a))}) calc(var(--hole-y) + ${PAD}px + ${at(Math.sin(a))})`;
  });
  hole.push(hole[0]);
  return `polygon(evenodd, ${[...outer, outer[0], ...hole, outer[0]].join(", ")})`;
}

const tall = { w: 372, h: 640, gap: 5 };
const shapes = {
  edgeA: edge({ seed: 4, ...tall }),
  edgeB: edge({ seed: 11, ...tall }),
  edgeC: edge({ seed: 23, ...tall }),
  edgeWide: edge({ seed: 42, w: 1180, h: 760, gap: 6 }),
};

const css = [
  "/* scripts/paper-edges.mjs 가 만든 파일. 직접 고치지 않는다 */",
  ...Object.entries(shapes).map(([name, p]) => `.${name}::before { clip-path: ${p}; }`),
  `@media (max-width: 760px) { .edgeWide::before { clip-path: ${shapes.edgeA}; } }`,
];
writeFileSync(new URL("../src/components/site/paperEdges.module.css", import.meta.url), css.join("\n") + "\n");
