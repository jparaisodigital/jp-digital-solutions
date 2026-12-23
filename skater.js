/* Pixel skater from Skate App PH (https://skate-app-ph.pages.dev/),
   rides along the top of the footer, looping edge to edge. Sprite code compiled from its skaterSprite.ts. */
(() => {
'use strict';

// Skater sprite frames for the /play game, drawn as pixel art from a simple skeleton.
// Each pose sets joint positions; limbs are filled as shaded pixel shapes with a dark outline.
// Frames face right. Board deck top sits at y = 44; the ground is at y = 49.
const FRAME_W = 48;
const FRAME_H = 52;
const GROUND_Y = 49;
const R = {
    shirt: ['#FFFFFF', '#ECE7DB', '#B5AE9E'],
    shirtB: ['#DDD7C9', '#C2BBAB', '#948C7C'],
    jeans: ['#5D8FC4', '#33649A', '#1F416A'],
    jeansB: ['#40709F', '#2A527C', '#193552'],
    skin: ['#E9B68B', '#C98A5B', '#93592F'],
    skinB: ['#BE8351', '#A06A3F', '#784826'],
    shoe: ['#4C4C4C', '#262626', '#141414'],
    shoeB: ['#3A3A3A', '#1E1E1E', '#101010'],
};
const OUTLINE = '#140D0A';
const SOLE = '#F2EFE6';
const LIGHT = [-0.5, -0.87];
const THIGH = 9;
const SHIN = 9;
const TORSO = 10.5;
const UPPER_ARM = 5.5;
const FOREARM = 5;
// Head with cap, facing right. Neck pixel is at column 5, row 11.
const HEAD = [
    '...oooooo.....',
    '..oOOOOooo....',
    '.oOOooooooodd.',
    '.ooooooooddddd',
    '.hhhhllllS....',
    '.hhhlllllkS...',
    '.hhSllllllss..',
    '..hSsllllss...',
    '..hSSsssSS....',
    '...SSssss.....',
    '....SSSS......',
    '.....sS.......',
];
const HEAD_COLORS = {
    O: '#FF8A55', o: '#FF5A1F', d: '#B23A0E', h: '#2B1A12',
    l: '#E9B68B', s: '#C98A5B', S: '#93592F', k: '#0A0A0A',
};
const NECK = [5.5, 11.5];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const scale = (a, k) => [a[0] * k, a[1] * k];
const dir = (angle) => [Math.sin(angle), Math.cos(angle)]; // 0 points down
const inside = (x, y) => x >= 0 && y >= 0 && x < FRAME_W && y < FRAME_H;
// A rounded limb segment with light, mid and dark tones
function capsule(part, a, b, r, ramp) {
    const minX = Math.floor(Math.min(a[0], b[0]) - r - 1);
    const maxX = Math.ceil(Math.max(a[0], b[0]) + r + 1);
    const minY = Math.floor(Math.min(a[1], b[1]) - r - 1);
    const maxY = Math.ceil(Math.max(a[1], b[1]) + r + 1);
    const ab = [b[0] - a[0], b[1] - a[1]];
    const len2 = ab[0] * ab[0] + ab[1] * ab[1] || 1;
    for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
            if (!inside(x, y))
                continue;
            const p = [x + 0.5, y + 0.5];
            const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / len2));
            const v = [p[0] - a[0] - ab[0] * t, p[1] - a[1] - ab[1] * t];
            if (Math.hypot(v[0], v[1]) > r)
                continue;
            const s = (v[0] * LIGHT[0] + v[1] * LIGHT[1]) / Math.max(r, 0.8);
            part.set(y * FRAME_W + x, s > 0.4 ? ramp[0] : s < -0.3 ? ramp[2] : ramp[1]);
        }
    }
}
// Two-bone leg: finds the knee so the foot lands on its target, knee pointing forward
function leg(hip, foot) {
    const dx = foot[0] - hip[0];
    const dy = foot[1] - hip[1];
    let d = Math.hypot(dx, dy);
    const max = THIGH + SHIN - 0.05;
    let end = foot;
    if (d > max) {
        end = [hip[0] + (dx / d) * max, hip[1] + (dy / d) * max];
        d = max;
    }
    const base = Math.atan2(dy, dx);
    const bend = Math.acos(Math.max(-1, Math.min(1, (THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d))));
    const k1 = [hip[0] + THIGH * Math.cos(base + bend), hip[1] + THIGH * Math.sin(base + bend)];
    const k2 = [hip[0] + THIGH * Math.cos(base - bend), hip[1] + THIGH * Math.sin(base - bend)];
    return [k1[0] > k2[0] ? k1 : k2, end];
}
function shoe(ankle, angle, ramp) {
    const part = new Map();
    const u = [Math.cos(angle), Math.sin(angle)];
    const n = [-u[1], u[0]];
    const at = (along, down) => add(ankle, add(scale(u, along), scale(n, down)));
    capsule(part, at(-1.2, 1.2), at(3, 1.4), 1.5, ramp);
    // white sole on the lowest pixel of each column
    for (const idx of [...part.keys()]) {
        if (!part.has(idx + FRAME_W))
            part.set(idx, SOLE);
    }
    return part;
}
function onBoard(b, along) {
    const u = [Math.cos(b.a), Math.sin(b.a)];
    const n = [-u[1], u[0]];
    return add([b.x, b.y], add(scale(u, along), scale(n, -3.6)));
}
function boardPart(b) {
    const part = new Map();
    const u = [Math.cos(b.a), Math.sin(b.a)];
    const n = [-u[1], u[0]]; // points to the wheel side when flat
    const len = b.len ?? 1;
    const half = 13 * len;
    const turn = b.flip * Math.PI * 2;
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    const put = (p, color) => {
        const x = Math.floor(p[0]);
        const y = Math.floor(p[1]);
        if (inside(x, y))
            part.set(y * FRAME_W + x, color);
    };
    const at = (along, off) => add([b.x, b.y], add(scale(u, along), scale(n, off)));
    // trucks and wheels follow the board as it spins
    const wheel = c * 2.6;
    if (Math.abs(c) > 0.25) {
        for (const i of [-8 * len, 8 * len]) {
            put(at(i, wheel * 0.55), '#9A9A9A');
            put(at(i - 0.6, wheel), '#E8E2D4');
            put(at(i + 0.6, wheel), '#C9C2B2');
        }
    }
    // deck: thin from the side, wider while it spins
    const thick = 2 + Math.round(2 * Math.abs(s));
    const face = s > 0 ? ['#3A3A3A', '#2A2A2A'] : ['#FF7A45', '#FF5A1F'];
    for (let i = -half; i <= half; i += 0.5) {
        const tail = Math.max(0, Math.abs(i) - (half - 3)) * 0.8 * (c >= 0 ? 1 : -1);
        for (let k = 0; k < thick; k++) {
            const off = k - thick / 2 + 0.5 - tail;
            let color;
            if (thick <= 2)
                color = (k === 0) === (c >= 0) ? '#2A2A2A' : '#FF5A1F';
            else
                color = k === 0 ? face[0] : k === thick - 1 ? '#B23A0E' : face[1];
            put(at(i, off), color);
        }
    }
    return part;
}
function headPart(neck, angle) {
    const part = new Map();
    const t = Math.abs(angle) < 0.5 ? 0 : angle;
    const cos = Math.cos(t);
    const sin = Math.sin(t);
    for (let y = Math.floor(neck[1] - 15); y <= neck[1] + 15; y++) {
        for (let x = Math.floor(neck[0] - 15); x <= neck[0] + 15; x++) {
            if (!inside(x, y))
                continue;
            const wx = x + 0.5 - neck[0];
            const wy = y + 0.5 - neck[1];
            const hx = Math.floor(NECK[0] + wx * cos + wy * sin);
            const hy = Math.floor(NECK[1] - wx * sin + wy * cos);
            const ch = HEAD[hy]?.[hx];
            if (ch && ch !== '.')
                part.set(y * FRAME_W + x, HEAD_COLORS[ch]);
        }
    }
    return part;
}
function armPart(shoulder, angles, sleeve, skin) {
    const part = new Map();
    const elbow = add(shoulder, scale(dir(angles[0]), UPPER_ARM));
    const hand = add(elbow, scale(dir(angles[1]), FOREARM));
    capsule(part, elbow, hand, 1.2, skin);
    capsule(part, shoulder, elbow, 1.3, skin);
    capsule(part, shoulder, add(shoulder, scale(dir(angles[0]), UPPER_ARM * 0.5)), 1.7, sleeve);
    capsule(part, hand, hand, 1.4, skin);
    return part;
}
function legPart(hip, foot, ramp) {
    const part = new Map();
    const [knee, ankle] = leg(hip, foot);
    capsule(part, knee, ankle, 2, ramp);
    capsule(part, hip, knee, 2.3, ramp);
    return { part, ankle };
}
// Each part gets its own outline, so limbs in front stay readable over the body
function composite(parts) {
    const out = new Array(FRAME_W * FRAME_H).fill(null);
    for (const part of parts) {
        for (const idx of part.keys()) {
            const x = idx % FRAME_W;
            for (const nb of [idx - 1, idx + 1, idx - FRAME_W, idx + FRAME_W]) {
                if (nb < 0 || nb >= out.length || part.has(nb))
                    continue;
                if ((nb === idx - 1 && x === 0) || (nb === idx + 1 && x === FRAME_W - 1))
                    continue;
                out[nb] = OUTLINE;
            }
        }
        for (const [idx, color] of part)
            out[idx] = color;
    }
    return out;
}
function renderPose(p) {
    const up = [Math.sin(p.torso), -Math.cos(p.torso)];
    const front = [Math.cos(p.torso), Math.sin(p.torso)];
    const shoulder = add(p.hip, scale(up, TORSO - 1.5));
    const neck = add(p.hip, scale(up, TORSO + 0.3));
    const boardAngle = p.board?.a ?? 0;
    const torso = new Map();
    capsule(torso, p.hip, add(p.hip, scale(up, 2.5)), 3.2, R.jeans);
    capsule(torso, add(p.hip, scale(up, 2.3)), add(p.hip, scale(up, TORSO - 2)), 3.4, R.shirt);
    const logo = add(add(p.hip, scale(up, 6)), scale(front, 1.6));
    capsule(torso, logo, add(logo, scale(up, 1)), 0.7, ['#FF7A45', '#FF5A1F', '#B23A0E']);
    const back = legPart(p.hip, p.footB, R.jeansB);
    const frontLeg = legPart(p.hip, p.footF, R.jeans);
    const parts = [];
    if (p.board)
        parts.push(boardPart(p.board));
    parts.push(armPart(shoulder, p.armB, R.shirtB, R.skinB), back.part, shoe(back.ankle, p.shoeB ?? boardAngle, R.shoeB), torso, frontLeg.part, shoe(frontLeg.ankle, p.shoeF ?? boardAngle, R.shoe), headPart(neck, p.torso), armPart(shoulder, p.armF, R.shirt, R.skin));
    return composite(parts);
}
// ---------- Poses ----------
const B0 = { x: 24, y: 45, a: 0, flip: 0 };
const GROUND_ANKLE = GROUND_Y - 2.8;
const ride = (o) => ({
    hip: [23, 27.5],
    torso: 0.15,
    footF: onBoard(B0, 6),
    footB: onBoard(B0, -6),
    armF: [0.35, 0.2],
    armB: [-0.25, -0.1],
    board: B0,
    ...o,
});
const push = [
    ride({}),
    ride({ hip: [23, 29.5], torso: 0.28, footB: [18, GROUND_ANKLE], armF: [0.6, 0.4], armB: [-0.5, -0.3] }),
    ride({ hip: [22, 31.5], torso: 0.42, footB: [11.5, GROUND_ANKLE], armF: [0.8, 0.5], armB: [-0.8, -0.6] }),
    ride({ hip: [22, 30.5], torso: 0.38, footB: [7, 43.5], shoeB: -0.6, armF: [0.6, 0.3], armB: [-0.6, -0.4] }),
    ride({ hip: [23, 29], torso: 0.26, footB: [12, 41.5], shoeB: -0.2, armF: [0.4, 0.2], armB: [-0.4, -0.2] }),
    ride({ hip: [23, 28], torso: 0.18, footB: onBoard(B0, -5.5), armF: [0.35, 0.2], armB: [-0.3, -0.1] }),
];
const B_POP = { x: 24, y: 43, a: -0.5, flip: 0 };
const ollie = [
    ride({ hip: [22, 31.5], torso: 0.32, footF: onBoard(B0, 4.5), footB: onBoard(B0, -8.5), armF: [-0.4, -0.1], armB: [-0.7, -0.4] }),
    ride({ hip: [21, 25.5], torso: 0.2, board: B_POP, footF: onBoard(B_POP, 1.5), footB: onBoard(B_POP, -9), armF: [2.3, 2.7], armB: [-0.9, -1.3] }),
    ride({ hip: [23, 33], torso: 0.15, footF: onBoard(B0, 5), footB: onBoard(B0, -6), armF: [1.7, 2.0], armB: [-1.6, -1.9] }),
    ride({ hip: [23, 32], torso: 0.3, armF: [0.9, 0.6], armB: [-0.8, -0.5] }),
];
const flipBoard = (k, y = 47.5) => ({ x: 24, y, a: 0, flip: k / 6 });
// heelflip spins the other way
const heelBoard = (k, y = 47.5) => ({ x: 24, y, a: 0, flip: k === 0 ? 0 : 1 - k / 6 });
// shuvit spins flat, so from the side the board looks shorter, then end-on, then full again
const shuvBoard = (k, y = 47.5) => ({ x: 24, y, a: 0, flip: 0, len: Math.max(0.15, Math.abs(Math.cos((k / 6) * Math.PI))) });
function flipPoses(boardAt, first) {
    const start = boardAt(0, 46);
    const end = boardAt(5, 45.5);
    return [
        ride({ hip: [23, 30], board: start, footF: onBoard(start, 5), footB: onBoard(start, -7), armF: [1.6, 1.9], armB: [-1.5, -1.8], ...first(start) }),
        ...[1, 2, 3, 4].map((k) => ride({
            hip: [23, 30],
            board: boardAt(k),
            footF: [31, k === 4 ? 37.5 : 37],
            footB: [16, k === 4 ? 38.5 : 38],
            armF: [1.7 + (k % 2) * 0.1, 2.0 + (k % 2) * 0.1],
            armB: [-1.6 - (k % 2) * 0.1, -1.9 - (k % 2) * 0.1],
        })),
        ride({ hip: [23, 31], board: end, footF: onBoard(end, 5.5), footB: onBoard(end, -6), armF: [1.5, 1.7], armB: [-1.4, -1.6] }),
    ];
}
const kickflip = flipPoses(flipBoard, () => ({ footF: [33, 39], shoeF: -0.3 }));
const heelflip = flipPoses(heelBoard, () => ({ footF: [33, 40.5], shoeF: 0.35 }));
const shuvit = flipPoses(shuvBoard, () => ({ footB: [12, 42], shoeB: -0.4 }));
const grind = [
    ride({ hip: [23, 31], torso: 0.2, armF: [1.6, 1.9], armB: [-1.5, -1.8] }),
    ride({ hip: [23, 31.5], torso: 0.12, armF: [1.9, 2.3], armB: [-1.3, -1.5] }),
    ride({ hip: [23, 30.5], torso: 0.28, armF: [1.4, 1.6], armB: [-1.7, -2.1] }),
];
// 5-0: weight on the back truck. Nosegrind: weight on the front truck.
const BF = { x: 24, y: 44, a: -0.22, flip: 0 };
const fiveO = [
    ride({ hip: [21, 29], torso: 0, board: BF, footF: onBoard(BF, 4), footB: onBoard(BF, -7), armF: [1.8, 2.1], armB: [-1.3, -1.7] }),
    ride({ hip: [20.5, 29.5], torso: -0.1, board: BF, footF: onBoard(BF, 4), footB: onBoard(BF, -7), armF: [2.0, 2.4], armB: [-1.1, -1.4] }),
    ride({ hip: [21.5, 29], torso: 0.08, board: BF, footF: onBoard(BF, 4), footB: onBoard(BF, -7), armF: [1.6, 1.9], armB: [-1.5, -1.9] }),
];
const BN = { x: 24, y: 44, a: 0.22, flip: 0 };
const nosegrind = [
    ride({ hip: [26, 30], torso: 0.4, board: BN, footF: onBoard(BN, 7), footB: onBoard(BN, -4), armF: [1.5, 1.8], armB: [-1.6, -2.0] }),
    ride({ hip: [26.5, 30.5], torso: 0.48, board: BN, footF: onBoard(BN, 7), footB: onBoard(BN, -4), armF: [1.3, 1.5], armB: [-1.8, -2.2] }),
    ride({ hip: [25.5, 30], torso: 0.34, board: BN, footF: onBoard(BN, 7), footB: onBoard(BN, -4), armF: [1.7, 2.0], armB: [-1.4, -1.8] }),
];
const BM = { x: 24, y: 44, a: -0.2, flip: 0 };
const manual = [
    ride({ hip: [21.5, 28.5], torso: -0.05, board: BM, footF: onBoard(BM, 4), footB: onBoard(BM, -8), armF: [1.9, 2.2], armB: [-1.2, -1.6] }),
    ride({ hip: [21, 29], torso: -0.15, board: BM, footF: onBoard(BM, 4), footB: onBoard(BM, -8), armF: [2.1, 2.5], armB: [-1.0, -1.3] }),
    ride({ hip: [22, 28.5], torso: 0.05, board: BM, footF: onBoard(BM, 4), footB: onBoard(BM, -8), armF: [1.7, 2.0], armB: [-1.4, -1.8] }),
];
// The board tumbles away on its own in the game, so bail frames show only the skater
const bail = [
    { hip: [22, 30], torso: 0.9, footF: [28, 44], footB: [17, GROUND_ANKLE], armF: [1.9, 2.1], armB: [1.5, 1.8] },
    { hip: [25, 37], torso: 1.25, footF: [21, GROUND_ANKLE], footB: [14, 44], shoeB: -0.5, armF: [1.2, 1.0], armB: [1.0, 0.8] },
    { hip: [17, 44.5], torso: 1.57, footF: [1, 45.5], footB: [4, 43], shoeF: 1.2, shoeB: 1.2, armF: [1.4, 1.5], armB: [1.6, 1.6] },
    { hip: [17, 44.5], torso: 1.5, footF: [2, 44], footB: [5, 42], shoeF: 1.2, shoeB: 1.2, armF: [2.6, 0.4], armB: [1.6, 1.6] },
];
// Board on its own, spinning end over end, for when it shoots out during a bail
const BOARD_SPIN = Array.from({ length: 8 }, (_, k) => composite([boardPart({ x: 24, y: 26, a: (k / 8) * Math.PI * 2, flip: k % 2 ? 0.25 : 0 })]));
const POSES = { push, ollie, kickflip, heelflip, shuvit, grind, fiveO, nosegrind, manual, bail };
const ANIMS = Object.fromEntries(Object.entries(POSES).map(([name, poses]) => [name, poses.map(renderPose)]));
function drawFrame(ctx, frame, x, y, px) {
    for (let i = 0; i < frame.length; i++) {
        const color = frame[i];
        if (!color)
            continue;
        ctx.fillStyle = color;
        ctx.fillRect(x + (i % FRAME_W) * px, y + Math.floor(i / FRAME_W) * px, px, px);
    }
}

const HEADROOM = 20; // art pixels above the frame for the jump
const STEP_MS = 110;
const TRICKS = ['kickflip', 'heelflip', 'shuvit'];
const ARC = [12, 15, 17, 17, 15, 12]; // lift during the 6 trick frames

const sequence = (trick) => {
  const push = ANIMS.push.map((frame) => ({ frame, lift: 0 }));
  return [
    ...push,
    ...push,
    { frame: ANIMS.ollie[0], lift: 0 },
    { frame: ANIMS.ollie[1], lift: 6 },
    ...ANIMS[trick].map((frame, i) => ({ frame, lift: ARC[i] })),
    { frame: ANIMS.ollie[2], lift: 7 },
    { frame: ANIMS.ollie[3], lift: 0 },
    ...Array.from({ length: 4 }, () => ({ frame: ANIMS.push[0], lift: 0 })),
  ];
};

const mount = () => {
  const row = document.querySelector('.footer');
  if (!row) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'contact-skater';
  canvas.width = FRAME_W;
  canvas.height = FRAME_H + HEADROOM;
  canvas.setAttribute('aria-hidden', 'true');
  const track = document.createElement('div');
  track.className = 'footer-skate-track';
  track.appendChild(canvas);
  row.appendChild(track);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const paint = ({ frame, lift }) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawFrame(ctx, frame, 0, HEADROOM - lift, 1);
  };

  // reduced motion: one still frame, parked in the middle
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    paint({ frame: ANIMS.push[0], lift: 0 });
    canvas.style.left = '50%';
    return;
  }

  // ride from the left edge, out of the right edge, back in from the left
  const SPEED = () => (window.innerWidth <= 768 ? 85 : 120); // px per second
  let ride = null;
  const startRide = () => {
    const keep = ride ? (ride.currentTime % ride.effect.getTiming().duration) / ride.effect.getTiming().duration : 0;
    if (ride) ride.cancel();
    const size = canvas.offsetWidth || 72;
    const dist = track.clientWidth + size;
    const duration = (dist / SPEED()) * 1000;
    ride = canvas.animate(
      [{ transform: 'translateX(' + (-size) + 'px)' }, { transform: 'translateX(' + track.clientWidth + 'px)' }],
      { duration, iterations: Infinity, easing: 'linear' }
    );
    ride.currentTime = keep * duration;
    if (!visible) ride.pause();
  };
  let visible = false;
  new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    if (!ride) return;
    if (visible) ride.play(); else ride.pause();
  }).observe(row);
  startRide();
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(startRide, 150);
  });

  let round = 0;
  let steps = sequence(TRICKS[0]);
  let i = 0;
  setInterval(() => {
    if (!visible) return;
    if (i >= steps.length) {
      round = (round + 1) % TRICKS.length;
      steps = sequence(TRICKS[round]);
      i = 0;
    }
    paint(steps[i++]);
  }, STEP_MS);
};

// loaded after app.js, so the contact section already exists
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount);
} else {
  mount();
}
})();
