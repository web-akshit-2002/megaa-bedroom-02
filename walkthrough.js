(() => {
'use strict';
const THREE=window.BedroomThree;
const {Vector3:V, Mesh, Group, BoxGeometry:Box, PlaneGeometry:Plane, MeshStandardMaterial:Standard, MeshBasicMaterial:Basic, CylinderGeometry:Cylinder, MathUtils:{clamp}, Color}=THREE;
const IN=.0254, W=179*IN, L=317*IN, H=120*IN, tau=2*Math.PI;
const procTexCache=Object.create(null);
let seed=4373;
function rnd(){ seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296 }
const THEMES = {
  t1: {
    palette: {
      wall: 0xe6e0d5, column: 0x2a2b2f, ceiling: 0x232428, floor: 0x2e3034,
      rug: 0xd2cbc0, rugBorder: 0x2d2c2e, frame: 0x18191b, door: 0x232428,
      curtain: 0x202124, curtainOpacity: 0.94, glass: 0xb7cad6, glassOpacity: 0.24,
      headboardWall: 0x242529, tvBacking: 0x202125, tvConsole: 0x222327,
      bedHeadboard: 0x1b1c1f, bedBase: 0x1f2023, sheets: 0xe8e3da, duvet: 0x28292d,
      runner: 0xc2bdae, pillow: 0xdbd6cd, cushion: 0x2c2d31,
      nightstand: 0x191a1d, nightstandTop: 0x151618, lampShade: 0x1e1f22,
      benchBase: 0xb8bcc2, benchTop: 0x1b1c1f,
      sofa: 0xd8cfc2, sofaPlinth: 0x252527,
      coffeeBase: 0xd8d0c3, coffeeTop: 0x26282c,
      topChair: 0xe3ddd1, topSideTbl: 0x222326,
      botChair: 0xe3ddd1, botTbl: 0x1a1b1e,
      storBody: 0x232428, storCenter: 0x323338, storTop: 0x18191c,
      metal: 0xc0a067, woodDark: 0x1f2023,
    },
    textures: {
      floor: 'slate',
      rug: 'baroque',
      botChair: 'maze',
      topChair: 'maze',
      tvBacking: 'stripedBW',
      coffeeTop: 'blackMarble',
      nightstandTop: 'blackMarble',
      botTbl: 'blackMarble',
      storTop: 'blackMarble',
      headboardWall: 'flutedDark',
      door: 'flutedDark',
      storBody: 'flutedDark',
      tvConsole: 'flutedDark',
    },
  },

  t2: {
    palette: {
      wall: 0x4f1e28, column: 0x3b151e, ceiling: 0x6f222e, floor: 0x9e7149,
      rug: 0x9c866f, rugBorder: 0x4e3a32, frame: 0x211417, door: 0x513424,
      curtain: 0x4a121d, curtainOpacity: 0.94, glass: 0xc29aa6, glassOpacity: 0.22,
      headboardWall: 0x561b25, tvBacking: 0x4b1a23, tvConsole: 0x731823,
      bedHeadboard: 0x5b1825, bedBase: 0x4e1420, sheets: 0xf0e8df, duvet: 0xeadfd3,
      runner: 0xd9c2b2, pillow: 0xf2eae1, cushion: 0x9d5e67,
      nightstand: 0x5a3b27, nightstandTop: 0x3e1e2b, lampShade: 0xf2e3dc,
      benchBase: 0x825a37, benchTop: 0x9c724b,
      sofa: 0xb78487, sofaPlinth: 0x50262a,
      coffeeBase: 0xb6955a, coffeeTop: 0x402130,
      topChair: 0x8c5c69, topSideTbl: 0x3e1f2d,
      botChair: 0x875c6a, botTbl: 0x8f1826,
      storBody: 0x641925, storCenter: 0x4d131d, storTop: 0x361b24,
      metal: 0xc8a464, woodDark: 0x4a2e1f,
    },
    textures: {
      floor: 'herringboneWarm',
      ceiling: 'burgundyGrid',
      rug: 'gridT2',
      headboardWall: 'burgundyStud',
      tvBacking: 'burgundyStud',
      door: 'flutedWalnut',
      nightstand: 'flutedWalnut',
      benchTop: 'ribbedWood',
      coffeeTop: 'plumMarble',
      nightstandTop: 'plumMarble',
      topSideTbl: 'plumMarble',
      storTop: 'plumMarble',
    },
  },

  t3: {
    palette: {
      wall: 0xe7dfd1, column: 0xd8cec0, ceiling: 0xefe9dd, floor: 0xc4a987,
      rug: 0xb8aa98, rugBorder: 0x9b8c78, frame: 0x383430, door: 0xbd9d78,
      curtain: 0xf1ece2, curtainOpacity: 0.78, glass: 0xdbeaf4, glassOpacity: 0.18,
      headboardWall: 0xe3d9c9, tvBacking: 0xc9ab87, tvConsole: 0xbda07e,
      bedHeadboard: 0xeae3d6, bedBase: 0xe6dfd2, sheets: 0xf6f3ec, duvet: 0xebe4d7,
      runner: 0xd7ccb9, pillow: 0xf4f0e6, cushion: 0x626b49,
      nightstand: 0xbfa17f, nightstandTop: 0xd9cebc, lampShade: 0xf3ecde,
      benchBase: 0xb59773, benchTop: 0xeae2d4,
      sofa: 0xefe8db, sofaPlinth: 0xaa957a,
      coffeeBase: 0x775e42, coffeeTop: 0xbba992,
      topChair: 0xd8cfc2, topSideTbl: 0x866d50,
      botChair: 0xd8cfc2, botTbl: 0x80674c,
      storBody: 0xc2a584, storCenter: 0xd9cebd, storTop: 0xdccfc0,
      metal: 0x7a6247, woodDark: 0x8f7556,
    },
    textures: {
      floor: 'oakLight',
      ceiling: 'cofferedIvory',
      rug: 'swirlT3',
      botChair: 'geoMod',
      topChair: 'geoMod',
      door: 'flutedOak',
      tvBacking: 'flutedOak',
      tvConsole: 'flutedOak',
      nightstand: 'flutedOak',
      headboardWall: 'ribbedBeigeOak',
      storBody: 'flutedOak',
      coffeeTop: 'travertine',
      nightstandTop: 'travertine',
      storTop: 'travertine',
      curtain: 'sheerBorder',
    },
  },

  t4: {
    palette: {
      wall: 0x624734, column: 0x4b3526, ceiling: 0x61564a, floor: 0x8e6442,
      rug: 0xbfa98f, rugBorder: 0x8f775c, frame: 0x2e231a, door: 0x4a3222,
      curtain: 0xeae1d3, curtainOpacity: 0.80, glass: 0xdce4e6, glassOpacity: 0.20,
      headboardWall: 0x6a4932, tvBacking: 0x5c3e2a, tvConsole: 0x3f2a1d,
      bedHeadboard: 0xb7a08a, bedBase: 0xae9781, sheets: 0xf4efe8, duvet: 0xede5d9,
      runner: 0xcab9a3, pillow: 0xf3eee6, cushion: 0x7b563a,
      nightstand: 0x6b4b33, nightstandTop: 0x3f2c20, lampShade: 0xf2e7d7,
      benchBase: 0x583c26, benchTop: 0x9b7958,
      sofa: 0xd3c2ae, sofaPlinth: 0x614833,
      coffeeBase: 0x9c7648, coffeeTop: 0x3d2a1e,
      topChair: 0xa48060, topSideTbl: 0x926f44,
      botChair: 0x9f7c5e, botTbl: 0x3e2b1f,
      storBody: 0x5d402b, storCenter: 0x765339, storTop: 0x3a281d,
      metal: 0xb68a50, woodDark: 0x3d281a,
    },
    textures: {
      floor: 'herringboneWalnut',
      rug: 'contourT4',
      headboardWall: 'flutedWalnut',
      tvBacking: 'flutedWalnut',
      door: 'latticeWood',
      benchTop: 'fauxFur',
      coffeeTop: 'brownMarble',
      nightstandTop: 'brownMarble',
      botTbl: 'brownMarble',
      storTop: 'brownMarble',
      tvConsole: 'brownMarble',
      storBody: 'flutedWalnut',
    },
  },

  t5: {
    palette: {
      wall: 0xefe9dd, column: 0xe6dfd1, ceiling: 0xd1bfa0, floor: 0xb58555,
      rug: 0x8f928d, rugBorder: 0x6f5f4d, frame: 0x222325, door: 0xd4a127,
      curtain: 0xf3ede0, curtainOpacity: 0.80, glass: 0xd8ebf5, glassOpacity: 0.18,
      headboardWall: 0xefe9dd, tvBacking: 0xefe9dd, tvConsole: 0x1e1f22,
      bedHeadboard: 0xc9921d, bedBase: 0xe9e1d2, sheets: 0xf7f4ee, duvet: 0xf3eee4,
      runner: 0xc28c1c, pillow: 0xf5f1e8, cushion: 0x1d7c86,
      nightstand: 0xeae2d3, nightstandTop: 0xe6dccb, lampShade: 0xf4ead4,
      benchBase: 0x5c3e26, benchTop: 0xc8901d,
      sofa: 0xe8d59b, sofaPlinth: 0x7b5630,
      coffeeBase: 0xc7a354, coffeeTop: 0xcce0e2,
      topChair: 0xc9921d, topSideTbl: 0x1e1f21,
      botChair: 0xc58d1b, botTbl: 0x242426,
      storBody: 0x222428, storCenter: 0x2f3137, storTop: 0x18191c,
      metal: 0xc9a34c, woodDark: 0x4b3421,
    },
    textures: {
      floor: 'herringboneWarm',
      ceiling: 'frescoT5',
      rug: 'persianT5',
      wall: 'boiserieIvory',
      headboardWall: 'boiserieIvory',
      sofa: 'mustardStripes',
      botTbl: 'bwStripes',
      door: 'mustardPanel',
    },
  },
};


const FIT_PLANAR_UV_NAMES = new Set([
  'rug_inner', 'ceiling_main', 'tv_backing_panel', 'dressing_sliding_leaf', 'ent_door_leaf',
]);
const WORLD_UV_SCALE = {
  floor: 0.42,       // ~2.4m repeat for herringbone / slate / oak planks
  wall: 0.40,        // ~2.5m panel repeat
  fabric: 1.4,       // crisp chair/sofa pattern scale
  marble: 0.65,
  wood: 0.9,
  curtain: 0.5,
};

function generateGeometryUVs(mesh, name) {
  let geo = mesh.geometry;
  if (geo.index) {
    geo = geo.toNonIndexed();
    mesh.geometry = geo;
  }
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const sx = Math.max(bb.max.x - bb.min.x, 1e-4);
  const sy = Math.max(bb.max.y - bb.min.y, 1e-4);
  const sz = Math.max(bb.max.z - bb.min.z, 1e-4);
  const pos = geo.attributes.position;
  const nrm = geo.attributes.normal;
  const uvs = new Float32Array(pos.count * 2);

  if (FIT_PLANAR_UV_NAMES.has(name)) {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      if (name === 'rug_inner' || name === 'ceiling_main') {
        uvs[i * 2] = (x - bb.min.x) / sx;
        uvs[i * 2 + 1] = (z - bb.min.z) / sz;
      } else if (name === 'ent_door_leaf') {
        uvs[i * 2] = (x - bb.min.x) / sx;
        uvs[i * 2 + 1] = (y - bb.min.y) / sy;
      } else {
        // Vertical panels on X wall (tv_backing_panel, dressing_sliding_leaf)
        uvs[i * 2] = (z - bb.min.z) / sz;
        uvs[i * 2 + 1] = (y - bb.min.y) / sy;
      }
    }
  } else {
    let sc = WORLD_UV_SCALE.wood;
    if (name === 'floor_main' || name === 'dressing_floor') sc = WORLD_UV_SCALE.floor;
    else if (name.includes('wall') || name.includes('headboard') || name.startsWith('col_')) sc = WORLD_UV_SCALE.wall;
    else if (name.includes('chair') || name.includes('bot_l') || name.includes('bot_r') || name.startsWith('sofa_') || name === 'bench_cushion') sc = WORLD_UV_SCALE.fabric;
    else if (name.includes('tbl_top') || name.includes('ns_') || name === 'stor_top') sc = WORLD_UV_SCALE.marble;
    else if (name.startsWith('curtain_')) sc = WORLD_UV_SCALE.curtain;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const ax = Math.abs(nrm.getX(i)), ay = Math.abs(nrm.getY(i)), az = Math.abs(nrm.getZ(i));
      let u = 0, v = 0;
      if (ay >= ax && ay >= az) {
        u = x * sc; v = z * sc;
      } else if (ax >= ay && ax >= az) {
        u = z * sc; v = y * sc;
      } else {
        u = x * sc; v = y * sc;
      }
      if (name.startsWith('curtain_')) {
        u = ((ax >= az) ? z : x) * 0.5;
        v = (y - bb.min.y) / sy;
      }
      uvs[i * 2] = u;
      uvs[i * 2 + 1] = v;
    }
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}


function makeCanvas(w, h, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 4;
  return t;
}

function getProcTexture(kind) {
  if (procTexCache[kind]) return procTexCache[kind];
  let t = surface(kind);
  if (t) return procTexCache[kind]=t;

  if (kind === 'slate') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      const tones = ['#2e3136', '#282a2f', '#35383e', '#2b2d32'];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 2; c++) {
          ctx.fillStyle = tones[(r + c) % 4];
          const x = c * 256 + (r % 2 ? 128 : 0);
          ctx.fillRect((x % 512), r * 128, 256, 128);
          if (x + 256 > 512) ctx.fillRect(0, r * 128, x + 256 - 512, 128);
          ctx.strokeStyle = 'rgba(12,13,15,0.65)';
          ctx.lineWidth = 3;
          ctx.strokeRect((x % 512), r * 128, 256, 128);
        }
      }
      for (let i = 0; i < 650; i++) {
        ctx.fillStyle = `rgba(255,255,255,${rnd() * 0.035})`;
        ctx.fillRect(rnd() * w, rnd() * h, 18, 2);
      }
    }, 3.5, 5.5);
  } else if (kind === 'blackMarble' || kind === 'plumMarble' || kind === 'brownMarble' || kind === 'travertine') {
    const cfg = {
      blackMarble: { bg: '#151618', v1: 'rgba(235,233,228,0.48)', v2: 'rgba(170,170,172,0.22)' },
      plumMarble: { bg: '#3c1e2a', v1: 'rgba(235,215,222,0.52)', v2: 'rgba(155,70,96,0.34)' },
      brownMarble: { bg: '#3a271c', v1: 'rgba(230,206,174,0.48)', v2: 'rgba(175,128,82,0.32)' },
      travertine: { bg: '#d9cebc', v1: 'rgba(168,150,126,0.35)', v2: 'rgba(248,244,236,0.45)' },
    }[kind];
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = cfg.bg;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) {
        ctx.strokeStyle = i % 2 ? cfg.v1 : cfg.v2;
        ctx.lineWidth = i % 3 === 0 ? 3.5 : 1.4;
        ctx.beginPath();
        let x = rnd() * w;
        let y = 0;
        ctx.moveTo(x, y);
        while (y < h) {
          x += (rnd() - 0.35) * 42;
          y += 28 + rnd() * 24;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }, 1, 1);
  } else if (kind === 'maze') {
    t = makeCanvas(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#e7e1d5';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#18181a';
      ctx.lineWidth = 14;
      const g = 64;
      for (let y = 0; y < h; y += g) {
        for (let x = 0; x < w; x += g) {
          ctx.beginPath();
          const p = ((x / g) * 3 + (y / g) * 5) % 4;
          if (p === 0) { ctx.moveTo(x, y + 16); ctx.lineTo(x + 48, y + 16); ctx.lineTo(x + 48, y + 64); }
          else if (p === 1) { ctx.moveTo(x + 16, y); ctx.lineTo(x + 16, y + 48); ctx.lineTo(x + 64, y + 48); }
          else if (p === 2) { ctx.moveTo(x, y + 48); ctx.lineTo(x + 48, y + 48); ctx.lineTo(x + 48, y); }
          else { ctx.moveTo(x + 16, y + 64); ctx.lineTo(x + 16, y + 16); ctx.lineTo(x + 64, y + 16); }
          ctx.stroke();
        }
      }
    }, 2.5, 2.5);
  } else if (kind === 'geoMod') {
    t = makeCanvas(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#dfd6c8';
      ctx.fillRect(0, 0, w, h);
      const s = 64;
      for (let y = 0; y < h; y += s) {
        for (let x = 0; x < w; x += s) {
          ctx.fillStyle = '#5c4b3c';
          ctx.beginPath();
          ctx.roundRect(x + 6, y + 6, s - 12, s - 12, 14);
          ctx.fill();
          ctx.fillStyle = '#dfd6c8';
          ctx.beginPath();
          const mode = ((x / s) + (y / s)) % 2;
          if (mode === 0) ctx.arc(x + s / 2, y + s / 2, 14, 0, Math.PI * 2);
          else ctx.rect(x + 18, y + 18, 28, 28);
          ctx.fill();
        }
      }
    }, 2.5, 2.5);
  } else if (kind === 'mustardStripes') {
    t = makeCanvas(256, 256, (ctx, w, h) => {
      for (let x = 0; x < w; x += 32) {
        ctx.fillStyle = (x / 32) % 2 === 0 ? '#d89b1c' : '#f4eee2';
        ctx.fillRect(x, 0, 32, h);
      }
    }, 2.2, 1);
  } else if (kind === 'bwStripes') {
    t = makeCanvas(256, 256, (ctx, w, h) => {
      for (let x = 0; x < w; x += 32) {
        ctx.fillStyle = (x / 32) % 2 === 0 ? '#18181a' : '#f2ece0';
        ctx.fillRect(x, 0, 32, h);
      }
    }, 2, 1);
  } else if (kind === 'stripedBW') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#e6dfd3';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 8) {
        ctx.fillStyle = 'rgba(0,0,0,0.08)';
        ctx.fillRect(x, 0, 2, h);
      }
      ctx.fillStyle = '#1b1c1f';
      ctx.fillRect(64, 0, 88, h);
      ctx.fillRect(340, 0, 96, h);
    }, 1, 1);
  } else if (kind === 'flutedOak' || kind === 'flutedWalnut' || kind === 'flutedDark' || kind === 'ribbedBeigeOak' || kind === 'ribbedWood') {
    const col = {
      flutedOak: ['#be9e79', '#9c7f5f'],
      flutedWalnut: ['#5a3e2b', '#3a2618'],
      flutedDark: ['#2a2b30', '#16171a'],
      ribbedBeigeOak: ['#d8ccba', '#b3a38c'],
      ribbedWood: ['#a67b51', '#7d5938'],
    }[kind];
    t = makeCanvas(256, 256, (ctx, w, h) => {
      for (let x = 0; x < w; x += 16) {
        const g = ctx.createLinearGradient(x, 0, x + 16, 0);
        g.addColorStop(0, col[1]);
        g.addColorStop(0.5, col[0]);
        g.addColorStop(1, col[1]);
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 16, h);
      }
    }, 2, 1);
  } else if (kind === 'latticeWood') {
    t = makeCanvas(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#92673d';
      ctx.fillRect(0, 0, w, h);
      // Warm backlit amber squares
      for (let y = 0; y < h; y += 32) {
        for (let x = 0; x < w; x += 32) {
          ctx.fillStyle = `rgba(255,205,130,${0.48 + ((x + y) % 64 === 0 ? 0.14 : 0)})`;
          ctx.fillRect(x + 6, y + 6, 20, 20);
        }
      }
      ctx.fillStyle = '#382417';
      for (let i = 0; i < w; i += 32) {
        ctx.fillRect(i, 0, 7, h);
        ctx.fillRect(0, i, w, 7);
      }
    }, 1.5, 3.0);
  } else if (kind === 'burgundyGrid') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#732431';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(42,10,16,0.45)';
      ctx.lineWidth = 2;
      for (let i = 0; i < w; i += 24) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
      }
      ctx.strokeStyle = '#c4a165';
      ctx.lineWidth = 10;
      for (let y = 0; y < h; y += 128) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    }, 2, 3);
  } else if (kind === 'burgundyStud') {
    t = makeCanvas(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#4e1923';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(20,6,10,0.45)';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, 128, 128);
      ctx.strokeRect(128, 0, 128, 128);
      ctx.strokeRect(0, 128, 128, 128);
      ctx.strokeRect(128, 128, 128, 128);
      ctx.fillStyle = '#c9a66b';
      for (const py of [32, 96, 160, 224]) {
        for (const px of [32, 96, 160, 224]) {
          ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
        }
      }
    }, 2, 2);
  } else if (kind === 'cofferedIvory') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#eee8dc';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(175,160,138,0.6)';
      ctx.lineWidth = 6;
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          ctx.beginPath();
          ctx.roundRect(i * 128 + 8, j * 128 + 8, 112, 112, 18);
          ctx.stroke();
        }
      }
    }, 2, 3);
  } else if (kind === 'frescoT5') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      const g = ctx.createRadialGradient(256, 256, 30, 256, 256, 340);
      g.addColorStop(0, '#c8c6ba');
      g.addColorStop(0.55, '#c4a97d');
      g.addColorStop(1, '#9d8c73');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Soft painterly clouds & antique gold/teal patches
      for (let i = 0; i < 48; i++) {
        const x = rnd() * w, y = rnd() * h, r = 28 + rnd() * 88;
        const cols = ['rgba(235,222,196,0.22)', 'rgba(84,126,128,0.16)', 'rgba(162,126,72,0.20)', 'rgba(244,238,220,0.18)'];
        ctx.fillStyle = cols[i % 4];
        ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, rnd() * Math.PI, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#efe9dc';
      ctx.lineWidth = 22;
      ctx.strokeRect(10, 10, w - 20, h - 20);
    }, 1, 1);
  } else if (kind === 'boiserieIvory') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#efe9dd';
      ctx.fillRect(0, 0, w, h);
      const drawFrame = (x, y, fw, fh) => {
        ctx.strokeStyle = '#cfc5b4';
        ctx.lineWidth = 8;
        ctx.strokeRect(x, y, fw, fh);
        ctx.strokeStyle = '#faf6ee';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 8, y + 8, fw - 16, fh - 16);
      };
      drawFrame(24, 34, 212, 290);
      drawFrame(276, 34, 212, 290);
      drawFrame(24, 360, 212, 118);
      drawFrame(276, 360, 212, 118);
    }, 2, 1);
  } else if (kind === 't1Boiserie') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#232428';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#3a3b42';
      ctx.lineWidth = 8;
      ctx.strokeRect(20, 28, 120, 456);
      ctx.strokeRect(372, 28, 120, 456);
      // Textured silver-grey center linen panel
      ctx.fillStyle = '#8b8e93';
      ctx.fillRect(168, 92, 176, 260);
      for (let i = 0; i < 400; i++) {
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(168 + rnd() * 176, 92 + rnd() * 260, 12, 2);
      }
      ctx.strokeStyle = '#151618';
      ctx.lineWidth = 6;
      ctx.strokeRect(168, 92, 176, 260);
    }, 1, 1);
  } else if (kind === 'baroque') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#d3ccc1';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#2d2d30';
      ctx.lineWidth = 22;
      ctx.strokeRect(24, 24, w - 48, h - 48);
      ctx.lineWidth = 6;
      ctx.strokeRect(52, 52, w - 104, h - 104);
      for (let i = 0; i < 180; i++) {
        ctx.fillStyle = `rgba(42,42,46,${0.12 + rnd() * 0.25})`;
        ctx.beginPath();
        ctx.ellipse(80 + rnd() * (w - 160), 80 + rnd() * (h - 160), 10 + rnd() * 26, 6 + rnd() * 14, rnd() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }, 1, 1);
  } else if (kind === 'gridT2') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#7c6550';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 64) {
        for (let x = 0; x < w; x += 64) {
          ctx.fillStyle = (x + y) % 128 === 0 ? '#9e8974' : '#6f5c4a';
          ctx.beginPath(); ctx.roundRect(x + 6, y + 6, 52, 52, 10); ctx.fill();
          ctx.strokeStyle = '#dfd3c4'; ctx.lineWidth = 3; ctx.stroke();
        }
      }
    }, 1.5, 2.2);
  } else if (kind === 'swirlT3') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#c9beaf';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 36; i++) {
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(130,115,96,0.34)' : 'rgba(242,237,228,0.42)';
        ctx.lineWidth = 10 + rnd() * 18;
        ctx.beginPath();
        ctx.moveTo(0, rnd() * h);
        ctx.bezierCurveTo(160, rnd() * h, 350, rnd() * h, w, rnd() * h);
        ctx.stroke();
      }
    }, 1, 1);
  } else if (kind === 'contourT4') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#c4ae92';
      ctx.fillRect(0, 0, w, h);
      for (let r = 30; r < 340; r += 26) {
        ctx.strokeStyle = r % 52 === 0 ? 'rgba(120,88,58,0.35)' : 'rgba(242,232,216,0.45)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.ellipse(256, 256, r * 0.9, r * 1.15, 0.25, 0, Math.PI * 2);
        ctx.stroke();
      }
    }, 1, 1);
  } else if (kind === 'persianT5') {
    t = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#8d9693';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#6f5139';
      ctx.lineWidth = 28;
      ctx.strokeRect(20, 20, w - 40, h - 40);
      ctx.strokeStyle = '#d4a66a';
      ctx.lineWidth = 8;
      ctx.strokeRect(44, 44, w - 88, h - 88);
      for (let i = 0; i < 95; i++) {
        const cols = ['#b85e4c', '#d8a63c', '#2b6d72', '#ede1cc'];
        ctx.fillStyle = cols[i % 4];
        ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.arc(64 + rnd() * 384, 64 + rnd() * 384, 6 + rnd() * 14, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }, 1, 1);
  } else if (kind === 'fauxFur') {
    t=makeCanvas(384,384,(ctx,w,h)=>{
      ctx.fillStyle='#987456';ctx.fillRect(0,0,w,h);
      const tones=['#e7ccaf66','#5d443957','#a4806780','#e2c7a968'];
      for(let i=0;i<14500;i++){
        const x=rnd()*w,y=rnd()*h,dx=Math.cos(y*.09+x*.018)*3+3*rnd();
        ctx.lineWidth=.45+1.15*rnd();ctx.strokeStyle=tones[i%4];
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx,y+4,x+dx*1.7,y+5+rnd()*7);ctx.stroke();
      }
      speckle(ctx,w,16);
    },2,2);
  } else if (kind === 'sheerBorder') {
    t = makeCanvas(256, 512, (ctx, w, h) => {
      ctx.fillStyle = '#f2ede2';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#8c7861';
      ctx.fillRect(0, h - 105, w, 90);
      ctx.fillStyle = '#685745';
      ctx.fillRect(0, h - 110, w, 6);
    }, 1, 1);
  } else if (kind === 'mustardPanel') {
    t = makeCanvas(256, 512, (ctx, w, h) => {
      ctx.fillStyle = '#d4a025';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#9c7112';
      ctx.lineWidth = 8;
      ctx.strokeRect(24, 28, w - 48, 220);
      ctx.strokeRect(24, 276, w - 48, 204);
      ctx.strokeStyle = '#f0ca63';
      ctx.lineWidth = 3;
      ctx.strokeRect(32, 36, w - 64, 204);
      ctx.strokeRect(32, 284, w - 64, 188);
    }, 1, 1);
  }

  procTexCache[kind] = t;
  return t;
}


function makeMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color: opts.map ? 0xffffff : color,
    roughness: opts.roughness ?? 0.72,
    metalness: opts.metalness ?? 0.05,
    map: opts.map || null,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
    side: opts.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
  });
}

function getMeshMaterial(name, cfg) {
  const p = cfg.palette;
  const tx = cfg.textures || {};
  const tex = (k) => (tx[k] ? getProcTexture(tx[k]) : null);

  if (name === 'floor_main') return makeMat(p.floor, { map: tex('floor'), roughness: 0.46, metalness: 0.04 });
  if (name === 'ceiling_main' || name.startsWith('pelmet_') || name === 'dressing_ceiling') {
    return makeMat(p.ceiling, { map: name === 'ceiling_main' ? tex('ceiling') : null, roughness: 0.85 });
  }
  if (name === 'right_wall_headboard') return makeMat(p.headboardWall, { map: tex('headboardWall'), roughness: 0.68 });
  if (name === 'tv_backing_panel') return makeMat(p.tvBacking, { map: tex('tvBacking'), roughness: 0.6 });
  if (name === 'tv_console_body') return makeMat(p.tvConsole, { map: tex('tvConsole'), roughness: 0.34, metalness: 0.08 });
  if (name === 'tv_console_plinth') return makeMat(p.woodDark, { roughness: 0.55 });
  if (name === 'tv_panel') return makeMat(0x111215, { roughness: 0.14, metalness: 0.4 });
  if (name === 'rug_inner') return makeMat(p.rug, { map: tex('rug'), roughness: 0.96 });
  if (name === 'rug_outer') return makeMat(p.rugBorder, { roughness: 0.95 });

  if (name.includes('glass')) {
    return new THREE.MeshPhysicalMaterial({
      color: p.glass,
      transparent: true,
      opacity: p.glassOpacity,
      roughness: 0.08,
      metalness: 0.15,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
  }
  if (name.startsWith('curtain_')) return makeMat(p.curtain, { map: tex('curtain'), roughness: 0.88, transparent: p.curtainOpacity < 0.99, opacity: p.curtainOpacity, doubleSided: true });
  if (name === 'dressing_sliding_leaf' || name === 'ent_door_leaf') return makeMat(p.door, { map: tex('door'), roughness: 0.48 });
  if (name.includes('mull') || name.includes('rail') || name.includes('sill') || name.includes('jamb') || name.includes('casing') || name.includes('head_frame') || name === 'parapet_top_cap') {
    return makeMat(p.frame, { roughness: 0.35, metalness: 0.5 });
  }
  if (name.includes('pull') || name.includes('handle') || name.includes('track') || name === 'lamp_pole' || name === 'lamp_base' || name.includes('stem')) {
    return makeMat(p.metal, { roughness: 0.25, metalness: 0.86 });
  }
  if (name.includes('lamp_shade')) {
    return makeMat(p.lampShade, { roughness: 0.8, emissive: 0xffd59c, emissiveIntensity: 0.52 });
  }
  if (name === 'bed_headboard') return makeMat(p.bedHeadboard, { roughness: 0.85 });
  if (name === 'bed_base') return makeMat(p.bedBase, { roughness: 0.82 });
  if (name === 'bed_mattress') return makeMat(p.sheets, { roughness: 0.9 });
  if (name === 'bed_duvet') return makeMat(p.duvet, { roughness: 0.92 });
  if (name === 'bed_runner') return makeMat(p.runner, { roughness: 0.86 });
  if (name.startsWith('pillow_')) return makeMat(p.pillow, { roughness: 0.9 });
  if (name === 'cushion') return makeMat(p.cushion, { roughness: 0.85 });
  if (name.includes('_top') && name.startsWith('ns_')) return makeMat(p.nightstandTop, { map: tex('nightstandTop'), roughness: 0.22, metalness: 0.08 });
  if (name.startsWith('ns_') && name.includes('lamp_base')) return makeMat(p.metal, { roughness: 0.28, metalness: 0.72 });
  if (name.startsWith('ns_')) return makeMat(p.nightstand, { map: tex('nightstand'), roughness: 0.52 });
  if (name === 'bench_cushion') return makeMat(p.benchTop, { map: tex('benchTop'), roughness: 0.88 });
  if (name === 'bench_base') return makeMat(p.benchBase, { roughness: 0.4, metalness: 0.35 });
  if (name === 'sofa_seat' || name === 'sofa_back') return makeMat(p.sofa, { map: tex('sofa'), roughness: 0.88 });
  if (name === 'sofa_plinth') return makeMat(p.sofaPlinth, { roughness: 0.5 });
  if (name === 'coffee_tbl_top') return makeMat(p.coffeeTop, { map: tex('coffeeTop'), roughness: 0.18, metalness: 0.12 });
  if (name === 'coffee_tbl_base') return makeMat(p.coffeeBase, { roughness: 0.35, metalness: 0.45 });
  if (name.startsWith('top_chair_leg') || name.includes('_leg')) return makeMat(p.woodDark, { roughness: 0.45 });
  if (name.startsWith('top_chair_')) return makeMat(p.topChair, { map: tex('topChair'), roughness: 0.84 });
  if (name === 'top_side_tbl_top') return makeMat(p.topSideTbl, { map: tex('topSideTbl'), roughness: 0.24 });
  if (name.startsWith('bot_l_') || name.startsWith('bot_r_')) return makeMat(p.botChair, { map: tex('botChair'), roughness: 0.82 });
  if (name === 'bot_tbl_top' || name === 'bot_tbl_base') return makeMat(p.botTbl, { map: tex('botTbl'), roughness: 0.24, metalness: 0.25 });
  if (name === 'stor_body_l' || name === 'stor_body_r') return makeMat(p.storBody, { map: tex('storBody'), roughness: 0.42 });
  if (name === 'stor_body_c') return makeMat(p.storCenter, { roughness: 0.42 });
  if (name === 'stor_top') return makeMat(p.storTop, { map: tex('storTop'), roughness: 0.22 });
  if (name.startsWith('stor_plinth')) return makeMat(p.woodDark, { roughness: 0.55 });
  if (name.startsWith('balcony_') && !name.includes('div')) return makeMat(0xaca8a0, { roughness: 0.85 });
  if (name.startsWith('parapet_')) return makeMat(0xd5d2cc, { roughness: 0.8 });
  if (name.startsWith('foliage_')) return makeMat(0x617548, { roughness: 0.84, doubleSided: true });
  if (name === 'pot') return makeMat(0x9a8d80, { roughness: 0.85 });
  if (name.startsWith('dressing_wardrobe')) return makeMat(p.woodDark, { roughness: 0.65 });
  if (name === 'dressing_floor') return makeMat(p.floor, { map: tex('floor'), roughness: 0.55 });
  if (name.startsWith('dressing_')) return makeMat(0x978875, { roughness: 0.8 });
  if (name.startsWith('col_') || name.startsWith('skirt_')) return makeMat(p.column, { roughness: 0.72 });
  return makeMat(p.wall, { map: tex('wall'), roughness: 0.78 });
}


// Grain and weave maps use world-space units so material scale stays coherent between views.
function surface(kind){
  const oak=kind==='oakLight',warm=kind==='herringboneWarm';
  if(oak||warm||kind==='herringboneWalnut'||kind==='grain'){
    return makeCanvas(768,768,(ctx,S)=>{
      const plank=(x,y,w,h,turn)=>{
        ctx.save();ctx.translate(x,y);if(turn)ctx.rotate(Math.PI/2);
        ctx.fillStyle=oak?'#cdaf8f':warm?'#ab754f':kind==='grain'?'#eee6dc':'#916346';ctx.fillRect(0,0,w,h);
        ctx.fillStyle=`rgba(48,18,4,${rnd()*.22})`;ctx.fillRect(0,0,w,h);
        for(let j=0;j<h*1.5;j++){
          const a=rnd()*h,b=rnd()*w;
          ctx.strokeStyle=rnd()<.52?'rgba(255,231,201,.17)':'rgba(54,27,11,.13)';
          ctx.lineWidth=.3+rnd()*.9;ctx.beginPath();ctx.moveTo(0,a);
          ctx.bezierCurveTo(b,a+Math.sin(a*.2)*3,w*.66,a-4*rnd(),w,a+.6);ctx.stroke();
        }
        if(kind!=='grain'){ctx.strokeStyle='rgba(42,23,12,.6)';ctx.lineWidth=.85;ctx.strokeRect(0,0,w,h)}
        ctx.restore();
      };
      if(kind==='grain')plank(0,0,S,S);
      else if(oak){for(let j=0;j<12;j++)for(let x=-1;x<2;x++)plank((x+(j%3)/3)*S,j*64,S,64)}
      else{
        // Interlocking parquet strips, four board-widths long.
        ctx.translate(S/2,S/2);ctx.rotate(Math.PI/4);const a=S/Math.sqrt(2)/16;
        for(let r=-36;r<36;r++)for(let k=-10;k<=10;k++){
          const x=r+k*8;
          if(Math.abs(x)>36)continue;
          plank((x-4)*a,-r*a,4*a,a,false);
          plank((x+1)*a,-r*a,4*a,a,true);
        }
      }
      speckle(ctx,S,9)
    });
  }
  if(kind==='weave'||kind==='plaster'){
    return makeCanvas(384,384,(ctx,s)=>{
      ctx.fillStyle='#f7f5f1';ctx.fillRect(0,0,s,s);
      if(kind==='weave'){
        for(let k=0;k<s;k+=3){
          ctx.fillStyle='rgba(64,48,34,.095)';ctx.fillRect(k,0,1,s);ctx.fillRect(0,k,s,1)
        }
      }
      speckle(ctx,s,kind==='weave'?36:9);
    },kind==='weave'?2.1:1.3,kind==='weave'?2.1:1.3);
  }
  return null;
}
function speckle(context,w,amount){
  const data=context.getImageData(0,0,w,w),d=data.data;
  for(let i=0;i<d.length;i+=4){const n=(rnd()-.5)*amount;d[i]+=n;d[i+1]+=n;d[i+2]+=n}
  context.putImageData(data,0,0);
}
function sizeOf(geo){
  geo.computeBoundingBox();
  const b=geo.boundingBox, c=b.getCenter(new V()),s=b.getSize(new V());
  return {b,c,s};
}
// Average seam normals on the rounded portions, including duplicated OBJ face vertices.
function soften(g){
  const p=g.attributes.position, n=g.attributes.normal, lookup=new Map(),tmp=new V(),bins=[];
  for(let i=0;i<p.count;i++){
    const id=[p.getX(i),p.getY(i),p.getZ(i)].map(a=>Math.round(a*100000)).join('|');
    if(!lookup.has(id))lookup.set(id,new V());
    bins[i]=lookup.get(id).add(tmp.fromBufferAttribute(n,i));
  }
  for(const v of lookup.values())v.normalize();
  bins.forEach((v,i)=>n.setXYZ(i,v.x,v.y,v.z));
  n.needsUpdate=true;
}
// Give bedding a rounded profile with a light crown and small fabric folds.
function cushion(name,dim){
  const {s,c}=dim,half=s.clone().multiplyScalar(.5);
  const puff=/pillow|cushion/.test(name)&&!name.includes('bench'), cloth=/duvet|runner/.test(name), head=name==='bed_headboard';
  const r=Math.min(Math.min(...s.toArray())*.475,puff?.135:cloth?.103:head?.082:.055);
  const lim=half.clone().addScalar(-r),v=new V(),q=new V(),neg=lim.clone().negate();
  const g=new Box(s.x,s.y,s.z,cloth?24:10,head?17:9,cloth?48:22),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i);
    const x=v.x/half.x,y=v.y/half.y,z=v.z/half.z;
    q.copy(v).clamp(neg,lim);v.sub(q).normalize().multiplyScalar(r).add(q);
    if(puff){
      v.y*=1-.24*(x*x+z*z)/2;
      v.x+=.013*Math.cos(z*5.3)*y*y-.021*y;
      v.y+=.003*Math.sin(z*13+x*9);
      const lift=({pillow_back:.24,pillow_front:.16,cushion:.145})[name]||0;
      if(lift){
        v.y+=lift*(y+1)*.5*(1-.18*z*z);
        v.x+=.037*y;
      }
    }else if(cloth){
      const ripple=.75*Math.sin(27*z+2*x)+.37*Math.sin(44*z-1.6*x)+.64*Math.sin(8*z+3*x);
      v.y+=.0058*ripple+.006*Math.sin(10*x+z*1.3)+.005*Math.cos(13*z+3.5*x);
      v.y-=.014*Math.pow(Math.abs(z),5)*Math.max(0,y);
      v.z+=.01*Math.sin(11*x+2*y)*z*z;
      v.z+=.008*Math.sin(14*x+1.5*y)*z*z;
      v.x+=.006*ripple*x*x;
      if(name==='bed_runner'){
        v.y+=.016+.003*Math.sin(x*20+z*3);
        v.z*=1.016;
      }
    }else if(head){
      v.y-=Math.max(0,y)*.095*(1-Math.cos(z*2));
      v.x+=.018*Math.cos(z*2.4)*Math.max(y,0);
    }
    p.setXYZ(i,v.x+c.x,v.y+c.y,v.z+c.z)
  }
  return g.toNonIndexed();
}
// Preserve the curved or rotated footprint of each seat, rounding only its upper and lower edges.
function curvedSeat(name,dim,original){
  const {s,c,b}=dim, p=original.attributes.position;
  const byPoint=new Map();
  for(let i=0;i<p.count;i++){
    if(Math.abs(p.getY(i)-b.min.y)>.0001)continue;
    const x=p.getX(i),z=p.getZ(i);
    byPoint.set(x+','+z,new THREE.Vector2(x,-z))
  }
  if(byPoint.size<6)return cushion(name,dim);
  const points=[...byPoint.values()].sort((a,b)=>Math.atan2(a.y+c.z,a.x-c.x)-Math.atan2(b.y+c.z,b.x-c.x));
  const bevel=Math.min(.067,s.y*.31,s.x*.27,s.z*.27);
  const geo=new THREE.ExtrudeGeometry(new THREE.Shape(points),{steps:1,depth:s.y-2*bevel,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:6,curveSegments:6});
  geo.rotateX(-Math.PI/2);
  const fit=sizeOf(geo);geo.translate(-fit.c.x,-fit.c.y,-fit.c.z);
  geo.scale(s.x/fit.s.x,s.y/fit.s.y,s.z/fit.s.z);
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i)/s.x,y=pos.getY(i)/s.y,z=pos.getZ(i)/s.z;
    if(name==='sofa_back')pos.setY(i,pos.getY(i)-Math.pow(x*2,4)*.048*Math.max(0,2*y));
    if(/_seat/.test(name))pos.setY(i,pos.getY(i)+.011*Math.max(0,1-4*x*x)*Math.max(0,1-4*z*z));
  }
  geo.translate(c.x,c.y,c.z);return geo;
}
// Eye, look-at target (inches), then vertical and minimum horizontal field of view.
const views=[
  [40,57,12,116,46,245,56,73],
  [23,57,175.4,174,42,175.4,57,71],
  [46,58,297,95,44,13,57,73],
  [140,58,126,4,45,170,55,63],
  [46,52,191,107,33,279,57,69]
];
function tour(host,initial,setMagnification=()=>{}){
  const narrow=()=>host.offsetWidth<740||matchMedia('(pointer:coarse)').matches;
  const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'default',alpha:false});
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=renderer.extensions.has('EXT_color_buffer_float')?THREE.VSMShadowMap:THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  const canvas=renderer.domElement;canvas.tabIndex=0;canvas.setAttribute('aria-label','Bedroom interior, interactive panorama');host.appendChild(canvas);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(58,1,.025,80);
  const model=new THREE.OBJLoader().parse(window.BedroomModel);
  const pm=new THREE.PMREMGenerator(renderer),env=new THREE.RoomEnvironment();
  const envTarget=pm.fromScene(env,.035);
  scene.environment=envTarget.texture;scene.environmentIntensity=.285;
  pm.dispose();env.dispose();
  scene.add(model);
  const vmat=(col,r=.62,metalness=0)=>new Standard({color:col,roughness:r,metalness});
  const accent=vmat(0xb59665,.32,.67),white=new Basic({color:0xffedce,toneMapped:false});
  const trim=vmat(0x6a5038,.45,.28);
  const mesh=(parent,geo,mat,x=0,y=0,z=0)=>{
    const a=new Mesh(geo,mat);a.position.set(x,y,z);parent.add(a);a.receiveShadow=!mat.isMeshBasicMaterial;return a;
  };
  const box=(parent,mat,x,y,z,w,h,d)=>mesh(parent,new Box(w,h,d),mat,x,y,z);
  const cyl=(parent,mat,x,y,z,rt,rb,h)=>mesh(parent,new Cylinder(rt,rb,h,32),mat,x,y,z);
  const ring=(parent,mat,x,y,z,r,t)=>{const a=mesh(parent,new THREE.TorusGeometry(r,t,8,52),mat,x,y,z);a.rotation.x=Math.PI/2;return a};
  const horizon=makeCanvas(2048,1024,(ctx,w,h)=>{
    const grad=ctx.createLinearGradient(0,0,0,h);
    for(const [pt,col] of [[0,'#719ec9'],[.4,'#b7d4ed'],[.5,'#f3f1eb'],[.64,'#d2d6cb'],[1,'#8e9c8a']])grad.addColorStop(pt,col);
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    // A hazy, distant skyline at the horizon.
    for(let row=0;row<4;row++){
      ctx.fillStyle=['#d9dddb','#c8d1d2','#bdc8c9','#b0bcbc'][row];
      for(let x=0;x<w;){
        const width=4+rnd()*13,y=h*.512+row*9-rnd()*32;
        ctx.fillRect(x,y,width,74);
        ctx.fillRect(x+width*.14,y-1,width*.74,1);
        ctx.save();ctx.fillStyle='#ffffff46';
        for(let j=1;j<width-1;j+=2.4)for(let k=2;k<27;k+=3)ctx.fillRect(x+j,y+k,1.3,1.6);
        ctx.restore();x+=width;
      }
    }
  });
  mesh(scene,new THREE.SphereGeometry(34,32,18),new Basic({map:horizon,side:THREE.BackSide,depthWrite:false,toneMapped:false}),W/2,1.55,-L/2);
  const hemi=new THREE.HemisphereLight(0xfff6e9,0xd0bba9,.83);
  const sun=new THREE.DirectionalLight(0xffefda,1.55);
  sun.position.set(.45,4.1,-10.9);sun.target.position.set(2.7,.25,-4.5);
  sun.castShadow=true;sun.shadow.mapSize.setScalar(narrow()?1024:2048);
  Object.assign(sun.shadow.camera,{left:-4.8,right:4.8,top:4.8,bottom:-4.8,near:.5,far:17});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00019;sun.shadow.normalBias=.012;sun.shadow.radius=6;sun.shadow.blurSamples=narrow()?5:8;
  scene.add(hemi,sun,sun.target);
  const light=(x,y,z,power,reach,col=0xffd19c)=>{
    const lamp=new THREE.PointLight(col,power,reach,1.65);lamp.position.set(x,y,z);scene.add(lamp);return lamp;
  };
  light(108*IN,2.56,-175.4*IN,2.7,5.4);
  light(2.55,2.49,-1.9,1.7,5.4);
  light(2.43,2.1,-7.4,3.4,5.8,0xfff9ec);
  for(const z of [226.3,124.5])light(164*IN,1.04,-z*IN,.48,1.8);
  const strip=new Basic({color:0xffdcaa,toneMapped:false});
  const ceilingTrim=vmat(0xefe7d7,.85);
  for(const x of [.265,W-.265]){
    box(scene,strip,x,H-.054,-L/2,.021,.012,L-.55);
    box(scene,ceilingTrim,x,H-.035,-L/2,.044,.032,L-.55)
  }
  for(const z of [-.28,-L+.28]){
    box(scene,strip,W/2,H-.054,z,W-.53,.012,.021);
    box(scene,ceilingTrim,W/2,H-.035,z,W-.53,.032,.044)
  }
  const contact=makeCanvas(128,128,(ctx,w,h)=>{
    const g=ctx.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.42,'#ffffffba');g.addColorStop(.8,'#ffffff24');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  });
  const all=[];
  // Ambient contact at the actual boundaries of the furniture, walls and door jambs.
  const floorAO=makeCanvas(720,1276,(ctx,w,h)=>{
    const scale=w/W;
    ctx.fillStyle='rgba(0,0,0,0)';
    model.traverse(m=>{
      if(!m.isMesh||!/^(bed_base|bench_base|sofa_seat|top_chair_seat|bot_[lr]_seat|ns_._body|coffee_tbl_base|bot_tbl_base|tv_console_body|stor_top)$/.test(m.name))return;
      const {b,s}=sizeOf(m.geometry);
      ctx.save();ctx.shadowColor='#321808';ctx.shadowBlur=30;ctx.fillStyle='#241809cd';
      ctx.beginPath();ctx.roundRect(b.min.x*scale,(b.min.z+L)*scale,s.x*scale,s.z*scale,Math.min(s.x*scale/3,16));ctx.fill();ctx.restore();
    });
    [0,1,2,3].forEach(i=>{
      ctx.save();ctx.translate(i===1||i===2?w:0,i>1?h:0);ctx.rotate(Math.PI/2*i);
      const grad=ctx.createLinearGradient(0,0,0,60);
      grad.addColorStop(0,'#281606b2');grad.addColorStop(1,'#28160600');ctx.fillStyle=grad;ctx.fillRect(0,0,Math.max(w,h),60);ctx.restore();
    })
  });
  const aoFloor=mesh(scene,new Plane(W,L),new Basic({map:floorAO,depthWrite:false,transparent:true,opacity:.8}),W/2,.022,-L/2);
  aoFloor.rotation.x=-Math.PI/2;
  // Model the curtain folds without moving the rails or changing their footprint.
  function drape(name,dim){
    const {s,c}=dim,side=!name.startsWith('curtain_top');
    const w=side?s.z:s.x,d=side?s.x:s.z;
    const g=new Plane(w,s.y,84,12),p=g.attributes.position;
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),y=p.getY(j);
      const phase=tau*7*(x/w+.5)+.19*Math.cos(y*2+x*3.7);
      p.setXYZ(j,x,y,d*(.38*Math.cos(phase)+.06*Math.sin(phase*2)));
    }
    if(side)g.rotateY(Math.PI*.5);
    return g.translate(c.x,c.y,c.z).toNonIndexed();
  }
  model.traverse(m=>{
    if(!m.isMesh)return;
    const name=m.name,dim=sizeOf(m.geometry),{s,c}=dim;
    const furniture=/^(bed_|pillow_|cushion|bench_|sofa_|top_chair_|bot_[lr]_)/.test(name);
    const upholstered=furniture&&!/leg|plinth|bench_base/.test(name);
    if(upholstered||name==='bench_base'){
      const old=m.geometry;
      m.geometry=/sofa_|top_chair_|bot_[lr]_/.test(name)?curvedSeat(name,dim,old):cushion(name,dim);
      old.dispose();
    }
    if(name.startsWith('foliage_')){
      const points=[],colors=[],p=new V(),rng=(a,b)=>a+(b-a)*rnd();
      const leaves=26;
      for(let j=0;j<leaves;j++){
        const a=j*2.39996,rr=rng(.28,.49),rise=rng(.35,.95);
        const tone=rng(.65,1.32);
        const leaf=(u,side)=>{
          const spread=Math.sin(Math.PI*u)*side*.079;
          const r=rr*Math.pow(u,1.17);
          const y=clamp(u*rise+.4*Math.sin(u*2.6)-.05*Math.abs(side)*Math.sin(Math.PI*u),0,1);
          p.set(c.x+s.x*(Math.cos(a)*r+Math.sin(a)*spread),dim.b.min.y+s.y*y,c.z+s.z*(Math.sin(a)*r-Math.cos(a)*spread));
          points.push(p.x,p.y,p.z);colors.push(tone*.86,tone,tone*.79);
        };
        for(let k=0;k<7;k++)for(let l=-1;l<1;l++){
          for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])leaf((k+u)/7,l+v)
        }
      }
      m.geometry.dispose();m.geometry=new THREE.BufferGeometry();
      m.geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
      m.geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    }
    if(name.startsWith('curtain_')){
      const old=m.geometry;m.geometry=drape(name,dim);old.dispose();
    }
    generateGeometryUVs(m,name);
    if(upholstered||/stem|lamp|ns_|tbl|pot|leg|curtain_/.test(name))soften(m.geometry);
    if(furniture||/ns_._body|stor_body|curtain_|console_body|pillow|cushion/.test(name)){
      const p=m.geometry.attributes.position,col=[];
      for(let j=0;j<p.count;j++){
        const y=clamp((p.getY(j)-dim.b.min.y)/s.y,0,1);
        let tone=.43+.57*Math.pow(y,.60);
        if(/^(bed_duvet|bed_runner)$/.test(name)){
          const px=p.getX(j),pz=p.getZ(j);
          const relief=.038*Math.cos(22*px+8*pz)+.017*Math.sin(41*pz-7*px);
          tone*=.94+relief;
        }
        if(name.startsWith('curtain_')){
          const phase=name.startsWith('curtain_top')?(p.getZ(j)-c.z)/s.z:(p.getX(j)-c.x)/s.x;
          tone=.86+phase*.27;
        }
        col.push(tone,tone*.996,tone*.988)
      }
      m.geometry.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    }
    if( /^(bed_base|bench_base|sofa_seat|top_chair_seat|bot_[lr]_seat|ns_._body|coffee_tbl_top|bot_tbl_top|tv_console_body|stor_top)$/.test(name) ){
      const ao=mesh(scene,new Plane(s.x*1.96+.36,s.z*1.96+.36),new Basic({color:0x230e02,transparent:true,opacity:.70,map:contact,depthWrite:false}),c.x,.023,c.z);
      ao.rotation.x=-Math.PI/2;
    }
    if(/lamp_shade/.test(name)){
      ring(scene,accent,c.x,dim.b.min.y+.005,c.z,s.x/2-.004,.005);
      
    }
    if(/^ns_._body$/.test(name)){
      for(let k=0;k<26;k++){const a=k/26*tau;const slat=cyl(scene,trim,c.x+Math.cos(a)*s.x*.492,c.y,c.z+Math.sin(a)*s.z*.492,.004,.004,s.y-.004);slat.name='reed'}
      ring(scene,accent,c.x,dim.b.min.y,c.z,s.x/2,.006)
    }
    if(/^stor_body/.test(name)){
      for(let j=1;j<Math.round(s.x/.48);j++)box(scene,trim,dim.b.min.x+j*s.x/Math.round(s.x/.48),c.y,dim.b.min.z-.002,.004,s.y,.005);
      box(scene,accent,c.x,c.y+.15,dim.b.min.z-.012,.19,.009,.014)
    }
    if(name==='tv_console_body'){
      for(let k=1;k<4;k++)box(scene,trim,dim.b.max.x+.001,c.y,dim.b.min.z+s.z*k/4,.003,s.y,.004);
      box(scene,trim,c.x,dim.b.max.y-.009,c.z,s.x+.006,.022,s.z+.008);
    }
    if(name==='tv_panel')box(scene,new Standard({color:0x0d0f13,metalness:.3,roughness:.21}),dim.b.max.x+.001,c.y,c.z,.004,s.y-.031,s.z-.031);
    m.castShadow=furniture||/ns_|tbl_|curtain_|lamp_|stor_|console|mull|col_|rail|foliage/.test(name);
    m.receiveShadow=!/glass|ceiling|sky/.test(name);
    m.material.dispose();all.push(m);
  });

  const featureGroups=[];
  const makeGroup=()=>{const g=new Group();scene.add(g);featureGroups.push(g);return g};
  const extras=Array.from({length:5},makeGroup);
  // The four inset graphics are sampled from the actual concept renders, never from reference boards.
  const artwork=(i,z,y,w,h,uv,frame)=>{
    const group=extras[i],surface=new Plane(w,h);
    const coord=surface.attributes.uv, [tl,tr,bl,br]=uv;
    for(let v=0;v<4;v++)coord.setXY(v,uv[v][0],1-uv[v][1]);
    const tex=new THREE.TextureLoader().load(window.BedroomSamples[i],()=>requestDraw());
    tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
    const mat=new Standard({map:tex,color:0xffffff,roughness:.78});
    if(i===3){mat.bumpMap=tex;mat.bumpScale=.022}
    const item=mesh(group,surface,mat,W-.032,y,-z);
    item.rotation.y=-Math.PI/2;
    if(frame)box(group,frame,W-.015,y,-z,.028,h+.035,w+.035);
  };
  const dark=vmat(0x242326),bronze=vmat(0xa8693c,.3,.68);
  artwork(0,268*IN,1.62,.56,1.47,[[.1,.08],[.84,.035],[.1,.94],[.84,.96]],dark);
  artwork(1,175.4*IN,1.97,2.81,2.02,[[.017,.46],[.976,.017],[.017,.997],[.976,.99]],accent);
  artwork(3,175.4*IN,1.68,2.42,2.53,[[.028,.306],[.95,.036],[.028,.92],[.95,.96]],bronze);
  artwork(4,175.4*IN,2.03,.89,.94,[[.05,.25],[.966,.04],[.05,.97],[.966,.945]],accent);
  for(const z of [124.5,226.3]){
    for(const off of [-.056,.056]){
      const y=1.57+off*2;
      cyl(extras[1],accent,4.23,(H+y)/2,-z*IN+off,.004,.004,H-y);
      cyl(extras[1],white,4.23,y,-z*IN+off,.017,.017,.34)
    }
  }
  const inset=vmat(0xd4bfa6,.86),blackIn=vmat(0x292829);
  for(let i of [0,2]){
    const g=extras[i],finish=i===0?blackIn:inset;
    box(g,finish,W-.01,1.5,-175.4*IN,.018,2.89,2.82);
    for(let off of [-1,1])box(g,accent,W-.021,1.5,-175.4*IN+off*1.405,.02,2.9,.013);
    if(!i){
      for(let j=-8;j<=8;j++)box(g,dark,W-.026,1.56,-175.4*IN+j*.148,.022,2.52,.13);
    }
  }
  for(const off of [-1.23,1.23])box(extras[3],strip,W-.038,1.68,-175.4*IN+off,.009,2.54,.01);
  // Chandelier bodies stay within 0.75 m diameter and 0.64 m of the ceiling.
  const teal=vmat(0x1c6f74,.23,.42),wine=vmat(0x77242a,.22,.44);
  for(const [i,parent] of extras.entries()){
    const g=new Group();parent.add(g);g.position.set(108*IN,H,-175.4*IN);
    const finish=[dark,wine,accent,bronze,teal][i];
    cyl(g,finish,0,-.016,0,.075,.075,.032);
    cyl(g,accent,0,-.167,0,.007,.007,.33);
    if(i===1){
      cyl(g,wine,0,-.31,0,.287,.287,.12);
      cyl(g,wine,0,-.42,0,.201,.201,.116);
      cyl(g,white,0,-.48,0,.184,.184,.007);
      ring(g,accent,0,-.48,0,.198,.006);
    }else if(i===3){
      cyl(g,white,0,-.375,0,.236,.228,.08);
      ring(g,bronze,0,-.28,0,.225,.008);
      ring(g,bronze,0,-.47,0,.278,.009);
      for(let k=0;k<30;k++){
        const a=k*tau/30, slat=box(g,bronze,Math.cos(a)*.285,-.371,Math.sin(a)*.285,.108,.19,.007);
        slat.rotation.y=-a+.32;slat.rotation.z=-.19;
      }
      for(let k=0;k<3;k++){
        const a=k*tau/3;
        cyl(g,bronze,Math.cos(a)*.19,-.14,Math.sin(a)*.19,.003,.003,.28)
      }
    }else{
      ring(g,finish,0,-.397,0,.252,.014);
      const count=i===2?4:7;
      for(let k=0;k<count;k++){
        const angle=k*tau/count,x=Math.cos(angle),z=Math.sin(angle);
        const brace=cyl(g,finish,x*.125,-.30,z*.125,.005,.005,.314);
        brace.quaternion.setFromUnitVectors(new V(0,1,0),new V(x*.25,-.196,z*.25).normalize());
        cyl(g,accent,x*.252,-.394,z*.252,.028,.028,.025);
        cyl(g,i===0?dark:white,x*.252,-.335,z*.252,i===4?.014:.041,i===4?.017:.064,.11);
        if(i!==2){
          const drop=mesh(g,new THREE.OctahedronGeometry(.024),i===0?white:teal,x*.25,-.445,z*.25);
          drop.scale.y=1.8;
        }
      }
      if(i===4){
        for(let k=0;k<24;k++){
          const angle=k*tau/24, x=Math.cos(angle),z=Math.sin(angle);
          const strand=cyl(g,teal,x*.135,-.206,z*.135,.007,.009,.424);
          strand.quaternion.setFromUnitVectors(new V(0,1,0),new V(.226*x,-.36,.226*z).normalize());
        }
        mesh(g,new THREE.SphereGeometry(.235,24,12,0,tau,Math.PI/2,Math.PI/2),teal,0,-.399,0).scale.y=.65;
      }
    }
  }
  // Cushions, folds and fabric piping.
  const piped=[],loose=[];
  for(const m of all){
    const {c,s,b}=sizeOf(m.geometry), name=m.name;
    if(/^(bench_cushion|bed_mattress|bot_[lr]_seat|sofa_seat|bed_base)$/.test(name)){
      const a=s.x*.5-.01,bz=s.z*.5-.01,r=Math.min(.072,a*.7,bz*.7);
      const pts=[];
      if(name==='sofa_seat'){
        const geom=m.geometry.attributes.position;
        for(let j=0;j<48;j++){
          const ang=tau*j/48;let score=-Infinity,q;
          for(let k=0;k<geom.count;k++){
            const x=geom.getX(k)-c.x,z=geom.getZ(k)-c.z;
            const projection=x*Math.cos(ang)+z*Math.sin(ang);
            if(projection>score){score=projection;q=new V(x,0,z)}
          }
          if(!pts.length||q.distanceTo(pts.at(-1))>.012)pts.push(q);
        }
      }else{
        for(let j=0;j<4;j++)for(let k=0;k<=5;k++){
          const a0=(j+k/5)*Math.PI/2;
          pts.push(new V((j===0||j===3?1:-1)*(a-r)+Math.cos(a0)*r,0,(j<=1?1:-1)*(bz-r)+Math.sin(a0)*r));
        }
      }
      const seam=mesh(scene,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),90,.0038,5,true),vmat(0xffffff),c.x,c.y+s.y*.13,c.z);
      piped.push([seam,m]);
    }
    if(name==='sofa_back'){
      for(let j=0;j<3;j++){
        const loc=new V(c.x+(j-1)*.48,.642,c.z+.22);
        const geo=cushion('pillow',{s:new V(.4,.386,.152),c:new V()});
        const pillow=mesh(scene,geo,vmat(0xffffff),loc.x,loc.y,loc.z);pillow.rotation.x=-.23;pillow.rotation.z=(j-1)*-.16;
        pillow.castShadow=true;loose.push(pillow)
      }
    }
  }
  // Indirect cove light and soft pools on the wall by the bed. These are inexpensive
  // light falloff maps, independent of the resolution of the real-time shadow map.
  const glowMap=makeCanvas(384,640,(ctx,w,h)=>{
    const mid=ctx.createLinearGradient(0,0,0,h);
    for(const [stop,col] of [[0,'#e8ae6510'],[.1,'#f4ad5700'],[.9,'#f4ad5700'],[1,'#e8ae6510']])mid.addColorStop(stop,col);
    ctx.fillStyle=mid;ctx.fillRect(0,0,w,h);
    for(let edge=0;edge<4;edge++){
      const width=edge%2?h:w, a=edge%2?20:21;
      ctx.save();
      ctx.translate(edge===1||edge===2?w:0,edge>=2?h:0);
      ctx.rotate(edge*Math.PI/2);
      const grad=ctx.createLinearGradient(0,0,0,64);
      grad.addColorStop(0,'#edaa4e09');grad.addColorStop(.29,'#f9bb6a38');
      grad.addColorStop(.37,'#ffcc8060');grad.addColorStop(.53,'#ffd5a32a');
      grad.addColorStop(1,'#fad39300');ctx.fillStyle=grad;ctx.fillRect(a,0,width-2*a,64);
      ctx.restore()
    }
  });
  const lightMat=(map,opacity)=>new Basic({map,color:0xffffff,transparent:true,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending,opacity});
  mesh(scene,new Plane(W,L),lightMat(glowMap,.66),W/2,H-.002,-L/2).rotation.x=Math.PI/2;
  const wash=makeCanvas(160,256,(ctx,w,h)=>{
    const grad=ctx.createRadialGradient(80,128,0,80,128,79);
    for(const [u,c] of [[0,'#ffce86aa'],[.26,'#ffbe7074'],[.71,'#ffb85b1b'],[1,'#ffbe6800']])grad.addColorStop(u,c);
    ctx.translate(80,128);ctx.scale(1,1.65);ctx.translate(-80,-128);
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
  });
  const lampWash=lightMat(wash,.49);
  for(const z of [124.5,226.3]){
    const proxy=mesh(scene,new Plane(1.12,1.85),lampWash,W-.041,1.015,-z*IN);
    proxy.rotation.y=-Math.PI/2;
  }

  // The TV keeps the original face and housing. A subdued glazing gradient gives it depth.
  const screenGloss=makeCanvas(512,256,(ctx,w,h)=>{
    const g=ctx.createLinearGradient(0,0,w,h*.62);
    for(const [p,c] of [[0,'#262629'],[.16,'#1a1a1d'],[.43,'#0d0e10'],[.65,'#111215'],[.98,'#242328']])g.addColorStop(p,c);
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#e3edff09';ctx.beginPath();ctx.moveTo(.59*w,0);ctx.lineTo(w,0);ctx.lineTo(w,.58*h);ctx.fill();
  });
  const glassSurface=new Basic({map:screenGloss,toneMapped:false});
  const screen=all.find(m=>m.name==='tv_panel');
  if(screen){
    const {s,c,b}=sizeOf(screen.geometry);
    mesh(scene,new Plane(s.z-.038,s.y-.038),glassSurface,b.max.x+.005,c.y,c.z).rotation.y=Math.PI/2;
  }

  // Tailoring on the soft furnishings follows each original mesh.
  const head=all.find(m=>m.name==='bed_headboard');
  if(head){
    const {b,s,c}=sizeOf(head.geometry);
    const piping=vmat(0xc6ada0,.9);
    const pts=[];
    for(let j=0;j<=42;j++){
      const k=(j/42-.5)*1.87;
      const y=b.max.y-.026-.093*(1-Math.cos(k*2));
      pts.push(new V(b.min.x+.016+.018*Math.cos(k*2.4),y,c.z+k*s.z*.5));
    }
    const bead=mesh(scene,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),42,.0065,5,false),piping);
    piped.push([bead,head]);
  }
  // The reveal between the drawers and their rounded countertop has a metal lip.
  for(const piece of all){
    if(!/^ns_._top$/.test(piece.name))continue;
    const {c,s,b}=sizeOf(piece.geometry);
    ring(scene,accent,c.x,b.min.y-.003,c.z,s.x*.49,.0055);
  }

  // Collapse repeated fittings into a single instanced draw for each material and shape.
  // Keep the transforms local to their theme parent so no switch rebuilds the scene.
  function batchFittings(parent){
    const groups=new Map();
    for(const item of parent.children){
      if(!item.isMesh||item.material.map||item.material.transparent||item.castShadow||item===model)continue;
      const geo=item.geometry;
      if(!['CylinderGeometry','BoxGeometry','OctahedronGeometry'].includes(geo.type))continue;
      const key=item.material.uuid+geo.type+JSON.stringify(geo.parameters);
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(item);
    }
    for(const group of groups.values()){
      if(group.length<3)continue;
      const first=group[0],batch=new THREE.InstancedMesh(first.geometry,first.material,group.length);
      group.forEach((item,i)=>{
        item.updateMatrix();batch.setMatrixAt(i,item.matrix);parent.remove(item);
        if(item.geometry!==first.geometry)item.geometry.dispose();
      });
      batch.receiveShadow=first.receiveShadow;
      batch.instanceMatrix.needsUpdate=true;
      parent.add(batch);
    }
  }
  batchFittings(scene);
  for(const group of extras){batchFittings(group);for(const child of group.children)if(child.isGroup)batchFittings(child)}


  const fabric=getProcTexture('weave'),grain=getProcTexture('grain'),plaster=getProcTexture('plaster');
  function setTheme(index){
    const config=THEMES['t'+(index+1)];
    for(const m of all){
      const n=m.name;
      if(m.userData.updated)m.material.dispose();
      m.userData.updated=true;
      const mat=m.material=getMeshMaterial(n,config);
      mat.vertexColors=!!m.geometry.attributes.color;
      if(n==='floor_main')mat.color.multiplyScalar(.72);
      if(n==='bed_duvet')mat.color.multiplyScalar(.91);
      if(n==='bed_runner')mat.color.multiplyScalar(.86);
      if(n==='ceiling_main'&&index===3)mat.color.setHex(0x91806a);
      if(n==='bed_headboard'||n==='bot_l_back'||n==='bot_r_back')mat.roughness=.96;
      const upholstered=/^(bed_|pillow|cushion|sofa_(seat|back)|bench_cushion|bot_[rl]_(seat|arm|back)|top_chair_(seat|back)|curtain|rug)/.test(n);
      if(upholstered){
        if(!mat.map)mat.map=fabric;
        mat.bumpMap=fabric;mat.bumpScale=.012;mat.roughness=.93;
      }else if(/^(floor_main|dressing_floor|.*door_leaf|stor_body|tv_console_body|ns_._body|bench_base|.*wardrobe)/.test(n)){
        mat.bumpMap=grain;mat.bumpScale=.012;
        if(!mat.map)mat.map=grain;
        if(n==='floor_main'||n==='dressing_floor')mat.roughness=.52;
      }else if(n.includes('wall')||n.includes('ceiling')){
        if(!mat.map)mat.map=plaster;
        mat.bumpMap=plaster;mat.bumpScale=.006;
      }
      if(n.includes('glass'))mat.opacity=.065;
      if(n.includes('lamp_shade'))mat.emissiveIntensity=.64;
    }
    piped.forEach(([s,m])=>s.material.color.copy(m.material.color).multiplyScalar(.7));
    loose.forEach((p,j)=>{p.material.color.setHex(j===1?config.palette.pillow:config.palette.cushion);p.material.map=fabric});
    trim.color.setHex(config.palette.woodDark);
    ceilingTrim.color.setHex(config.palette.ceiling);
    extras.forEach((g,j)=>g.visible=j===index);
    renderer.toneMappingExposure=[1.04,1.12,1.01,1.04,1.0][index];
    renderer.shadowMap.needsUpdate=true;
    requestDraw();
  }

  // Constrain the eye to the interior. Lens adjustments never translate the eye.
  const boundsLo=new V(.25,1.23,-L+.27),boundsHi=new V(W-.25,1.82,-.23);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const abort=new AbortController(), on=(el,event,fn,opts={})=>el.addEventListener(event,fn,{...opts,signal:abort.signal});
  let yaw=0,pitch=0,lens=1,frame=0,transition,disposed=false,viewIndex=0;
  let vx=0,vy=0,lastTime=0,lastRender=0,targetQuality=1,stillQuality=1;
  let tap=null,first=null,dragTime=0,needsResize=false,zoomGoal=1;
  const pointers=new Map();
  function requestDraw(){
    if(!disposed&&!frame)frame=requestAnimationFrame(draw);
  }
  const eye=()=>({pos:camera.position.clone(),yaw,pitch,lens});
  function move(end,duration){
    vx=vy=0;zoomGoal=end.lens;
    transition={start:eye(),end,ms:reduced?0:duration,at:performance.now()};
    requestDraw();
  }
  function preset(i,immediate=false){
    if(!views[i])return;
    viewIndex=i;
    const [x,y,z,tx,ty,tz]=views[i];
    const pos=new V(x*IN,y*IN,-z*IN).clamp(boundsLo,boundsHi);
    const turn=Math.atan2(x-tx,tz-z)-yaw;
    move({pos,yaw:yaw+Math.atan2(Math.sin(turn),Math.cos(turn)),pitch:Math.atan2(ty-y,Math.hypot(x-tx,tz-z)),lens:1},immediate?0:680);
  }
  function halfField(magnification){
    // Keep the furnishings in frame in portrait, and limit peripheral stretch on wide displays.
    const a=camera.aspect, [,,,,,,vf,hf]=views[viewIndex];
    const base=Math.max(Math.tan(vf*Math.PI/360),Math.tan(hf*Math.PI/360)/a);
    return Math.min(base/magnification,1.24,1.43/a);
  }
  function sizeBuffer(q){
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
    const px=Math.round(w*q),py=Math.round(h*q);
    if(canvas.width!==px||canvas.height!==py)renderer.setSize(px,py,false);
    camera.aspect=w/h;
  }
  function resize(){
    const pixels=Math.max(1,host.clientWidth*host.clientHeight);
    stillQuality=Math.min(Math.max(devicePixelRatio||1,host.clientWidth<640?1.5:1),narrow()?2.4:1.7,Math.sqrt((narrow()?1340000:2400000)/pixels));
    targetQuality=Math.min(stillQuality,Math.sqrt((narrow()?460000:1120000)/pixels));
    needsResize=true;requestDraw();
  }
  function draw(t){
    frame=0;
    if(disposed||document.hidden)return;
    const dt=Math.min(36,Math.max(1,t-lastTime));lastTime=t;
    if(transition){
      const {start,end,at,ms}=transition,a=ms?clamp((t-at)/ms,0,1):1,k=a*a*(3-2*a);
      camera.position.lerpVectors(start.pos,end.pos,k);
      yaw=start.yaw+k*(end.yaw-start.yaw);
      pitch=start.pitch+k*(end.pitch-start.pitch);
      lens=start.lens+k*(end.lens-start.lens);
      if(a<1)requestDraw();else transition=null;
    }else if(!pointers.size&&(Math.abs(vx)+Math.abs(vy)>.000075)){
      yaw+=vx*dt;pitch=clamp(pitch+vy*dt,-1.15,1.15);
      vx*=Math.exp(-dt/88);vy*=Math.exp(-dt/88);
      requestDraw();
    }
    const moving=transition||pointers.size||frame;
    const q=moving?targetQuality:stillQuality;
    if(needsResize||q!==lastRender){
      sizeBuffer(q);needsResize=false;lastRender=q;
    }
    camera.position.clamp(boundsLo,boundsHi);
    camera.rotation.set(pitch,yaw,0,'YXZ');
    camera.fov=2*Math.atan(halfField(lens))*180/Math.PI;
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    setMagnification(lens);
  }
  function focusLens(value,x,y,animate){
    const next=clamp(value,.8,3);
    const end=eye();
    end.lens=next;
    if(x!=null){
      const b=canvas.getBoundingClientRect(),u=((x-b.left)*2-b.width)/b.height,v=1-(y-b.top)*2/b.height;
      const tan=halfField(lens),newTan=halfField(next);
      end.yaw-=Math.atan(u*tan)-Math.atan(u*newTan);
      end.pitch=clamp(pitch+Math.atan(v*tan)-Math.atan(v*newTan),-1.15,1.15);
    }
    if(animate)move(end,230);
    else {lens=zoomGoal=next;yaw=end.yaw;pitch=end.pitch;requestDraw()}
  }
  function zoom(sign){
    if(transition&&transition.end.pos.distanceTo(camera.position)>.0001)zoomGoal=lens;
    focusLens(sign===0?1:zoomGoal*Math.pow(1.22,sign),null,null,true);
  }
  const pair=()=>{
    const [a,b]=[...pointers.values()];
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(2,Math.hypot(a.x-b.x,a.y-b.y))};
  };
  on(canvas,'pointerdown',e=>{
    if(e.button!==0||disposed||pointers.size>1)return;
    transition=null;zoomGoal=lens;vx=vy=0;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);
    dragTime=e.timeStamp;
    first=pointers.size===1?{x:e.clientX,y:e.clientY,t:e.timeStamp}:null;
    if(!first)tap=null;
  });
  on(canvas,'pointermove',e=>{
    const prev=pointers.get(e.pointerId);if(!prev)return;
    const start=pointers.size===2?pair():prev;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const end=pointers.size===2?pair():pointers.get(e.pointerId);
    if(first&&Math.hypot(first.x-e.clientX,first.y-e.clientY)>8)first=null;
    const scale=2*Math.atan(halfField(lens))/Math.max(1,canvas.clientHeight);
    const dx=(end.x-start.x)*scale,dy=(end.y-start.y)*scale;
    yaw+=dx;pitch=clamp(pitch+dy,-1.15,1.15);
    if(pointers.size===2){
      focusLens(lens*end.d/start.d,start.x,start.y,false);
      vx=vy=0;
    }else if(!reduced){
      const dt=clamp(e.timeStamp-dragTime,10,64);
      vx=clamp(vx*.5+dx/dt*.5,-.0024,.0024);
      vy=clamp(vy*.5+dy/dt*.5,-.0018,.0018);
    }
    dragTime=e.timeStamp;
    requestDraw();
  });
  function release(e){
    if(!pointers.delete(e.pointerId))return;
    if(e.type!=='pointerup'||e.timeStamp-dragTime>72||first||pointers.size)vx=vy=0;
    if(e.type==='pointerup'&&first&&e.timeStamp-first.t<270){
      if(tap&&e.timeStamp-tap.t<340&&Math.hypot(first.x-tap.x,first.y-tap.y)<32){
        focusLens(lens>1.2?1:2,e.clientX,e.clientY,true);
        tap=null;
      }else tap=first;
    }else tap=null;
    first=null;requestDraw();
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])on(canvas,event,release);
  on(canvas,'wheel',e=>{
    if(e.ctrlKey)return;
    e.preventDefault();
    const factor=e.deltaMode===0?.0015:.055;
    focusLens(lens*Math.exp(-clamp(e.deltaY*factor,-.25,.25)),e.clientX,e.clientY,false);
  },{passive:false});
  on(canvas,'keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','+','=','-','Home'].includes(e.key))return;
    e.preventDefault();transition=null;vx=vy=0;
    if(e.key==='Home')return preset(viewIndex);
    if(['+','=','-'].includes(e.key))return zoom(e.key==='-'?-1:1);
    yaw+=e.key==='ArrowLeft'?.11:e.key==='ArrowRight'?-.11:0;
    pitch=clamp(pitch+(e.key==='ArrowUp'?.09:e.key==='ArrowDown'?-.09:0),-1.15,1.15);
    requestDraw()
  });
  on(document,'visibilitychange',()=>{
    pointers.clear();tap=first=null;vx=vy=0;
    if(!document.hidden)resize();
  });
  on(canvas,'webglcontextrestored',()=>{renderer.shadowMap.needsUpdate=true;resize()});
  const ob=new ResizeObserver(resize);ob.observe(host);
  resize();preset(0,true);setTheme(initial);
  cancelAnimationFrame(frame);frame=0;draw(performance.now());


  return {
    theme:setTheme,view:preset,zoom,
    dispose(){
      disposed=true;abort.abort();ob.disconnect();cancelAnimationFrame(frame);
      const materials=new Set(),maps=new Set();
      scene.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(m.isInstancedMesh)m.dispose();materials.add(m.material)}});
      for(const m of materials){
        for(const k of ['map','bumpMap'])if(m[k])maps.add(m[k]);
        m.dispose()
      }
      for(const m of Object.values(procTexCache))if(m)maps.add(m);
      for(const m of maps)m.dispose();
      for(const k of Object.keys(procTexCache))delete procTexCache[k];
      envTarget.dispose();sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss();canvas.remove();
    }
  }
}
window.bedroomTour=tour;
})();

