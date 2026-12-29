/* ============================================================
   PRELOADER + запуск рисования изолиний
   ============================================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('is-done');
    document.documentElement.classList.remove('is-loading');

    const topoSVG = document.getElementById('topoSVG');
    if(topoSVG) topoSVG.classList.add('is-drawing');

    document.querySelectorAll('.side-contours').forEach(el => {
      el.classList.add('is-visible');
    });
  }, 1400);
});

const isTouch = window.matchMedia('(hover: none)').matches;

if(window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches){
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor';
  ring.className = 'cursor__ring';
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(dot, ring);

  function hideCursor(){
    document.body.classList.remove('has-cursor');
  }

  window.addEventListener('pointermove', event => {
    if(event.pointerType !== 'mouse') return hideCursor();
    const position = `translate3d(${event.clientX}px,${event.clientY}px,0) translate(-50%,-50%)`;
    dot.style.transform = position;
    ring.style.transform = position;
    document.body.classList.add('has-cursor');
  }, {passive:true});

  document.addEventListener('pointerover', event => {
    const hover = event.target.closest('a, button, .product, .tech, .doc-card, .sticky-step, .timeline__item, .visual-frame, .btn');
    dot.classList.toggle('is-hover', Boolean(hover));
    ring.classList.toggle('is-hover', Boolean(hover));
  });
  document.documentElement.addEventListener('pointerleave', hideCursor);
  window.addEventListener('blur', hideCursor);
}

/* ============================================================
   PROGRESS + NAV
   ============================================================ */
const progressFill = document.getElementById('progressFill');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav__menu a[href^="#"]');
const sections = [...document.querySelectorAll('section[id]')];

function updateScroll(){
  const h = document.documentElement;
  const scrolled = h.scrollTop;
  const total = h.scrollHeight - h.clientHeight;
  const pct = total > 0 ? (scrolled / total) * 100 : 0;
  progressFill.style.width = pct + '%';

  if(window.scrollY > 40) nav.classList.add('is-scrolled');
  else nav.classList.remove('is-scrolled');

  let current = '';
  sections.forEach(s => {
    const top = s.offsetTop - 120;
    if(window.scrollY >= top) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', updateScroll, {passive: true});
updateScroll();

/* ============================================================
   TO TOP
   ============================================================ */
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('is-visible', window.scrollY > 800);
}, {passive: true});
toTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

/* ============================================================
   REVEAL
   ============================================================ */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      e.target.classList.add('is-visible');
      revealIO.unobserve(e.target);
    }
  });
}, {threshold: 0.12, rootMargin: '0px 0px -60px 0px'});
document.querySelectorAll('.reveal, .timeline__item').forEach(el => revealIO.observe(el));

/* ============================================================
   COUNTERS
   ============================================================ */
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(!e.isIntersecting) return;
    counterIO.unobserve(e.target);
    const el = e.target;
    const target = parseFloat(el.dataset.count);
    const duration = parseInt(el.dataset.duration || '1600', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    (function tick(now){
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      const val = target * eased;
      const display = target % 1 === 0 ? Math.round(val) : val.toFixed(1);
      el.textContent = prefix + display + suffix;
      if(t < 1) requestAnimationFrame(tick);
      else el.textContent = prefix + target + suffix;
    })(start);
  });
}, {threshold: 0.5});
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

/* ============================================================
   MAGNETIC
   ============================================================ */
if(!isTouch){
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

/* ============================================================
   3D TILT
   ============================================================ */
if(!isTouch){
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const mx = (e.clientX - r.left) / r.width;
      const my = (e.clientY - r.top) / r.height;
      const rx = (my - 0.5) * -8;
      const ry = (mx - 0.5) * 8;
      card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      card.style.setProperty('--mx', (mx * 100) + '%');
      card.style.setProperty('--my', (my * 100) + '%');
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ============================================================
   MARQUEE
   ============================================================ */
const marqueeTrack = document.getElementById('marqueeTrack');
const marqueeItems = [
  'Оффлайн', 'Без сервера', 'Планшет + ПК', 'Обмен JSON',
  'Полевой журнал A3', 'Геологическая колонка', 'Валидация',
  'Верификация', 'Проверка участка', 'Каталог проб',
  'Импорт CSV лаборатории', 'Cut-off', 'Справочники на ходу',
  'Крапы пород', 'PDF и Excel', 'Документация канав'
];
const marqueeHTML = marqueeItems.map(t => `<span class="marquee__item">${t}</span>`).join('');
if(marqueeTrack) marqueeTrack.innerHTML = marqueeHTML + marqueeHTML;

/* ============================================================
   STICKY SHOWCASE — универсальная логика
   ============================================================ */
function setupProductFrame(frame){
  const stack = frame.querySelector('.visual-frame__stack');
  const images = [...stack.querySelectorAll('img')];
  const tabs = frame.querySelector('.visual-frame__tabs');
  const placeholder = stack.querySelector('.visual-frame__ph');

  function updatePlaceholder(){
    const active = stack.querySelector('.is-active');
    placeholder.hidden = !active.complete || active.naturalWidth > 0;
  }

  function selectImage(image){
    images.forEach((item, index) => {
      const selected = item === image;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-hidden', !selected);
      if(tabs) tabs.children[index].setAttribute('aria-pressed', selected);
    });
    stack.setAttribute('aria-label', 'Увеличить — ' + image.alt);
    updatePlaceholder();
  }

  images.forEach(image => {
    image.addEventListener('load', updatePlaceholder);
    image.addEventListener('error', updatePlaceholder);
    if(!tabs) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = image.dataset.tab;
    button.addEventListener('click', () => selectImage(image));
    tabs.append(button);
  });
  selectImage(images[0]);
}

function setupStickyShowcase(section){
  const column = section.querySelector('.sticky-col--visual');
  const steps = [...section.querySelectorAll('.sticky-step')];
  const frames = steps.map(step => step.querySelector('.visual-frame'));
  frames.forEach(setupProductFrame);
  const desktop = window.matchMedia('(min-width: 1025px)');
  let activeStep;
  let framePending = false;

  function showCurrentStep(){
    framePending = false;
    if(!desktop.matches) return;
    const rect = column.getBoundingClientRect();
    const guide = rect.top + rect.height / 2;
    const step = steps.findLast(item => item.getBoundingClientRect().top <= guide) || steps[0];
    if(step === activeStep) return;
    activeStep = step;
    steps.forEach((item, index) => {
      frames[index].inert = item !== step;
      item.classList.toggle('is-current', item === step);
    });
  }

  // Keep the same gallery and selection when switching between layouts.
  function positionFrames(){
    activeStep = null;
    frames.forEach((frame, index) => {
      if(desktop.matches) column.append(frame);
      else {
        frame.inert = false;
        steps[index].querySelector('.sticky-step__num').after(frame);
      }
    });
    showCurrentStep();
  }

  function scheduleCurrentStep(){
    if(!desktop.matches || framePending) return;
    framePending = true;
    requestAnimationFrame(showCurrentStep);
  }

  window.addEventListener('scroll', scheduleCurrentStep, {passive: true});
  window.addEventListener('resize', scheduleCurrentStep);
  window.addEventListener('load', scheduleCurrentStep);
  desktop.addEventListener('change', positionFrames);
  positionFrames();
}

document.querySelectorAll('.sticky-section').forEach(setupStickyShowcase);

/* ============================================================
   FALLBACK документов
   ============================================================ */
document.querySelectorAll('.doc-shot-img').forEach(img => {
  const showPlaceholder = () => {
    img.style.display = 'none';
    const ph = img.nextElementSibling;
    if(ph && ph.classList.contains('ph')) ph.classList.add('is-show');
  };
  img.addEventListener('error', showPlaceholder);
  if(img.complete && img.naturalWidth === 0) showPlaceholder();
});

/* ============================================================
   LIGHTBOX
   ============================================================ */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, caption){
  if(!src) return;
  lightboxImg.src = src;
  lightboxCaption.textContent = caption || '';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(() => { lightboxImg.src = ''; }, 400);
}

/* Клик по стеку в sticky-колонке и по документам */
document.querySelectorAll('.visual-frame__stack, .doc-card__shot').forEach(container => {
  container.addEventListener('click', e => {
    const img = container.querySelector('img.is-active')
             || container.querySelector('img:not([data-failed="1"])');
    if(!img) return;
    if(img.dataset.failed === '1') return;
    if(img.complete && img.naturalWidth === 0) return;
    if(!img.src) return;
    if(img.style.display === 'none') return;
    e.preventDefault();
    openLightbox(img.src, img.alt || 'CoreKit');
  });
});

lightbox.addEventListener('click', e => {
  if(e.target === lightboxImg) return;
  closeLightbox();
});
lightboxClose.addEventListener('click', e => {
  e.stopPropagation();
  closeLightbox();
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && lightbox.classList.contains('is-open')){
    closeLightbox();
  }
});

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if(href === '#') return;
    const target = document.querySelector(href);
    if(!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({top: y, behavior: 'smooth'});
  });
});

/* ============================================================
   МЕРЦАНИЕ УГЛОВ
   ============================================================ */
const corners = document.querySelectorAll('.map-corner');
setInterval(() => {
  corners.forEach(c => {
    if(Math.random() > 0.75){
      c.style.opacity = '.3';
      setTimeout(() => { c.style.opacity = '.55'; }, 200);
    }
  });
}, 2400);

/* ============================================================
   ПАРАЛЛАКС
   ============================================================ */
const topoLayer = document.querySelector('.topo-layer');
if(!isTouch && topoLayer){
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if(y > window.innerHeight * 1.5) return;
    topoLayer.style.transform = `translateY(${y * 0.25}px)`;
  }, {passive: true});
}

if(!isTouch){
  const markers = document.querySelectorAll('.drill-marker');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if(y > window.innerHeight) return;
    markers.forEach((m, i) => {
      m.style.transform = `translateY(${y * (0.1 + i * 0.03)}px)`;
    });
  }, {passive: true});
}

const productVideoDialog = document.getElementById('productVideo');
if(productVideoDialog) setupProductVideo(productVideoDialog);

function setupProductVideo(dialog){
  const title = dialog.querySelector('h2');
  const player = dialog.querySelector('.video-player');
  const video = dialog.querySelector('video');
  const play = dialog.querySelector('.video-player__play');
  const mute = dialog.querySelector('.video-player__mute');
  const seek = dialog.querySelector('.video-player__seek');
  const time = dialog.querySelector('.video-player__time');
  const volume = dialog.querySelector('.video-player__level');
  const fullscreen = dialog.querySelector('.video-player__fullscreen');
  const loading = dialog.querySelector('.video-player__loading');
  const error = dialog.querySelector('.video-dialog__error');
  const fallback = error.querySelector('a');
  let previewingSeek = false;
  let playbackFrame = 0;

  function formatTime(value){
    const seconds = Number.isFinite(value) ? Math.floor(value) : 0;
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function updateTime(){
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    seek.disabled = duration === 0;
    if(previewingSeek && duration) return;
    seek.value = duration ? video.currentTime / duration * 100 : 0;
    showTime(video.currentTime, duration);
  }

  function showTime(position, duration){
    seek.style.setProperty('--progress', `${seek.value}%`);
    const label = `${formatTime(position)} / ${formatTime(duration)}`;
    if(time.textContent !== label){
      time.textContent = label;
      seek.setAttribute('aria-valuetext', label);
    }
  }

  function advanceProgress(){
    updateTime();
    playbackFrame = requestAnimationFrame(advanceProgress);
  }

  function startProgress(){
    if(!playbackFrame) playbackFrame = requestAnimationFrame(advanceProgress);
  }

  function stopProgress(){
    cancelAnimationFrame(playbackFrame);
    playbackFrame = 0;
    updateTime();
  }

  function updateVolume(){
    const muted = video.muted || video.volume === 0;
    player.classList.toggle('is-muted', muted);
    mute.setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
    volume.value = muted ? 0 : video.volume;
    volume.style.setProperty('--progress', `${Number(volume.value) * 100}%`);
  }

  function updatePlayback(){
    const playing = !video.paused && !video.ended;
    player.classList.toggle('is-playing', playing);
    play.setAttribute('aria-label', playing ? 'Пауза' : 'Воспроизвести');
  }

  function togglePlayback(){
    if(video.paused || video.ended) video.play().catch(updatePlayback);
    else video.pause();
  }

  document.querySelectorAll('[data-product-video]').forEach(link => {
    link.addEventListener('click', event => {
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
      event.preventDefault();
      title.textContent = link.dataset.productVideo;
      video.setAttribute('aria-label', `Видео о ${title.textContent}`);
      error.hidden = true;
      loading.hidden = false;
      previewingSeek = false;
      fallback.href = link.href;
      video.src = link.href;
      dialog.showModal();
      updateTime();
      video.play().catch(() => {
        loading.hidden = true;
        updatePlayback();
      });
    });
  });

  dialog.addEventListener('close', () => {
    if(dialog.open) return;
    if(document.fullscreenElement === player) document.exitFullscreen().catch(() => {});
    dialog.classList.remove('is-expanded');
    updateFullscreen();
    previewingSeek = false;
    video.pause();
    stopProgress();
    video.removeAttribute('src');
    video.load();
  });
  play.addEventListener('click', togglePlayback);
  video.addEventListener('click', togglePlayback);
  ['play', 'pause', 'ended'].forEach(event => video.addEventListener(event, updatePlayback));
  ['loadedmetadata', 'durationchange', 'timeupdate', 'emptied'].forEach(event => video.addEventListener(event, updateTime));
  video.addEventListener('playing', startProgress);
  ['pause', 'ended', 'waiting', 'error'].forEach(event => video.addEventListener(event, stopProgress));
  video.addEventListener('waiting', () => { loading.hidden = !dialog.open; });
  ['playing', 'canplay', 'pause', 'ended', 'error'].forEach(event => {
    video.addEventListener(event, () => { loading.hidden = true; });
  });
  video.addEventListener('error', () => { error.hidden = !dialog.open; });
  video.addEventListener('volumechange', updateVolume);
  seek.addEventListener('input', () => {
    if(seek.disabled) return;
    previewingSeek = true;
    showTime(Number(seek.value) / 100 * video.duration, video.duration);
  });
  seek.addEventListener('change', () => {
    previewingSeek = false;
    if(seek.disabled) return;
    video.currentTime = Number(seek.value) / 100 * video.duration;
    updateTime();
  });
  seek.addEventListener('pointercancel', () => {
    previewingSeek = false;
    updateTime();
  });
  mute.addEventListener('click', () => {
    const silent = video.muted || video.volume === 0;
    if(silent && video.volume === 0) video.volume = 1;
    video.muted = !silent;
  });
  volume.addEventListener('input', () => {
    video.volume = Number(volume.value);
    video.muted = false;
  });
  function updateFullscreen(){
    const expanded = document.fullscreenElement === player || dialog.classList.contains('is-expanded');
    fullscreen.setAttribute('aria-label', expanded ? 'Выйти из полноэкранного режима' : 'На весь экран');
  }

  function setExpanded(expanded){
    dialog.classList.toggle('is-expanded', expanded);
    updateFullscreen();
  }

  fullscreen.addEventListener('click', () => {
    if(document.fullscreenElement === player) document.exitFullscreen().catch(() => {});
    else if(dialog.classList.contains('is-expanded')) setExpanded(false);
    else if(document.fullscreenEnabled && player.requestFullscreen){
      player.requestFullscreen().catch(() => { if(dialog.open) setExpanded(true); });
    } else setExpanded(true);
  });
  dialog.addEventListener('cancel', event => {
    if(!dialog.classList.contains('is-expanded')) return;
    event.preventDefault();
    setExpanded(false);
  });
  document.addEventListener('fullscreenchange', updateFullscreen);
  updateVolume();
}
