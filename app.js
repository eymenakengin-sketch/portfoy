import { CONTACT_EMAIL, PROCESS_STEPS, PROJECTS, SKILLS } from './content.js';
import { clamp, drive, easeOutCubic, lerp, range, startScrollLoop } from './scroll-engine.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderProjects() {
  const track = document.getElementById('reel-track');
  if (!track) return [];
  track.innerHTML = '';

  return PROJECTS.map((project, idx) => {
    const li = document.createElement('li');
    li.className = idx === 0 ? 'project-card is-focus' : 'project-card';

    const visualWrap = document.createElement('div');
    visualWrap.className = 'project-visual';

    const img = document.createElement('img');
    img.className = project.id === 'sirnak-haber' ? 'project-photo is-logo' : 'project-photo';
    img.src = project.image;
    img.alt = project.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    visualWrap.appendChild(img);

    const tag = document.createElement('span');
    tag.className = 'project-tag';
    tag.textContent = project.tag;
    visualWrap.appendChild(tag);

    const meta = document.createElement('div');
    meta.className = 'project-meta';

    const head = document.createElement('div');
    head.className = 'project-head';

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;

    const year = document.createElement('span');
    year.className = 'project-year';
    year.textContent = project.year;

    head.append(title, year);

    const desc = document.createElement('p');
    desc.className = 'project-desc';
    desc.textContent = project.desc;

    const note = document.createElement('p');
    note.className = 'project-note';
    note.textContent = project.note;

    const stack = document.createElement('ul');
    stack.className = 'project-stack';
    project.stack.forEach((item) => {
      const chip = document.createElement('li');
      chip.textContent = item;
      stack.appendChild(chip);
    });

    const links = document.createElement('div');
    links.className = 'project-links';

    const liveLink = document.createElement('a');
    liveLink.className = 'project-link is-primary';
    liveLink.href = project.liveUrl;
    liveLink.textContent = project.liveLabel;
    if (project.liveUrl.startsWith('http')) {
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
    }
    links.appendChild(liveLink);

    if (project.repoUrl) {
      const repoLink = document.createElement('a');
      repoLink.className = 'project-link';
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.textContent = 'GitHub';
      links.appendChild(repoLink);
    } else if (project.secondaryUrl) {
      const secLink = document.createElement('a');
      secLink.className = 'project-link';
      secLink.href = project.secondaryUrl;
      secLink.textContent = project.secondaryLabel || 'Detay';
      if (project.secondaryUrl.startsWith('http')) {
        secLink.target = '_blank';
        secLink.rel = 'noopener noreferrer';
      }
      links.appendChild(secLink);
    }

    meta.append(head, desc, note, stack, links);
    li.append(visualWrap, meta);
    track.appendChild(li);
    return li;
  });
}

function renderSkills() {
  const ledger = document.getElementById('skills-ledger');
  if (!ledger) return;
  ledger.innerHTML = '';

  SKILLS.forEach((skill) => {
    const row = document.createElement('div');
    row.className = 'skill-row';

    const num = document.createElement('span');
    num.className = 'skill-num';
    num.textContent = skill.num;

    const group = document.createElement('h3');
    group.className = 'skill-group';
    group.textContent = skill.group;

    const items = document.createElement('p');
    items.className = 'skill-items';
    items.textContent = skill.items;

    row.append(num, group, items);
    ledger.appendChild(row);
  });
}

function setupHero() {
  const stage = document.getElementById('ust');
  if (!stage) return;

  const grid = stage.querySelector('[data-layer="grid"]');
  const frame = stage.querySelector('[data-layer="frame"]');
  const copy = stage.querySelector('[data-hero-copy]');
  const showcase = stage.querySelector('[data-hero-showcase]');
  const slide1 = stage.querySelector('[data-slide="1"]');
  const slide2 = stage.querySelector('[data-slide="2"]');
  const caption = document.getElementById('showcase-caption');
  const hud = stage.querySelector('[data-hero-hud]');
  const hudProgress = document.getElementById('hud-progress');
  const hudDepth = document.getElementById('hud-depth');

  const labels = [
    '01 / STOKÇEK — MOBİL STOK',
    '02 / PAŞA OTO YIKAMA',
    '03 / AVUKAT & HUKUK ŞABLONU',
  ];
  let activeSlide = 0;

  drive(stage, (p) => {
    const settle = easeOutCubic(range(p, 0, 0.55));
    const exit = range(p, 0.74, 1);

    if (!reducedMotion) {
      if (grid) {
        grid.style.transform = `translate3d(0, ${lerp(0, -8, p)}vh, 0) scale(${lerp(1.06, 1, settle)})`;
      }
      if (copy) {
        copy.style.transform = `translate3d(0, ${lerp(0, -4, p)}vh, 0)`;
        copy.style.opacity = String(1 - range(p, 0.64, 0.92));
      }
      if (showcase) {
        showcase.style.transform = `translate3d(0, ${lerp(0, -8, p)}vh, 0)`;
        showcase.style.opacity = String(1 - range(p, 0.7, 0.95));
      }
      if (slide1) {
        const w1 = easeOutCubic(range(p, 0.14, 0.44));
        slide1.style.clipPath = `inset(${((1 - w1) * 100).toFixed(2)}% 0% 0% 0%)`;
        slide1.style.transform = `scale(${lerp(1.16, 1, w1).toFixed(4)})`;
      }
      if (slide2) {
        const w2 = easeOutCubic(range(p, 0.46, 0.76));
        slide2.style.clipPath = `inset(${((1 - w2) * 100).toFixed(2)}% 0% 0% 0%)`;
        slide2.style.transform = `scale(${lerp(1.16, 1, w2).toFixed(4)})`;
      }
      if (frame) {
        frame.style.transform = `translate3d(0, ${-exit * 82}vh, 0)`;
      }

      const nextSlide = p < 0.32 ? 0 : p < 0.64 ? 1 : 2;
      if (nextSlide !== activeSlide) {
        activeSlide = nextSlide;
        if (caption) caption.textContent = labels[activeSlide];
      }
    }

    if (hud) {
      hud.style.opacity = String(1 - range(p, 0.68, 0.92));
    }
    if (hudProgress) {
      hudProgress.textContent = p.toFixed(2);
    }
    if (hudDepth) {
      hudDepth.textContent = `${String(Math.round(p * 240)).padStart(3, '0')} mm`;
    }
  });
}

function setupReel(cards) {
  const stage = document.getElementById('projeler');
  const track = document.getElementById('reel-track');
  const barFill = document.getElementById('reel-bar-fill');
  const indexEl = document.getElementById('reel-index');
  if (!stage || !track || cards.length === 0) return;

  if (cards.length === 1) {
    cards[0].classList.add('is-focus');
    cards[0].style.opacity = '1';
    cards[0].style.transform = 'scale(1)';
    if (barFill) barFill.style.transform = 'scaleX(1)';
    if (indexEl) indexEl.textContent = '01';
    return;
  }

  const photos = cards.map((card) => card.querySelector('.project-photo'));

  drive(stage, (p) => {
    const vw = window.innerWidth;
    const k = range(p, 0.05, 0.95);
    const parentRect = track.parentElement.getBoundingClientRect();
    const travel = Math.max(0, track.scrollWidth - parentRect.width);
    track.style.transform = `translate3d(${-k * travel}px, 0, 0)`;

    const focusX = vw > 900 ? vw * 0.62 : vw * 0.5;
    const metrics = cards.map((card) => {
      const r = card.getBoundingClientRect();
      const off = (r.left + r.width / 2 - focusX) / vw;
      return { off, dist: Math.abs(off) };
    });

    let nearest = 0;
    let best = Infinity;
    metrics.forEach((m, i) => {
      if (m.dist < best) {
        best = m.dist;
        nearest = i;
      }
    });

    cards.forEach((card, i) => {
      const { off, dist } = metrics[i];
      const focusFalloff = clamp(dist * 1.45);
      card.style.opacity = String(1 - focusFalloff * 0.42);
      card.style.transform = `scale(${1 - focusFalloff * 0.05})`;
      const photo = photos[i];
      if (photo && !reducedMotion) {
        photo.style.transform = `translate3d(${(off * -42).toFixed(1)}px, 0, 0) scale(1.16)`;
      }
      card.classList.toggle('is-focus', i === nearest);
    });

    if (barFill) barFill.style.transform = `scaleX(${k})`;
    if (indexEl) indexEl.textContent = `0${nearest + 1}`;
  });
}

function setupTrajectory() {
  const stage = document.getElementById('yolculuk');
  if (!stage) return;

  const legs = Array.from(stage.querySelectorAll('#traj-legs path'));
  const legLengths = legs.map((path) => path.getTotalLength());
  const rider = document.getElementById('traj-rider');
  const stepNum = document.getElementById('traj-step-num');
  const tagEl = document.getElementById('traj-tag');
  const titleEl = document.getElementById('traj-title');
  const bodyEl = document.getElementById('traj-body');
  const dots = Array.from(stage.querySelectorAll('#traj-dots span'));
  const mobileSteps = Array.from(stage.querySelectorAll('#traj-mobile-steps span'));

  legs.forEach((path) => {
    path.style.strokeDasharray = '1 1';
    path.style.strokeDashoffset = '1';
  });

  let activeStep = -1;

  drive(stage, (p) => {
    const u = range(p, 0.06, 0.92) * legs.length;
    const step = clamp(Math.floor(u), 0, legs.length - 1);

    if (step !== activeStep) {
      activeStep = step;
      const info = PROCESS_STEPS[step];
      if (!info) return;
      if (stepNum) stepNum.textContent = `0${step + 1} / 0${legs.length}`;
      if (tagEl) tagEl.textContent = info.tag;
      if (titleEl) titleEl.textContent = info.title;
      if (bodyEl) bodyEl.textContent = info.body;
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i <= step));
      mobileSteps.forEach((pill, i) => pill.classList.toggle('is-active', i === step));
    }

    legs.forEach((path, i) => {
      const k = easeOutCubic(clamp(u - i));
      path.style.strokeDashoffset = String(1 - k);
      if (i === step && rider) {
        const pt = path.getPointAtLength(legLengths[i] * k);
        rider.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      }
    });
  });
}

function setupReveals() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  targets.forEach((el) => io.observe(el));
}

function setupInteractions() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Kapat' : 'Menü';
      menu.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => setOpen(menu.hidden));
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) setOpen(false);
    });
    const desktopMq = window.matchMedia('(min-width: 901px)');
    const onDesktopChange = (e) => {
      if (e.matches && !menu.hidden) setOpen(false);
    };
    if (desktopMq.addEventListener) desktopMq.addEventListener('change', onDesktopChange);
  }

  const copyBtn = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        copyStatus.textContent = 'Adres kopyalandı.';
      } catch {
        copyStatus.textContent = `Kopyalanamadı: ${CONTACT_EMAIL}`;
      }
    });
  }

  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (form && formStatus) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim().slice(0, 120);
      const email = String(data.get('email') || '').trim().slice(0, 160);
      const note = String(data.get('note') || '').trim().slice(0, 600);

      if (!form.checkValidity() || !name || !email || !note) {
        formStatus.textContent = 'Lütfen tüm alanları geçerli biçimde doldurun.';
        form.classList.remove('is-shaking');
        void form.offsetWidth;
        form.classList.add('is-shaking');
        return;
      }
      const subject = encodeURIComponent(`Portföy İletişim: ${name}`);
      let bodyText = `Gönderen: ${name}\nE-posta: ${email}\n\nNot:\n${note}`;
      let mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
      if (mailtoUrl.length > 1800) {
        bodyText = bodyText.slice(0, 400);
        mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
      }
      window.location.href = mailtoUrl;
      formStatus.textContent = `E-posta uygulamanız açılmadıysa doğrudan ${CONTACT_EMAIL} adresine yazabilirsiniz.`;
    });
  }
}

const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const projectCards = renderProjects();
renderSkills();
setupHero();
setupReel(projectCards);
setupTrajectory();
setupReveals();
setupInteractions();
startScrollLoop();
