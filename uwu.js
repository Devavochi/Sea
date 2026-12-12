function toggleMenu() {
  document.getElementById('sidebar').classList.toggle('active');
}

document.addEventListener('click', function(e) {
  const sidebar = document.getElementById('sidebar');
  const toggle  = document.querySelector('.menu-toggle');
  if (sidebar && toggle && !sidebar.contains(e.target) && !toggle.contains(e.target)) {
    sidebar.classList.remove('active');
  }
});

const langBtn     = document.querySelector('.lang-btn');
const langWrapper = document.querySelector('.lang-wrapper');

if (langBtn) {
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langWrapper.classList.toggle('active');
  });

  document.addEventListener('click', function(e) {
    if (langWrapper && !langWrapper.contains(e.target)) {
      langWrapper.classList.remove('active');
    }
  });
}

function updateTime() {
  const timeEl = document.getElementById('time');
  const dateEl = document.getElementById('date');
  if (!timeEl) return;

  const now = new Date();
  timeEl.textContent = now.toLocaleTimeString('ar-SA');
  dateEl.textContent = now.toLocaleDateString('ar-SA-u-ca-islamic-umalqura', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}
setInterval(updateTime, 1000);
updateTime();

function startSlider(selector, intervalMs) {

  const items = document.querySelectorAll(selector);
  if (!items.length) return;
  let current = 0;
  setInterval(() => {
    items[current].classList.remove('active');
    current = (current + 1) % items.length;
    items[current].classList.add('active');
  }, intervalMs);
}

startSlider('#imageSlider img', 5000);

startSlider('#textSlider .text', 5000);

function setRandomQuote() {
  const quoteBox = document.getElementById('quoteBox');
  if (!quoteBox) return;

  const trySet = () => {
    const t = (typeof translations !== 'undefined') ? translations[currentLang || 'ar'] : null;
    if (t) {
      const keys = Object.keys(t).filter(k => k.startsWith('quote_'));
      if (keys.length) {
        const key = keys[Math.floor(Math.random() * keys.length)];
        quoteBox.textContent = t[key];
        quoteBox.dataset.i18nQuote = 'true';
        return;
      }
    }

    setTimeout(trySet, 100);
  };
  trySet();
}
setRandomQuote();

const secretCodes = {

  'A1234': { type: 'image', src: '', label: '^^' },
  'B5678': { type: 'video', src: '',  label: '^^' },

};

const secretLetter  = document.getElementById('secretLetter');
const secretDigits  = document.querySelectorAll('.secret-digit');
const secretSubmit  = document.getElementById('secretSubmit');
const secretResult  = document.getElementById('secretResult');
const secretModal   = document.getElementById('secretModal');
const secretContent = document.getElementById('secretContent');
const closeModal    = document.getElementById('closeModal');

if (secretDigits.length) {
  secretDigits.forEach((input, index) => {
    input.addEventListener('input', () => {
      if (input.value.length >= 1 && index < secretDigits.length - 1) {
        secretDigits[index + 1].focus();
      }
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && index > 0) {
        secretDigits[index - 1].focus();
      }
    });
  });
}

if (secretSubmit) {
  secretSubmit.addEventListener('click', () => {
    const letter = secretLetter?.value.toUpperCase().trim() || '';
    const digits = Array.from(secretDigits).map(d => d.value).join('');
    const code   = letter + digits;

    const t = (typeof translations !== 'undefined' && translations[currentLang]) ? translations[currentLang] : {};

    if (code.length < 5) {
      secretResult.textContent = t.secret_empty || 'ركز';
      secretResult.className = 'secret-result error';
      return;
    }

    const found = secretCodes[code];
    if (found) {
      secretResult.textContent = (t.secret_ok || 'محمل الموقع كامل عشان تصيدها؟');
      secretResult.className = 'secret-result success';
      openSecretModal(found);
    } else {
      secretResult.textContent = t.secret_wrong || 'لو تحاول من اليوم لبكرا ما بتجيبها';
      secretResult.className = 'secret-result error';
    }
  });
}

function openSecretModal(item) {
  if (!secretModal) return;
  let html = '';
  if (item.type === 'image') {
    html = `<img src="${item.src}" alt="محتوى سري">`;
  } else if (item.type === 'video') {
    html = `<iframe src="${item.src}" width="100%" height="280" frameborder="0" allowfullscreen></iframe>`;
  }
  secretContent.innerHTML = html;
  secretModal.classList.add('active');
}

if (closeModal) {
  closeModal.addEventListener('click', () => {
    secretModal.classList.remove('active');
    secretContent.innerHTML = '';
  });
}

const BOOKS_DATA = [

  { id: 'mandamlin', shelf: 'sci', title: 'المندملين', tags: ['كتاب علمي'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: 'غير متاح', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'one-truth', shelf: 'sci', title: 'حقيقة واحدة', tags: ['كتاب علمي'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: 'غير متاح', downloads: [ { label: 'PDF', href: '#' } ] },

  {
    id: 'novel-1', shelf: 'manga', title: '...', tags: ['...', '...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...',
    downloads: [ { label: 'PDF — ...', href: '#' }, { label: 'EPUB', href: '#' } ],
    characters: {
      main: [
        {
          name: '...', role: '...', age: '...',
          avatar: 'aaa/Whno.gif',
          images: [ { label: '...', src: 'aaa/Whno.gif' }, { label: '...', src: 'aaa/200.gif' } ],
          caption: '...',
          quote: '...',
          desc: '...',
          fields: { '...': '...', '...': '...', '...': '...' },
          groups: { '...': { '...': '...', '...': '...' } },
          sections: [
            { title: '...',  text: '...' },
            { title: '...', text: '...' },
            { title: '...', text: '...' },
          ],
        },
        {
          name: '...', role: '...', age: '...',
          avatar: 'aaa/Whno.gif', image: 'aaa/Whno.gif',
          desc: '...',
          fields: { '...': '...', '...': '...' },
          groups: { '...': { '...': '...' } },
          sections: [
            { title: '...', text: '...' },
            { title: '...', text: '...' },
          ],
        },
      ],
      side: [
        {
          name: '...', role: '...', age: '...',
          avatar: 'aaa/Whno.gif', image: 'aaa/Whno.gif',
          desc: '...',
          fields: { '...': '...' },
        },
        {
          name: '...', role: '...', age: '...',
          avatar: 'aaa/Whno.gif', image: 'aaa/Whno.gif',
          desc: '...',
          fields: { '...': '...' },
          groups: { '...': { '...': '...' } },
        },
      ],
    },
  },
  {
    id: 'manga-1', shelf: 'manga', title: '...', tags: ['...', '...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ],
    characters: {
      main: [
        {
          name: '...', role: '...', age: '...',
          avatar: 'aaa/Whno.gif', image: 'aaa/Whno.gif',
          desc: '...',
          fields: { '...': '...' },
          sections: [ { title: '...', text: '...' } ],
        },
      ],
      side: [],
    },
  },
 { id: 'novel-2', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-04', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-05', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-06', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-07', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-08', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-09', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-10', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-11', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-12', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-13', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-14', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-15', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-16', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-17', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-18', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-19', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/Whno.gif', spine: 'aaa/Whno.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
  { id: 'book-20', shelf: 'manga', title: '...', tags: ['...'],
    cover: 'aaa/200.gif', spine: 'aaa/200.gif',
    desc: '...', downloads: [ { label: 'PDF', href: '#' } ] },
];

BOOKS_DATA.forEach((b, i) => { if (!b.id) b.id = 'book' + i; });

function bookText(key, fallback) {
  const t = (typeof translations !== 'undefined' && translations[currentLang]) ? translations[currentLang] : {};
  return t[key] || fallback;
}
function escHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

const SPINE_H = [165, 235];
const SPINE_W = [34, 64];
const rand = (a, b) => a + Math.random() * (b - a);

function spineSrc(b) {
  if (typeof b.spine === 'string') return b.spine;
  return (b.spine && b.spine.src) || b.cover;
}

function loadRatio(src) {
  return new Promise(resolve => {
    const im = new Image();
    let done = false;
    const finish = r => { if (!done) { done = true; resolve(r); } };
    im.onload  = () => finish(im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : null);
    im.onerror = () => finish(null);
    setTimeout(() => finish(null), 2500);
    im.src = src;
  });
}

function assignSpineDims(b, ratio) {
  const fixed = (b.spine && typeof b.spine === 'object') ? b.spine : {};
  const h = fixed.h || Math.round(rand(SPINE_H[0], SPINE_H[1]));
  let w = fixed.w;
  if (!w) {
    w = ratio ? h * ratio * rand(0.92, 1.1) : rand(38, 58);
    w = Math.round(Math.min(SPINE_W[1], Math.max(SPINE_W[0], w)));
  }
  b._w = w; b._h = h;
}

function makeSpine(b) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'book-spine';
  btn.dataset.id = b.id;
  btn.title = b.title;
  btn.setAttribute('aria-label', b.title);
  btn.style.setProperty('--w', b._w);
  btn.style.setProperty('--h', b._h);
  const img = document.createElement('img');
  img.className = 'book-spine-img';
  img.src = spineSrc(b);
  img.alt = '';
  img.draggable = false;
  btn.appendChild(img);
  return btn;
}

let shelvesReady = false;

function renderShelves() {
  if (!shelvesReady) return;
  const section = document.querySelector('.shelf-section');
  if (!section) return;
  const scale = parseFloat(getComputedStyle(section).getPropertyValue('--spine-scale')) || 1;
  const padX  = window.matchMedia('(max-width: 768px)').matches ? 24 : 44;
  const GAP   = 4;

  [['sci', 'sciShelf'], ['manga', 'mangaShelf']].forEach(([shelf, id]) => {
    const stack = document.getElementById(id);
    if (!stack) return;
    const avail = (stack.clientWidth || 1000) - padX;
    const list  = BOOKS_DATA.filter(b => b.shelf === shelf);

    const rows = [[]];
    let cur = rows[0], used = 0;
    list.forEach(b => {
      const w = b._w * scale;
      const need = cur.length ? used + GAP + w : w;
      if (cur.length && need > avail) { cur = [b]; rows.push(cur); used = w; }
      else { cur.push(b); used = need; }
    });

    stack.innerHTML = '';
    rows.filter(r => r.length).forEach(r => {
      const tier  = document.createElement('div');  tier.className  = 'shelf-tier';
      const row   = document.createElement('div');  row.className   = 'shelf-row';
      const plank = document.createElement('div');  plank.className = 'shelf-plank';
      r.forEach(b => row.appendChild(makeSpine(b)));
      tier.append(row, plank);
      stack.appendChild(tier);
    });
  });
}

if (document.getElementById('sciShelf') || document.getElementById('mangaShelf')) {
  Promise.all(BOOKS_DATA.map(b => loadRatio(spineSrc(b)).then(r => assignSpineDims(b, r))))
    .then(() => { shelvesReady = true; renderShelves(); });
  let shelfResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(shelfResizeTimer);
    shelfResizeTimer = setTimeout(renderShelves, 150);
  });
}

const bookModalOverlay = document.getElementById('bookModalOverlay');
const charOverlay      = document.getElementById('charOverlay');

function syncBodyLock() {
  const anyOpen = (bookModalOverlay && bookModalOverlay.classList.contains('active')) ||
                  (charOverlay && charOverlay.classList.contains('active'));
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

function renderCharGroup(list, group) {
  if (!list || !list.length) return '';
  const title = group === 'main' ? bookText('chars_main', 'الشخصيات الرئيسية')
                                 : bookText('chars_side', 'الشخصيات الثانوية');
  const chips = list.map((c, i) => `
    <button type="button" class="bm-char g-${group}" data-group="${group}" data-idx="${i}">
      <span class="bm-char-avatar"><img src="${escHtml(c.avatar || c.image || (c.images && c.images[0] && c.images[0].src) || '')}" alt=""></span>
      <span class="bm-char-name">${escHtml(c.name)}</span>
      ${c.role ? `<span class="bm-char-role">${escHtml(c.role)}</span>` : ''}
    </button>`).join('');
  return `
    <div class="bm-chars-group">
      <h4 class="bm-chars-title">${escHtml(title)}</h4>
      <div class="bm-char-grid g-${group}">${chips}</div>
    </div>`;
}

let currentBook = null;

function openBookModal(book) {
  if (!bookModalOverlay) return;
  currentBook = book;

  document.getElementById('panelTitle').textContent = book.title || '';
  document.getElementById('panelDesc').textContent  = book.desc  || '';
  const img = document.getElementById('panelImg');
  img.src = book.cover || '';
  img.alt = book.title || '';

  const defaultTag = book.shelf === 'manga' ? 'رواية / مانجا' : 'كتاب';
  const tags = (book.tags && book.tags.length) ? book.tags : [defaultTag];
  document.getElementById('panelTags').innerHTML =
    tags.map(t => `<span class="bm-tag">${escHtml(t)}</span>`).join('');

  const dlBox  = document.getElementById('panelDownloads');
  const dlList = document.getElementById('dlList');
  const dls = book.downloads || [];
  dlBox.hidden = !dls.length;
  dlBox.classList.remove('open');
  document.getElementById('dlToggle').setAttribute('aria-expanded', 'false');
  document.getElementById('dlCount').textContent = dls.length;
  dlList.innerHTML = dls.map(d =>
    `<a class="bm-dl-item" href="${escHtml(d.href || '#')}" target="_blank" rel="noopener">
       <span class="bm-dl-ico">⬇</span><span>${escHtml(d.label || 'PDF')}</span>
     </a>`).join('');

  const charsBox = document.getElementById('panelChars');
  const ch = book.characters;
  if (book.shelf === 'manga' && ch && ((ch.main && ch.main.length) || (ch.side && ch.side.length))) {
    charsBox.innerHTML = renderCharGroup(ch.main, 'main') + renderCharGroup(ch.side, 'side');
    charsBox.hidden = false;
  } else {
    charsBox.innerHTML = '';
    charsBox.hidden = true;
  }

  bookModalOverlay.classList.add('active');
  bookModalOverlay.querySelector('.bm-info-col').scrollTop = 0;
  syncBodyLock();
}

function closeBookModal() {
  if (!bookModalOverlay) return;
  bookModalOverlay.classList.remove('active');
  syncBodyLock();
}

let currentCharImages = [];

function renderWikiPage(c, group, book) {
  const e = escHtml;
  const groupLabel = group === 'main' ? bookText('chars_main', 'الشخصيات الرئيسية')
                                      : bookText('chars_side', 'الشخصيات الثانوية');
  const wikiName = bookText('wk_wiki',' {title}').replace('{title}', book.title);

  const imgs = (c.images && c.images.length) ? c.images : [{ label: '', src: c.image || c.avatar || '' }];
  currentCharImages = imgs;
  const tabs = imgs.length > 1
    ? `<div class="pi-tabs">${imgs.map((im, i) =>
        `<button type="button" class="pi-tab${i ? '' : ' active'}" data-i="${i}">${e(im.label || ('#' + (i + 1)))}</button>`).join('')}</div>`
    : '';
  const imageBlock = `
    <figure class="pi-image">
      ${tabs}
      <img id="piImg" src="${e(imgs[0].src)}" alt="${e(c.name)}">
      ${c.caption ? `<figcaption class="pi-caption">${e(c.caption)}</figcaption>` : ''}
    </figure>`;

  const row = (k, v) => `<div class="pi-data"><h3 class="pi-label">${e(k)}</h3><div class="pi-value">${e(v)}</div></div>`;
  const personal = [];
  if (c.role) personal.push([bookText('char_role', 'الدور'), c.role]);
  if (c.age)  personal.push([bookText('char_age', 'العمر'), c.age]);
  Object.entries(c.fields || {}).forEach(([k, v]) => personal.push([k, v]));
  let info = '';
  if (personal.length) {
    info += `<div class="pi-header">${e(bookText('wk_personal', 'معلومات شخصية'))}</div>` +
            personal.map(([k, v]) => row(k, v)).join('');
  }
  Object.entries(c.groups || {}).forEach(([title, rows]) => {
    info += `<div class="pi-header">${e(title)}</div>` +
            Object.entries(rows).map(([k, v]) => row(k, v)).join('');
  });

  const boldName = txt => txt.replace(e(c.name), `<b>${e(c.name)}</b>`);
  const lead  = c.desc  ? `<p class="wk-lead">${boldName(e(c.desc))}</p>` : '';
  const quote = c.quote ? `<blockquote class="wk-quote">${e(c.quote)}</blockquote>` : '';
  const secs  = c.sections || [];
  const toc = secs.length >= 2
    ? `<nav class="wk-toc"><div class="wk-toc-title">${e(bookText('wk_contents', 'المحتويات'))}</div>
         <ol>${secs.map((s, i) => `<li><a href="#" data-sec="wk-sec-${i}">${e(s.title)}</a></li>`).join('')}</ol></nav>`
    : '';
  const body = secs.map((s, i) =>
    `<section id="wk-sec-${i}"><h2 class="wk-h2">${e(s.title)}</h2><p>${e(s.text)}</p></section>`).join('');
  const cats = [book.title, groupLabel].concat(c.categories || []);

  return `
    <header class="wk-topbar">
      <span class="wk-wiki">${e(wikiName)}</span>
      <span class="wk-crumbs">${e(bookText('wk_characters', 'الشخصيات'))}<i>›</i>${e(c.name)}</span>
    </header>
    <div class="wk-body" id="wkBody">
      <article class="wk-article">
        <h1 class="wk-title">${e(c.name)}</h1>
        ${quote}${lead}${toc}${body}
        <footer class="wk-cats"><span>${e(bookText('wk_categories', 'التصنيفات'))}:</span>
          ${cats.map(t => `<span class="wk-cat">${e(t)}</span>`).join('')}</footer>
      </article>
      <aside class="wk-infobox">
        <h2 class="pi-title">${e(c.name)}</h2>
        ${imageBlock}
        ${info}
      </aside>
    </div>`;
}

function openCharCard(c, group) {
  if (!charOverlay || !currentBook) return;
  document.getElementById('charPage').innerHTML = renderWikiPage(c, group, currentBook);
  charOverlay.classList.add('active');
  syncBodyLock();
}

function closeCharCard() {
  if (!charOverlay) return;
  charOverlay.classList.remove('active');
  syncBodyLock();
}

document.addEventListener('click', (e) => {
  const spine = e.target.closest('.book-spine');
  if (spine) {
    const book = BOOKS_DATA.find(b => b.id === spine.dataset.id);
    if (book) openBookModal(book);
    return;
  }
  const chip = e.target.closest('.bm-char');
  if (chip && currentBook && currentBook.characters) {
    const c = (currentBook.characters[chip.dataset.group] || [])[Number(chip.dataset.idx)];
    if (c) openCharCard(c, chip.dataset.group);
    return;
  }

  const tab = e.target.closest('.pi-tab');
  if (tab) {
    const i = Number(tab.dataset.i);
    const im = currentCharImages[i];
    if (im) {
      document.getElementById('piImg').src = im.src;
      tab.parentElement.querySelectorAll('.pi-tab').forEach(t => t.classList.toggle('active', t === tab));
    }
    return;
  }

  const toc = e.target.closest('.wk-toc a');
  if (toc) {
    e.preventDefault();
    const target = document.getElementById(toc.dataset.sec);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (e.target.closest('#dlToggle')) {
    const box = document.getElementById('panelDownloads');
    const open = box.classList.toggle('open');
    document.getElementById('dlToggle').setAttribute('aria-expanded', String(open));
  }
});

document.getElementById('closePanel')?.addEventListener('click', closeBookModal);
document.getElementById('charClose')?.addEventListener('click', closeCharCard);
bookModalOverlay?.addEventListener('click', (e) => { if (e.target === bookModalOverlay) closeBookModal(); });
charOverlay?.addEventListener('click', (e) => { if (e.target === charOverlay) closeCharCard(); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (charOverlay && charOverlay.classList.contains('active')) closeCharCard();
  else if (bookModalOverlay && bookModalOverlay.classList.contains('active')) closeBookModal();
});

const switchBtn   = document.getElementById('switchBtn');
const switchBlock = document.getElementById('switchBlock');

if (switchBtn && switchBlock) {
  let isStateA = true;

  switchBtn.addEventListener('click', () => {
    const stateA = switchBlock.querySelector('.state-a');
    const stateB = switchBlock.querySelector('.state-b');

    if (isStateA) {
      stateA.style.display = 'none';
      stateB.style.display = 'flex';
    } else {
      stateB.style.display = 'none';
      stateA.style.display = 'flex';
    }
    isStateA = !isStateA;
  });
}

const PROFILES = {
  leunever:    { name: 'ヴォチ', username: 'leunever@', avatar: 'aaa/leuicon.jpeg' },
  Neizhen: { name: '内珍', username: 'Neizhen@',  avatar: 'aaa/eve.jpg' },
  hatham:  { name: 'HX_XH', username: 'rtx5090@',   avatar: 'aaa/xh.jpg' },
  khalid:  { name: 'الكينغ', username: 'khalid.monarch@',   avatar: 'aaa/dd.jpg' },

};
const DEFAULT_AUTHOR = 'leunever';

const tweetsData = [
    {
    category: 'dev',
        text:'نيجين افضل شريك بلا منازع بدل تشيل الاثقال عن كاهلك ترميها بوجهك',
     replies: [
      { by: 'Neizhen', text:'هيهي', media: [ { type: 'image', src: 'aaa/sm.gif' } ] },
    ],
  },

  {
    category: 'dev',
    text: 'لا اصيد نفسانيين التيك توك "عبدالرحمن اخترع بيرسونا انثوية ارملة كي يعبر عن مشاعره المكبوتة ولا يفسد صورته كرجل." تخسي هههههههههههههه انا كاتب ولك فترة تعرفني معقولة ما استوعبت اني احب التشبيه والمبالغة الادبية؟ افا',

  },
  {
    category: 'dev',
    text: 'لو في يوم من الايام صرت مطارد من قبل المنظومة ايا كانت هل بتوقفون معي؟',
    replies: [
      { by: 'Neizhen', text: 'للمعلومية لقيناك في المسجد', },
      { by: 'hatham',  text: 'رح نم الله يصلحك',  },
      { by: 'khalid',  text: 'اذا جبت لي البيك وقتها افكر',   },
    ],
  },
  {
    category: 'writing',
    text: 'وش هو اول مشروع بخلصه؟ ممم... ماعندي ادنى فكرة. موقعي ذا للان ما خلصته تبيني اخلص مشروع؟ لكن على الاغلب انك عرفتني من اختي فاعتقد ذاك هو المشروع.',

  },
  {
  category: 'writing',
  text:'أسعى قدر الإمكان أنك تفهم توجهي قبل ما أصير معروف؛ ليش؟ لأني أهتم بالأقلية ذوي الإيمان الحي أكثر من الأكثرية اللي ممكن بيعرفوني من أعمالي التافهة، سواء مانغا أو فيلم أنميشن أو حتى في المستقبل الأبعد منتجات تقنية، إلخ. ولو أساس كل عمل أصنعه أن يكون فيه رسالة، لكن سبق وذكرت في (المندملين) أن أي صنعة تشبه الباطل أو تدخل في فئة الترفيه أراها كالعلف؛ تقدر تبني فيه بيت صحيح، لكن أقل شرارة أو نسمة راح بيتك هباءً منثوراً. هي مجرد جرعة رخيصة تساعدك لكن الباقي منك.  أنا رجل مسلم يسعى للزهد قبل أن يدخل الثلاثين، وكلها كم سنة، وأتمنى ذلك قبل أجلي. لا أهتم لصغائر الأمور، وقد تجدني عديم الإحساس، وفي كتابي ذكرت مسألة: خطر قريب وخطر بعيد، ألم عالمي وألم شخصي؛ وعشت ورأيت ولله الحمد والمنة، أدرك عقلي مبكراً وتعود حتى أصبح الألم الشخصي شيء يُصبر عليه ولا يقارن بألم الشعوب المضطهدة. رغم أني مؤمن بهذا الشيء، لكن اللي زادني إيماناً ورضاً هو حلم حلمته حيث كنت في الأربعين من عمري ومعي طفل وامرأة والكوفية حول عنقي كوشاح. تخبأت بمكان أشبه بالبئر الجافة ومعي ذلك الطفل وتلك المرأة النحيلة المتعبة التي احمرت عيناها وجفت من كثرة البكاء. حاولت أن أهدّئ الطفل، لكن فجأة وإذ أنظر للأمام إلا وأجد فوهة السلاح مصوبة نحو وجهي. ارتاعني خوفٌ لم أشعر فيه قط في حياتي، وازداد بعدما قتل الصهيوني الطفل ثم المرأة وتركني للنهاية كي أتعذّب أكثر. صحيح حلم، لكن ملايين البشر يعيشونه يومياً. "طيب ليش يا عبد الرحمن تجادل مهما قطعت عن المصادر؟ ليش تدخل؟ ليش تحاول تثبت أن فلان على خطأ؟ دع الخلق للخالق، ربي يحاسبهم!" هههههههههههههههههههه!! ما هو ديني ومن واجبي! كوني شخصاً لا يخلط آراءه الشخصية مع أحكام الدين ويسعى دوماً للحقيقة الواحدة، ليش ما أجادل فلان بالتي هي أحسن؟ قد يكون جاهلاً، قد يكون اختلط عليه الأمر، قد يكون متشككاً، أو حتى زي الآن منتمياً لجماعات متطرفة، أو عايش حياته طولها على أفكار معينة وانتقل لأحد الجماعات من بيوت ذات فكر خاطئ إلى جماعات أيضاً ذات فكر أسوأ. والله كثير خاطبت وجادلت عدة مرات وتركت، والآن لا أعرف عنهم شيئاً: هل أثّرت فيهم أو لا؟ ولا زلت إلى الآن اثابر. فـ أخيراً، وأعتقد ما أفصحت عنه كافٍ يعطيك نبذة عني: إذا رأيت الشر فيك أنصح، وإذا استمريت أقطع ولو كانت العشرة مليئة بالتضحيات (أنا المضحي يالغالي مب أنت بدون تخسّي ما يحتاج اثبت✋️).'
 },
 {
  category: 'writing',
  text:'الفن تافه. حتى لو كنت ترى أشياء كثيرة تخرج مني تحت هذا المسمى، لكن... لماذا؟ وأنا لا أتحدث عن نفسي، صدقني ستصل إلى هذه الحقيقة في مرحلة ما من حياتك، لكن ألم تسأل نفسك يوماً: لماذا يُقدّس الفن؟ ولماذا صار الفنان معبوداً؟ كيف لأداة تفريغ وترفيه أن تُرفع مقاماً فوق العلم النافع، وتجعل أسخف غثاء الناس يصبحون مقدسين ولهم مكانتهم الخاصة، ولهم عبيدهم (وليست بإهانة؛ لأن موضعها في اللغة في هذا السياق صحيح) الذين يدافعون عنهم بشراسة حتى لو تعرضوا للقذف والإهانة من معبودهم نفسه؟ لا بأس بامتلاك الهوايات لكن الأفضل أن تركز على الهوايات نفعية ولكن بشرط الوسطية: وهي مسألة وموضوع اخر يندرج تحت «سد الذرائع» وغالبا «الاسراف في المباح».  خذ مثالاً: ليوناردو دا فينشي، أول ما تسمع اسمه ماذا تتذكر؟  أرأيت؟  كنت أعلم: الموناليزا. هو في الأساس كان يملّ من الرسم، وظل يعمل عليها مع لوحات أخرى بقيت غير مكتملة، وكان يستمتع أكثر بالملاحظة والاستكشاف وفهم كيف تعمل الأشياء؛ إذ كان في الأصل مهندساً، وله باع في التشريح والأحياء والعلوم، وكان عالماً موسوعياً. لكن ألا تلاحظ ما السبب في أنهم يركزون على الفن والرسم فقط عند ذكره؟ لأن الصورة والفرجة أسهل في الاستهلاك، والسوق يبيع الصورة والقصة أسرع وأيسر من عناء الفهم والعلوم. الفن حقاً لا يستحق كل هذا التقديس، وكيف تحول إلى شيء يشبه الديانة؟ إنه المشهد نفسه الذي رآه الشاعر الروماني جوفينال في زمنه حين أطلق مقولته الشهيرة: «أعطهم خبزاً وسيركاً»؛ فقد رأى شعباً كان صاحب قرار ومجد، ثم تخلى عن وعيه وقضاياه الحقيقية وانشغل بالبطون والعروض الترفيهية ومصارعات السيرك التي تُخدّر العقول، وتجعل الناس مجرد مستهلكين لتلك العروض، مقتنعين بأن حياة السيرك أجمل وأهم من أي شيء آخر. ولك أن تتخيل أن هذه المقولة كانت في ذلك العصر، في أواخر القرن الأول وبداية الثاني الميلادي! عصر قديم جداً، لكن الزمن يكرر نفسه يا صاحبي، غير أنه هذه المرة بدلاً من أن يقع في دولة أو قارة واحدة، أصبح منتشراً في العالم أجمع! وما الذي كنت تحسب؟ طبعاً، مع الإنترنت صار من المؤكد أن يصل الفساد والسطحية إلى كل بيت، أياً كان مصدره؛ كالوباء، وأسوأ من الطاعون، لأن العقل هو الاساس لا الوعاء، لذا الان أخبرني: من أنت دون عقل؟ La marionnette du marionnettiste   وصدقني من كان يقول اني ابالغ واني اصعب الحياة على نفسي تجده يؤدي واجباته بشح. مقصر بجنب الله ولكن استمتع بالدنيا بكل جوارحه. دائما ما تجده يتذمر ويتذمر من ابسط الامور وهو في نعمة كبيرة! لكن لمَ تحسده وقد تكون تلك حاله في الاخرة:  ﴿يَقُولُ يَا لَيْتَنِي قَدَّمْتُ لِحَيَاتِي﴾ - [الفجر:٢٤]'
 },
 {
  category: 'writing',
  text:'أعمال هاياو ميازاكي لا تروق لي؛ لأن شخصياته عبارة عن «ماري سو» مثالية بشكل كاذب، ودائمًا ما يُمدَح عليها رغم أنها مقتبسة من روايات ليست بقلمه، وتعظيم تلك الأعمال شيء غريب. لكن يجب أن تضع بعين الاعتبار أن رؤيته الحالية واختياره لهذه الأعمال يندرجان تحت حادثة من طفولته غيّرت فكره. نحن ننتمي إلى مدرستين مختلفتين؛ بينما هو يقع في مدرسة الهروب أنا أنتمي إلى مدرسة الواقعية الرمادية، وحتى لو كانت أعمالي معظم الأحيان تملك عالم فانتازي؛ لأنني ببساطة أرى أن البشرية ذاقت بما يكفي من الهروب: من الموسيقى الى الأفلام وحتى الألعاب.  كلامي السابق كان رأيًا، ولابأس اذا قللت من الشخصية او شتمتها، لكن في نهاية المطاف يُعتبر من النوع الذي يمكن لأيٍّ كان أن يبدي رأيه فيه ولو كان جاهلا.  الدين، السياسة، العلم، الهوية، والفئة عمرية؛ هذي مواضيع لا يمكن لأيٍّ كان أن يبدي رأيًا فيها.  وما رأيك؟ قول مبني على مشاعر وشائعات سمعتها، أو موقف واحد جرّبته، أو جهل تام. أنا أحذّرك؛ لأن المسألة ليست بسيطة، خصوصًا بما يتعلق بالدين والسمعة. في السمعة، عندما تنشر مغالطات عن أن الشعب الفلاني دمية للدولة الفلانية، وحركتها الإصلاحية آنذاك كانت حركة إرهابية، وهي من شاركت في تدمير بلدك وتمويل الإرهاب... وفوقها تتحدث باللغة العربية وتنشر المعلومات المغلوطة لصنّاع المحتوى الغربيين. أنت صاحي؟ أسألك بالله أنت صاحي؟ والمثير للسخرية لا أنت ولا هو بحث عن مصادر صحّة الرواية. اكتفيتَ بالعاطفة: «عائلتي عانت لسنين بسببهم»، وهو رآه سببًا كافيًا لتصديق الأمر. هذه يا صاحبي تندرج تحت القوة الناعمة؛ جعل الشعوب تكره بعضها وتفريقها، ولا كأن بيننا شيء أعظم يجمعنا. وفي الدين، على المستوى الفردي شيء أسوأ وهو الوزر؛ لأنني قبل قليل أخبرتك أن معظم هؤلاء لا يحبّون أن يبحثوا، يكتفون بتعليق ساذج قد يكون صاحبه قطة تُدعى لاري. أعطيك قصة قصيرة لتفهم بشكل أفضل: قابيل قتل هابيل أخاه من دافع الغيرة دون تفكير بالعواقب. الغضب، ذلك الشعور الدامي، أعماه لحظتها وقتله. بعدها بفترة شعر بالندم على فعلته! (قد يكون ندم توبة وقد يكون ندم عجز)، وتساءل: ما الذي سوف يفعله بجثة أخيه؟ رأى غرابًا يدفن غرابًا آخر وفعل نفس الشيء، ظنّ أنه انتهى هنا (باقي القصة أخذتها من التوراة، تحديدًا سفر التكوين): هرب وأخذ أخته التوأم ثم سكن أرض نود شرق عدن، فأنجبت حنوكَ له وبنى مدينة سمّاها باسم ابنه. حقّق مراده، لكن الآن وفي زمننا هذا: «لا تُقتَلُ نَفسٌ ظُلمًا إلَّا كانَ على ابنِ آدَمَ الأوَّلِ كِفلٌ مِن دَمِها؛ لأنَّه كانَ أوَّلَ مَن سَنَّ القَتلَ.» الراوي: عبدالله بن مسعود | المحدّث: مسلم لأن من سنّ سنة سيئة يتحمل وزرها ووزر من عمل بها دون أن ينقص من وزر المباشر شيء. فاحذر قبل أن تتكلم فيما ليس لك به علم، فتبتدع بدعة يتوارثها جيل بعد جيل وأنت في قبرك نسيًّا منسيًّا لا أحد يدعو لك ويتصدّق. وقوله تعالى: ﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ﴾ [فاطر: ١٨] يقرّر الأصل في عدل الله وأن أحدًا لا يُعاقب بذنب غيره لم يشارك فيه، بينما يبيّن الحديث حال من كان سببًا أو قدوة في إثم غيره.'
  },
 {
  category: 'writing',
  text:'«توقعت كشخص يتكلم عن الدين أنك رسام طامس، ليش ما تطمس؟» هل الطمس حلٌّ فعلاً؟ لا. صدّقني، قبل ٨ سنين كنت أحاول أدور رُخَص من جميع الفقهاء؛ رخصة تُحلِّل الرسم ويكون المقصود المنحوتات (العلة، حتى لو لقيت، أنا مغرم في التشكيل برضو). جلست أحلل الأحاديث، وجلست أفهم وش سبب التحريم أساساً: هل كانت بسبب حادثة الرجال الصالحين الذين صنعوا لهم تماثيل وعبدها الجيل التالي؟ أم السبب أن البشر يغلون بأنفسهم عند النحت؟ أم سبب مستقبلي كحادثة عبادة شخصيات الأنمي والهوس المطلق الذي لم نكن نراه آنذاك عندما كانت القصص نصية بلا صور؟... إلخ. مع الوقت جربت الطمس لفترة واستوعبت أنه ما غيّر الحكم. إذا لبست الشخصية النظارة الشمسية وتلثمت، فلا زالت روح؛ من أخادع؟ رب العالمين؟ ومن العجائب التي رأيتها في طمس الملامح: جعل الرأس تطوف، أو استبدالها برأس جماد ووضع العيون... إلخ. كرسّام، هذه كلها تندرج تحت تصميم الشخصية، ولو لم تكن بشرية؛ طالما أنها تمتلك جسداً ورأساً منفصلين ذلك الانفصال البسيط، أو حتى مندمجين كالحشرات، فلا زالت تندرج تحت حكم الحرام. كنت أتساءل وقتها: هل معقولة أن كل الشيوخ قالوا إن طمس الملامح يكفي؟ ظننت أني نابغة لأني اكتشفت ثغرة، وإذ كنت غلاماً أحمق آنذاك لأني لم أبحث في فتاوى ابن باز رحمه الله بشكل موسّع؛ إذ يقول: «لا بدّ من قطع الرأس، إذا كان بدون رأس يزول الرأس بالكلية؛ لأن النبي ﷺ أمر بقطع الرأس.» وقد ورد في أثر موقوف عن الصحابي عبدالله بن عباس رضي الله عنهما قوله: «الصُّورَةُ الرَّأْسُ، فإذا قُطِعَ الرَّأْسُ، فلا صُورَةَ» (أورده الألباني موقوفاً على ابن عباس). كانت أول مرة أسمع بهذا الأثر بعد أن استنتجت استنتاجي، فسبحان الله. حتى مع شكوكي في الأحكام آنذاك التي تنتشر بيننا سواء كان فعلاً اجتهاد أحد الفقهاء من مذهب لا أتبعه أو بدعة منتشرة إلا أن تمر لحظة وتدرك أن تلك الثغرات أو ضعف الحجج على لسان البشر. لذلك، أفضل أني أفعل المعصية على أني أبدأ بدعة أحمل أوزارها، وأهم من ذلك: على أن أبرّر خطاياي لنفسي.'
 },
  {
    category: 'writing',
   text: 'هل برجع لتويتر؟ لا. وللأنستا؟ ممكن كل ٨ شهور. والآن أفضّل مساحتي في موقعي بعيد عن السوشل ميديا وكأنك ببيئة وضيعة، غير الحسابات القذرة اللي يطلعها أبو ماسكات بالإكسبلور مع كل تحديث. أغلب تغريداتي كانت تفريغ لنفسي ومجرد كتابة من 2 إلى 12 دقيقة معه بحث وتنقيح (يعني كان تفريغ سريع لافكاري) عدا كم خطاب كان فعلا مخصوص، ولو يهمني التفاعل كان شفتني أتابع وأرتوّت يومياً. صحيح إني اجتماعي وأحب أجادل، لكن الحياة قصيرة والجاهل: «ما جادلتُ عالماً إلا غلبته، وما جادلتُ جاهلاً إلا غلبني» ف.. مساحتي أهدأ وأزين.'

  },

];

function withProfile(post) {
  const prof = PROFILES[post.by || DEFAULT_AUTHOR] || {};
  return Object.assign({}, prof, post);
}

let audioIdCounter = 0;

function formatMentions(text) {
  return text.replace(/@[\w\u0600-\u06FF]+/g, m => `<span class="tweet-mention">${m}</span>`);
}

function renderTweetVisualMedia(media) {
  const visual = (media || []).filter(m => m.type === 'image' || m.type === 'video');
  if (!visual.length) return '';
  const gridClass = visual.length === 1 ? 'tweet-media-grid single' : 'tweet-media-grid';
  const items = visual.map(m => {
    if (m.type === 'video') {
      return `<video class="tweet-media" src="${m.src}" preload="metadata"></video>`;
    }
    return `<img class="tweet-media" src="${m.src}" alt="">`;
  }).join('');
  return `<div class="${gridClass}">${items}</div>`;
}

function renderTweetAudio(media) {
  const audios = (media || []).filter(m => m.type === 'audio');
  if (!audios.length) return '';
  return audios.map(a => {
    audioIdCounter++;
    return `
      <div class="tweet-audio">
        <button class="tweet-audio-play" aria-label="play">▶</button>
        <div class="tweet-audio-wave"></div>
        <span class="tweet-audio-time">0:00</span>
        <audio class="tweet-audio-el" src="${a.src}" preload="metadata"></audio>
      </div>`;
  }).join('');
}

function renderTweetMedia(media) {
  return renderTweetVisualMedia(media) + renderTweetAudio(media);
}

function renderTweetPost(p, extraClass = '') {
  return `
    <div class="tweet-post ${extraClass}">
      <div class="tweet-post-header">
        <span class="tweet-name">${p.name}</span>
        <span class="tweet-username">${p.username}</span>
      </div>
      <p class="tweet-text">${formatMentions(p.text)}</p>
      ${renderTweetMedia(p.media)}
      ${p.time ? `<span class="tweet-footer">${p.time}</span>` : ''}
    </div>`;
}

let currentTweetFilter = 'dev';
function trT(key, fallback) { return (window.i18n && window.i18n[key]) || fallback; }

function renderTweets(filter = 'dev') {
  const track = document.getElementById('tweetTrack');
  if (!track) return;
  currentTweetFilter = filter;

  const list = tweetsData.map((t, i) => Object.assign({}, t, { _i: i })).filter(t => t.category === filter);

  if (!list.length) {
    track.innerHTML = `<p style="color:var(--text-muted); padding: var(--gap-md);">${trT('tweets_empty', 'مافيش حاجة تجي قد')}</p>`;
    return;
  }

  track.innerHTML = list.map(raw => {
    const t = withProfile(raw);
    t.text = trT('tweet_' + raw._i, raw.text);
    const replies = (raw.replies || []).map((r, j) => {
      const rr = withProfile(r);
      rr.text = trT('tweet_' + raw._i + '_r' + (j + 1), r.text);

      if (t.username && !rr.text.includes(t.username)) rr.text = t.username + ' ' + rr.text;
      return rr;
    });
    const avatarsCol = replies.map(r => `
        <span class="tweet-thread-line"></span>
        <img class="tweet-avatar tweet-avatar-sm" src="${r.avatar}" alt="">
      `).join('');
    const repliesContent = replies.map(r => renderTweetPost(r, 'tweet-post-reply')).join('');

    return `
    <div class="tweet-card">
      <div class="tweet-thread">
        <div class="tweet-avatar-col">
          <img class="tweet-avatar" src="${t.avatar}" alt="">
          ${avatarsCol}
        </div>
        <div class="tweet-content-col">
          ${renderTweetPost(t)}
          ${repliesContent}
        </div>
      </div>
    </div>
  `;
  }).join('');

  initTweetAudioPlayers(track);
}
renderTweets();
document.addEventListener('langchange', () => renderTweets(currentTweetFilter));

function initTweetAudioPlayers(container) {
  container.querySelectorAll('.tweet-audio').forEach(box => {
    const audioEl = box.querySelector('.tweet-audio-el');
    const playBtn = box.querySelector('.tweet-audio-play');
    const timeEl  = box.querySelector('.tweet-audio-time');
    if (!audioEl || !playBtn) return;

    playBtn.addEventListener('click', () => {

      container.querySelectorAll('.tweet-audio-el').forEach(other => {
        if (other !== audioEl && !other.paused) {
          other.pause();
          const otherBtn = other.closest('.tweet-audio')?.querySelector('.tweet-audio-play');
          if (otherBtn) otherBtn.textContent = '▶';
        }
      });
      if (audioEl.paused) {
        audioEl.play();
        playBtn.textContent = '⏸';
      } else {
        audioEl.pause();
        playBtn.textContent = '▶';
      }
    });

    audioEl.addEventListener('timeupdate', () => {
      timeEl.textContent = formatAudioTime(audioEl.currentTime);
    });
    audioEl.addEventListener('loadedmetadata', () => {
      timeEl.textContent = formatAudioTime(audioEl.duration);
    });
    audioEl.addEventListener('ended', () => {
      playBtn.textContent = '▶';
    });
  });
}

function formatAudioTime(sec) {
  if (!isFinite(sec) || isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

document.querySelectorAll('.blog-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.blog-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTweets(btn.dataset.filter);
  });
});

function scrollTweets(dir) {
  const track = document.getElementById('tweetTrack');
  if (!track) return;
  const card = track.querySelector('.tweet-card');
  const step = card ? card.offsetWidth + 20 : 300;
  const isRtl = document.documentElement.dir === 'rtl';
  const delta = isRtl ? -dir * step : dir * step;
  track.scrollBy({ left: delta, behavior: 'smooth' });
}

document.getElementById('tweetNext')?.addEventListener('click', () => scrollTweets(1));
document.getElementById('tweetPrev')?.addEventListener('click', () => scrollTweets(-1));

document.addEventListener('click', (e) => {
  const media = e.target.closest('.tweet-media');
  if (!media) return;

  const lightbox = document.getElementById('mediaLightbox');
  const content  = document.getElementById('lightboxContent');
  if (!lightbox || !content) return;

  content.innerHTML = '';
  if (media.tagName === 'VIDEO') {
    const v = document.createElement('video');
    v.src = media.currentSrc || media.src;
    v.controls = true;
    v.autoplay = true;
    content.appendChild(v);
  } else {
    const img = document.createElement('img');
    img.src = media.src;
    content.appendChild(img);
  }
  lightbox.classList.add('active');
});

function closeMediaLightbox() {
  const lightbox = document.getElementById('mediaLightbox');
  const content  = document.getElementById('lightboxContent');
  if (content) content.innerHTML = '';
  if (lightbox) lightbox.classList.remove('active');
}

document.getElementById('lightboxClose')?.addEventListener('click', closeMediaLightbox);
document.getElementById('mediaLightbox')?.addEventListener('click', (e) => {
  if (e.target.id === 'mediaLightbox') closeMediaLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMediaLightbox();
});

const particlesEl = document.getElementById('tsparticles');
if (particlesEl && typeof tsParticles !== 'undefined') {
  tsParticles.load('tsparticles', {
    background: { color: '#000' },
    particles: {
      number:  { value: 60 },
      color:   { value: '#00ffff' },
      links: {
        enable:   true,
        color:    '#00ffff',
        distance: 130,
        opacity:  0.4
      },
      move: { enable: true, speed: 1 },
      size: { value: 2 }
    }
  });
}

(function startRandomWords() {
  const box = document.getElementById('randomWord');
  if (!box) return;

  const words = [
  'سبحان الله',
  'الحمد لله',
  'لا إله إلا الله',
  'الله أكبر',
  'أستغفر الله',
  'سبحان الله وبحمده',
  'سبحان الله العظيم',
  'لا حول ولا قوة إلا بالله',
  'اللهم صل وسلم على نبينا محمد',
  'سبحان الله والحمد لله ولا إله إلا الله والله أكبر',
  'لا إله إلا أنت سبحانك إني كنت من الظالمين',
  'حسبي الله ونعم الوكيل',
  'رضيت بالله ربا وبالإسلام دينا وبمحمد نبيا',
  'اللهم إني أسألك العفو والعافية',
  'يا حيّ يا قيّوم، برحمتك أستغيث، أصلح لي شأني كلّه، ولا تكلني إلى نفسي طرفة عين',
  'أستغفر الله الذي لا إله إلا هو الحي القيوم وأتوب إليه',
  'اللهم اغفر لي وارحمني واهدني وعافني وارزقني',
  'اللهم أعني على ذكرك وشكرك وحسن عبادتك',
  'سبحان الله عدد خلقه ورضا نفسه وزنة عرشه ومداد كلماته',
  'لا إله إلا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير',
  'اللهم إني أعوذ بك من الهم والحزن والعجز والكسل',
  'اللهم إني أعوذ بك من الجبن والبخل وضلع الدين وقهر الرجال',
  'اللهم إني أسألك الهدى والتقى والعفاف والغنى',
  'اللهم إني أعوذ بك من علم لا ينفع وقلب لا يخشع',
  'اللهم بارك لي فيما رزقتني وقني عذاب النار',
  'اللهم مصرف القلوب صرف قلوبنا على طاعتك',
  'اللهم إني ظلمت نفسي ظلما كثيرا ولا يغفر الذنوب إلا أنت',
  'اللهم إني أسألك علما نافعا ورزقا طيبا وعملا متقبلا',
  'اللهم عافني في بدني اللهم عافني في سمعي اللهم عافني في بصري',
  'اللهم إني أعوذ بك من الكفر والفقر وأعوذ بك من عذاب القبر'
];

  let current = Math.floor(Math.random() * words.length);

  function showNext() {
    box.style.opacity = '0';
    box.style.transform = 'translateY(8px)';
    setTimeout(() => {
      current = (current + 1) % words.length;
      box.textContent = words[current];
      box.style.opacity = '1';
      box.style.transform = 'translateY(0)';
    }, 400);
  }

  box.textContent = words[current];
  box.style.opacity = '1';
  box.style.transform = 'translateY(0)';

  setInterval(showNext, 3000);
})();

(function setFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
})();

