// ======== HELPER FUNCTION ========
function isImage(path) {
  return typeof path === 'string' && (path.endsWith('.png') || path.endsWith('.jpg') || path.endsWith('.jpeg') || path.endsWith('.gif') || path.endsWith('.svg'));
}

function renderIcon(container, value) {
  if (isImage(value)) {
    container.innerHTML = `<img src="${value}" alt="icon" style="width: 1em; height: 1em; object-fit: contain;">`;
    // สำหรับพวก kitty ตัวใหญ่ๆ อาจจะต้องปรับ style
    if (container.classList.contains('hero-kitty') || container.classList.contains('curtain-kitty') || container.classList.contains('footer-kitty')) {
      container.innerHTML = `<img src="${value}" alt="kitty" style="width: 150px; height: auto; object-fit: contain;">`;
    }
  } else {
    container.textContent = value;
  }
}

// ======== INITIALIZE PAGE FROM CONFIG ========
function initPage() {
  // Update Browser Title
  document.title = CONFIG.title;

  // Curtain Section
  const curtain = document.getElementById('curtain');
  if (curtain) {
    renderIcon(curtain.querySelector('.curtain-kitty'), CONFIG.curtain.kitty);
    curtain.querySelector('.curtain-title').innerHTML = CONFIG.curtain.title;
    curtain.querySelector('.curtain-sub').textContent = CONFIG.curtain.subtitle;
    curtain.querySelector('.open-btn').textContent = CONFIG.curtain.buttonText;
  }

  // Hero Section
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.querySelector('.hero-badge').textContent = CONFIG.hero.badge;
    renderIcon(hero.querySelector('.hero-kitty'), CONFIG.hero.kitty);
    hero.querySelector('.hero-title').innerHTML = CONFIG.hero.title;
    hero.querySelector('.hero-months').textContent = CONFIG.hero.number;
    hero.querySelector('.hero-subtitle').textContent = CONFIG.hero.subtitle;

    const emojiContainer = hero.querySelector('.hero-emojis');
    emojiContainer.innerHTML = CONFIG.hero.emojis.map(emoji => `<span>${emoji}</span>`).join('');
  }

  // Timeline Section
  const timelineSection = document.querySelector('.timeline-section');
  if (timelineSection) {
    timelineSection.querySelector('.section-label').textContent = CONFIG.timeline.label;
    timelineSection.querySelector('.section-title').textContent = CONFIG.timeline.title;
    const timelineContainer = document.getElementById('timeline');
    timelineContainer.innerHTML = '';
    CONFIG.timeline.items.forEach(item => {
      const itemEl = document.createElement('div');
      itemEl.className = 'timeline-item';
      itemEl.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-month">${item.month}</div>
          <div class="timeline-text">${item.text}</div>
        </div>
      `;
      renderIcon(itemEl.querySelector('.timeline-dot'), item.dot);
      timelineContainer.appendChild(itemEl);
    });
  }

  // Notes Section
  const notesSection = document.querySelector('.notes-section');
  if (notesSection) {
    notesSection.querySelector('.section-label').textContent = CONFIG.notes.label;
    notesSection.querySelector('.section-title').textContent = CONFIG.notes.title;
    const notesGrid = document.getElementById('notesGrid');
    notesGrid.innerHTML = '';
    CONFIG.notes.items.forEach(note => {
      const noteEl = document.createElement('div');
      noteEl.className = 'note-card';
      noteEl.innerHTML = `
        <div class="note-icon"></div>
        <h3>${note.title}</h3>
        <p>${note.text}</p>
      `;
      renderIcon(noteEl.querySelector('.note-icon'), note.icon);
      notesGrid.appendChild(noteEl);
    });
  }

  // Favorites Section
  const favSection = document.querySelector('.fav-section');
  if (favSection) {
    favSection.querySelector('.section-label').textContent = CONFIG.favorites.label;
    favSection.querySelector('.section-title').textContent = CONFIG.favorites.title;
    const favGrid = document.getElementById('favGrid');
    favGrid.innerHTML = '';
    CONFIG.favorites.items.forEach(item => {
      const favEl = document.createElement('div');
      favEl.className = 'fav-card';
      favEl.innerHTML = `
        <div class="fav-emoji"></div>
        <div>${item.label}</div>
      `;
      renderIcon(favEl.querySelector('.fav-emoji'), item.emoji);
      favGrid.appendChild(favEl);
    });
  }

  // Letter Section
  const letterSection = document.querySelector('.letter-section');
  if (letterSection) {
    letterSection.querySelector('.section-label').textContent = CONFIG.letter.label;
    letterSection.querySelector('.section-title').textContent = CONFIG.letter.title;
    const letterCard = document.getElementById('letterCard');
    letterCard.innerHTML = `
      <p>${CONFIG.letter.recipient}</p>
      <br>
      ${CONFIG.letter.content.map(p => `<p>${p}</p><br>`).join('')}
      <span class="letter-close">${CONFIG.letter.closing}</span>
    `;
    letterSection.querySelector('.heart-btn').textContent = CONFIG.letter.buttonText;
  }

  // Countdown Section
  const countdownSection = document.querySelector('.countdown-section');
  if (countdownSection) {
    countdownSection.querySelector('.section-label').textContent = CONFIG.countdown.label;
    countdownSection.querySelector('.section-title').textContent = CONFIG.countdown.title;
    const labels = countdownSection.querySelectorAll('.count-label');
    labels[0].textContent = CONFIG.countdown.units.days;
    labels[1].textContent = CONFIG.countdown.units.hours;
    labels[2].textContent = CONFIG.countdown.units.mins;
    labels[3].textContent = CONFIG.countdown.units.secs;
    countdownSection.querySelector('p').textContent = CONFIG.countdown.footerText;
  }

  // Footer Section
  const footer = document.querySelector('footer');
  if (footer) {
    renderIcon(footer.querySelector('.footer-kitty'), CONFIG.footer.kitty);
    footer.querySelector('h2').textContent = CONFIG.footer.title;
    footer.querySelector('p').textContent = CONFIG.footer.subtitle;
    footer.querySelector('.footer-hearts').textContent = CONFIG.footer.hearts.join(' ');
  }

  // Init Music
  const audio = document.getElementById('bgMusic');
  if (audio && CONFIG.music && CONFIG.music.path) {
    audio.querySelector('source').src = CONFIG.music.path;
    audio.volume = 0.1;
    audio.load();
  }
}

// ======== PARTICLES ========
const emojis = ['🌸', '🍓', '🍒', '🎀', '🌷', '💕', '✨', '🌺'];
const pContainer = document.getElementById('particles');

function createParticle() {
  if (!pContainer) return;
  const el = document.createElement('div');
  el.className = 'particle';
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (Math.random() * 1.2 + .8) + 'rem';
  const dur = Math.random() * 12 + 8;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay = Math.random() * 5 + 's';
  pContainer.appendChild(el);
  setTimeout(() => el.remove(), (dur + 5) * 1000);
}

setInterval(createParticle, 700);
for (let i = 0; i < 8; i++) createParticle();

// ======== OPEN SURPRISE ========
function openSurprise() {
  document.getElementById('curtain').classList.add('hidden');
  document.getElementById('mainPage').style.display = 'block';

  // Play Music
  const audio = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  if (audio) {
    audio.play().catch(e => console.log("Autoplay blocked or error:", e));
    if (musicToggle) musicToggle.style.display = 'flex';
  }

  setTimeout(burstHearts, 400);
}

// ======== MUSIC CONTROL ========
function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicToggle');
  const icon = btn.querySelector('.music-icon');

  if (audio.paused) {
    audio.play();
    btn.classList.remove('paused');
    icon.textContent = '🎵';
  } else {
    audio.pause();
    btn.classList.add('paused');
    icon.textContent = '🔇';
  }
}

// ======== SCROLL REVEAL ========
const reveals = ['#timeline .timeline-item', '#notesGrid .note-card', '#favGrid .fav-card'];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 120);
    }
  });
}, { threshold: 0.15 });

function initObservers() {
  reveals.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => observer.observe(el));
  });
  const letter = document.getElementById('letterCard');
  if (letter) {
    const lo = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        letter.style.opacity = '1';
        letter.style.transform = 'none';
      }
    }, { threshold: .2 });
    letter.style.opacity = '0';
    letter.style.transform = 'translateY(30px)';
    letter.style.transition = 'opacity .8s, transform .8s';
    lo.observe(letter);
  }
}

// ======== HEART BURST ========
function burstHearts() {
  const bc = document.getElementById('burstContainer');
  if (!bc) return;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const icons = ['💕', '🌸', '🍓', '🍒', '🎀', '✨', '🌷'];

  for (let i = 0; i < 28; i++) {
    const h = document.createElement('div');
    h.className = 'burst-heart';
    h.textContent = icons[Math.floor(Math.random() * icons.length)];
    const angle = Math.random() * 360;
    const dist = 120 + Math.random() * 200;
    const tx = Math.cos(angle * Math.PI / 180) * dist + 'px';
    const ty = (Math.sin(angle * Math.PI / 180) * dist - 80) + 'px';
    h.style.cssText = `left:${cx}px;top:${cy}px;--tx:${tx};--ty:${ty};
    animation-delay:${Math.random() * .3}s;font-size:${1.2 + Math.random() * 1.5}rem;`;
    bc.appendChild(h);
    setTimeout(() => h.remove(), 2000);
  }
}

// ======== COUNTDOWN ========
function updateCountdown() {
  const startDate = new Date(CONFIG.startDate);
  const now = new Date();
  const diff = Math.max(0, now - startDate);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  const dEl = document.getElementById('cDays');
  const hEl = document.getElementById('cHours');
  const mEl = document.getElementById('cMins');
  const sEl = document.getElementById('cSecs');

  if (dEl) dEl.textContent = String(days).padStart(3, '0');
  if (hEl) hEl.textContent = String(hours).padStart(2, '0');
  if (mEl) mEl.textContent = String(mins).padStart(2, '0');
  if (sEl) sEl.textContent = String(secs).padStart(2, '0');
}

// Run init on load
window.addEventListener('DOMContentLoaded', () => {
  initPage();
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Init observers after page shown
  const mainPage = document.getElementById('mainPage');
  if (mainPage) {
    const mo = new MutationObserver(() => {
      if (mainPage.style.display !== 'none') initObservers();
    });
    mo.observe(mainPage, { attributes: true, attributeFilter: ['style'] });
  }
});
