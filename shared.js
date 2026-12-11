
const TIME_THEMES = {
  gold: {
   
    starColor:     '#f5d060',
    glitterColors: ['#f5c842', '#e8a020', '#fff0a0', '#ffdd44', '#c8962a'],
    
    accent:        '#e89623',
    accentDim:     '#c8962a',
    accentGlow:    'rgba(245,200,66,0.18)',
    accentSubtle:  'rgba(245,200,66,0.07)',
    textMain:      '#fff8e7',
    textMuted:     '#b8a97a',
    textFaint:     '#5a4e30',
    voidBorder:    'rgba(255,190,30,0.12)',
    voidGlass:     'rgba(255,200,50,0.04)',
    woodTint:      '#d9a233',   
    woodMix:       0.22,
    videoFilter:   'hue-rotate(0deg) saturate(1.1) brightness(1.02)',
    nnFilter:      'hue-rotate(0deg) saturate(1.1) brightness(1.02)',   // فلتر nn.gif
    frameFilter:   'sepia(0.85) saturate(1.3) brightness(0.72) contrast(1.05)',   // فلتر إطارات القلب (rit/lif)
  },
  blue: {
    starColor:     '#a9c6ff',
    glitterColors: ['#6f9dff', '#8fb4ff', '#c9dcff', '#4a7fe0', '#e6efff'],
    accent:        '#5a8dee',
    accentDim:     '#3f6fd6',
    accentGlow:    'rgba(90,140,255,0.20)',
    accentSubtle:  'rgba(90,140,255,0.08)',
    textMain:      '#eef3ff',
    textMuted:     '#9fb3d9',
    textFaint:     '#4a5a7a',
    voidBorder:    'rgba(90,140,255,0.14)',
    voidGlass:     'rgba(90,140,255,0.04)',
    woodTint:      '#4a78c0',  
    woodMix:       0.23,
    videoFilter:   'hue-rotate(200deg) saturate(1.2) brightness(0.92)',
    nnFilter:      'grayscale(1) sepia(1) hue-rotate(175deg) saturate(2.2) brightness(0.8)',   // فلتر nn.gif
    frameFilter:   'sepia(1) saturate(1.25) hue-rotate(170deg) brightness(0.7) contrast(1.05)',   // فلتر إطارات القلب (rit/lif)
  },
  sunset: {
    starColor:     '#ff8a65',
    glitterColors: ['#ff6b5b', '#ff9472', '#ffcf9c', '#ff5252', '#e8524a'],
    accent:        '#e5484d',
    accentDim:     '#b23a3e',
    accentGlow:    'rgba(229,72,77,0.22)',
    accentSubtle:  'rgba(229,72,77,0.09)',
    textMain:      '#fff1ee',
    textMuted:     '#d9a59f',
    textFaint:     '#7a4a46',
    voidBorder:    'rgba(229,72,77,0.14)',
    voidGlass:     'rgba(229,72,77,0.04)',
    woodTint:      '#d6453d',   
    woodMix:       0.28,
    videoFilter:   'hue-rotate(320deg) saturate(1.3) brightness(0.95)',
    nnFilter:      'hue-rotate(320deg) saturate(1.3) brightness(0.95)',   // فلتر nn.gif
    frameFilter:   'sepia(1) saturate(1.5) hue-rotate(-25deg) brightness(0.72) contrast(1.05)',   // فلتر إطارات القلب (rit/lif)
  },
  white: {
    starColor:     '#ffffff',
    glitterColors: ['#ffffff', '#f2f2f8', '#e5e8f0', '#ffffff', '#dfe4ee'],
    accent:        '#eef0f7',
    accentDim:     '#c7cbdb',
    accentGlow:    'rgba(255,255,255,0.22)',
    accentSubtle:  'rgba(255,255,255,0.09)',
    textMain:      '#ffffff',
    textMuted:     '#b9bdc9',
    textFaint:     '#666b7a',
    voidBorder:    'rgba(255,255,255,0.14)',
    voidGlass:     'rgba(255,255,255,0.04)',
    woodTint:      '#a3a8b0',  
    woodMix:       0.42,
    videoFilter:   'hue-rotate(0deg) saturate(0.2) brightness(1.2)',
    nnFilter:      'hue-rotate(0deg) saturate(0.2) brightness(1.2)',   // فلتر nn.gif
    frameFilter:   'grayscale(1) brightness(0.78) contrast(1.05)',   // فلتر إطارات القلب (rit/lif)
  },
};

function getTimeThemeName() {
  const h = new Date().getHours();
  if (h >= 17 && h < 19) return 'sunset';
  if (h >= 12) return 'blue';            
  if (h < 6)   return 'white';           
  return 'gold';                         
}

let currentTimeTheme = TIME_THEMES[getTimeThemeName()];


const WOOD_BASE = {
  frame:    '#2b1e13', unit:     '#120d09',
  backA:    '#1b140d', backB:    '#130d08', backC: '#110b07',
  plankTop: '#6a4c31', plankMid: '#4b3422', plankLow: '#33241a',
  edge:     '#1c130c',
};
const WOOD_VARS = {
  frame: '--wood-frame', unit: '--wood-unit',
  backA: '--wood-back-a', backB: '--wood-back-b', backC: '--wood-back-c',
  plankTop: '--wood-plank-top', plankMid: '--wood-plank-mid', plankLow: '--wood-plank-low',
  edge: '--wood-edge',
};
function mixHex(a, b, t) {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16));
  const pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) =>
    Math.round(v * (1 - t) + pb[i] * t).toString(16).padStart(2, '0')).join('');
}
function applyWoodColors(t) {
  const root = document.documentElement.style;
  Object.keys(WOOD_BASE).forEach(k =>
    root.setProperty(WOOD_VARS[k], mixHex(WOOD_BASE[k], t.woodTint, t.woodMix)));
}

function applyAccentColors(t) {
  const root = document.documentElement.style;
  root.setProperty('--aqua',        t.accent);
  root.setProperty('--aqua-dim',    t.accentDim);
  root.setProperty('--aqua-glow',   t.accentGlow);
  root.setProperty('--aqua-subtle', t.accentSubtle);
  root.setProperty('--sidebar-bg', t.sidebarBg);
  root.setProperty('--text-main',   t.textMain);
  root.setProperty('--text-muted',  t.textMuted);
  root.setProperty('--text-faint',  t.textFaint);
  root.setProperty('--void-border', t.voidBorder);
  root.setProperty('--void-glass',  t.voidGlass);
  root.setProperty('--nn-filter', t.nnFilter || t.videoFilter);
  root.setProperty('--frame-filter', t.frameFilter || 'none');
  applyWoodColors(t);

 
  document.querySelectorAll('.time-tinted-video').forEach(v => {
    v.style.filter = t.videoFilter;
  });
}
applyAccentColors(currentTimeTheme);


setInterval(() => {
  currentTimeTheme = TIME_THEMES[getTimeThemeName()];
  applyAccentColors(currentTimeTheme);
}, 60000);


let currentLang = localStorage.getItem('siteLang') || 'ar';
let translations = {};


fetch('lang.json')
  .then(r => r.json())
  .then(data => {
    translations = data;
    applyLang(currentLang);
  })
  .catch(() => console.warn('lang.json غير موجود'));


/* نص مع تمييز كلمات: *كلمة* = لون الثيم ، **كلمة** = تمييز أقوى (بدون innerHTML) */
function setRichText(el, str) {
  if (str.indexOf('*') === -1) { el.textContent = str; return; }
  el.textContent = '';
  str.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).forEach(part => {
    if (!part) return;
    let cls = null, txt = part;
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) { cls = 'hl hl-strong'; txt = part.slice(2, -2); }
    else if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) { cls = 'hl'; txt = part.slice(1, -1); }
    if (cls) {
      const span = document.createElement('span');
      span.className = cls;
      span.textContent = txt;
      el.appendChild(span);
    } else {
      el.appendChild(document.createTextNode(txt));
    }
  });
}

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('siteLang', lang);
  const t = Object.assign({}, translations.ar);
  Object.entries(translations[lang] || {}).forEach(([k, v]) => { if (v) t[k] = v; });
  window.i18n = t;
  document.dispatchEvent(new Event('langchange'));

 
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) setRichText(el, t[key]);
  });

 
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (t[key]) el.placeholder = t[key];
  });

 
  document.documentElement.dir  = 'rtl';
  document.documentElement.lang = lang;
  if (window.__updateReadMoreLabels) window.__updateReadMoreLabels();

 
}


document.addEventListener('DOMContentLoaded', () => {
  // النصوص المكتوبة مباشرة في الـ HTML (قبل ما lang.json يحمّل)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.textContent.indexOf('*') !== -1) setRichText(el, el.textContent);
  });
});

document.addEventListener('click', async e => {
  const item = e.target.closest && e.target.closest('.lang-item');
  if (!item) return;
  const lang = item.dataset.lang;
  let problem = '';
  try {
    const r = await fetch('lang.json', { cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    translations = await r.json();
  } catch (err) { problem = 'تعذّر قراءة lang.json: تأكد من مكانه وصيغته'; }
  applyLang(lang);
  if (!problem && lang !== 'ar' && !Object.values(translations[lang] || {}).some(Boolean))
    problem = 'ما فيه ترجمة لهذي اللغة (' + lang + ') في lang.json';
  if (problem) alert(problem);
}, true);

(function initBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, mouseX = W/2, mouseY = H/2, frame = 0;
  let skyRotation = 0; 

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    mouseX = W / 2; mouseY = H / 2;
  }
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

 
  const skyW = Math.max(window.innerWidth,  window.screen.width  || 0);
  const skyH = Math.max(window.innerHeight, window.screen.height || 0);
  const skyRadius = Math.sqrt(skyW * skyW + skyH * skyH) / 2 + 60;
  const skyArea   = Math.PI * skyRadius * skyRadius;

 
  function randomDiskPoint(maxR) {
    const angle = Math.random() * Math.PI * 2;
    const r = maxR * Math.sqrt(Math.random());
    return { x: Math.cos(angle) * r, y: Math.sin(angle) * r };
  }

 
  const STARS = Math.max(90, Math.min(900, Math.round(skyArea * 6.5e-5)));
 
  const STAR_TINTS = [null, null, null, '#ffb199', '#bcd4ff']; 
  const stars = Array.from({ length: STARS }, () => {
    const p = randomDiskPoint(skyRadius);
    return {
      x: p.x, y: p.y,
      r:     Math.random() * 1.2 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.008 + 0.002,
      tint:  STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
    };
  });

 
  const DUST = Math.max(130, Math.min(1400, Math.round(skyArea * 8.4e-5)));
  const dust = Array.from({ length: DUST }, () => {
    const p = randomDiskPoint(skyRadius);
    return { x: p.x, y: p.y, r: Math.random() * 0.45 + 0.15, a: Math.random() * 0.09 + 0.025 };
  });

  
  const MW_ANGLE = -0.5;
  const MW_COLORS = [
    [120, 90, 170], [90, 120, 190], [160, 110, 170],
    [100, 150, 185], [135, 100, 180],
  ];
  const milkyBlobs = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    return {
      x:   (t - 0.5) * skyRadius * 1.9,
      y:   (Math.random() - 0.5) * skyRadius * 0.12,
      rad: skyRadius * (0.2 + Math.random() * 0.12),
      squash: 0.3 + Math.random() * 0.12,
      col: MW_COLORS[i % MW_COLORS.length],
      a:   0.05 + Math.random() * 0.035,
    };
  });

 
  const CONSTELLATION_TEMPLATES = [
   
    {
      points: [[0,0],[0.18,0.05],[0.35,0.12],[0.5,0.2],[0.5,0.4],[0.3,0.45],[0.3,0.2]],
      lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],
    },
   
    {
      points: [[0.5,0],[0.7,0.05],[0.4,0.3],[0.5,0.32],[0.6,0.34],[0.35,0.6],[0.65,0.65]],
      lines:  [[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]],
    },
   
    {
      points: [[0,0.3],[0.25,0],[0.5,0.25],[0.75,0],[1,0.3]],
      lines:  [[0,1],[1,2],[2,3],[3,4]],
    },
    
    {
      points: [[0.5,0],[0.5,1],[0,0.5],[1,0.4]],
      lines:  [[0,1],[2,3]],
    },
   
    {
      points: [[0,0],[1,0.2],[0.4,1]],
      lines:  [[0,1],[1,2],[2,0]],
    },
  ];

  const CONSTELLATIONS_COUNT = 4;
  const constellations = Array.from({ length: CONSTELLATIONS_COUNT }, () => {
    const tpl    = CONSTELLATION_TEMPLATES[Math.floor(Math.random() * CONSTELLATION_TEMPLATES.length)];
    const size   = 150 + Math.random() * 130;             
    const center = randomDiskPoint(skyRadius - size / 2); 
    const originX = center.x - size / 2;
    const originY = center.y - size / 2;
    const points = tpl.points.map(([px, py]) => ({
      x: originX + px * size,
      y: originY + py * size,
    }));
    return {
      points,
      lines: tpl.lines,
      phase: Math.random() * Math.PI * 2,
      speed: 0.003 + Math.random() * 0.004,
    };
  });

 
  const MAX_G = 180;
  const glitters = [];

  function spawnGlitter(x, y) {
    if (glitters.length >= MAX_G) glitters.shift();
   
    glitters.push({
      x, y,
      vx:    (Math.random() - 0.5) * 1.8,
      vy:    (Math.random() - 0.5) * 1.2 - 0.5,
      life:  1,
      decay: 0.012 + Math.random() * 0.01,
      r:     2 + Math.random() * 5,
      rot:   Math.random() * Math.PI * 2,
      rotV:  (Math.random() - 0.5) * 0.08,
      type:  Math.floor(Math.random() * 3), 
     
      color: currentTimeTheme.glitterColors[Math.floor(Math.random() * currentTimeTheme.glitterColors.length)],
    });
  }

  
  document.addEventListener('mousemove', e => {
    if (Math.random() > 0.25) spawnGlitter(e.clientX, e.clientY);
   
    if (Math.random() > 0.6)  spawnGlitter(
      e.clientX + (Math.random()-0.5)*12,
      e.clientY + (Math.random()-0.5)*12
    );
  });

  
  function drawStar(cx, cy, r, pts, ctx) {
    ctx.beginPath();
    for (let i = 0; i < pts * 2; i++) {
      const ang  = (i * Math.PI) / pts;
      const rad  = i % 2 === 0 ? r : r * 0.4;
      const x = cx + Math.cos(ang - Math.PI/2) * rad;
      const y = cy + Math.sin(ang - Math.PI/2) * rad;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  
  function draw() {
    requestAnimationFrame(draw);
    ctx.clearRect(0, 0, W, H);
    frame++;
    skyRotation += 0.000087; 

   
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(skyRotation);

   
    ctx.save();
    ctx.rotate(MW_ANGLE);
    milkyBlobs.forEach(m => {
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.scale(1, m.squash);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, m.rad);
      g.addColorStop(0,   `rgba(${m.col[0]},${m.col[1]},${m.col[2]},${m.a})`);
      g.addColorStop(0.5, `rgba(${m.col[0]},${m.col[1]},${m.col[2]},${m.a * 0.45})`);
      g.addColorStop(1,   `rgba(${m.col[0]},${m.col[1]},${m.col[2]},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(-m.rad, -m.rad, m.rad * 2, m.rad * 2);
      ctx.restore();
    });
    ctx.restore();

    
    ctx.fillStyle = '#dfe6ff';
    dust.forEach(d => {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.globalAlpha = d.a;
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    
    constellations.forEach(c => {
      const twinkle = 0.14 + 0.08 * Math.abs(Math.sin(frame * c.speed + c.phase));

      ctx.strokeStyle = `rgba(255,255,255,${twinkle})`;
      ctx.lineWidth = 1;
      c.lines.forEach(([i, j]) => {
        const p1 = c.points[i], p2 = c.points[j];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      c.points.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = currentTimeTheme.starColor;
        ctx.globalAlpha = twinkle + 0.35;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    });

   
    stars.forEach(s => {
      const a = 0.2 + 0.65 * Math.abs(Math.sin(frame * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle   = s.tint || currentTimeTheme.starColor;
      ctx.globalAlpha = a * 0.7;
      ctx.fill();
    });

    ctx.restore(); 

   
    if (typeof window.updateCreatureVideos === 'function') {
      window.updateCreatureVideos(frame, mouseX, mouseY, W, H);
    }

    for (let i = glitters.length - 1; i >= 0; i--) {
      const g = glitters[i];

      
      g.x  += g.vx;
      g.y  += g.vy;
      g.vy += 0.04;      
      g.vx *= 0.995;     
      g.rot += g.rotV;
      g.life -= g.decay;
      if (g.life <= 0) { glitters.splice(i, 1); continue; }

     
      const alpha = g.life < 0.3 ? g.life / 0.3 * 0.9 : 0.9;

      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);
      ctx.globalAlpha = alpha;

     
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, g.r * 2.5);
      glow.addColorStop(0,   g.color + 'cc');
      glow.addColorStop(0.5, g.color + '44');
      glow.addColorStop(1,   g.color + '00');
      ctx.beginPath();
      ctx.arc(0, 0, g.r * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      
      ctx.fillStyle = g.color;
      if (g.type === 0) {
       
        ctx.beginPath();
        ctx.arc(0, 0, g.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (g.type === 1) {
       
        ctx.beginPath();
        ctx.moveTo(0, -g.r);
        ctx.lineTo(g.r * 0.5, 0);
        ctx.lineTo(0, g.r);
        ctx.lineTo(-g.r * 0.5, 0);
        ctx.closePath();
        ctx.fill();
      } else {
       
        drawStar(0, 0, g.r, 4, ctx);
      }

      ctx.restore();
    }

    ctx.globalAlpha = 1;
  }
  draw();
})();

(function initCreatureVideos() {
  const layer = document.getElementById('creature-layer');
  if (!layer) return;

  function lerpAngle(a, b, t) {
    let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }

 
  const SPECIES = [
    { type: 'cannonball', src: 'aaa/co.gif', size: 80,  count: window.innerWidth <= 768 ? 3 : 7 },
  ];
  const SEA_ANGEL = { type: 'seaangel', src: 'aaa/lov.gif', size: 40 };

  function makeCreatureImg(src, size, extraClass) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.className = 'creature-video' + (extraClass ? ' ' + extraClass : '');
    img.style.width  = size + 'px';
    img.style.height = size + 'px';

    layer.appendChild(img);
    return img;
  }

  function makeCreature(type, src, size, followsMouse) {
    const driftAngle = Math.random() * Math.PI * 2;
   
    const extraClass = type === 'seaangel' ? '' : 'time-tinted-video';
    const el = makeCreatureImg(src, size, extraClass);
    if (extraClass) el.style.filter = currentTimeTheme.videoFilter;
    return {
      type,
      el,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: size / 2,
      driftAngle,
      facingAngle: driftAngle + Math.PI / 2,
      driftSpeed: type === 'seaangel' ? 0.35 : 0.08 + Math.random() * 0.09,
      turnRate:   type === 'seaangel' ? 0.035 : 0.012,
      turnSeed:   Math.random() * Math.PI * 2,
      followsMouse,
    };
  }

  const creatures = [];
  SPECIES.forEach(sp => {
    for (let i = 0; i < sp.count; i++) {
     
      creatures.push(makeCreature(sp.type, sp.src, sp.size, Math.random() < 0.35));
    }
  });
  
  creatures.push(makeCreature(SEA_ANGEL.type, SEA_ANGEL.src, SEA_ANGEL.size, false));

 
  window.updateCreatureVideos = function (frame, mouseX, mouseY, W, H) {
    creatures.forEach(c => {
      c.driftAngle += Math.sin(frame * 0.0025 + c.turnSeed) * c.turnRate;
      let vx = Math.cos(c.driftAngle) * c.driftSpeed;
      let vy = Math.sin(c.driftAngle) * c.driftSpeed;

      if (c.followsMouse) {
        const dx   = mouseX - c.x;
        const dy   = mouseY - c.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const pull = Math.max(0, 1 - dist / 300) * 0.006;
        vx += dx * pull;
        vy += dy * pull;
      }

      c.x += vx;
      c.y += vy;

      if (c.x < -c.r) c.x = W + c.r;
      if (c.x > W + c.r) c.x = -c.r;
      if (c.y < -c.r) c.y = H + c.r;
      if (c.y > H + c.r) c.y = -c.r;

      const targetFacing = Math.atan2(vy, vx) + Math.PI / 2;
      c.facingAngle = lerpAngle(c.facingAngle, targetFacing, 0.04);

      c.el.style.transform =
        `translate(${c.x - c.r}px, ${c.y - c.r}px) rotate(${c.facingAngle}rad)`;
    });
  };
})();

(function initCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;
  if ('ontouchstart' in window) { cursor.style.display = 'none'; return; }

  
  cursor.innerHTML = '';

  let hideTimer = null;

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';

    cursor.classList.remove('clicking');

    clearTimeout(hideTimer);
  });

  
  document.addEventListener('mousedown', () => {
    cursor.classList.add('clicking');
  });
  document.addEventListener('mouseup', () => {
   
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => cursor.classList.remove('clicking'), 350);
  });

  document.addEventListener('mouseleave', () => cursor.classList.remove('clicking'));
})();


(function initBackgroundMusic() {
  const MUSIC_SRC = 'aaa/';
  const VOLUME    = 0.005;
  const KEY_TIME  = 'bgMusicTime';
  const KEY_STAMP = 'bgMusicStamp';

  if (!/\.\w{2,4}$/.test(MUSIC_SRC)) return;  // المسار لازم يكون ملف مو مجلد

  const audio = new Audio();
  audio.src     = MUSIC_SRC;
  audio.loop    = true;
  audio.volume  = VOLUME;
  audio.preload = 'auto';
  window.__bgMusic = audio; 


  function savedPosition() {
    const t = parseFloat(sessionStorage.getItem(KEY_TIME));
    const stamp = parseFloat(sessionStorage.getItem(KEY_STAMP));
    if (isNaN(t) || isNaN(stamp)) return 0;
    const elapsed = Math.max(0, (Date.now() - stamp) / 1000);
    return t + elapsed;
  }

  
  let started = false;
  function seekToSaved() {
    if (started || !isFinite(audio.duration) || !audio.duration) return;
    try { audio.currentTime = savedPosition() % audio.duration; } catch (e) {}
  }
  audio.addEventListener('loadedmetadata', seekToSaved);
  audio.addEventListener('playing', () => { started = true; });

  function save() {
    if (audio.paused) return; 
    try {
      sessionStorage.setItem(KEY_TIME, String(audio.currentTime));
      sessionStorage.setItem(KEY_STAMP, String(Date.now()));
    } catch (e) {}
  }
  setInterval(save, 500);
  window.addEventListener('pagehide', save);
  window.addEventListener('beforeunload', save);

 
  function tryPlay() {
    seekToSaved();
    return audio.play().then(() => {
      ['pointerdown', 'keydown', 'touchstart', 'click'].forEach(ev =>
        document.removeEventListener(ev, onFirstInteraction, true));
    }).catch(() => {});
  }
  function onFirstInteraction() { tryPlay(); }

  tryPlay();
  ['pointerdown', 'keydown', 'touchstart', 'click'].forEach(ev =>
    document.addEventListener(ev, onFirstInteraction, true));
})();


/* ============================================================
   قراءة المزيد / عرض أقل في التويتات الطويلة
   يشتغل على أي .tweet-text داخل #tweetTrack حتى لو انرسم لاحقاً
   ============================================================ */
(function initTweetReadMore() {
  const track = document.getElementById('tweetTrack');
  if (!track) return;

  const FALLBACK = { tweet_more: 'قراءة المزيد', tweet_less: 'عرض أقل' };
  function label(key) {
    const t = (typeof translations !== 'undefined' && translations[currentLang]) || {};
    return t[key] || (window.i18n || {})[key] || FALLBACK[key];
  }

  function setBtnText(btn, expanded) {
    btn.textContent = label(expanded ? 'tweet_less' : 'tweet_more');
    btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  }

  function measure(textEl) {
    const btn = textEl._rmBtn;
    if (!btn || !textEl.classList.contains('is-clamped')) return;
    const overflowing = textEl.scrollHeight > textEl.clientHeight + 1;
    if (btn.hidden === overflowing) btn.hidden = !overflowing;
  }

  const ro = 'ResizeObserver' in window
    ? new ResizeObserver(entries => entries.forEach(e => measure(e.target)))
    : null;

  function setup(textEl) {
    if (textEl._rmBtn) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tweet-more-btn';
    btn.hidden = true;
    setBtnText(btn, false);
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const expanded = !textEl.classList.toggle('is-clamped');
      setBtnText(btn, expanded);
      if (!expanded) measure(textEl);
    });
    textEl.classList.add('is-clamped');
    textEl.after(btn);
    textEl._rmBtn = btn;
    if (ro) ro.observe(textEl);
  }

  let queued = false;
  function scan() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      track.querySelectorAll('.tweet-text').forEach(el => { setup(el); measure(el); });
    });
  }

  new MutationObserver(scan).observe(track, { childList: true, subtree: true });
  window.addEventListener('resize', scan);
  window.addEventListener('load', scan);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scan);
  scan();

  window.__updateReadMoreLabels = function () {
    track.querySelectorAll('.tweet-more-btn').forEach(btn => {
      const t = btn.previousElementSibling;
      setBtnText(btn, !!(t && !t.classList.contains('is-clamped')));
    });
  };
})();


/* ============================================================
   أذكار عشوائية في #quoteBox — مستقلة تماماً (بدون lang.json)
   لإضافة ذكر: زد سطر في المصفوفة تحت
   ============================================================ */
(function initAdhkar() {
  const box = document.getElementById('quoteBox');
  if (!box) return;

  const ADHKAR = [
    'سبحان الله وبحمده، سبحان الله العظيم',
    'لا حول ولا قوة إلا بالله',
    'أستغفر الله وأتوب إليه',
    'اللهم صلِّ وسلِّم على نبينا محمد',
    'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',
    'حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم',
    'سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر',
    'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
    'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    'يا حي يا قيوم برحمتك أستغيث',
    'اللهم إني أسألك علماً نافعاً، ورزقاً طيباً، وعملاً متقبلاً',
  ];
  const INTERVAL = 12000;   // كل كم ميلي ثانية يتغير الذكر
  const FADE     = 600;

  box.style.transition = 'opacity ' + FADE + 'ms ease';

  let last = -1;
  function pick() {
    let i;
    do { i = Math.floor(Math.random() * ADHKAR.length); }
    while (ADHKAR.length > 1 && i === last);
    last = i;
    return ADHKAR[i];
  }

  box.textContent = pick();
  setInterval(() => {
    box.style.opacity = '0';
    setTimeout(() => {
      box.textContent = pick();
      box.style.opacity = '1';
    }, FADE);
  }, INTERVAL);
})();


/* ============================================================
   مرحلة القمر (حساب فلكي تقريبي بدون API)
   ملاحظة: الشهر الهجري عندكم بالرؤية، فهذا للإضاءة والعمر فقط
   ============================================================ */
(function initMoon() {
  const cv = document.getElementById('moonCanvas');
  if (!cv) return;
  const nameEl  = document.getElementById('moonName');
  const lightEl = document.getElementById('moonLight');
  const ageEl   = document.getElementById('moonAge');
  const nextEl  = document.getElementById('moonNext');

  const SYN = 29.530588853;                          // طول الشهر الاقتراني بالأيام
  const REF = Date.UTC(2000, 0, 6, 18, 14) / 86400000; // محاق معروف (بالأيام من 1970)

  function moonAge(date) {
    let a = (date.getTime() / 86400000 - REF) % SYN;
    return a < 0 ? a + SYN : a;
  }
  function tr(key, fallback) { return (window.i18n || {})[key] || fallback; }
  const AR_DAYS = { one: 'يوم', two: 'يومين', few: '{n} أيام', many: '{n} يوم', other: '{n} يوم' };
  function days(n) {
    const code = { jp: 'ja', gr: 'el', cn: 'zh' }[currentLang] || currentLang;
    const form = new Intl.PluralRules(code).select(n);
    return tr('day_' + form, tr('day_other', AR_DAYS[form] || AR_DAYS.other)).replace('{n}', n);
  }
  function phaseName(a) {
    if (a < 1 || a > SYN - 1) return tr('moon_new', 'محاق');
    if (a < 6.38)  return tr('moon_wax_crescent', 'هلال متزايد');
    if (a < 8.38)  return tr('moon_first_q', 'التربيع الأول');
    if (a < 13.77) return tr('moon_wax_gibbous', 'أحدب متزايد');
    if (a < 15.77) return tr('moon_full', 'بدر');
    if (a < 21.15) return tr('moon_wan_gibbous', 'أحدب متناقص');
    if (a < 23.15) return tr('moon_last_q', 'التربيع الأخير');
    return tr('moon_wan_crescent', 'هلال متناقص');
  }
  function cssVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  function drawMoon(age) {
    const ctx = cv.getContext('2d');
    const S = cv.width, r = S * 0.36, cx = S / 2, cy = S / 2;
    const phase = age / SYN;
    const k = Math.cos(phase * Math.PI * 2);
    const rx = Math.abs(k) * r;
    const waxing = phase < 0.5;
    const lit = cssVar('--text-main', '#f3eedd');

    ctx.clearRect(0, 0, S, S);

    // القرص المظلم
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.stroke();

    // الجزء المضاء
    ctx.save();
    ctx.translate(cx, cy);
    if (!waxing) ctx.scale(-1, 1);          // المتناقص ينعكس
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
    if (k >= 0) ctx.ellipse(0, 0, rx, r, 0, Math.PI / 2, -Math.PI / 2, true);
    else        ctx.ellipse(0, 0, rx, r, 0, Math.PI / 2, Math.PI * 1.5, false);
    ctx.closePath();

    const g = ctx.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.1, 0, 0, r * 1.05);
    g.addColorStop(0, lit);
    g.addColorStop(1, lit);
    ctx.shadowColor = cssVar('--aqua', '#e89623');
    ctx.shadowBlur = S * 0.09;
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowBlur = 0;

    // فوهات خفيفة داخل المضاء فقط
    ctx.clip();
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    [[-0.32, -0.25, 0.20], [0.28, 0.05, 0.15], [-0.10, 0.38, 0.12], [0.38, -0.38, 0.09], [-0.42, 0.15, 0.08]]
      .forEach(([x, y, rr]) => {
        ctx.beginPath();
        ctx.arc(x * r, y * r, rr * r, 0, Math.PI * 2);
        ctx.fill();
      });
    ctx.restore();
  }

  function update() {
    const age = moonAge(new Date());
    const pct = Math.round((1 - Math.cos(age / SYN * Math.PI * 2)) / 2 * 100);
    const toNew = SYN - age;

    drawMoon(age);
    if (nameEl)  nameEl.textContent  = phaseName(age);
    if (lightEl) lightEl.textContent = tr('moon_light', 'إضاءة') + ' ' + pct + '%';
    const old = Math.round(age), left = Math.round(toNew);
    if (ageEl)   ageEl.textContent   = tr('moon_age', 'عمره') + ' ' + (old < 1 ? tr('day_less', 'أقل من يوم') : days(old));
    if (nextEl) {
      if (age > 0.3 && age < 1.8) nextEl.textContent = tr('moon_sighting', 'قريب من وقت ترائي الهلال');
      else nextEl.textContent = tr('moon_next', 'المحاق بعد') + ' ' + (toNew < 1 ? tr('day_less', 'أقل من يوم') : days(left));
    }
  }
  document.addEventListener('langchange', update);
  update();
  setInterval(update, 60000);
})();


/* ============================================================
   الإطار الجانبي + الميدالية المتدلية (فيزياء Verlet)
   - الإطار ملزق بالسايدبار فيطلع معه بالجوال
   - الخيطين: لؤلؤ ونجوم، تنتهي بميدالية صورتها aaa/medal.png
   - تهتز لما يتحرك السايدبار، وتقدر تسحبها (ماوس أو لمس) وتفلتها
   ============================================================ */
(function initSidebarMedal() {
  const EDGE_SRC    = 'aaa/mili.png';   // صورة الإطار الجانبي (تتكرر عمودياً)
  const MEDAL_SRC   = 'aaa/powa.png';        // صورة الميدالية
  const MEDAL_W     = 100;                     // عرض الميدالية px
  const MEDAL_MAX_H = 110;
  const BEAD_GAP    = 12;                     // المسافة بين الخرزات
  const GRAVITY = 0.6, DAMP = 0.978, ITER = 14;
  const MAX_DRAG = 130;                       // أقصى مسافة سحب (px)

  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  // ---- 1) شريط الإطار ----
  let edge = sidebar.querySelector('.sidebar-edge');
  if (!edge) {
    edge = document.createElement('div');
    edge.className = 'sidebar-edge';
    edge.setAttribute('aria-hidden', 'true');
    sidebar.appendChild(edge);
  }
  edge.style.backgroundImage = "url('" + EDGE_SRC + "')";
  const probe = new Image();
  probe.onerror = () => edge.classList.add('fallback');
  // قصّ الهوامش الشفافة من صورة الشريط عشان تلزق بالمربع بدون فراغ
  probe.onload = () => {
    try {
      const W = probe.naturalWidth, H = probe.naturalHeight, k = Math.min(1, 400 / W);
      const w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.drawImage(probe, 0, 0, w, h);
      const d = g.getImageData(0, 0, w, h).data;
      let x0 = w, x1 = -1, y0 = h;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (d[(y * w + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; }
      }
      if (x1 <= x0) return;
      const bw = parseFloat(getComputedStyle(edge).width) || 160;
      const sc = bw / ((x1 - x0 + 1) / k);
      edge.style.setProperty('background-size', (W * sc) + 'px auto', 'important');
      edge.style.setProperty('background-position', (-x0 / k * sc) + 'px ' + (-y0 / k * sc) + 'px', 'important');
    } catch (e) { /* فتح الملف مباشرة بدون سيرفر يمنع القراءة */ }
  };
  probe.src = EDGE_SRC;

  // ---- 2) الكانفاس ----
  const cv = document.createElement('canvas');
  cv.id = 'medal-canvas';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let DPR = 1, W = 0, H = 0;
  function sizeCanvas() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    prevBox = null;
  }

  // ---- 3) صورة الميدالية ----
  const medalImg = new Image();
  let medalOK = false, mw = MEDAL_W, mh = MEDAL_W;
  medalImg.onload = () => {
    medalOK = true;
    if (medalImg.naturalWidth) mh = Math.min(MEDAL_MAX_H, MEDAL_W * medalImg.naturalHeight / medalImg.naturalWidth);
    begin();
  };
  medalImg.onerror = () => { medalOK = false; mh = MEDAL_W; begin(); };
  medalImg.src = MEDAL_SRC;

  // ---- 4) المحاكاة ----
  let pts = [], links = [], chains = [], TC = 0, TL = 0, TR = 0, BL = 0, BR = 0;
  let len = 0, drag = null, asleep = false, quiet = 0;
  let lastAx = NaN, lastAy = NaN, prevBox = null, frameNo = 0, suppressUntil = 0;
  let colAccent = '#e89623';
  let started = false;

  function anchor() {
    const r = edge.getBoundingClientRect();
    const p = document.querySelector('.side-panel');
    return { x: r.left + r.width / 2, y: (p ? p.getBoundingClientRect().top : r.top) + 6, ok: r.width > 0 };
  }
  function calcLen() { return Math.max(170, Math.min(360, H * 0.36)); }

  function build() {
    const a = anchor();
    const ax = isNaN(lastAx) ? a.x : lastAx, ay = isNaN(lastAy) ? a.y : lastAy;
    len = calcLen();
    const N = Math.max(8, Math.round(len / BEAD_GAP));
    const seg = len / N;
    pts = []; links = []; chains = [];
    const mk = (x, y, w) => { pts.push({ x, y, px: x, py: y, w }); return pts.length - 1; };

    [ax].forEach(x => {
      const ch = [];
      for (let i = 0; i < N; i++) ch.push(mk(x, ay + i * seg, i === 0 ? 0 : 1));
      chains.push(ch);
    });
    TL = mk(ax - mw / 2, ay + len, 0.5);
    TR = mk(ax + mw / 2, ay + len, 0.5);
    BL = mk(ax - mw / 2, ay + len + mh, 0.5);
    BR = mk(ax + mw / 2, ay + len + mh, 0.5);
    TC = mk(ax, ay + len, 0.5);
    chains[0].push(TC);

    chains.forEach(ch => { for (let i = 0; i < ch.length - 1; i++) links.push({ a: ch[i], b: ch[i + 1], len: seg }); });
    const d = Math.hypot(mw, mh);
    links.push({ a: TL, b: TR, len: mw }, { a: BL, b: BR, len: mw },
               { a: TL, b: BL, len: mh }, { a: TR, b: BR, len: mh },
               { a: TL, b: BR, len: d  }, { a: TR, b: BL, len: d  },
               { a: TC, b: TL, len: mw / 2 }, { a: TC, b: TR, len: mw / 2 },
               { a: TC, b: BL, len: Math.hypot(mw / 2, mh) }, { a: TC, b: BR, len: Math.hypot(mw / 2, mh) });
    wake();
  }

  function wake() { asleep = false; quiet = 0; colAccent = readAccent(); }
  function readAccent() {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--aqua').trim();
    return v || '#e89623';
  }

  function dragTarget() {
    let tx = drag.px + drag.ox, ty = drag.py + drag.oy;
    const dx = tx - drag.sx, dy = ty - drag.sy, d = Math.hypot(dx, dy);
    if (d > MAX_DRAG) { tx = drag.sx + dx / d * MAX_DRAG; ty = drag.sy + dy / d * MAX_DRAG; }
    return { x: tx, y: ty };
  }

  function step(ax, ay) {
    const half = mw / 2;
    const a0 = pts[chains[0][0]];
    a0.x = a0.px = ax; a0.y = a0.py = ay;

    for (const p of pts) {
      if (p.w === 0) continue;
      const vx = (p.x - p.px) * DAMP, vy = (p.y - p.py) * DAMP;
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + GRAVITY;
    }
    if (drag) {
      const p = pts[drag.i], t = dragTarget();
      p.px = p.x; p.py = p.y; p.x = t.x; p.y = t.y;
    }
    for (let it = 0; it < ITER; it++) {
      for (const l of links) {
        const A = pts[l.a], B = pts[l.b];
        const wsum = A.w + B.w;
        if (!wsum) continue;
        const dx = B.x - A.x, dy = B.y - A.y;
        const dist = Math.hypot(dx, dy) || 0.0001;
        const k = (dist - l.len) / dist / wsum;
        A.x += dx * k * A.w; A.y += dy * k * A.w;
        B.x -= dx * k * B.w; B.y -= dy * k * B.w;
      }
    }
    let e = 0;
    for (const p of pts) if (p.w > 0) e += Math.abs(p.x - p.px) + Math.abs(p.y - p.py);
    return e;
  }

  // ---- 5) الرسم ----
  function starPath(c, x, y, ro, ri, rot) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = rot + i * Math.PI / 5 - Math.PI / 2;
      const rr = i % 2 === 0 ? ro : ri;
      const px = x + Math.cos(ang) * rr, py = y + Math.sin(ang) * rr;
      i === 0 ? c.moveTo(px, py) : c.lineTo(px, py);
    }
    c.closePath();
  }

  function drawMedalBody() {
    const A = pts[TL], B = pts[TR], C = pts[BL];
    const ux = (B.x - A.x) / mw, uy = (B.y - A.y) / mw;
    const vx = (C.x - A.x) / mh, vy = (C.y - A.y) / mh;
    ctx.save();
    ctx.setTransform(DPR * ux, DPR * uy, DPR * vx, DPR * vy, DPR * A.x, DPR * A.y);
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    if (medalOK) {
      ctx.drawImage(tinted(), 0, 0, mw, mh);
    } else {
      // شكل مؤقت لين تحط صورتك
      const g = ctx.createRadialGradient(mw * 0.4, mh * 0.35, 4, mw / 2, mh / 2, mw / 2);
      g.addColorStop(0, '#fff4c8'); g.addColorStop(1, colAccent);
      ctx.beginPath();
      ctx.arc(mw / 2, mh / 2, mw / 2 - 1, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.stroke();
      starPath(ctx, mw / 2, mh / 2, mw * 0.26, mw * 0.11, 0);
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill();
    }
    ctx.restore();
  }

  // تلوين الميدالية بلون الوقت مرة وحدة بس (أخف من فلتر CSS)
  let tintCache = null, tintColor = '';
  function tinted() {
    if (tintCache && tintColor === colAccent) return tintCache;
    tintColor = colAccent;
    tintCache = document.createElement('canvas');
    tintCache.width = mw * 2; tintCache.height = Math.round(mh * 2);
    const t = tintCache.getContext('2d');
    t.drawImage(medalImg, 0, 0, tintCache.width, tintCache.height);
    t.globalCompositeOperation = 'source-atop';
    t.globalAlpha = 0.35; t.fillStyle = colAccent;
    t.fillRect(0, 0, tintCache.width, tintCache.height);
    return tintCache;
  }
  setInterval(() => { if (started) wake(); }, 60000);

  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (prevBox) ctx.clearRect(prevBox.x, prevBox.y, prevBox.w, prevBox.h);

    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const p of pts) { if (p.x < x0) x0 = p.x; if (p.y < y0) y0 = p.y; if (p.x > x1) x1 = p.x; if (p.y > y1) y1 = p.y; }
    const m = 30;
    prevBox = { x: x0 - m, y: y0 - m, w: x1 - x0 + 2 * m, h: y1 - y0 + 2 * m };
    if (x1 < -40 || x0 > W + 40) return;       // برا الشاشة (السايدبار مسكّر بالجوال)

    // الخيوط
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = colAccent;
    ctx.globalAlpha = 0.75;
    chains.forEach(ch => {
      ctx.beginPath();
      ch.forEach((idx, i) => { const p = pts[idx]; i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // الخرزات: لؤلؤة ثم نجمة بالتناوب
    chains.forEach(ch => {
      for (let i = 1; i < ch.length - 1; i++) {
        const p = pts[ch[i]], n = pts[ch[i + 1]], q = pts[ch[i - 1]];
        if (i % 2 === 1) {
          const g = ctx.createRadialGradient(p.x - 1.4, p.y - 1.4, 0.6, p.x, p.y, 4.6);
          g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#efe6da'); g.addColorStop(1, '#b9ae9f');
          ctx.beginPath(); ctx.arc(p.x, p.y, 4.4, 0, Math.PI * 2);
          ctx.fillStyle = g; ctx.fill();
        } else {
          const rot = Math.atan2(n.y - q.y, n.x - q.x);
          starPath(ctx, p.x, p.y, 6.6, 3, rot);
          ctx.fillStyle = colAccent; ctx.fill();
          ctx.lineWidth = 0.8; ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.stroke();
        }
      }
    });

    // دبابيس التعليق
    chains.forEach(ch => {
      const p = pts[ch[0]];
      ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = colAccent; ctx.fill();
      ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fill();
    });

    drawMedalBody();

    // حلقات الربط بالميدالية
    ctx.lineWidth = 1.6; ctx.strokeStyle = colAccent;
    [TC].forEach(i => { ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, 3.2, 0, Math.PI * 2); ctx.stroke(); });

    // تغميق كل المرسوم
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(prevBox.x, prevBox.y, prevBox.w, prevBox.h);
    ctx.globalCompositeOperation = 'source-over';
  }

  // ---- 6) الحلقة الرئيسية ----
  let last = 0, acc = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const a = anchor();
    if (!a.ok) return;
    if (Math.abs(a.x - lastAx) > 0.05 || Math.abs(a.y - lastAy) > 0.05) { lastAx = a.x; lastAy = a.y; wake(); }
    if (asleep && !drag) { last = now; return; }

    acc += Math.min(now - last, 50); last = now;
    let steps = 0, e = 0;
    while (acc >= 16.667 && steps < 3) { e = step(lastAx, lastAy); acc -= 16.667; steps++; }
    if (steps === 3) acc = 0;
    if (!steps) return;

    if (e < 0.25 && !drag) { if (++quiet > 90) asleep = true; } else quiet = 0;
    if (++frameNo % 120 === 0) colAccent = readAccent();
    draw();
  }

  function begin() {
    if (started) return;
    started = true;
    sizeCanvas();
    const a = anchor();
    lastAx = a.x; lastAy = a.y;
    build();
    last = performance.now();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => {
    if (!started) return;
    sizeCanvas();
    if (Math.abs(calcLen() - len) > 40) build(); else wake();
  });

  // ---- 7) السحب (ماوس + لمس) ----
  function grab(x, y, radius) {
    if (!pts.length) return false;
    const mcx = (pts[TL].x + pts[BR].x) / 2, mcy = (pts[TL].y + pts[BR].y) / 2;
    let best = -1, bd = 1e9;
    if (Math.hypot(x - mcx, y - mcy) < Math.max(mw, mh) * 0.75 + 4) {
      [TL, TR, BL, BR].forEach(i => { const d = Math.hypot(x - pts[i].x, y - pts[i].y); if (d < bd) { bd = d; best = i; } });
    } else {
      chains.forEach(ch => {
        for (let i = 1; i < ch.length - 1; i++) {
          const p = pts[ch[i]], d = Math.hypot(x - p.x, y - p.y);
          if (d < radius && d < bd) { bd = d; best = ch[i]; }
        }
      });
    }
    if (best < 0) return false;
    const p = pts[best];
    p.w0 = p.w; p.w = 0;
    drag = { i: best, px: x, py: y, ox: p.x - x, oy: p.y - y, sx: p.x, sy: p.y };
    wake();
    return true;
  }
  function moveDrag(x, y) { if (drag) { drag.px = x; drag.py = y; wake(); } }
  function endDrag() {
    if (!drag) return;
    const p = pts[drag.i];
    p.w = p.w0;
    const vx = p.x - p.px, vy = p.y - p.py, v = Math.hypot(vx, vy);
    if (v > 25) { p.px = p.x - vx / v * 25; p.py = p.y - vy / v * 25; }   // نحدّ الرمية
    drag = null;
    suppressUntil = performance.now() + 350;
    wake();
  }

  document.addEventListener('mousedown', e => {
    if (e.button === 0 && grab(e.clientX, e.clientY, 16)) e.preventDefault();
  }, true);
  window.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
  window.addEventListener('mouseup', endDrag);

  document.addEventListener('touchstart', e => {
    if (e.touches.length === 1 && grab(e.touches[0].clientX, e.touches[0].clientY, 26)) e.preventDefault();
  }, { passive: false, capture: true });
  document.addEventListener('touchmove', e => {
    if (drag) { e.preventDefault(); moveDrag(e.touches[0].clientX, e.touches[0].clientY); }
  }, { passive: false });
  document.addEventListener('touchend', endDrag);
  document.addEventListener('touchcancel', endDrag);

  // بعد السحب بالماوس لا نخلي الكليك يضغط على شي تحت الميدالية
  document.addEventListener('click', e => {
    if (performance.now() < suppressUntil) { e.preventDefault(); e.stopPropagation(); }
  }, true);
})();

/* صورة كل رد تنرفع لين تحاذي بداية رده */
(function alignReplyAvatars() {
  const track = document.getElementById('tweetTrack');
  if (!track) return;
  let queued = false;
  function align() {
    queued = false;
    track.querySelectorAll('.tweet-thread').forEach(th => {
      const replies = th.querySelectorAll('.tweet-post-reply');
      th.querySelectorAll('.tweet-avatar-col .tweet-avatar-sm').forEach((av, i) => {
        const line = av.previousElementSibling, reply = replies[i];
        if (!reply || !line || !line.classList.contains('tweet-thread-line') || !line.offsetHeight) return;
        const h = line.offsetHeight + reply.getBoundingClientRect().top - av.getBoundingClientRect().top;
        line.style.flex = 'none';
        line.style.minHeight = '0';
        line.style.height = Math.max(0, h) + 'px';
      });
    });
  }
  function colorMentions() {
    track.querySelectorAll('.tweet-text').forEach(box => {
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(n => {
        if (n.parentElement.closest('.tweet-mention') || !/@[\p{L}\p{N}_]/u.test(n.nodeValue)) return;
        const frag = document.createDocumentFragment();
        n.nodeValue.split(/(@[\p{L}\p{N}_]+)/u).forEach((part, i) => {
          if (i % 2) {
            const span = document.createElement('span');
            span.className = 'tweet-mention';
            span.textContent = part;
            frag.appendChild(span);
          } else if (part) frag.appendChild(document.createTextNode(part));
        });
        n.replaceWith(frag);
      });
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(align); } }
  const ro = new ResizeObserver(queue);
  function watch() { colorMentions(); track.querySelectorAll('.tweet-post').forEach(p => ro.observe(p)); queue(); }
  new MutationObserver(watch).observe(track, { childList: true, subtree: true });
  window.addEventListener('resize', queue);
  watch();
})();

/* خط لكل لغة (ينحمّل خط اللغة المختارة بس) */
(function languageFonts() {
  const FONTS = {
    ar: 'Amiri', jp: 'Shippori Mincho', es: 'Cormorant Garamond', ru: 'Playfair Display',
    de: 'EB Garamond', gr: 'GFS Didot', cn: 'ZCOOL XiaoWei'
  };
  const loaded = {};
  function load(name) {
    if (loaded[name]) return;
    loaded[name] = true;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + name.replace(/ /g, '+') + '&display=swap';
    document.head.appendChild(link);
  }
  function apply() {
    const name = FONTS[currentLang] || FONTS.ar;
    load(name);
    load(FONTS.ar);   // للأذكار
    document.documentElement.style.setProperty('--lang-font', "'" + name + "'");
  }
  document.addEventListener('langchange', () => setTimeout(apply));
  apply();
})();

/* علّم أيقونة الصفحة الحالية */
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.side-item[href]').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('current');
  });
});

/* صورة أعلى اللوحة تتغير مع الوقت: aaa/side-top-gold|blue|sunset|white.png */
(function sideArtByTime() {
  function update() {
    const img = document.querySelector('.side-art-top');
    if (!img) return;
    const name = getTimeThemeName();
    if (img.dataset.t === name) return;
    img.dataset.t = name;
    img.classList.remove('tinted');
    img.onerror = () => {
      img.onerror = () => img.remove();
      img.classList.add('tinted');
      img.src = 'aaa/top.png';
    };
    img.src = 'aaa/top-' + name + '.png';
  }
  update();
  setInterval(update, 60000);
})();

/* عمود أطوار القمر: كل قمر يمرّ بكل الأطوار ويبدأ من طوره */
(function moonStrip() {
  const strip = document.querySelector('.moon-strip');
  if (!strip) return;
  const PERIOD = 24000, moons = [];
  for (let i = 0; i < 8; i++) {
    strip.insertAdjacentHTML('beforeend',
      '<svg viewBox="-10 -10 20 20"><circle r="9" fill="#2a3038"/><path fill="#f3efe0"/>' +
      '<circle r="9" fill="none" stroke="#9aa3ab" stroke-width="1"/></svg>');
    moons.push(strip.lastElementChild.querySelector('path'));
  }
  function setPhase(path, p) {          // p: 0 محاق، 0.5 بدر، يرجع للمحاق عند 1
    const waxing = p <= 0.5, q = waxing ? p : 1 - p;
    const rx = (9 * Math.abs(Math.cos(2 * Math.PI * q))).toFixed(2);
    path.setAttribute('d', q < 0.005 ? '' :
      'M0,-9 A9,9 0 0 1 0,9 A' + rx + ',9 0 0 ' + (q < 0.25 ? 0 : 1) + ' 0,-9Z');
    path.setAttribute('transform', waxing ? '' : 'scale(-1,1)');
  }
  function tick() {
    const t = (Date.now() % PERIOD) / PERIOD;
    moons.forEach((m, i) => setPhase(m, (i / 8 + t) % 1));
  }
  tick();
  setInterval(tick, 150);
})();
