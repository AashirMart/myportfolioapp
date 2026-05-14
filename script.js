/* ═══════════════════════════════════════════
   MUHAMMAD AASHIR ABBAS — PORTFOLIO JS
   ═══════════════════════════════════════════ */

'use strict';

// ── LOADER ──────────────────────────────────
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
const loaderPct = document.getElementById('loader-pct');
let progress = 0;

const loadInterval = setInterval(() => {
  progress += Math.random() * 18 + 4;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loadInterval);
    loaderBar.style.width = '100%';
    loaderPct.textContent = '100%';
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 500);
  }
  loaderBar.style.width = progress + '%';
  loaderPct.textContent = Math.floor(progress) + '%';
}, 120);

// ── CURSOR ──────────────────────────────────
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animateCursor() {
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('.cursor-hover, a, button, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
});

// ── PARTICLES ──────────────────────────────
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 2 + 0.5;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '139,92,246' : '6,182,212';
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
    ctx.fill();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  // Lines
  particles.forEach((p, i) => {
    particles.slice(i + 1).forEach(q => {
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 100) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(139,92,246,${0.06 * (1 - d / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    });
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── HERO TITLE ROTATOR ──────────────────────
const titles = ['Shopify Expert', 'Amazon VA', 'Digital Marketer', 'Graphic Designer'];
let titleIdx = 0;
const titleEl = document.getElementById('hero-title');

setInterval(() => {
  titleEl.style.transform = 'translateY(-2.5rem)';
  titleEl.style.opacity = '0';
  setTimeout(() => {
    titleIdx = (titleIdx + 1) % titles.length;
    titleEl.textContent = titles[titleIdx];
    titleEl.style.transform = 'translateY(2.5rem)';
    titleEl.style.opacity = '0';
    setTimeout(() => {
      titleEl.style.transition = 'transform 0.5s cubic-bezier(0.76,0,0.24,1), opacity 0.5s';
      titleEl.style.transform = 'translateY(0)';
      titleEl.style.opacity = '1';
    }, 50);
  }, 300);
}, 2500);

// ── NAVBAR ──────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
function closeMobileMenu() { mobileMenu.classList.remove('open'); }

// Active nav links
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

// ── REVEAL ANIMATIONS ───────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── STATS COUNTER ───────────────────────────
function animateCounter(el, target) {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + (target === 3 || target === 4 ? '+' : '+');
  }, 25);
}

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(el => {
        animateCounter(el, parseInt(el.dataset.target));
      });
      statsObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
const statsSection = document.getElementById('stats');
if (statsSection) statsObs.observe(statsSection);

// ── SKILL MODAL DATA ────────────────────────
const skillData = {
  shopify: {
    label: 'eCommerce Expert',
    title: 'Shopify Expert',
    desc: `I build complete, conversion-optimized Shopify stores from scratch. Whether you're launching a new brand or scaling an existing store, I handle everything from theme customization to app integration, payment gateways, product listings, SEO, and speed optimization.`,
    why: `With hands-on experience building 50+ Shopify stores across fashion, electronics, beauty, and more, I understand what makes a store convert. My stores are mobile-first, lightning-fast, and designed to turn visitors into buyers.`,
    stats: [{ num: '50+', label: 'Stores Built' }, { num: '4.9★', label: 'Client Rating' }, { num: '7 days', label: 'Avg Delivery' }, { num: '100%', label: 'Satisfaction' }],
    process: `Discovery → Design Mockup → Development → Product Upload → Testing → Launch → Ongoing Support`,
    images: [
      { icon: '🛒', label: 'Store Frontend Design' },
      { icon: '📱', label: 'Mobile Responsive View' },
      { icon: '💳', label: 'Checkout Optimization' },
      { icon: '📊', label: 'Analytics Dashboard' }
    ]
  },
  amazon: {
    label: 'Amazon Specialist',
    title: 'Amazon Virtual Assistant',
    desc: `I manage end-to-end Amazon operations including product research, keyword strategy, listing optimization, competitor analysis, PPC campaign management, FBA shipment planning, and account health monitoring.`,
    why: `I have helped sellers generate consistent monthly revenues through data-driven decisions, optimized listings, and smart advertising strategies. Your Amazon business deserves expert management — not guesswork.`,
    stats: [{ num: '30+', label: 'Brands Managed' }, { num: '3x', label: 'Avg Revenue Growth' }, { num: '14 days', label: 'Launch Timeline' }, { num: '98%', label: 'Account Health' }],
    process: `Niche Research → Product Sourcing → Listing Creation → Launch Strategy → PPC Management → Scale`,
    images: [
      { icon: '🔍', label: 'Product Research Tools' },
      { icon: '📦', label: 'FBA Dashboard' },
      { icon: '📈', label: 'Sales Analytics' },
      { icon: '🎯', label: 'PPC Campaign Manager' }
    ]
  },
  marketing: {
    label: 'Growth Marketing',
    title: 'Digital Marketing Specialist',
    desc: `I create and manage full-funnel digital marketing strategies across Meta (Facebook/Instagram), Google Ads, TikTok, and organic channels. From ad creative to targeting, budget management, and performance reporting — I cover it all.`,
    why: `Marketing without strategy is just spending money. I combine creative expertise with data analysis to build campaigns that actually work — delivering qualified leads, sales, and brand awareness at the best possible cost.`,
    stats: [{ num: '5x', label: 'Avg ROAS' }, { num: '40+', label: 'Campaigns Run' }, { num: '1M+', label: 'Reach Generated' }, { num: '60%', label: 'Avg CTR Boost' }],
    process: `Audit → Strategy → Creative → Launch → Optimize → Scale → Report`,
    images: [
      { icon: '📱', label: 'Meta Ads Manager' },
      { icon: '🎯', label: 'Audience Targeting' },
      { icon: '📊', label: 'Performance Dashboard' },
      { icon: '🎨', label: 'Ad Creative Design' }
    ]
  },
  design: {
    label: 'Creative & Branding',
    title: 'Graphic Designer',
    desc: `I design stunning visual identities, social media content, marketing materials, and brand assets that communicate your brand's personality and make a lasting impression. Every pixel is intentional.`,
    why: `Good design is not just pretty — it converts, communicates, and builds trust. I combine aesthetic sensibility with strategic thinking to create visuals that work hard for your business.`,
    stats: [{ num: '200+', label: 'Designs Delivered' }, { num: '100+', label: 'Logos Created' }, { num: '2 days', label: 'Avg Turnaround' }, { num: '∞', label: 'Revisions' }],
    process: `Brief → Concept → Drafts → Feedback → Refine → Deliver → Brand Guide`,
    images: [
      { icon: '🎨', label: 'Brand Identity Design' },
      { icon: '📱', label: 'Social Media Templates' },
      { icon: '🖼️', label: 'Poster & Flyer Design' },
      { icon: '✍️', label: 'Logo Concepts' }
    ]
  }
};

function openSkillModal(key) {
  const d = skillData[key];
  document.getElementById('modal-label').textContent = d.label;
  document.getElementById('modal-title').textContent = d.title;

  const statsHTML = d.stats.map(s => `
    <div class="modal-stat">
      <span class="modal-stat-num">${s.num}</span>
      <span class="modal-stat-label">${s.label}</span>
    </div>`).join('');

  const imgHTML = d.images.map(i => `
    <div class="modal-img-placeholder">
      <div class="img-icon">${i.icon}</div>
      <div class="img-label">${i.label}</div>
    </div>`).join('');

  document.getElementById('modal-content').innerHTML = `
    <p>${d.desc}</p>
    <h3>📊 Key Stats</h3>
    <div class="modal-stats">${statsHTML}</div>
    <h3>🔄 My Process</h3>
    <p style="color:rgba(255,255,255,0.5);font-size:0.9rem;background:rgba(139,92,246,0.08);padding:1rem;border-radius:8px;border-left:3px solid #8b5cf6;">${d.process}</p>
    <h3>💡 Why Choose Me</h3>
    <p>${d.why}</p>
    <h3>🖼️ Work Samples</h3>
    <div class="modal-images">${imgHTML}</div>
    <a href="https://wa.me/923296625497?text=Hi%20Aashir!%20I%20need%20help%20with%20${encodeURIComponent(d.title)}." target="_blank" class="modal-wa-btn cursor-hover">
      💬 Hire Me for ${d.title}
    </a>
  `;

  document.getElementById('skill-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSkillModal() {
  document.getElementById('skill-modal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('skill-modal').addEventListener('click', function(e) {
  if (e.target === this) closeSkillModal();
});

// ── GAME MODAL ──────────────────────────────
function openGame(name, url) {
  document.getElementById('game-modal-title').textContent = name.charAt(0).toUpperCase() + name.slice(1);
  document.getElementById('game-frame').src = url;
  document.getElementById('game-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeGame() {
  document.getElementById('game-modal').classList.remove('open');
  document.getElementById('game-frame').src = '';
  document.body.style.overflow = '';
}

// ── COPY EMAIL ──────────────────────────────
function copyEmail() {
  navigator.clipboard.writeText('aashirrajpoot757@gmail.com').then(() => {
    const btn = document.querySelector('.copy-btn');
    const original = btn.textContent;
    btn.textContent = '✓ Copied!';
    btn.style.color = '#25D366';
    setTimeout(() => { btn.textContent = original; btn.style.color = ''; }, 2000);
  });
}

// ── FORM → WHATSAPP ─────────────────────────
function sendMessage() {
  const name = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();
  const service = document.getElementById('form-service').value.trim();
  const msg = document.getElementById('form-message').value.trim();
  if (!name || !msg) { alert('Please fill in your name and message.'); return; }
  const text = `Hi Aashir! 👋\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage: ${msg}`;
  window.open(`https://wa.me/923296625497?text=${encodeURIComponent(text)}`, '_blank');
}

// ── AI CHAT ─────────────────────────────────
const chatOpen = { val: false };

function toggleChat() {
  chatOpen.val = !chatOpen.val;
  document.getElementById('ai-chat-box').classList.toggle('open', chatOpen.val);
  document.getElementById('ai-chat-toggle').textContent = chatOpen.val ? '✕' : '🤖';
}

const chatResponses = {
  'price': "Pricing depends on the scope of your project! For a quick estimate, please message Aashir directly on WhatsApp — he'll get back to you within minutes. 💬",
  'shopify': "Aashir is a full Shopify expert! He builds stores from scratch, customizes themes, sets up products, payment gateways, and optimizes for conversions. Typical delivery: 5–10 days.",
  'amazon': "Aashir handles end-to-end Amazon management — product research, listing optimization, PPC campaigns, FBA setup, and account management. Ready to scale your Amazon business?",
  'marketing': "From Meta Ads to Google Ads and SEO — Aashir creates data-driven campaigns with proven results. Average ROAS of 5x! Want to start a campaign?",
  'design': "Aashir creates logos, social media graphics, brand identity kits, posters, and everything visual! Usually delivered within 2 days. ✨",
  'available': "Yes! Aashir is currently available for new projects. Reach out on WhatsApp right now for a quick response! 🟢",
  'experience': "Aashir has 3+ years of professional experience across Shopify, Amazon, Digital Marketing, and Graphic Design — with 150+ completed projects!",
  'contact': "The fastest way to reach Aashir is WhatsApp: +92 329 6625497. He typically responds within 30 minutes! 🚀",
  'hello': "Hey there! 👋 I'm Aashir's AI assistant. I can answer questions about his services, availability, or pricing. What can I help you with?",
  'hi': "Hi! 👋 Great to meet you. How can I help you today? You can ask about Aashir's skills, pricing, or how to get started!"
};

function sendChatMsg() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;

  addChatMsg(msg, 'user');
  input.value = '';

  const typing = document.getElementById('chat-typing');
  typing.classList.add('show');

  setTimeout(() => {
    typing.classList.remove('show');
    const lower = msg.toLowerCase();
    let reply = "Great question! For detailed information, I'd recommend messaging Aashir directly on WhatsApp for the fastest and most accurate answer. He replies quickly! 💬";
    for (const [key, val] of Object.entries(chatResponses)) {
      if (lower.includes(key)) { reply = val; break; }
    }
    addChatMsg(reply, 'bot');
  }, 1200 + Math.random() * 600);
}

function addChatMsg(text, type) {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

// ── SOUND ────────────────────────────────────
let audioCtx = null;
let soundOn = false;
let oscillators = [];

function toggleSound() {
  soundOn = !soundOn;
  const btn = document.getElementById('sound-toggle');
  if (soundOn) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    btn.textContent = '🔊';
    btn.classList.add('active');
    // Ambient drone
    const makeOsc = (freq, gain) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.frequency.value = freq;
      osc.type = 'sine';
      g.gain.value = gain;
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start();
      return { osc, g };
    };
    oscillators = [makeOsc(60, 0.04), makeOsc(90, 0.02), makeOsc(120, 0.01)];
  } else {
    btn.textContent = '🔇';
    btn.classList.remove('active');
    oscillators.forEach(({ osc, g }) => { g.gain.setTargetAtTime(0, audioCtx.currentTime, 0.5); setTimeout(() => osc.stop(), 600); });
    oscillators = [];
  }
}
document.getElementById('sound-toggle').addEventListener('click', toggleSound);

// ── JET ANIMATION ───────────────────────────
function flyJet() {
  const jet = document.getElementById('jet-container');
  jet.classList.remove('flying');
  void jet.offsetWidth;
  jet.classList.add('flying');
  setTimeout(() => jet.classList.remove('flying'), 4500);
}

flyJet();
setInterval(flyJet, 10000);

// ── YEAR ──────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── PARALLAX ──────────────────────────────
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const heroText = document.querySelector('.hero-text');
  if (heroText && y < window.innerHeight) {
    heroText.style.transform = `translateY(${y * 0.08}px)`;
  }
});

// ── TILT EFFECT ON SKILL CARDS ─────────────
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
    card.style.transform = `translateY(-6px) perspective(600px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── KEYBOARD ESC CLOSE ──────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSkillModal(); closeGame(); }
});

// ── SMOOTH SCROLL ───────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeMobileMenu();
    }
  });
});

console.log('%c Muhammad Aashir Abbas Portfolio ', 'background:linear-gradient(135deg,#8b5cf6,#06b6d4);color:white;padding:8px 16px;border-radius:4px;font-family:monospace;font-weight:bold;');
console.log('%c WhatsApp: +92 329 6625497 | Email: aashirrajpoot757@gmail.com', 'color:#06b6d4;font-family:monospace;');
