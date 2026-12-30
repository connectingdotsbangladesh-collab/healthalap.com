/* =========================================================
   Healthalap — Interactions, Facebook Reels, 20-Post Slider,
   HealthStory Disease Guides & Bilingual Search
   ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const DATA = window.HEALTHALAP_DATA || { reels: [], posts: [], guides: {}, getFbEmbedUrl: (u) => u };

  /* ---------- Modal body-scroll lock helper ---------- */
  const syncBodyLock = () => {
    const anyOpen = !!document.querySelector('.modal.open, .sheet.open');
    document.body.style.overflow = anyOpen ? 'hidden' : '';
  };

  /* ---------- Hero title split ---------- */
  const title = $('[data-split]');
  if (title) {
    const frag = document.createDocumentFragment();
    let i = 0;
    const wrap = (node) => {
      const w = document.createElement('span'); w.className = 'w';
      const inner = document.createElement('span');
      inner.style.setProperty('--wd', (0.15 + i++ * 0.09) + 's');
      inner.appendChild(node); w.appendChild(inner);
      return w;
    };
    [...title.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else frag.appendChild(wrap(document.createTextNode(part)));
        });
      } else frag.appendChild(wrap(n.cloneNode(true)));
    });
    title.innerHTML = ''; title.appendChild(frag);
  }

  /* ---------- HealthStory-inspired Rotating Bangla Hero Ticker ---------- */
  const tickerWord = $('#heroTickerWord');
  const tickerBtn = $('#heroTickerBtn');
  if (tickerWord && tickerBtn && !reduce) {
    const items = [
      { word: 'হৃদরোগ', guide: 'heart-attack' },
      { word: 'উচ্চ রক্তচাপ', guide: 'hypertension' },
      { word: 'ডায়াবেটিস', guide: 'diabetes' },
      { word: 'পাইলস', guide: 'piles' },
      { word: 'স্ট্রোক', guide: 'stroke' },
      { word: 'কিডনি সুরক্ষা', guide: 'kidney' }
    ];
    let idx = 0, ch = items[0].word.length, deleting = false, pause = 22;
    setInterval(() => {
      const cur = items[idx];
      if (pause > 0) { pause--; return; }
      if (!deleting) {
        ch++;
        tickerWord.textContent = cur.word.slice(0, ch);
        if (ch >= cur.word.length) { deleting = true; pause = 24; }
      } else {
        ch--;
        tickerWord.textContent = cur.word.slice(0, ch);
        if (ch <= 0) {
          deleting = false;
          idx = (idx + 1) % items.length;
          tickerBtn.dataset.openGuide = items[idx].guide;
          pause = 4;
        }
      }
    }, 80);
  }

  /* ---------- Loader ---------- */
  const start = () => {
    if (document.body.classList.contains('loaded')) return;
    document.body.classList.add('loaded');
    setTimeout(() => title && title.classList.add('in'), 150);
    $$('.hero [data-reveal]').forEach((el) => el.classList.add('in'));
  };
  window.addEventListener('load', () => setTimeout(start, reduce ? 0 : 650));
  setTimeout(start, 2200);

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach((el) => { if (!el.closest('.hero')) io.observe(el); });

  /* ---------- Counters ---------- */
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1500;
      const tick = (t) => {
        const p = clamp((t - t0) / dur), eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(to * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick); cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => cio.observe(el));

  /* ---------- Mission word highlight ---------- */
  const mText = $('[data-highlight]');
  const hlWords = ['emergencies.', 'Healthalap', 'real', 'doctors,', 'plain', 'language', 'honest', 'conversation'];
  let mWords = [];
  if (mText) {
    const words = mText.textContent.trim().split(/\s+/);
    mText.innerHTML = words.map((w) => `<span class="mw${hlWords.some((h) => w.startsWith(h)) ? ' hl' : ''}">${w}</span>`).join(' ');
    mWords = $$('.mw', mText);
  }

  /* ---------- Scroll-driven animations ---------- */
  const nav = $('#nav');
  const bar = $('.scroll-progress span');
  const heroMedia = $('#heroMedia');
  const mission = $('#mission');
  const formats = $('#formats');
  const track = $('#formatsTrack');
  const fProg = $('.formats-progress span');
  const steps = $('#steps');
  const stepsLine = $('.steps-line span');
  const stepEls = $$('.step');
  const backTop = $('#backTop');

  let vh = innerHeight, vw = innerWidth, trackDist = 0;
  const layout = () => {
    vh = innerHeight; vw = innerWidth;
    if (track && formats) {
      trackDist = Math.max(0, track.scrollWidth - vw);
      formats.style.height = (trackDist + vh) + 'px';
    }
  };

  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY;
    const docH = Math.max(1, document.documentElement.scrollHeight - vh);
    if (bar) bar.style.transform = `scaleX(${clamp(y / docH)})`;
    if (backTop) backTop.classList.toggle('show', y > 650);

    nav.classList.toggle('scrolled', y > 10);
    if (!nav.classList.contains('open')) {
      if (y > lastY + 4 && y > 400) nav.classList.add('hidden');
      else if (y < lastY - 4 || y < 400) nav.classList.remove('hidden');
    }
    lastY = y;

    if (heroMedia && !reduce) {
      const r = heroMedia.parentElement.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.9));
      heroMedia.style.setProperty('--s', (0.86 + 0.14 * p).toFixed(4));
      heroMedia.style.setProperty('--r', (40 - 16 * p).toFixed(1) + 'px');
    }

    if (mission && mWords.length) {
      const r = mission.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, mission.offsetHeight - vh));
      const lit = Math.floor(clamp(p * 1.2) * mWords.length);
      mWords.forEach((w, i) => w.classList.toggle('on', i < lit));
    }

    if (formats && track) {
      const r = formats.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, formats.offsetHeight - vh));
      track.style.transform = `translate3d(${-p * trackDist}px,0,0)`;
      if (fProg) fProg.style.transform = `scaleX(${p})`;
    }

    if (steps) {
      const r = steps.getBoundingClientRect();
      const p = clamp((vh * 0.6 - r.top) / Math.max(1, r.height));
      stepsLine.style.transform = `scaleY(${p})`;
      stepEls.forEach((s) => s.classList.toggle('lit', s.getBoundingClientRect().top < vh * 0.6));
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  addEventListener('resize', () => { layout(); onScroll(); positionPill(); });
  addEventListener('load', () => { layout(); onScroll(); });
  layout(); onScroll();

  if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Active nav link & Disease Dropdown ---------- */
  const links = $$('.nav-links > a');
  const sio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach((s) => sio.observe(s));

  const diseaseDrop = $('#diseaseDrop');
  if (diseaseDrop) {
    const btn = $('.nav-drop-btn', diseaseDrop);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = diseaseDrop.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', (e) => {
      if (!diseaseDrop.contains(e.target)) { diseaseDrop.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger');
  const closeMobile = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('.mobile-menu a, .mobile-menu button').forEach((el) => el.addEventListener('click', closeMobile));

  /* ---------- Segmented control (Do's & Don'ts) ---------- */
  const seg = $('.segmented');
  const pill = $('.seg-pill');
  function positionPill() {
    if (!seg) return;
    const b = $('button.active', seg);
    if (!b) return;
    pill.style.width = b.offsetWidth + 'px';
    pill.style.transform = `translateX(${b.offsetLeft - 6}px)`;
    seg.dataset.active = b.dataset.panel;
  }
  if (seg) {
    $$('button', seg).forEach((b) => b.addEventListener('click', () => {
      $$('button', seg).forEach((x) => x.classList.toggle('active', x === b));
      $$('.panel').forEach((p) => p.classList.toggle('active', p.dataset.panel === b.dataset.panel));
      positionPill();
    }));
    positionPill();
    document.fonts && document.fonts.ready.then(positionPill);
  }

  /* ---------- Flip cards ---------- */
  $$('.flip').forEach((f) => {
    const t = () => f.classList.toggle('flipped');
    f.addEventListener('click', t);
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } });
  });

  /* ---------- Spotlight + magnetic ---------- */
  if (fine && !reduce) {
    $$('.spot').forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', e.clientX - r.left + 'px');
      el.style.setProperty('--my', e.clientY - r.top + 'px');
    }));
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
    const sub = $('.sub-card'), glow = $('.sub-glow');
    if (sub && glow) sub.addEventListener('pointermove', (e) => {
      const r = sub.getBoundingClientRect();
      glow.style.setProperty('--gx', ((e.clientX - r.left) / r.width) * 100 + '%');
      glow.style.setProperty('--gy', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  }

  /* ---------- Podcast player preview ---------- */
  const wave = $('#wave'), pp = $('#ppBtn'), tEl = $('#ppTime');
  if (wave) {
    const N = 64, total = 42 * 60 + 18;
    for (let i = 0; i < N; i++) {
      const b = document.createElement('i');
      const h = 20 + Math.abs(Math.sin(i * 0.55) * 55) + Math.random() * 25;
      b.style.setProperty('--h', Math.min(100, h) + '%');
      b.style.setProperty('--dl', (-Math.random()).toFixed(2) + 's');
      wave.appendChild(b);
    }
    const bars = $$('i', wave);
    let playing = false, sec = 0, timer;
    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const render = () => {
      const p = sec / total;
      bars.forEach((b, i) => b.classList.toggle('done', i / N < p));
      tEl.textContent = `${fmt(sec)} / ${fmt(total)}`;
    };
    pp.addEventListener('click', () => {
      playing = !playing;
      pp.classList.toggle('playing', playing); wave.classList.toggle('playing', playing);
      pp.setAttribute('aria-label', playing ? 'Pause preview' : 'Play preview');
      clearInterval(timer);
      if (playing) timer = setInterval(() => { sec = (sec + 7) % total; render(); }, 120);
    });
    wave.addEventListener('click', (e) => {
      const r = wave.getBoundingClientRect();
      sec = Math.round(clamp((e.clientX - r.left) / r.width) * total); render();
    });
  }

  /* =========================================================
     FACEBOOK REELS CAROUSEL + INLINE EMBED + THEATER MODAL
     ========================================================= */
  const reelsTrack = $('#reelsTrack');
  const reelsFilter = $('#reelsFilter');
  const reelModal = $('#reelModal');
  let activeReelIdx = 0;

  function renderReels(cat = 'all') {
    if (!reelsTrack) return;
    const list = cat === 'all' ? DATA.reels : DATA.reels.filter((r) => r.category === cat);
    reelsTrack.innerHTML = list.map((r) => {
      const origIdx = DATA.reels.indexOf(r);
      return `
        <article class="rcard" data-reel-idx="${origIdx}">
          <div class="rcard-stage">
            <img class="rcard-poster" src="${r.poster}" alt="${r.titleBn}" loading="lazy" />
            <div class="rcard-shade"></div>
            <div class="rcard-top">
              <span class="r-badge">${r.badge}</span>
              <span class="r-dur">${r.duration}</span>
            </div>
            <button type="button" class="rcard-play" data-inline-reel="${origIdx}" aria-label="Play ${r.titleEn}">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <div class="rcard-stat">
              <span>▶ ${r.views} views</span>
              <span>Facebook Reel</span>
            </div>
          </div>
          <div class="rcard-body">
            <span class="rcard-cat bn">${r.categoryLabel}</span>
            <h3 class="bn">${r.titleBn}</h3>
            <p class="rcard-en">${r.titleEn}</p>
            <div class="rcard-foot">
              <button type="button" class="rcard-act" data-theater-reel="${origIdx}">Theater view ⤢</button>
              <a href="${r.fbUrl}" target="_blank" rel="noopener" class="rcard-fb">Watch on Facebook ↗</a>
            </div>
          </div>
        </article>`;
    }).join('');
    reelsTrack.scrollLeft = 0;
  }

  // Inline live Facebook video embed swap (HealthStory BD style)
  if (reelsTrack) {
    renderReels('all');
    reelsTrack.addEventListener('click', (e) => {
      const playBtn = e.target.closest('[data-inline-reel]');
      if (playBtn) {
        const idx = +playBtn.dataset.inlineReel;
        const reel = DATA.reels[idx];
        const stage = playBtn.closest('.rcard-stage');
        // Stop any other inline embed first
        $$('.rcard-embed', reelsTrack).forEach((fr) => {
          const card = fr.closest('.rcard');
          if (card) {
            const cIdx = +card.dataset.reelIdx;
            const cReel = DATA.reels[cIdx];
            card.querySelector('.rcard-stage').innerHTML = `
              <img class="rcard-poster" src="${cReel.poster}" alt="${cReel.titleBn}" />
              <div class="rcard-shade"></div>
              <div class="rcard-top"><span class="r-badge">${cReel.badge}</span><span class="r-dur">${cReel.duration}</span></div>
              <button type="button" class="rcard-play" data-inline-reel="${cIdx}" aria-label="Play ${cReel.titleEn}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
              <div class="rcard-stat"><span>▶ ${cReel.views} views</span><span>Facebook Reel</span></div>`;
          }
        });
        const w = Math.round(stage.clientWidth || 320);
        const mediaHtml = reel.video
          ? `<video class="rcard-embed" src="${reel.video}" poster="${reel.poster}" controls autoplay playsinline></video>`
          : `<iframe class="rcard-embed" src="${DATA.getFbEmbedUrl(reel.fbUrl, w)}" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen="true" title="${reel.titleEn}"></iframe>`;
        stage.innerHTML = `
          ${mediaHtml}
          <button type="button" class="rcard-close-inline" data-reset-reel="${idx}" aria-label="Stop video">✕</button>`;
        return;
      }
      const resetBtn = e.target.closest('[data-reset-reel]');
      if (resetBtn) {
        const idx = +resetBtn.dataset.resetReel;
        const r = DATA.reels[idx];
        resetBtn.closest('.rcard-stage').innerHTML = `
          <img class="rcard-poster" src="${r.poster}" alt="${r.titleBn}" />
          <div class="rcard-shade"></div>
          <div class="rcard-top"><span class="r-badge">${r.badge}</span><span class="r-dur">${r.duration}</span></div>
          <button type="button" class="rcard-play" data-inline-reel="${idx}" aria-label="Play ${r.titleEn}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
          <div class="rcard-stat"><span>▶ ${r.views} views</span><span>Facebook Reel</span></div>`;
        return;
      }
      const thBtn = e.target.closest('[data-theater-reel]');
      if (thBtn) openReelModal(+thBtn.dataset.theaterReel);
    });
  }

  if (reelsFilter) {
    $$('.fpill', reelsFilter).forEach((btn) => btn.addEventListener('click', () => {
      $$('.fpill', reelsFilter).forEach((x) => x.classList.toggle('active', x === btn));
      renderReels(btn.dataset.cat);
    }));
  }
  const reelsPrev = $('#reelsPrev'), reelsNext = $('#reelsNext');
  if (reelsPrev && reelsNext && reelsTrack) {
    reelsPrev.addEventListener('click', () => reelsTrack.scrollBy({ left: -360, behavior: 'smooth' }));
    reelsNext.addEventListener('click', () => reelsTrack.scrollBy({ left: 360, behavior: 'smooth' }));
  }

  let reelUseFbEmbed = false;
  function renderReelModalPlayer(r) {
    const useFb = reelUseFbEmbed || !r.video;
    const modeBtn = $('#rmModeBtn');
    if (modeBtn) {
      modeBtn.style.display = r.video ? '' : 'none';
      modeBtn.textContent = useFb ? 'Switch to Instant HD' : 'Try Facebook Embed';
    }
    $('#rmEmbed').innerHTML = useFb
      ? `<iframe src="${DATA.getFbEmbedUrl(r.fbUrl, 380)}" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen="true" title="${r.titleEn}"></iframe>`
      : `<video src="${r.video}" poster="${r.poster}" controls autoplay playsinline></video>`;
  }

  function openReelModal(idx) {
    if (!reelModal || !DATA.reels.length) return;
    activeReelIdx = (idx + DATA.reels.length) % DATA.reels.length;
    reelUseFbEmbed = false;
    const r = DATA.reels[activeReelIdx];
    $('#rmCat').textContent = `${r.badge} · ${r.categoryLabel}`;
    $('#rmTitleBn').textContent = r.titleBn;
    $('#rmTitleEn').textContent = r.titleEn;
    $('#rmSummary').textContent = r.summaryBn;
    $('#rmMeta').innerHTML = `<span>⏱ ${r.duration}</span><span>▶ ${r.views} Facebook views</span><span>HealthAlap Official</span>`;
    $('#rmFbLink').href = r.fbUrl;
    const gBtn = $('#rmGuideBtn');
    if (r.guide && DATA.guides[r.guide]) {
      gBtn.style.display = '';
      gBtn.onclick = () => { closeReelModal(); openGuide(r.guide); };
    } else gBtn.style.display = 'none';
    renderReelModalPlayer(r);
    const modeBtn = $('#rmModeBtn');
    if (modeBtn) modeBtn.onclick = () => { reelUseFbEmbed = !reelUseFbEmbed; renderReelModalPlayer(r); };
    reelModal.classList.add('open');
    reelModal.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  }
  function closeReelModal() {
    if (!reelModal) return;
    reelModal.classList.remove('open');
    reelModal.setAttribute('aria-hidden', 'true');
    $('#rmEmbed').innerHTML = '';
    syncBodyLock();
  }
  if (reelModal) {
    $$('[data-close-reel]', reelModal).forEach((b) => b.addEventListener('click', closeReelModal));
    $('#rmPrev').addEventListener('click', () => openReelModal(activeReelIdx - 1));
    $('#rmNext').addEventListener('click', () => openReelModal(activeReelIdx + 1));
  }

  /* =========================================================
     20 HEALTHALAP POSTS INTERACTIVE SLIDER + LIGHTBOX
     ========================================================= */
  const postsTrack = $('#postsTrack');
  const postsFilter = $('#postsFilter');
  const postsCounter = $('#postsCounter');
  const postsRailFill = $('#postsRailFill');
  const postsAutoBtn = $('#postsAutoBtn');
  const postModal = $('#postModal');

  let filteredPosts = [...DATA.posts];
  let activePostIdx = 0;
  let autoSlide = !reduce;
  let autoTimer = null;
  let postsPaused = false;

  function renderPosts(cat = 'all') {
    if (!postsTrack) return;
    filteredPosts = cat === 'all' ? [...DATA.posts] : DATA.posts.filter((p) => p.category === cat);
    postsTrack.innerHTML = filteredPosts.map((p, idx) => `
      <button type="button" class="pcard" data-post-idx="${idx}" aria-label="Post ${p.num}: ${p.titleBn}">
        <div class="pcard-img">
          <img src="${p.image}" alt="${p.topic} — ${p.titleBn}" loading="lazy" />
        </div>
        <div class="pcard-bar">
          <div class="pcard-meta">
            <span>#${p.num}</span>
            <span class="src">Source: ${p.sourceName}</span>
          </div>
          <strong class="bn">${p.titleBn}</strong>
          <span>Read caption &amp; source →</span>
        </div>
      </button>
    `).join('');
    postsTrack.scrollLeft = 0;
    updatePostsIndicator();
  }

  function updatePostsIndicator() {
    if (!postsTrack || !filteredPosts.length) return;
    const maxScroll = Math.max(1, postsTrack.scrollWidth - postsTrack.clientWidth);
    const ratio = clamp(postsTrack.scrollLeft / maxScroll);
    const approx = Math.min(filteredPosts.length, Math.max(1, Math.round(ratio * (filteredPosts.length - 1)) + 1));
    if (postsCounter) postsCounter.textContent = `${String(approx).padStart(2, '0')} / ${String(filteredPosts.length).padStart(2, '0')}`;
    if (postsRailFill) postsRailFill.style.width = `${Math.max(8, ratio * 100)}%`;
  }

  function stepPosts(dir = 1) {
    if (!postsTrack) return;
    const card = $('.pcard', postsTrack);
    const step = (card ? card.offsetWidth + 22 : 340);
    const maxScroll = postsTrack.scrollWidth - postsTrack.clientWidth;
    if (dir > 0 && postsTrack.scrollLeft >= maxScroll - 16) {
      postsTrack.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir < 0 && postsTrack.scrollLeft <= 8) {
      postsTrack.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      postsTrack.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
  }

  function restartAutoSlide() {
    clearInterval(autoTimer);
    if (autoSlide && !reduce) {
      autoTimer = setInterval(() => {
        if (!postsPaused && !document.querySelector('.modal.open, .sheet.open')) stepPosts(1);
      }, 3600);
    }
  }

  if (postsTrack) {
    renderPosts('all');
    postsTrack.addEventListener('scroll', updatePostsIndicator, { passive: true });
    postsTrack.addEventListener('mouseenter', () => { postsPaused = true; });
    postsTrack.addEventListener('mouseleave', () => { postsPaused = false; });
    postsTrack.addEventListener('touchstart', () => { postsPaused = true; }, { passive: true });
    postsTrack.addEventListener('touchend', () => { setTimeout(() => { postsPaused = false; }, 3500); }, { passive: true });

    // Smooth mouse drag-to-scroll on desktop
    let isDown = false, startX = 0, startScroll = 0, dragged = false;
    postsTrack.addEventListener('mousedown', (e) => {
      isDown = true; dragged = false; startX = e.pageX; startScroll = postsTrack.scrollLeft;
      postsTrack.classList.add('dragging');
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) dragged = true;
      postsTrack.scrollLeft = startScroll - dx * 1.15;
    });
    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      postsTrack.classList.remove('dragging');
    });

    postsTrack.addEventListener('click', (e) => {
      if (dragged) { e.preventDefault(); dragged = false; return; }
      const card = e.target.closest('[data-post-idx]');
      if (card) openPostModal(filteredPosts[+card.dataset.postIdx].num);
    });

    $('#postsPrev').addEventListener('click', () => stepPosts(-1));
    $('#postsNext').addEventListener('click', () => stepPosts(1));
    if (postsAutoBtn) {
      postsAutoBtn.classList.toggle('active', autoSlide);
      postsAutoBtn.setAttribute('aria-pressed', autoSlide);
      postsAutoBtn.addEventListener('click', () => {
        autoSlide = !autoSlide;
        postsAutoBtn.classList.toggle('active', autoSlide);
        postsAutoBtn.setAttribute('aria-pressed', autoSlide);
        restartAutoSlide();
      });
    }
    restartAutoSlide();
  }

  if (postsFilter) {
    $$('.fpill', postsFilter).forEach((btn) => btn.addEventListener('click', () => {
      $$('.fpill', postsFilter).forEach((x) => x.classList.toggle('active', x === btn));
      renderPosts(btn.dataset.cat);
    }));
  }

  function openPostModal(numStr) {
    if (!postModal) return;
    const idx = DATA.posts.findIndex((p) => p.num === String(numStr).padStart(2, '0'));
    if (idx === -1) return;
    activePostIdx = idx;
    const p = DATA.posts[idx];
    $('#pmImg').src = p.image;
    $('#pmImg').alt = `${p.topic} — ${p.titleBn}`;
    $('#pmNum').textContent = `#${p.num} / ${DATA.posts.length}`;
    $('#pmCat').textContent = p.categoryLabel;
    $('#pmTitle').textContent = p.titleBn;
    $('#pmCaption').textContent = p.caption;
    $('#pmTags').innerHTML = p.hashtags.map((t) => `<span>${t}</span>`).join('');
    const src = $('#pmSource');
    src.href = p.sourceUrl;
    src.textContent = `সূত্র (${p.sourceName}): ${p.sourceUrl} ↗`;
    $('#pmShare').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(p.sourceUrl)}&quote=${encodeURIComponent(p.titleBn + ' — Healthalap')}`;
    const copyBtn = $('#pmCopy');
    copyBtn.textContent = 'Copy Bangla Caption';
    copyBtn.onclick = () => {
      const fullText = `${p.caption}\n\nসূত্র: ${p.sourceName} — ${p.sourceUrl}\n${p.hashtags.join(' ')}\n\nএটি সাধারণ স্বাস্থ্যতথ্য, চিকিৎসকের পরামর্শের বিকল্প নয়।`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(fullText).then(() => {
          copyBtn.textContent = '✓ Copied! কপি হয়েছে';
          setTimeout(() => { copyBtn.textContent = 'Copy Bangla Caption'; }, 2000);
        });
      }
    };
    const gBtn = $('#pmGuideBtn');
    if (p.guide && DATA.guides[p.guide]) {
      gBtn.style.display = '';
      gBtn.textContent = `Open ${DATA.guides[p.guide].nameEn} Guide →`;
      gBtn.onclick = () => { closePostModal(); openGuide(p.guide); };
    } else gBtn.style.display = 'none';

    postModal.classList.add('open');
    postModal.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  }
  function closePostModal() {
    if (!postModal) return;
    postModal.classList.remove('open');
    postModal.setAttribute('aria-hidden', 'true');
    syncBodyLock();
  }
  if (postModal) {
    $$('[data-close-post]', postModal).forEach((b) => b.addEventListener('click', closePostModal));
    $('#pmPrev').addEventListener('click', () => openPostModal(DATA.posts[(activePostIdx - 1 + DATA.posts.length) % DATA.posts.length].num));
    $('#pmNext').addEventListener('click', () => openPostModal(DATA.posts[(activePostIdx + 1) % DATA.posts.length].num));
  }

  /* =========================================================
     DISEASE GUIDE FULL-VIEW SHEET (HealthStory Disease Pages)
     ========================================================= */
  const sheet = $('#diseaseSheet');
  const sheetTabs = $('#sheetTabs');
  const sheetContent = $('#sheetContent');

  function openGuide(key, updateHash = true) {
    const g = DATA.guides[key];
    if (!g || !sheet) return;
    if (diseaseDrop) diseaseDrop.classList.remove('open');
    if (updateHash && location.hash !== `#guide/${key}`) history.pushState(null, '', `#guide/${key}`);

    sheetTabs.innerHTML = Object.values(DATA.guides).map((item) =>
      `<button type="button" class="${item.key === key ? 'active' : ''}" data-switch-guide="${item.key}">${item.nameEn}</button>`
    ).join('');

    const relatedReels = (g.reelIds || []).map((id) => DATA.reels.find((r) => r.id === id)).filter(Boolean);
    const relatedPosts = (g.postNums || []).map((n) => DATA.posts.find((p) => p.num === n)).filter(Boolean);

    sheetContent.innerHTML = `
      <div class="dg-hero">
        <div>
          <div class="dg-badges">${g.badges.map((b) => `<span>${b}</span>`).join('')}</div>
          <h2>${g.headline}</h2>
          <p class="bn">${g.nameEn} · ${g.nameBn}</p>
          <p>${g.lead}</p>
        </div>
        <div class="dg-kpi">
          <strong>${g.kpiValue}</strong>
          <span>${g.kpiLabel}</span>
        </div>
      </div>

      <div class="dg-body">
        <div class="dg-block">
          <span class="eyebrow">The Mechanism</span>
          <h3>${g.mechanismTitle}</h3>
          <p>${g.mechanismIntro}</p>
          <div class="dg-cards-3">
            ${g.mechanisms.map((m) => `<div class="dg-card"><h4>${m.title}</h4><p>${m.desc}</p></div>`).join('')}
          </div>
          <div class="dg-risks">
            ${g.riskFactors.map((rf) => `<span>⚠ ${rf}</span>`).join('')}
          </div>
        </div>

        <div class="dg-block">
          <span class="eyebrow">Warning Signals</span>
          <h3>Recognize the Symptoms</h3>
          <p>${g.symptomsIntro}</p>
          <div class="dg-cards-2">
            ${g.symptoms.map((s) => `<div class="dg-card"><span class="dg-tag">${s.tag}</span><h4>${s.title}</h4><p>${s.desc}</p></div>`).join('')}
          </div>
        </div>

        <div class="dg-block">
          <span class="eyebrow">Management Plan</span>
          <h3>${g.actionTitle}</h3>
          <div class="dg-cards-3">
            ${g.actions.map((a, idx) => `<div class="dg-card"><span class="dg-step-n">${idx + 1}</span><h4>${a.title}</h4><p>${a.desc}</p></div>`).join('')}
          </div>
          <div class="dg-callout">
            <strong>${g.calloutTitle}</strong>
            <p>${g.calloutDesc}</p>
          </div>
        </div>

        <div class="dg-block">
          <span class="eyebrow">Daily Habits</span>
          <h3>${g.habitsTitle}</h3>
          <div class="dg-cards-2">
            ${g.habits.map((h) => `<div class="dg-card"><h4>✓ ${h.title}</h4><p>${h.desc}</p></div>`).join('')}
          </div>
        </div>

        ${(relatedReels.length || relatedPosts.length) ? `
          <div class="dg-block">
            <span class="eyebrow">Watch &amp; Save on Healthalap</span>
            <h3>Related Reels &amp; Visual Posts</h3>
            <div class="dg-related">
              ${relatedReels.map((r) => `<button type="button" class="dg-rel-btn" data-sheet-reel="${DATA.reels.indexOf(r)}"><img src="${r.poster}" alt="" /><span class="bn">▶ Reel: ${r.titleBn}</span></button>`).join('')}
              ${relatedPosts.map((p) => `<button type="button" class="dg-rel-btn" data-sheet-post="${p.num}"><img src="${p.image}" alt="" /><span class="bn">📌 Post #${p.num}: ${p.titleBn}</span></button>`).join('')}
            </div>
          </div>` : ''}

        <div class="dg-block">
          <span class="eyebrow">Common Questions</span>
          <h3>${g.nameEn} FAQ</h3>
          <div class="acc">
            ${g.faqs.map((f, idx) => `<details ${idx === 0 ? 'open' : ''}><summary>${f.q}<i></i></summary><div class="acc-body"><p>${f.a}</p></div></details>`).join('')}
          </div>
        </div>
      </div>
    `;

    sheetContent.scrollTop = 0;
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  }

  function closeGuide() {
    if (!sheet) return;
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
    if (location.hash.startsWith('#guide/')) history.replaceState(null, '', '#topics');
    syncBodyLock();
  }

  if (sheet) {
    $$('[data-close-sheet]', sheet).forEach((b) => b.addEventListener('click', closeGuide));
    sheetTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-switch-guide]');
      if (btn) openGuide(btn.dataset.switchGuide);
    });
    sheetContent.addEventListener('click', (e) => {
      const rBtn = e.target.closest('[data-sheet-reel]');
      if (rBtn) { closeGuide(); openReelModal(+rBtn.dataset.sheetReel); return; }
      const pBtn = e.target.closest('[data-sheet-post]');
      if (pBtn) { closeGuide(); openPostModal(pBtn.dataset.sheetPost); }
    });
  }

  // Global delegated triggers for guides & posts
  document.addEventListener('click', (e) => {
    const gEl = e.target.closest('[data-open-guide]');
    if (gEl) { e.preventDefault(); openGuide(gEl.dataset.openGuide); return; }
    const pEl = e.target.closest('[data-open-post]');
    if (pEl) { e.preventDefault(); openPostModal(pEl.dataset.openPost); return; }
    const fReel = e.target.closest('[data-play-featured-reel]');
    if (fReel) {
      closeHeroModal();
      const idx = DATA.reels.findIndex((r) => r.id === '2711978869231149');
      openReelModal(idx >= 0 ? idx : 0);
    }
  });

  // Support deep hash links (#guide/diabetes, etc.)
  const checkHashGuide = () => {
    const m = location.hash.match(/^#guide\/([a-z-]+)$/);
    if (m && DATA.guides[m[1]]) openGuide(m[1], false);
  };
  window.addEventListener('hashchange', checkHashGuide);
  checkHashGuide();

  /* =========================================================
     QUICK BILINGUAL SEARCH MODAL (Ctrl+K / Header Icon)
     ========================================================= */
  const searchModal = $('#searchModal');
  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');

  function renderSearch(q = '') {
    if (!searchResults) return;
    const term = q.trim().toLowerCase();
    const out = [];
    Object.values(DATA.guides).forEach((g) => {
      const hay = `${g.nameEn} ${g.nameBn} ${g.headline} ${g.lead} ${g.riskFactors.join(' ')}`.toLowerCase();
      if (!term || hay.includes(term)) out.push({ type: 'Disease Guide', title: `${g.nameEn} · ${g.nameBn}`, sub: g.headline, action: () => { closeSearch(); openGuide(g.key); } });
    });
    DATA.reels.forEach((r, idx) => {
      const hay = `${r.titleBn} ${r.titleEn} ${r.summaryBn} ${r.categoryLabel}`.toLowerCase();
      if (!term || hay.includes(term)) out.push({ type: 'FB Reel', title: r.titleBn, sub: `${r.titleEn} (${r.duration})`, action: () => { closeSearch(); openReelModal(idx); } });
    });
    DATA.posts.forEach((p) => {
      const hay = `${p.num} ${p.topic} ${p.titleBn} ${p.caption} ${p.hashtags.join(' ')} ${p.sourceName}`.toLowerCase();
      if (!term || hay.includes(term)) out.push({ type: `Post #${p.num}`, title: p.titleBn, sub: `${p.topic} · Source: ${p.sourceName}`, action: () => { closeSearch(); openPostModal(p.num); } });
    });

    const slice = out.slice(0, term ? 24 : 9);
    if (!slice.length) {
      searchResults.innerHTML = `<div style="padding:28px;text-align:center;color:var(--muted)">No matching guide, reel or post found for “${q}”. Try “stroke”, “diabetes”, “কিডনি” or “লবণ”.</div>`;
      return;
    }
    searchResults.innerHTML = slice.map((item, i) => `
      <button type="button" class="sr-item" data-sr-i="${i}">
        <div><strong class="bn">${item.title}</strong><small>${item.sub}</small></div>
        <span class="sr-type">${item.type}</span>
      </button>`).join('');
    searchResults._actions = slice.map((x) => x.action);
  }

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add('open');
    searchModal.setAttribute('aria-hidden', 'false');
    renderSearch(searchInput.value);
    setTimeout(() => searchInput && searchInput.focus(), 60);
    syncBodyLock();
  }
  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove('open');
    searchModal.setAttribute('aria-hidden', 'true');
    syncBodyLock();
  }

  const openSearchBtn = $('#openSearchBtn');
  if (openSearchBtn) openSearchBtn.addEventListener('click', openSearch);
  if (searchModal) {
    $$('[data-close-search]', searchModal).forEach((b) => b.addEventListener('click', closeSearch));
    searchInput.addEventListener('input', (e) => renderSearch(e.target.value));
    searchResults.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sr-i]');
      if (btn && searchResults._actions) searchResults._actions[+btn.dataset.srI]();
    });
  }

  /* ---------- Accordion (animated details) ---------- */
  $$('.acc details').forEach((d) => {
    const s = $('summary', d);
    s.addEventListener('click', (e) => {
      if (reduce) return;
      e.preventDefault();
      if (d.dataset.animating) return;
      d.dataset.animating = 1;
      const startH = d.offsetHeight;
      if (d.open) {
        const endH = s.offsetHeight;
        d.animate({ height: [startH + 'px', endH + 'px'] }, { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' })
          .onfinish = () => { d.open = false; delete d.dataset.animating; };
      } else {
        d.style.height = startH + 'px'; d.open = true;
        const endH = d.scrollHeight; d.style.height = '';
        d.animate({ height: [startH + 'px', endH + 'px'] }, { duration: 550, easing: 'cubic-bezier(.22,1,.36,1)' })
          .onfinish = () => { delete d.dataset.animating; };
      }
    });
  });

  /* ---------- Contact Form (HealthStory validation) ---------- */
  const cForm = $('#contactForm');
  const cStatus = $('#contactStatus');
  if (cForm && cStatus) {
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = cForm.email.value.trim();
      const phone = cForm.phone.value.trim().replace(/[\s-]/g, '');
      const validPhone = /^(\+?880|0)?1[3-9]\d{8}$/.test(phone);
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        cStatus.className = 'cf-msg err';
        cStatus.textContent = 'Please enter a valid email address.';
        cForm.email.focus();
        return;
      }
      if (!validPhone) {
        cStatus.className = 'cf-msg err';
        cStatus.textContent = 'Enter a valid BD mobile number (e.g. 017XXXXXXXX).';
        cForm.phone.focus();
        return;
      }
      cStatus.className = 'cf-msg';
      cStatus.textContent = '✓ ধন্যবাদ! Your message has been received by the Healthalap team.';
      cForm.reset();
    });
  }

  /* ---------- Newsletter ---------- */
  const form = $('#subForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.classList.add('done');
    form.innerHTML = '<span style="padding:14px 20px;font-weight:600;color:#5FE3C2">✓ You\'re on the list — ধন্যবাদ! See you Friday.</span>';
  });

  /* ---------- Hero Featured Modal ---------- */
  const heroModal = $('#modal');
  const openHeroModal = () => { heroModal.classList.add('open'); heroModal.setAttribute('aria-hidden', 'false'); syncBodyLock(); };
  const closeHeroModal = () => { heroModal.classList.remove('open'); heroModal.setAttribute('aria-hidden', 'true'); syncBodyLock(); };
  $$('[data-open-modal]').forEach((b) => b.addEventListener('click', openHeroModal));
  $$('[data-close]', heroModal).forEach((b) => b.addEventListener('click', closeHeroModal));

  /* ---------- Global keyboard shortcuts ---------- */
  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal.classList.contains('open')) closeSearch(); else openSearch();
      return;
    }
    if (e.key === 'Escape') {
      closeHeroModal(); closePostModal(); closeReelModal(); closeGuide(); closeSearch();
      return;
    }
    if (postModal && postModal.classList.contains('open')) {
      if (e.key === 'ArrowLeft') openPostModal(DATA.posts[(activePostIdx - 1 + DATA.posts.length) % DATA.posts.length].num);
      if (e.key === 'ArrowRight') openPostModal(DATA.posts[(activePostIdx + 1) % DATA.posts.length].num);
    } else if (reelModal && reelModal.classList.contains('open')) {
      if (e.key === 'ArrowLeft') openReelModal(activeReelIdx - 1);
      if (e.key === 'ArrowRight') openReelModal(activeReelIdx + 1);
    }
  });

  /* ---------- Year ---------- */
  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
})();
