// The pixel-art opening story and the catching game. All art is drawn here, one square per letter or rectangle.
const COLORS = { K:'#2a1820', h:'#1b1921', H:'#33313f', L:'#504d60', s:'#f2bd92', S:'#d8946c', p:'#ea9580', g:'#8f8780', G:'#d9e6ee',
  w:'#ffffff', W:'#cdd6e6', n:'#38406a', N:'#525c90', d:'#262c4c', e:'#2a1820', m:'#8f3f3c', t:'#5d4a4a', T:'#453536', r:'#e2476a',
  q:'#4a2f28', Q:'#83594a', f:'#f9cfae', F:'#dfa283', R:'#cf4a5c', b:'#7d4b3c', B:'#a06a54', c:'#54302a', y:'#fff1dc', z:'#40395c', Z:'#5a527c', o:'#ff8fa8',
  1:'#f2a04a', 2:'#c8722e', 3:'#ffe3b5', 4:'#e8394f', 5:'#c98f62', 7:'#5cae4f', 8:'#4f7fd0', a:'#fbe6b4', X:'#ffcf3f', Y:'#fff3b0', u:'#8a6d3b', U:'#a98a50', D:'#a8744a' };
const HEAD = [
  '........KKKKKKK.........',
  '......KKhHHhhHhKK.......',
  '....KKhHLHhhHHLhhKK.....',
  '...KhHLHhhhHLHhhHhhK....',
  '..KhHLHhhhHLHhhhHLhhK...',
  '..KhHhhhhHLHhhhhhHLhK...',
  '.KhhHhhhhHHhhhhhhhHhhK..',
  '.KhhhhhhhhhhhhhhhhhhhK..',
  '.KhhhhhhhhhhhhhhhhhhhK..',
  '.KhhhhsshhhhhshhhhhhhK..',
  '.KhhhsssshhhssshhhshhK..',
  '..KhssssssssssssssshK...',
  '.KSsgggggggsgggggggsSK..',
  '.KssgGssssgggGssssgssK..',
  '.KssgsseesgsgseessgssK..',
  '.KSsgsseesgsgseessgsSK..',
  '..KsgpssssgsgsssspgsK...',
  '..KssgggggsSsgggggssK...',
  '..KsppssmsssssmssppsK...',
  '...KsssssmmmmmsssssK....',
  '....KSsssssssssssSK.....',
  '.....KKSSSSSSSSSKK......',
];
const TORSO = [
  '.....KNNNwwwwwNNNK......',
  '....KnnNNwwwwwNNnnK.....',
  '...KnnnnNwwwwwNnnnnK....',
  '...KnnKnnwwwwwnnKnnK....',
  '...KnnKnnwwwwwnnKnnK....',
  '...KnnKNNwwwWwNNKnnK....',
  '...KnnKnnwwwWwnnKnnK....',
  '...KddKnnwwwWwnnKddK....',
  '...KssKnnwwwWwnnKssK....',
  '....KKKnnwwWWwnnKKK.....',
  '......KddWWWWWddK.......',
];
const LEGS = [
  '......KtttttttttK.......',
  '......KttttKttttK.......',
  '......KttttKttttK.......',
  '......KttttKttttK.......',
  '......KTTTTKTTTTK.......',
  '.....KwwwwwKwwwwwK......',
  '.....KKKKKKKKKKKKK......',
];
const ARM = [
  '.......K.K.K.',
  '......KsKsKsK',
  '......KsssssK',
  '......KsssssK',
  '.......KsssK.',
  '......KNNNNK.',
  '.....KnnnnK..',
  '....KnnnnK...',
  '...KnnnnK....',
  '..KnnnnK.....',
  '.nnnnnK......',
  'nnnnKK.......',
  'nnKK.........',
];
const GIRL_HEAD = [
  '........KKKKKKK.........',
  '......KKqqqqqqqKK.......',
  '....KKqqqQQQqqqqqKK.....',
  '...KqqQQqqqqqQQqqqqK....',
  '..KqqQqqqqqqqqqQqqqqK...',
  '..KqQqqqqqqqqqqqQqqqK...',
  '.KqqQqqqqqqqqqqqqQqqqK..',
  '.KqqqqqqqqqqqqqqqqqqqK..',
  '.KqqqqqqqqqqqqqqqqqqqK..',
  '.KqqqqqqqqqqqqqqqqqqqK..',
  '.KqqqqfqqfqqqfqqfqqqqK..',
  '.KqqqffqffqfqffqffqqqK..',
  '.KqqfffffffffffffffqqK..',
  '.KqqfeeefffffffeeefqqK..',
  '.KqqffeefffffffeeffqqK..',
  '.KqqffeefffffffeeffqqK..',
  '.KqqfpppfffFfffpppfqqK..',
  '.KqqfpppfffffffpppfqqK..',
  '.KqqfffffRfffRfffffqqK..',
  '.KqqKfffffRRRfffffKqqK..',
  '.KqqqKFfffffffffFKqqqK..',
  '.KqqqqKKFFFFFFFKKqqqqK..',
];
const GIRL_KISS = [
  '........KKKKKKKK........',
  '......KKqqqqqqqqKK......',
  '....KKqqqQQQqqqqqqKK....',
  '...KqqqQQqqqqqqqqqqqK...',
  '..KqqqQqqqqqqqqqqqqqqK..',
  '..KqqQqqqqqqqqqqqqqqqK..',
  '..KqqqqqqqqqqqqqqqqqqK..',
  '..KqqqqqqqqqqqqqqqqqqK..',
  '..KqqqqqqqqqqqqqqqqqqK..',
  '..KfqqfqqfqqqqqqqqqqqK..',
  '..KffqffqffqqqqqqqqqqK..',
  '..KfffffffffqqqqqqqqqK..',
  '..KfffffffffqqqqqqqqqK..',
  '..KfefffefffqqqqqqqqqK..',
  '..KffeeeffffqqqqqqqqqK..',
  '.KffffffffffqqqqqqqqqK..',
  '..KfffpppfffqqqqqqqqqK..',
  '.KRRfpppffffqqqqqqqqqK..',
  '.KRfffffffffqqqqqqqqqK..',
  '..KffffffffFqqqqqqqqqK..',
  '...KfffffffFFKqqqqqqqqK.',
  '....KKFFFFFFKqqqqqqqqK..',
];
const GIRL_TORSO = [
  '.KqqqqKBByyyyyBBKqqqqK..',
  '.KqqqKbbByyyyyBbbKqqqK..',
  '.KqqqKbbbyyyyybbbKqqqK..',
  '.KqqKbKbbyyyyybbKbKqqK..',
  '.KqqKbKbbyyyyybbKbKqqK..',
  '..KqKbKBByyyyyBBKbKqK...',
  '..KqKbKbbyyyyybbKbKqK...',
  '...KKcKbbyyyyybbKcKK....',
  '...KffKccyyyyyccKffK....',
  '....KKKzzzzzzzzzKKK.....',
  '......KzzzzzzzzzK.......',
];
// Side view for the kiss: her neck shows and all her hair falls down her back.
const GIRL_KISS_TORSO = [
  '......KBBFFFBKqqqqqqqqK.',
  '....KbbBByyyBKqqqqqqqqK.',
  '...KbbbByyyyyKqqqqqqqK..',
  '...KbKbbyyyyyKqqqqqqqK..',
  '...KbKbbyyyyyKqqqqqqqK..',
  '...KbKBByyyyyBKqqqqqqK..',
  '...KbKbbyyyyybKqqqqqK...',
  '...KcKbbyyyyybbKqqqK....',
  '...KffKccyyyyyccKffK....',
  '....KKKzzzzzzzzzKKK.....',
  '......KzzzzzzzzzK.......',
];
const GIRL_LEGS = [
  '.....KzzzzzzzzzzzK......',
  '.....KzZzzzZzzzZzK......',
  '.....KKKKKKKKKKKKK......',
  '.......KffKKffK.........',
  '.......KffKKffK.........',
  '......KcccKKcccK........',
  '......KKKKKKKKKK........',
];
const HEART = ['.r.r.', 'rrrrr', 'rrrrr', '.rrr.', '..r..'], HEART2 = ['o.o', 'ooo', '.o.'];
const SANTA = [
  '............wrr...........',
  '...........rrrrr..........',
  '..555......wwwww..........',
  '.55555.....ffKf...........',
  '5555555....fwwww..........',
  '5575555...rwwwwr..........',
  '5555555..rrrwwrrrr........',
  '44444444444rrrrrrff.....44',
  '4XXXXXXXXXXXXXXXXXXXXX444.',
  '44444444444444444444444...',
  '.4444444444444444444444...',
  '..mmmmmmmmmmmmmmmmmmmm....',
  '....X............X........',
  'X...X............X......X.',
  '.XXXXXXXXXXXXXXXXXXXXXXX..',
];
const DEER = [
  '.........3.3.3.',
  '..........333..',
  '.........KDDK..',
  '.........DDKDD4',
  '.........DDDDD.',
  '.KDDDDDDDDDK...',
  '3DDDDDDDDDD....',
  '.DDrrDDDDDD....',
  '.DDDDDDDDD.....',
];
const DEER_LEGS = [[
  '.DD.D...DD.D...',
  'D...D...D...D..',
  'K...K....K...K.',
], [
  '..DD......DD...',
  '..D.D....D.D...',
  '..K.K....K.K...',
]];
const GIFT = [
  '..rr.rr..',
  '...rrr...',
  'KKKKKKKKK',
  'K888X888K',
  'KXXXXXXXK',
  'K888X888K',
  'K888X888K',
  'KKKKKKKKK',
];
const CHUTE = [
  '...ooooo...',
  '.oowwwwwoo.',
  'oowwwwwwwoo',
  '.K...K...K.',
  '..K..K..K..',
];
const ITEMS = {
  heart: [
    '..KKK.KKK..',
    '.KrrrKrrrK.',
    'KroorrrrrrK',
    'KrorrrrrrrK',
    'KrrrrrrrrrK',
    '.KrrrrrrrK.',
    '..KrrrrrK..',
    '...KrrrK...',
    '....KrK....',
    '.....K.....',
  ],
  cat: [
    '.K.........K.',
    'K1K.......K1K',
    'K11KKKKKKK11K',
    'K11121212111K',
    'K11111111111K',
    'K11e11111e11K',
    'K11e11111e11K',
    'Kp1113r3111pK',
    '.K1133K3311K.',
    '..K1133311K..',
    '...KKKKKKK...',
  ],
  cake: [
    '......KK.....',
    '.....K44K....',
    '...KKK44KKK..',
    '..KwwwwwwwwK.',
    '.KwwwwwwwwwwK',
    '.KooooooooooK',
    '.K3333333333K',
    '.K4434434434K',
    '.K3333333333K',
    '.KooooooooooK',
    '.KKKKKKKKKKKK',
  ],
  boba: [
    '......KK...',
    '.....KrK...',
    '.....KrK...',
    '..KKKKrKKK.',
    '.KwwwwrwwwK',
    '.KKKKKKKKKK',
    '..K333333K.',
    '..K355553K.',
    '..K555555K.',
    '..K555555K.',
    '..KK5K5K5K.',
    '..K5K5K5KK.',
    '...KKKKKK..',
  ],
  pho: [
    '...........K.K.',
    '..........K.K..',
    '...w..w..K.K...',
    '..KKKKKKKKKKK..',
    '.KamaaammaaamK.',
    '.Ka7amma77aa7K.',
    'KwwwwwwwwwwwwwK',
    'Kw8w8w8w8w8w8wK',
    '.KwwwwwwwwwwwK.',
    '..KWwwwwwwwWK..',
    '...KKWWWWWKK...',
    '....KKKKKKK....',
  ],
};
const STEP = 5, STOPS = 5;   // 5 catches fill one part of the bar, and there are 5 checkpoints
const STAR = ['....K....', '...KYK...', '...KXK...', 'KKKYXXKKK', 'KYXXXXXXK', '.KXXXXXK.', '..KXXXK..', '.KXXKXXK.', '.KKK.KKK.'];
const ZOOM = 1.5;   // how close the camera comes for the kiss

const canvas = document.getElementById('scene'), ctx = canvas.getContext('2d');
const back = document.createElement('canvas'), bg = back.getContext('2d');
let game = null;      // null while the opening story plays
let W, H, cx, ground, door, lights = [], stars = [], flakes = [];
const box = (c, color, x, y, w, h) => { c.fillStyle = color; c.fillRect(Math.round(x), Math.round(y), w, h); };
const art = (c, rows, x, y) => rows.forEach((row, j) => [...row].forEach((k, i) => { if (k !== '.') box(c, COLORS[k], x + i, y + j, 1, 1); }));

function pine(c, x, base, size, dark, light, snow) {
  box(c, '#3b2630', x - 1, base - 3, 3, 3);
  for (let tier = 0; tier < 3; tier++) for (let j = 0; j < size; j++) {
    const half = Math.floor((j * (tier + 2)) / 3) + 1, y = base - 3 - (3 - tier) * (size - 2) + j;
    box(c, dark, x - half, y, half * 2 + 1, 1);
    box(c, light, x - half + 1, y, half, 1);
    if (snow && j < size / 2 - (tier ? 1 : 0)) box(c, j % 2 ? '#cfe0f2' : '#f4f9ff', x - half + (j % 2), y, Math.max(1, half + 1), 1);
  }
}

function house(c, y) {   // y is the doorstep
  const x = cx - 47, top = y - 50;
  box(c, '#6d5560', cx + 22, top - 32, 10, 20); box(c, '#8a7180', cx + 22, top - 26, 7, 1); box(c, '#f4f9ff', cx + 21, top - 34, 12, 3);
  box(c, '#7a4a35', x, top, 94, 50);
  for (let j = 0; j < 50; j += 5) { box(c, '#5c3428', x, top + j, 94, 1); box(c, '#94604a', x, top + j + 1, 94, 1); }
  for (const i of [0, 91]) box(c, '#4a2a26', x + i, top, 3, 50);
  for (let j = 0; j < 26; j++) {
    const half = 24 + j, snow = j < 19 + (j % 2);
    box(c, snow ? (j % 7 === 6 ? '#dbe8f8' : '#f4f9ff') : '#a13c44', cx - half, top - 25 + j, half * 2, 1);
  }
  for (let i = 0; i < 100; i += 4) box(c, '#f4f9ff', cx - 50 + i, top, 2, 2 + (i % 3));
  for (const w of [cx - 41, cx + 23]) {
    box(c, '#3d2222', w, y - 37, 18, 18); box(c, '#ffd66b', w + 1, y - 36, 16, 16); box(c, '#fff1b0', w + 2, y - 35, 6, 6);
    box(c, '#3d2222', w + 8, y - 36, 2, 16); box(c, '#3d2222', w + 1, y - 29, 16, 1); box(c, '#f4f9ff', w - 1, y - 19, 20, 3);
  }
  box(c, '#3d2222', door.x - 2, door.y - 2, door.w + 4, door.h + 2);
}
function drawDoor(t) {
  const open = Math.min(1, Math.max(0, (t - 700) / 500));
  box(ctx, '#ffcf7a', door.x, door.y, door.w, door.h); box(ctx, '#f0a95c', door.x, door.y + 30, door.w, door.h - 30);
  const w = Math.round(door.w * (1 - open));
  if (!w) return;
  box(ctx, '#b5523f', door.x, door.y, w, door.h); box(ctx, '#8f3d32', door.x + w - 1, door.y, 1, door.h);
  if (w > 18) {
    for (const i of [7, 14, 21]) box(ctx, '#9c4436', door.x + i, door.y, 1, door.h);
    box(ctx, '#ffd66b', door.x + w - 4, door.y + 24, 2, 3);
    box(ctx, '#3f8a56', door.x + 9, door.y + 8, 10, 10); box(ctx, '#b5523f', door.x + 12, door.y + 11, 4, 4); box(ctx, '#e2476a', door.x + 12, door.y + 16, 4, 3);
  }
}

function paintBackground() {
  back.width = W; back.height = H;
  const horizon = ground - 28;
  door = { x: cx - 14, y: ground - 22 - 45, w: 28, h: 45 };
  sky = ['#1b1f4b', '#27296a', '#3c3583', '#5f4596', '#8c5aa0', '#c07a9f'];
  const band = Math.ceil(horizon / sky.length);
  sky.forEach((color, i) => {
    box(bg, color, 0, i * band, W, band + 1);
    if (i) for (let x = 0; x < W; x++) for (let j = 1; j < 4; j++) if ((x + j) % (j + 1) === 0) box(bg, color, x, i * band - j, 1, 1);
  });
  const mx = cx + 42, my = Math.round(H * 0.24);
  for (let j = -7; j <= 7; j++) { const r = Math.round(Math.sqrt(56 - j * j)); box(bg, '#fff3cf', mx - r, my + j, r * 2 + 1, 1); }
  box(bg, '#ecd9ae', mx - 3, my - 3, 3, 2); box(bg, '#ecd9ae', mx + 2, my + 1, 2, 2); box(bg, '#ecd9ae', mx - 4, my + 3, 2, 1);
  for (let x = 0; x < W; x++) {
    const a = Math.round(horizon - 9 + 5 * Math.sin((x - cx) / 17)), b = Math.round(horizon - 1 + 3 * Math.sin((x - cx) / 11 + 2));
    box(bg, '#8f8fc9', x, a, 1, H); box(bg, '#b9c3e8', x, a, 1, 2); box(bg, '#a9b5e0', x, b, 1, H);
  }
  for (let i = Math.floor(-cx / 13); i * 13 < W - cx; i++) pine(bg, cx + i * 13 + (i % 2) * 3, horizon + 5 + (i % 3), 7 + Math.abs(i % 3), '#2c4a63', '#38607a', true);
  box(bg, '#e9f2ff', 0, horizon + 6, W, H);
  for (let i = 0; i < W * (H - horizon) / 34; i++) {
    const x = (i * 47) % W, y = horizon + 8 + ((i * 31) % (H - horizon - 8));
    box(bg, i % 3 ? '#cfddf5' : '#ffffff', x, y, 2 + (i % 3), 1);
  }
  for (let j = 0; j < H - ground + 30; j++) {
    const half = 15 + Math.round(j / 3) + (j % 4 > 1 ? 1 : 0);
    box(bg, '#c9b2b4', cx - half, ground - 22 + j, half * 2, 1);
    if (j % 5 === 0) for (let i = -half + 2; i < half - 4; i += 8) box(bg, '#ab9099', cx + i + (j % 2) * 3, ground - 22 + j, 4, 2);
  }
  if (!game) { house(bg, ground - 22); box(bg, '#ffe9b8', cx - 13, ground - 22, 26, 2); }
  const tx = cx + 48;
  pine(bg, tx, ground - 8, 14, '#1f5a45', '#2f7a58', false);
  for (const x of [-1, 0, 1]) box(bg, '#ffd66b', tx + x, ground - 49 - (x ? 0 : 1), 1, x ? 1 : 3);
  for (let x = cx + 62; x < W + 8; x += 8) fence(x);
  for (let x = cx - 60; x > -8; x -= 8) fence(x);
  lights = [];
  for (let j = 0; j < 32; j += 5) for (const i of [-1, 0, 1]) lights.push([tx + i * Math.round(1 + j / 5) + (j % 2), ground - 43 + j, (i + 1 + j / 5) % 3]);
  stars = Array.from({ length: Math.round(W / 4) }, (_, i) => [(i * 37 + 5) % W, (i * 23) % Math.round(horizon * 0.62), i % 5])
    .filter(([x, y]) => bg.getImageData(x, y, 1, 1).data[2] < 170);   // none in front of the roof or moon
  flakes = Array.from({ length: Math.round(W * H / 420) }, () => [Math.random() * W, Math.random() * H, 5 + Math.random() * 9, Math.random() < 0.3 ? 2 : 1]);
}
function fence(x) {
  box(bg, '#7a4a35', x, ground - 12, 3, 9); box(bg, '#f4f9ff', x, ground - 13, 3, 2);
  box(bg, '#94604a', x + 3, ground - 9, 5, 2);
}

// The story, in milliseconds after the page opens.
const T = { boyIn: 1200, boyOut: 1900, girlIn: 2300, girlOut: 3000, walk: 2100, zoom: 5100, hello: 6000, kiss: 8000, back: 11000 };
const part = (t, from, length) => Math.min(1, Math.max(0, (t - from) / length));
const cues = [
  [T.boyIn, () => showStart()],
  [T.zoom, () => canvas.classList.add('near')],
  [T.hello, () => say('Chào em!')],
  [T.kiss - 300, () => hush()],
  [T.back + 200, () => say('Anh yêu em!')],
  [T.back + 2700, () => say('Em sẽ chơi một trò chơi để mở khóa trái tim anh chứ?')],
];

function person(girl, t) {
  const enter = girl ? T.girlIn : T.boyIn, out = girl ? T.girlOut : T.boyOut;
  if (t < enter) return;
  const inside = part(t, enter, 600), down = part(t, out, T.walk), walking = inside < 1 || (down > 0 && down < 1);
  const kiss = girl ? part(t, T.kiss, 350) - part(t, T.back - 350, 350) : 0, kissed = t > T.kiss + 350 && t < T.back;
  const x = Math.round(cx - 11 - (1 - inside) * 28 + down * (girl ? 12 : -12) - kiss * 6);
  const y = Math.round(door.y + door.h + down * 22) - 40;
  const step = walking ? Math.floor(t / 150) % 4 : 0, bob = walking ? step % 2 : Math.floor(t / 500 + (girl ? 0.5 : 0)) % 2;
  ctx.save();
  if (down === 0) { ctx.beginPath(); ctx.rect(door.x, door.y, door.w, door.h); ctx.clip(); }
  else box(ctx, '#8f7a8c', x + 3, y + 39, 17, 2);
  const legs = girl ? GIRL_LEGS : LEGS;
  art(ctx, legs.map((r) => r.slice(0, 11) + '.............'), x, y + 33 - (step === 1));
  art(ctx, legs.map((r) => '...........' + r.slice(11)), x, y + 33 - (step === 3));
  if (girl) {
    const side = kiss > 0.4, blink = t % 3100 < 140, lift = side ? 0 : bob;   // head and body always move together
    art(ctx, side ? GIRL_KISS_TORSO : GIRL_TORSO, x, y + 22 + lift);
    art(ctx, side ? GIRL_KISS : GIRL_HEAD, x, y + lift);
    if (blink && !side) for (const i of [5, 14]) box(ctx, COLORS.f, x + i, y + 13 + bob, 4, 2);
  } else {
    const wave = t > T.zoom + 500 && t < T.kiss - 300;
    art(ctx, wave ? TORSO.map((r, j) => (j > 2 ? '......' + r.slice(6) : r)) : TORSO, x, y + 22 + bob);
    art(ctx, HEAD, x, y + bob);
    if (wave) {
      const tilt = Math.floor(t / 220) % 2;
      ARM.forEach((row, j) => art(ctx, [[...row].reverse().join('')], x - 7 - (j < 5 ? tilt * 2 : j < 7 ? tilt : 0), y + 14 + j + bob));
    }
    if (kissed || t % 3600 < 140) for (const i of [7, 14]) { box(ctx, COLORS.s, x + i - 1, y + 14 + bob, 3, 2); box(ctx, COLORS.e, x + i - 1, y + (kissed ? 14 : 15) + bob, 3, 1); }
    if (t > T.kiss + 350) {
      for (const i of [4, 15]) box(ctx, '#f0786e', x + i, y + 17 + bob, 3, 2);
      box(ctx, COLORS.m, x + 8, y + 18 + bob, 7, 1); box(ctx, COLORS.w, x + 9, y + 18 + bob, 5, 1);
    }
  }
  ctx.restore();
}

function hearts(t) {
  const since = t - T.kiss - 350;
  for (let i = 0; i < 26; i++) {
    const a = since / 2800 - i / 26;
    if (a < 0) continue;
    const up = a % 1, spread = ((i * 17) % 53) - 26;
    art(ctx, i % 3 ? HEART : HEART2, Math.round(cx + 4 + spread * Math.sqrt(up) + Math.sin(up * 9 + i) * 2), Math.round(ground - 24 - up * (52 + (i % 4) * 9)));
  }
}

function startGame() {
  game = { x: 0, target: 0, keys: 0, score: 0, stop: 0, items: [], next: 1500, pops: [], won: 0, paused: false };
  canvas.classList.remove('near');
  resize();
  game.x = game.target = cx;
}
function stepGame(dt) {
  if (game.won || game.paused) return;
  const reach = Math.min(cx - 12, 75);
  if (game.keys) game.target = game.x + game.keys * 12;
  game.target = Math.max(cx - reach, Math.min(cx + reach, game.target));
  const move = game.target - game.x, most = dt * 0.17;
  game.moving = Math.abs(move) > 1;
  game.x += Math.max(-most, Math.min(most, move));
  if ((game.next -= dt) < 0) {
    game.next = 750;
    const kinds = Object.keys(ITEMS), kind = Math.random() < 0.45 ? 'heart' : kinds[1 + Math.floor(Math.random() * 4)];
    game.items.push({ kind, x: cx - reach + Math.random() * (Math.min(cx + reach, barX() - 12) - cx + reach), y: -8, speed: 0.042 + game.score * 0.001 });
  }
  for (const item of game.items) {
    item.y += item.speed * dt;
    if (Math.abs(item.x - game.x) < 15 && item.y > ground - 30 && item.y < ground - 8) {
      item.caught = true;
      playCatch();
      game.score++;
      game.pops.push({ x: item.x, y: ground - 44, age: 0 });
    }
  }
  game.items = game.items.filter((i) => !i.caught && i.y < H + 10);
  for (const pop of game.pops) pop.age += dt;
  game.pops = game.pops.filter((pop) => pop.age < 700);
  // index.html shows the cutscene and calls resumeGame when she closes it.
  if (game.score >= (game.stop + 1) * STEP) { game.paused = true; game.stop++; checkpoint(game.stop); }
}
function resumeGame() {
  Object.assign(game, { paused: false, items: [], pops: [], next: 500, keys: 0, target: game.x });
  if (game.stop === STOPS) { game.won = clock; gameWon(); }
}
const barX = () => Math.min(W - 10, cx + 90);
function drawBar(t) {
  const x = barX(), bottom = ground - 48, top = 20, tall = bottom - top;
  const filled = Math.round(tall * Math.min(1, game.score / (STEP * STOPS)));
  box(ctx, '#2a1820', x - 4, top - 1, 9, tall + 2); box(ctx, '#fff1d0', x - 3, top, 7, tall); box(ctx, '#4a2f5e', x - 2, top + 1, 5, tall - 2);
  box(ctx, '#e2476a', x - 2, bottom - 1 - Math.max(0, filled - 2), 5, Math.max(0, filled - 2)); box(ctx, '#ff8fa8', x - 1, bottom - 1 - Math.max(0, filled - 2), 1, Math.max(0, filled - 2));
  for (let i = 1; i <= STOPS; i++) {
    const got = game.stop >= i, next = i === game.stop + 1 && Math.floor(t / 400) % 2;
    art(ctx, got || next ? STAR : STAR.map((r) => r.replace(/X/g, 'u').replace(/Y/g, 'U')), x - 4, Math.round(bottom - (tall * i) / STOPS) - 4);
  }
}
// The celebration after she wins. Everything is worked out from e, the time since she won.
const FLIGHT = 13000, CROSS = 9000;   // Santa comes every 13 seconds and needs 9 to cross the sky
const GIFTS = [[-47, 0, '8'], [-34, 7, '7'], [33, 6, 'r'], [45, 11, 'Z']];
const random = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const santaX = (e) => cx - 125 + (e / CROSS) * 250 - 31;   // left end of the sleigh
const santaY = (e) => Math.round(ground - 100 + Math.sin(e / 700) * 3);

function northernLights(e) {
  ctx.save();
  ctx.globalAlpha = 0.3 * Math.min(1, e / 2500);
  for (let x = 0; x < W; x += 2) {
    const y = Math.round(ground - 118 + Math.sin(x / 13 + e / 1900) * 7 + Math.sin(x / 31 - e / 2600) * 9), tall = 22 + Math.round(8 * Math.sin(x / 7 + e / 1200));
    box(ctx, '#5ef0b0', x, y, 2, tall / 2); box(ctx, '#7fd8ff', x, y + tall / 2, 2, tall / 2); box(ctx, '#c58bff', x, y - 8, 2, 8);
  }
  ctx.restore();
}
function firework(e, i) {
  const age = e - 900 - i * 850;
  if (age < 0 || age > 2100) return;
  const x = cx + (random(i + 1) - 0.5) * Math.min(W - 24, 190), y = 22 + random(i + 50) * (ground - 105), color = ['#ffd24a', '#ff6b8a', '#7fd8ff', '#8ff0a8', '#ffb3f0'][i % 5];
  if (age < 500) { const up = age / 500; for (let k = 0; k < 4; k++) box(ctx, '#ffe9a8', x, ground - 40 + (y - ground + 40) * up + k * 2, 1, 1); return; }
  const a = (age - 500) / 1600, size = 1 - (1 - a) ** 3, isHeart = i % 3 === 1;
  for (let k = 0; k < 24; k++) {
    if (a > 0.6 && (k + Math.floor(age / 90)) % 2) continue;   // twinkles out
    const r = (k / 24) * Math.PI * 2;
    const [dx, dy] = isHeart ? [16 * Math.sin(r) ** 3, -(13 * Math.cos(r) - 5 * Math.cos(2 * r) - 2 * Math.cos(3 * r) - Math.cos(4 * r))] : [Math.cos(r) * (k % 2 ? 17 : 10), Math.sin(r) * (k % 2 ? 17 : 10)];
    box(ctx, a > 0.75 ? '#fff6d8' : isHeart ? '#ff5c84' : color, x + dx * size, y + dy * size + a * a * 8, k % 2 ? 1 : 2, k % 2 ? 1 : 2);
  }
}
function shootingStar(e) {
  const n = Math.floor(e / 4200), a = (e % 4200) / 700;
  if (a < 1) for (let k = 0; k < 9; k++) box(ctx, k < 2 ? '#ffffff' : k < 5 ? '#cfd3ff' : '#8f8fc9', cx - 50 + random(n + 7) * 80 + a * 45 - k, 8 + random(n + 90) * 30 + a * 22 - k / 2, 1, 1);
}
function santa(e) {
  const f = e % FLIGHT;
  if (f > CROSS) return;
  const x = Math.round(santaX(f)), y = santaY(f), step = Math.floor(e / 140) % 2;
  for (let k = 1; k < 34; k++) {   // sparkles behind the sleigh
    const old = f - k * 45;
    if (old > 0 && (k + Math.floor(e / 90)) % 3) box(ctx, ['#ffd24a', '#fff6d8', '#ff8fa8'][k % 3], santaX(old) - random(k) * 5, santaY(old) + 8 + random(k + 40) * 8 + k / 5, k < 12 ? 2 : 1, k < 12 ? 2 : 1);
  }
  box(ctx, '#8f3f3c', x + 18, y + 8, 40, 1);
  art(ctx, SANTA, x, y);
  [28, 45].forEach((dx, i) => { const dy = y + (step === i ? 0 : 1); art(ctx, DEER, x + dx, dy); art(ctx, DEER_LEGS[(step + i) % 2], x + dx, dy + 9); });
}
function gifts(e) {
  GIFTS.forEach(([dx, dy, color], i) => {
    const drop = ((dx + 125 + 18) / 250) * CROSS, age = e - drop, from = santaY(drop) + 10, to = ground + dy - 8;
    if (age < 0) return;
    const down = Math.min(1, age / (3600 + i * 300)), sway = down < 1 ? Math.round(Math.sin(age / 350) * 3) : 0;
    const x = cx + dx - 4 + sway, y = Math.round(from + (to - from) * down);
    if (down < 1) art(ctx, CHUTE, x - 1, y - 5); else box(ctx, '#b9c9e6', x, y + 8, 10, 1);
    art(ctx, GIFT.map((r) => r.replace(/8/g, color)), x, y);
  });
}
function confetti(e) {
  for (let k = 0; k < 60; k++) {
    const y = -8 - random(k) * 90 + (e / 1000) * (38 + random(k + 9) * 26);
    if (y < ground + 10) box(ctx, ['#ff6b8a', '#ffd24a', '#7fd8ff', '#8ff0a8', '#ffffff'][k % 5], cx + (random(k + 30) - 0.5) * Math.min(W, 220) + Math.sin(e / 300 + k) * 3, y, 1 + (Math.floor(e / 160 + k) % 2), 2 - (Math.floor(e / 160 + k) % 2));
  }
}

function drawGame(t) {
  if (game.won) {
    const e = t - game.won;
    if (still) { santa(5200); gifts(20000); }   // reduced motion: a calm picture
    else {
      northernLights(e); shootingStar(e);
      for (let i = Math.max(0, Math.floor((e - 3000) / 850)); i * 850 < e; i++) firework(e, i);
      santa(e); gifts(e); confetti(e);
    }
    const kissing = T.kiss + 400 + ((t - game.won) % 2000);
    hearts(T.kiss + 350 + t - game.won);
    person(false, kissing);
    person(true, kissing);
    return;
  }
  drawBar(t);
  const x = Math.round(game.x) - 11, y = ground - 40, step = game.moving ? Math.floor(t / 110) % 4 : 0, bob = game.moving ? step % 2 : Math.floor(t / 500) % 2;
  box(ctx, '#8f7a8c', x + 3, y + 39, 17, 2);
  art(ctx, LEGS.map((r) => r.slice(0, 11) + '.............'), x, y + 33 - (step === 1));
  art(ctx, LEGS.map((r) => '...........' + r.slice(11)), x, y + 33 - (step === 3));
  art(ctx, TORSO, x, y + 22 + bob);
  art(ctx, HEAD, x, y + bob);
  for (const item of game.items) art(ctx, ITEMS[item.kind], Math.round(item.x - ITEMS[item.kind][0].length / 2), Math.round(item.y - 6));
  // The basket is drawn over the falling things, so they drop into it.
  box(ctx, COLORS.K, x, y + 25 + bob, 23, 11); box(ctx, '#c8894e', x + 1, y + 26 + bob, 21, 9); box(ctx, '#e3ad6c', x + 1, y + 26 + bob, 21, 2);
  for (let j = 0; j < 6; j += 2) for (let i = 0; i < 20; i += 4) box(ctx, '#94603a', x + 2 + i + (j % 4), y + 29 + j + bob, 2, 1);
  for (const i of [-1, 21]) box(ctx, COLORS.s, x + i, y + 28 + bob, 3, 4);
  for (const pop of game.pops) art(ctx, HEART, Math.round(pop.x - 2), Math.round(pop.y - pop.age / 50));
}

function frame(t) {
  while (!game && cues.length && t >= cues[0][0]) cues.shift()[1]();
  ctx.drawImage(back, 0, 0);
  for (const [x, y, k] of stars) if ((Math.floor(age / 600) + k) % 5) box(ctx, k ? '#cfd3ff' : '#ffffff', x, y, 1, 1);
  if (!game) for (let i = 0; i < 4; i++) { const a = (age / 900 + i) % 4; box(ctx, a < 2 ? '#d8d2ea' : '#a99fc9', cx + 25 + Math.sin(a * 2 + i) * 2 + a, door.y - 42 - a * 7, 3 + (a | 0), 2 + (a > 1 ? 1 : 0)); }
  if (!game) drawDoor(t);
  for (const [x, y, k] of lights) box(ctx, (Math.floor(age / 450) + k) % 3 ? ['#ff6b6b', '#ffd66b', '#7fd8ff'][k] : '#fff6d8', x, y, 2, 2);
  if (game) drawGame(t);
  else {
    if (t > T.kiss + 350) hearts(t);   // behind them, so their faces stay clear
    person(false, t);
    person(true, t);
  }
  for (const [x, y, v, s] of flakes) box(ctx, '#ffffff', (x + Math.sin(age / 1400 + y) * 3 + W) % W, (y + age / 1000 * v) % H, s, s);
}

// Phone browsers can report a height that includes the part under their own bars, so take the smallest one.
function visibleSize() {
  const v = window.visualViewport, page = document.documentElement;
  return [page.clientWidth, Math.floor(Math.min(innerHeight, page.clientHeight, document.body.clientHeight || Infinity, v ? v.height * v.scale : Infinity))];
}
let measured = '';
function resize() {
  const dpr = devicePixelRatio || 1, [vw, vh] = visibleSize(), w = vw * dpr, h = vh * dpr;
  measured = [vw, vh, dpr].join();
  document.documentElement.style.setProperty('--vh', vh + 'px');
  const size = Math.max(1, Math.round(Math.min(w / 112, h / 200)));   // one art pixel, in screen pixels
  const zoom = Math.round(size * ZOOM) / size;   // keeps the art pixels square and sharp
  W = Math.ceil(w / size); H = Math.ceil(h / size);
  cx = Math.round(W / 2); ground = Math.round(H * (game ? 0.8 : 0.74));
  canvas.width = W; canvas.height = H;
  canvas.style.width = W * size / dpr + 'px'; canvas.style.height = H * size / dpr + 'px';
  document.documentElement.style.setProperty('--px', size / dpr + 'px');
  document.documentElement.style.setProperty('--head', (H - ground + 43 * zoom) * size / dpr + 'px');
  canvas.style.setProperty('--zoom', zoom);
  canvas.style.transformOrigin = `${cx * size / dpr}px ${ground * size / dpr}px`;
  paintBackground();
  frame(clock);
}
let clock = 0, age = 0;       // story time, and time since the page opened
let started = false;          // the story waits for her first tap, because phones block music until then
addEventListener('resize', resize);
resize();

const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let last = 0;
function loop(now) {
  if (!canvas.isConnected) return;
  if ([...visibleSize(), devicePixelRatio || 1].join() !== measured) resize();   // some phones change the size without telling the page
  // With reduced motion, jump to the end of the story. A hidden tab pauses it.
  if (now - last > (game ? 15 : 60)) { const dt = Math.min(now - last, 200); age += dt; if (started) clock = still && !game ? T.back + 3000 : clock + dt; if (game) stepGame(dt); last = now; frame(clock); }
  requestAnimationFrame(loop);
}
addEventListener('DOMContentLoaded', () => requestAnimationFrame(loop));
