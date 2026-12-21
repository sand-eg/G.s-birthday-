(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Exact User Content ---------- */
  const PHOTOS = [
    {
      src: 'photos/1.jpg',
      alt: 'صورة مع أبونا و ٧ أشخاص',
      story: 'هنا كنت مبسوطة اوي علشان كان وسطنا البطل و اتبسط انه بدأ معانا الحكاية'
    },
    {
      src: 'photos/2.jpg',
      alt: 'صورة جماعية لـ ١٩ شخص',
      story: 'وجودك في اي حاجة مهم و مميز و بيخليني مبسوطة انت شاطر اوي في اي حاجة بتعملها 🤩🤩 بصليلك تفضل تخدم من قلبك و تفضل مميز و شاطر و ينجح دايما عمل ايديك'
    },
    {
      src: 'photos/3.jpg',
      alt: 'صورة المهرجان مع اتنين لابسين أصفر',
      story: 'هنا كنا في المهرجان و كنت مبسوطة بيك و انت بتلف و بتدي من قلبك وسط ولادك'
    },
    {
      src: 'photos/4.jpg',
      alt: 'صورة أمام تمثال مار مرقس مع ١٢ شخص',
      story: 'هنا كان امتحان الالحان كنت مبسوطة بشطارتك و دايما لما بسمع صوتك بحس بهدوء و سلام مش طبيعي 🤩♥️'
    },
    {
      src: 'photos/5.jpg',
      alt: 'صورة أمسية مارمينا مع ١٦ شخص واللوحة السوداء',
      story: 'هنا امسية مارمينا حقيقي كان من أحلى الايام علشان شوفتك فيها مبسوط من قلبك ♥️'
    },
    {
      src: 'photos/6.jpg',
      alt: 'صورة الخورس مع أبونا و ١٣ شخص',
      story: 'هنا الخورس 🥹🥹 كان من أحلى الايام علشان فعلا كنت عارفه انت تعبت قد ايه و اديت قد ايه في المكان ده و شايفاك و انت مبسوط وسط ولادك و بتنظم اليوم'
    }
  ];

  const REASONS = [
    'امانتك اللي مفيش زيها🥹♥️',
    'محاولاتك اللي مش بتزهق منها',
    'قلبك الحلو  اللي مشوفتش زيه',
    'احترامك ليا و تقديرك',
    'حنيتك',
    'تحملك لضعفاتي الكتير',
    'عايزني الاحسن دايما',
    'بيهمك زعلي',
    'مش بهون عليك',
    'لما بنختلف في حاجه مش بيبقى هامك الخلاف قد ان احنا منخسرش بعض'
  ];

  const REASONS_FINAL = 'و مهما عديت عمري ما هوفيك حقك و لا هوصف قد ايه انت حد حلو و شاطر و مميز في كل حاجه';

  const ENVELOPES = [
    {
      num: '01',
      title: '01. Open when you need a smile',
      body: 'عارف؟ عندي نظرية إن اليوم اللي بتضحك فيه بيبقى أحسن من أي يوم تاني، حتى لو الدنيا كلها ملخبطة. فالمطلوب منك دلوقتي إنك تبتسم، ولو ابتسامة صغيرة... عشان فيه حد بيتمنى يشوفك مبسوط دايمًا. ❤️'
    },
    {
      num: '02',
      title: '02. Open when you miss me',
      body: 'لو وحشتك، افتكر إن فيه حد ممكن يكون بيعمل أي حاجة عادية جدًا في يومه، وفجأة يفتكرك ويبتسم من غير سبب. أيوه، غالبًا أنا. يمكن مش دايمًا نكون جنب بعض، بس إنت ليك مكان ثابت في يومي وفي قلبي.'
    },
    {
      num: '03',
      title: "03. Open when you feel you're not enough",
      body: 'نفسي تشوف نفسك بعيني ولو لمرة، وتشوف قد إيه إنت شخص يستاهل كل حاجة حلوة. مش لازم تحقق إنجاز عظيم كل يوم، ومش لازم تبقى مثالي علشان تكون مميز. إنت كفاية، وإنت تستاهل تكون فخور بنفسك.'
    },
    {
      num: '04',
      title: "04. Open when you're angry at me",
      body: 'أولًا، خد نفس 😂 ثانيًا، حتى لو اختلفنا أو زعلنا من بعض، أتمنى دايمًا نعرف نتكلم ونفهم بعض. مش مهم مين كسب النقاش، المهم إننا مانخسرش حلاوة اللي بينا.'
    },
    {
      num: '05',
      title: '05. Open when you accomplish something',
      body: '\u2066STOP!\u2069 🚨 لازم نحتفل بالشخص الجامد ده! أنا فخورة بيك وبكل خطوة بتاخدها، حتى الخطوات الصغيرة اللي محدش بياخد باله منها. أتمنى تفضل دايمًا مؤمن بنفسك زي ما أنا مؤمنة بيك.'
    },
    {
      num: '06',
      title: "06. Open when you can't sleep",
      body: 'بص للسما، وتخيل إن كل نجمة فيها أمنية حلوة ليك. أتمنى بكرة يكون أحنّ عليك من النهارده، وأتمنى تلاقي في أيامك حاجات كتير تستاهل تبتسم عشانها. تصبح على خير يا أجمل صدفة.'
    },
    {
      num: '07',
      title: '07. Open when you want to remember us',
      body: 'عارف إيه الحلو في الذكريات؟ إنها بتخلينا نعيش اللحظة الحلوة أكتر من مرة. وكل ما أفتكر مواقفنا وضحكنا وتفاصيلنا الصغيرة، بحس إن فيه حكايات لسه كتير مستنيانا.'
    },
    {
      num: '08',
      title: '08. Open when you need to feel loved',
      body: 'مش محتاجة مناسبة علشان أقولك إنك غالي عندي. وجودك في حياتي فرق معايا بطرق يمكن مش بعرف أوصفها كل مرة. بس أتمنى متنساش أبدًا إنك شخص محبوب، ومهم، وليك مكانة كبيرة جدًا عندي.'
    },
    {
      num: '09',
      title: "09. Open when it's your birthday",
      body: 'كل سنة وإنت الشخص اللي بتمناله الدنيا كلها تبقى حلوة. سنة جديدة من عمرك، ونفسي تشوف فيها أحلام كتير بتتحقق، وتفضل دايمًا عندك أسباب تضحك وتفرح. ولو ليا أمنية واحدة، فهي إنك تفضل مبسوط وفخور بالشخص اللي إنت بقيت عليه.',
      enTail: 'Happy Birthday, my favorite human! ❤️'
    }
  ];

  const WISHES = [
    '١. اوصل لهدفي من الترم ده والسنة كلها',
    '٢. وده هيساعدني ابقى مطمن وهادي وبحاول وانا واثق اكتر',
    '٣. اني ابدأ اشتغل واعيش نفسي بنفسي',
    '٤. اني احقق النجاح اللي بحلم بيه عشان اوصل للي بحلم بيه واحافظ عليه 🌚'
  ];

  /* Safe localStorage helpers */
  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore storage errors */
    }
  }

  /* ---------- Navigation ---------- */
  const sections = $$('main > section');
  const bottomNav = $('#bottomNav');
  const navDots = $('#navDots');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  const stationPill = $('#stationPill');
  const stationNum = $('#stationNum');
  const stationLabel = $('#stationLabel');
  let current = 0;

  sections.forEach((sec, idx) => {
    if (idx === 0) return;
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'nav-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', sec.dataset.label || `Station ${idx}`);
    dot.onclick = () => goTo(idx);
    navDots.appendChild(dot);
  });

  function goTo(index) {
    current = Math.max(0, Math.min(sections.length - 1, index));
    sections.forEach((sec, idx) => {
      sec.classList.toggle('on', idx === current);
    });

    const isWelcome = current === 0;
    bottomNav.hidden = isWelcome;
    stationPill.hidden = isWelcome;

    if (!isWelcome) {
      stationNum.textContent = String(current).padStart(2, '0');
      stationLabel.textContent = sections[current].dataset.label || '';
    }

    $$('.nav-dot', navDots).forEach((dot, idx) => {
      const active = idx + 1 === current;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', String(active));
    });

    prevBtn.disabled = current <= 0;
    nextBtn.disabled = current >= sections.length - 1;

    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  prevBtn.onclick = () => goTo(current - 1);
  nextBtn.onclick = () => goTo(current + 1);
  $('#enterBtn').onclick = () => goTo(1);

  /* ---------- Typewriter Name ---------- */
  const nameEl = $('#name');
  const fullName = 'Dr. Guirguis Samir';
  if (reducedMotion) {
    nameEl.textContent = fullName;
    nameEl.classList.add('done');
  } else {
    let charIdx = 0;
    const startDelay = setTimeout(() => {
      const timer = setInterval(() => {
        charIdx += 1;
        nameEl.textContent = fullName.slice(0, charIdx);
        if (charIdx >= fullName.length) {
          clearInterval(timer);
          setTimeout(() => nameEl.classList.add('done'), 1800);
        }
      }, 125);
    }, 350);
    void startDelay;
  }

  /* ---------- Starfield + Shooting Stars + FX Canvas ---------- */
  const skyCanvas = $('#sky');
  const skyCtx = skyCanvas.getContext('2d');
  const fxCanvas = $('#fx');
  const fxCtx = fxCanvas.getContext('2d');
  let W = 0;
  let H = 0;
  let stars = [];
  let shooters = [];
  let particles = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    [skyCanvas, fxCanvas].forEach((c) => {
      c.width = W * dpr;
      c.height = H * dpr;
      c.style.width = `${W}px`;
      c.style.height = `${H}px`;
    });
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const starCount = Math.min(180, Math.floor((W * H) / 6800) + 70);
    stars = Array.from({ length: starCount }, () => {
      const isGold = Math.random() < 0.22;
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.55 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.08 + 0.025,
        color: isGold ? '#f7d996' : '#f4f6ff'
      };
    });
  }

  function spawnShooter() {
    if (reducedMotion) return;
    shooters.push({
      x: Math.random() * W * 0.75,
      y: Math.random() * H * 0.38,
      vx: 5.5 + Math.random() * 3,
      vy: 2.2 + Math.random() * 1.4,
      len: 75 + Math.random() * 60,
      life: 1
    });
  }

  function burstConfetti(count = 140, originY = 0.56) {
    if (reducedMotion) return;
    const palette = ['#f6d38a', '#f089a7', '#fff2cc', '#7ec8e3', '#e5a93c', '#ff9ebb'];
    for (let k = 0; k < count; k += 1) {
      const isHeart = k % 7 === 0;
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 9.5;
      particles.push({
        x: W * (0.28 + Math.random() * 0.44),
        y: H * originY,
        vx: Math.cos(angle) * speed * (0.7 + Math.random() * 0.6),
        vy: Math.sin(angle) * speed - (4.5 + Math.random() * 6.5),
        size: isHeart ? 12 + Math.random() * 10 : 5 + Math.random() * 6,
        color: palette[k % palette.length],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.2,
        heart: isHeart ? (Math.random() < 0.5 ? '❤️' : '💖') : null,
        life: 1
      });
    }
  }

  let lastShooterAt = 0;
  function renderLoop(t) {
    skyCtx.clearRect(0, 0, W, H);
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      if (!reducedMotion) {
        s.y = (s.y + s.speed) % H;
      }
      const alpha = 0.25 + 0.72 * Math.abs(Math.sin(t / 1100 + s.phase));
      skyCtx.globalAlpha = alpha;
      skyCtx.fillStyle = s.color;
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fill();
    }
    skyCtx.globalAlpha = 1;

    if (!reducedMotion && t - lastShooterAt > 4200 && Math.random() < 0.015) {
      spawnShooter();
      lastShooterAt = t;
    }
    shooters = shooters.filter((sh) => sh.life > 0);
    shooters.forEach((sh) => {
      const grad = skyCtx.createLinearGradient(sh.x, sh.y, sh.x - sh.len, sh.y - sh.len * (sh.vy / sh.vx));
      grad.addColorStop(0, `rgba(255, 240, 200, ${sh.life})`);
      grad.addColorStop(1, 'rgba(255, 240, 200, 0)');
      skyCtx.strokeStyle = grad;
      skyCtx.lineWidth = 1.8;
      skyCtx.beginPath();
      skyCtx.moveTo(sh.x, sh.y);
      skyCtx.lineTo(sh.x - sh.len, sh.y - sh.len * (sh.vy / sh.vx));
      skyCtx.stroke();
      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.life -= 0.016;
    });

    fxCtx.clearRect(0, 0, W, H);
    particles = particles.filter((p) => p.y < H + 40 && p.life > 0.02);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.heart ? 0.09 : 0.16;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= 0.0045;
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, Math.min(1, p.life));
      if (p.heart) {
        fxCtx.font = `${p.size}px serif`;
        fxCtx.fillText(p.heart, p.x, p.y);
      } else {
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rot);
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
      }
      fxCtx.restore();
    });

    requestAnimationFrame(renderLoop);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(renderLoop);

  /* ---------- Warm Music-Box Happy Birthday Synth ---------- */
  const MELODY = [
    [392.0, 0.75], [392.0, 0.25], [440.0, 1.0], [392.0, 1.0], [523.25, 1.0], [493.88, 2.0],
    [392.0, 0.75], [392.0, 0.25], [440.0, 1.0], [392.0, 1.0], [587.33, 1.0], [523.25, 2.0],
    [392.0, 0.75], [392.0, 0.25], [783.99, 1.0], [659.25, 1.0], [523.25, 1.0], [493.88, 1.0], [440.0, 2.0],
    [698.46, 0.75], [698.46, 0.25], [659.25, 1.0], [523.25, 1.0], [587.33, 1.0], [523.25, 2.4]
  ];
  const BASS = [
    [2, 261.63], [5, 196.0],
    [8, 196.0], [11, 261.63],
    [14, 261.63], [18, 174.61],
    [21, 261.63], [23, 196.0], [24, 261.63]
  ];

  let audioCtx = null;
  let musicTimer = null;
  let isPlaying = false;

  const musicBtn = $('#musicBtn');
  const musicIcon = $('#musicIcon');
  const heroMusicBtn = $('#heroMusicBtn');
  const musicHint = $('#musicHint');

  function updateMusicUI() {
    musicIcon.textContent = isPlaying ? '🔊' : '🔇';
    musicBtn.classList.toggle('playing', isPlaying);
    musicBtn.setAttribute('aria-pressed', String(isPlaying));
    heroMusicBtn.textContent = isPlaying ? '🔇 Pause Music' : '🎵 Play Happy Birthday to You';
    musicHint.hidden = !isPlaying;
  }

  function playNote(ctx, freq, startTime, duration, vol = 0.14, type = 'sine') {
    const osc = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    oscOver.type = 'triangle';
    oscOver.frequency.value = freq * 2;
    const overGain = ctx.createGain();
    overGain.gain.value = 0.12;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.18);

    osc.connect(gain);
    oscOver.connect(overGain).connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    oscOver.start(startTime);
    osc.stop(startTime + duration * 1.25);
    oscOver.stop(startTime + duration * 1.25);
  }

  function scheduleLoop() {
    if (!audioCtx || !isPlaying) return;
    const tempo = 0.5;
    let t = audioCtx.currentTime + 0.08;
    const bassMap = new Map(BASS);

    MELODY.forEach(([freq, beats], idx) => {
      const dur = beats * tempo;
      playNote(audioCtx, freq, t, dur, 0.14, 'sine');
      if (bassMap.has(idx)) {
        playNote(audioCtx, bassMap.get(idx), t, dur * 2.2, 0.075, 'triangle');
      }
      t += dur;
    });

    const loopMs = (t - audioCtx.currentTime + 1.4) * 1000;
    musicTimer = setTimeout(scheduleLoop, loopMs);
  }

  function toggleMusic(forceState) {
    const target = typeof forceState === 'boolean' ? forceState : !isPlaying;
    if (target) {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      if (!isPlaying) {
        isPlaying = true;
        scheduleLoop();
      }
    } else {
      isPlaying = false;
      clearTimeout(musicTimer);
      musicTimer = null;
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
      }
    }
    updateMusicUI();
  }

  musicBtn.onclick = () => toggleMusic();
  heroMusicBtn.onclick = () => toggleMusic();

  /* ---------- Station 2: Birthday Cake & Candles ---------- */
  const candles = $$('.candle');
  const cakeGlow = $('#cakeGlow');
  const cakeStatus = $('#cakeStatus');
  const wishEl = $('#wish');
  const blowBtn = $('#blowBtn');
  const relightBtn = $('#relightBtn');
  const arNums = ['٠', '١', '٢', '٣', '٤', '٥'];

  function updateCakeStatus() {
    const remaining = candles.filter((c) => !c.classList.contains('out')).length;
    cakeGlow.style.opacity = String(0.15 + (remaining / candles.length) * 0.85);

    if (remaining === 0) {
      cakeStatus.textContent = 'كل الشموع اتطفت... سنة سعيدة عليك يا رب ✨';
      wishEl.hidden = false;
      blowBtn.hidden = true;
      relightBtn.hidden = false;
    } else {
      cakeStatus.textContent =
        remaining === 1
          ? 'فاضل شمعة واحدة بس 🕯️'
          : `فاضل ${arNums[remaining]} شموع منوّرين ✨`;
      wishEl.hidden = true;
      blowBtn.hidden = false;
      relightBtn.hidden = true;
    }
  }

  function extinguish(candleEl) {
    if (candleEl.classList.contains('out')) return;
    candleEl.classList.add('out');
    updateCakeStatus();
    if (candles.every((c) => c.classList.contains('out'))) {
      burstConfetti(220, 0.52);
    }
  }

  candles.forEach((c) => {
    c.onclick = () => extinguish(c);
  });

  blowBtn.onclick = () => {
    const lit = candles.filter((c) => !c.classList.contains('out'));
    lit.forEach((c, idx) => {
      setTimeout(() => extinguish(c), idx * 210);
    });
  };

  relightBtn.onclick = () => {
    candles.forEach((c) => c.classList.remove('out'));
    updateCakeStatus();
  };

  /* ---------- Station 3: Polaroid Scrapbook ---------- */
  const scrapbook = $('#scrapbook');
  const tilts = [-2, 1.8, -1.4, 2.2, -1.8, 1.5];
  const tapeRots = [-3, 2, -1.5, 3, -2, 1.5];

  PHOTOS.forEach((photo, idx) => {
    const card = document.createElement('div');
    card.className = 'pol';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `صورة ${idx + 1} - اضغط لتقليب الصورة وقراءة الحكاية`);
    card.style.setProperty('--tilt', `${tilts[idx % tilts.length]}deg`);
    card.style.setProperty('--tape-rot', `${tapeRots[idx % tapeRots.length]}deg`);
    card.style.setProperty('--delay', `${-idx * 0.85}s`);

    card.innerHTML = `
      <div class="pol-inner">
        <div class="pol-face pol-front">
          <div class="pol-photo-frame">
            <img src="${photo.src}" alt="${photo.alt}" loading="${idx < 2 ? 'eager' : 'lazy'}">
          </div>
          <div class="pol-footer" dir="ltr">
            <span class="pol-num">Memory ${String(idx + 1).padStart(2, '0')} / 06</span>
            <span class="pol-hint" dir="rtl">اقلب الصورة 🔄</span>
          </div>
        </div>
        <div class="pol-face pol-back">
          <span class="pol-back-badge" dir="ltr">Memory ${String(idx + 1).padStart(2, '0')}</span>
          <p class="pol-story">${photo.story}</p>
          <div class="pol-back-actions">
            <button type="button" class="mini-pill zoom-btn">🔍 كبّر الصورة</button>
            <button type="button" class="mini-pill flip-back-btn">↩ ارجع للصورة</button>
          </div>
        </div>
      </div>
    `;

    const zoomBtn = $('.zoom-btn', card);
    const flipBackBtn = $('.flip-back-btn', card);

    zoomBtn.onclick = (e) => {
      e.stopPropagation();
      openLightbox(photo.src, photo.story, photo.alt);
    };
    flipBackBtn.onclick = (e) => {
      e.stopPropagation();
      card.classList.remove('flipped');
    };
    card.onclick = () => card.classList.toggle('flipped');
    card.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    };

    scrapbook.appendChild(card);
  });

  /* Lightbox */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCaption = $('#lightboxCaption');
  function openLightbox(src, caption, alt = '') {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption || '';
    lightboxCaption.hidden = !caption;
    lightbox.hidden = false;
    syncOverlayState();
  }
  $('#lightboxClose').onclick = () => {
    lightbox.hidden = true;
    syncOverlayState();
  };
  lightbox.onclick = (e) => {
    if (e.target === lightbox) {
      lightbox.hidden = true;
      syncOverlayState();
    }
  };

  /* ---------- Station 4: Reasons Jar ---------- */
  const jarBtn = $('#jarBtn');
  const jarNotes = $('#jarNotes');
  const jarCount = $('#jarCount');
  const jarDots = $('#jarDots');
  const reasonCard = $('#reasonCard');
  const reasonBadge = $('#reasonBadge');
  const reasonText = $('#reasonText');
  const jarActionBtn = $('#jarActionBtn');
  const noteColors = ['#f9a8c4', '#fde09b', '#f7c59f', '#ffd6e5', '#f5e4b2', '#f39cb9', '#ffe1a8', '#fbc2d5', '#f6d38a', '#f2b8cb'];

  REASONS.forEach((_, idx) => {
    const note = document.createElement('span');
    note.className = 'folded-note';
    note.style.background = noteColors[idx % noteColors.length];
    note.style.transform = `rotate(${(idx % 2 === 0 ? -1 : 1) * (4 + (idx * 5) % 14)}deg)`;
    note.textContent = idx % 2 === 0 ? '♥' : '✦';
    jarNotes.appendChild(note);

    const dot = document.createElement('span');
    dot.className = 'jar-dot';
    jarDots.appendChild(dot);
  });

  let jarStep = 0; // 0..10 (10 shows final message, then wraps)
  function drawReason() {
    jarBtn.classList.remove('shake');
    void jarBtn.offsetWidth;
    jarBtn.classList.add('shake');

    reasonCard.hidden = false;
    reasonCard.style.animation = 'none';
    void reasonCard.offsetWidth;
    reasonCard.style.animation = '';

    const noteEls = $$('.folded-note', jarNotes);
    const dotEls = $$('.jar-dot', jarDots);

    if (jarStep < REASONS.length) {
      reasonCard.classList.remove('finale');
      reasonBadge.textContent = `سبب ${(jarStep + 1).toLocaleString('ar-EG')} من ١٠`;
      reasonText.textContent = REASONS[jarStep];
      noteEls.forEach((n, i) => n.classList.toggle('drawn', i <= jarStep));
      dotEls.forEach((d, i) => d.classList.toggle('lit', i <= jarStep));

      if (jarStep === REASONS.length - 1) {
        jarCount.textContent = '١٠ / ١٠ … دوس كمان مرة للرسالة الأخيرة 👀❤️';
        jarActionBtn.textContent = '✨ افتح الرسالة الأخيرة';
      } else {
        jarCount.textContent = `${(jarStep + 1).toLocaleString('ar-EG')} / ١٠`;
        jarActionBtn.textContent = '💌 اسحب سبب جديد';
      }
      jarStep += 1;
    } else {
      reasonCard.classList.add('finale');
      reasonBadge.textContent = 'من قلبي ❤️';
      reasonText.textContent = REASONS_FINAL;
      jarCount.textContent = 'شكرًا إنك موجود في حياتي 🥹✨';
      jarActionBtn.textContent = '🔄 اقرأ الأسباب تاني';
      burstConfetti(140, 0.58);
      jarStep = 0;
      setTimeout(() => {
        noteEls.forEach((n) => n.classList.remove('drawn'));
      }, 300);
    }
  }

  jarBtn.onclick = drawReason;
  jarActionBtn.onclick = drawReason;

  /* ---------- Station 5: Open When Envelopes ---------- */
  const envsGrid = $('#envsGrid');
  const envModal = $('#envModal');
  const modalEyebrow = $('#modalEyebrow');
  const modalTitle = $('#modalTitle');
  const modalBody = $('#modalBody');
  const openedSet = new Set(readStore('dr_guirguis_envs_opened', []));

  ENVELOPES.forEach((env, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isOpened = openedSet.has(idx);
    btn.className = `env${isOpened ? ' opened' : ''}`;
    btn.innerHTML = `
      <span class="env-flap" aria-hidden="true"></span>
      <span class="env-seal" aria-hidden="true">${idx === 8 ? '🎂' : isOpened ? '✓' : '♥'}</span>
      <span class="env-num">Letter ${env.num}</span>
      <span class="env-title">${env.title}</span>
      <span class="env-status" dir="rtl">${isOpened ? 'تمت القراءة ✓' : 'افتح الظرف'}</span>
    `;

    btn.onclick = () => {
      openedSet.add(idx);
      writeStore('dr_guirguis_envs_opened', [...openedSet]);
      btn.classList.add('opened');
      if (idx !== 8) $('.env-seal', btn).textContent = '✓';
      $('.env-status', btn).textContent = 'تمت القراءة ✓';

      modalEyebrow.textContent = idx === 8 ? 'Special Birthday Letter ✨' : `Open When Letter ${env.num}`;
      modalTitle.textContent = env.title;
      modalBody.textContent = env.body;
      if (env.enTail) {
        const tail = document.createElement('span');
        tail.className = 'modal-en-line';
        tail.dir = 'ltr';
        tail.textContent = env.enTail;
        modalBody.appendChild(tail);
      }
      envModal.hidden = false;
      document.body.classList.add('overlay-open');

      if (idx === 8) {
        burstConfetti(190, 0.55);
      }
    };

    envsGrid.appendChild(btn);
  });

  function syncOverlayState() {
    const anyOpen = !envModal.hidden || !lightbox.hidden || !finaleOverlay.hidden;
    document.body.classList.toggle('overlay-open', anyOpen);
    document.body.classList.toggle('finale-open', !finaleOverlay.hidden && envModal.hidden && lightbox.hidden);
  }

  function closeEnvModal() {
    envModal.hidden = true;
    syncOverlayState();
  }
  $('#modalCloseBtn').onclick = closeEnvModal;
  envModal.onclick = (e) => {
    if (e.target === envModal) closeEnvModal();
  };

  /* ---------- Station 6: Future Bucket List ---------- */
  const wishList = $('#wishList');
  const completedWishes = new Set(readStore('dr_guirguis_wishes', []));

  WISHES.forEach((text, idx) => {
    const item = document.createElement('button');
    item.type = 'button';
    const done = completedWishes.has(idx);
    item.className = `wish-item${done ? ' done' : ''}`;
    item.setAttribute('aria-pressed', String(done));
    item.innerHTML = `
      <span class="wish-text">${text}</span>
      <span class="wish-check" aria-hidden="true">${done ? '★' : ''}</span>
    `;

    item.onclick = () => {
      const nowDone = item.classList.toggle('done');
      item.setAttribute('aria-pressed', String(nowDone));
      $('.wish-check', item).textContent = nowDone ? '★' : '';
      if (nowDone) {
        completedWishes.add(idx);
        burstConfetti(45, 0.52);
      } else {
        completedWishes.delete(idx);
      }
      writeStore('dr_guirguis_wishes', [...completedWishes]);
    };

    wishList.appendChild(item);
  });

  /* ---------- Station 7: Final Letter Animation Delays & Grand Finale ---------- */
  $$('#letterShell p').forEach((p, idx) => {
    p.style.animationDelay = `${0.15 + idx * 0.45}s`;
  });

  const finaleOverlay = $('#finaleOverlay');
  const heartConstellation = $('#heartConstellation');
  const finaleGallery = $('#finaleGallery');
  let finaleTimer = null;

  // Build glowing heart constellation stars once
  for (let k = 0; k < 34; k += 1) {
    const a = (k / 34) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(a), 3);
    const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
    const star = document.createElement('i');
    star.className = 'heart-star';
    star.style.left = `${50 + x * 2.92}%`;
    star.style.top = `${45 - y * 2.92}%`;
    star.style.animationDelay = `${k * 0.055}s`;
    star.textContent = k % 4 === 0 ? '💖' : k % 2 === 0 ? '✨' : '⭐';
    heartConstellation.appendChild(star);
  }

  PHOTOS.forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', p.alt);
    btn.innerHTML = `<img src="${p.src}" alt="${p.alt}">`;
    btn.onclick = () => {
      openLightbox(p.src, p.story, p.alt);
      syncOverlayState();
    };
    finaleGallery.appendChild(btn);
  });

  $('#finaleBtn').onclick = () => {
    finaleOverlay.hidden = false;
    syncOverlayState();
    burstConfetti(260, 0.55);
    clearInterval(finaleTimer);
    if (!reducedMotion) {
      finaleTimer = setInterval(() => burstConfetti(55, 0.6), 2100);
    }
    toggleMusic(true);
  };

  $('#replayConfettiBtn').onclick = () => {
    burstConfetti(220, 0.5);
  };

  $('#finaleBackBtn').onclick = () => {
    finaleOverlay.hidden = true;
    syncOverlayState();
    clearInterval(finaleTimer);
    finaleTimer = null;
  };

  /* Global Escape key handler */
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!lightbox.hidden) {
      lightbox.hidden = true;
      syncOverlayState();
    } else if (!envModal.hidden) {
      envModal.hidden = true;
      syncOverlayState();
    } else if (!finaleOverlay.hidden) {
      finaleOverlay.hidden = true;
      syncOverlayState();
      clearInterval(finaleTimer);
      finaleTimer = null;
    }
  });
})();
