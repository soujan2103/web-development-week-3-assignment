/* script.js — portfolio interactions */

// User details used in messages (kept friendly)
const userName = "T Soujanya";

// ---------- Dark / Light Mode ----------
const body = document.body;
const darkToggle = document.getElementById('darkToggle');
const storedTheme = localStorage.getItem('theme');

function applyTheme(theme) {
  if (theme === 'dark') body.classList.add('dark');
  else body.classList.remove('dark');

  // update toggle icon
  if (darkToggle) darkToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

applyTheme(storedTheme || 'light');

if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    const next = body.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });
}

// ---------- Mobile menu ----------
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('main-nav');

if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => mainNav.classList.toggle('open'));
  // close on nav link click
  [...mainNav.querySelectorAll('a')].forEach(a => {
    a.addEventListener('click', () => mainNav.classList.remove('open'));
  });
}

// ---------- Smooth scroll for internal links ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---------- Active nav link highlight on scroll ----------
const sections = document.querySelectorAll('section[id]');
function onScroll() {
  const scrollPos = window.scrollY + 120; // offset for sticky header
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`#main-nav a[href="#${id}"]`);
    if (scrollPos >= top && scrollPos < bottom) {
      link && link.classList.add('active');
    } else link && link.classList.remove('active');
  });
}
window.addEventListener('scroll', onScroll);
onScroll();

// ---------- Contact form validation ----------
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cname').value.trim();
    const email = document.getElementById('cemail').value.trim();
    const message = document.getElementById('cmsg').value.trim();

    function showMessage(text, success = true) {
      formMsg.textContent = text;
      formMsg.style.color = success ? 'green' : 'crimson';
    }

    if (!name) { showMessage('Please enter your name.', false); return; }
    if (!email) { showMessage('Please enter your email.', false); return; }
    // Basic email format check
    if (!/^\S+@\S+\.\S+$/.test(email)) { showMessage('Please enter a valid email address.', false); return; }
    if (message.length < 6) { showMessage('Message must be at least 6 characters.', false); return; }

    // If validation passes: here we simply show a success message.
    // For real sites, you'd send this data to a server or service.
    showMessage(`Thanks ${name}! Your message was received. (This is a demo.)`);

    // Reset form after a short delay
    setTimeout(() => {
      contactForm.reset();
      formMsg.textContent = '';
    }, 2200);
  });
}

// ---------- Optional: lazy profile image fallback ----------
const profileImg = document.getElementById('profileImg');
if (profileImg) {
  profileImg.onerror = () => {
    // show initials if image missing
    const fallback = document.createElement('div');
    fallback.className = 'profile-fallback';
    fallback.textContent = 'TS';
    profileImg.replaceWith(fallback);
  };
}
