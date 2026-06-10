// Shared navigation and footer templates
const NAV_HTML = `
<div class="ticker-bar">
  <div class="ticker-inner" id="ticker">
    <span class="ticker-item">Cohort Application Window Now Open — Apply Before June 30, 2026</span>
    <span class="ticker-item">New Participants Onboarded in Q1 2026 — 3 Innovations Approved</span>
    <span class="ticker-item">Regulatory Sandbox Workshop — July 12, 2026 · Kathmandu</span>
    <span class="ticker-item">NRB Innovation Challenge 2026 — Register Today</span>
    <span class="ticker-item">Updated Sandbox Guidelines Published — Download Now</span>
    <!-- duplicate for seamless loop -->
    <span class="ticker-item">Cohort Application Window Now Open — Apply Before June 30, 2026</span>
    <span class="ticker-item">New Participants Onboarded in Q1 2026 — 3 Innovations Approved</span>
    <span class="ticker-item">Regulatory Sandbox Workshop — July 12, 2026 · Kathmandu</span>
    <span class="ticker-item">NRB Innovation Challenge 2026 — Register Today</span>
    <span class="ticker-item">Updated Sandbox Guidelines Published — Download Now</span>
  </div>
</div>
<nav class="main-nav">
  <a href="index.html" class="nav-brand">
    <img src="assets/logo.png" alt="NRB RegHub Logo" class="nav-logo-img">
    <div class="nav-brand-text">
      <strong>NRB Regulatory Sandbox</strong>
      <small>Nepal Rastra Bank · FinTech Innovation</small>
    </div>
  </a>
  <div class="nav-menu">
    <div class="nav-item" id="nav-about">
      <span>About Us</span>
      <div class="nav-dropdown">
        <a href="about.html#introduction">Introduction</a>
        <a href="about.html#governance">Governance Structure</a>
        <a href="about.html#objective">Objective</a>
        <a href="about.html#scope">Scope</a>
        <a href="about.html#benefits">Benefits</a>
      </div>
    </div>
    <div class="nav-item" id="nav-framework">
      <span>Sandbox Framework</span>
      <div class="nav-dropdown">
        <a href="framework.html#target-audience">Target Audience</a>
        <a href="framework.html#eligibility">Eligibility Criteria</a>
        <a href="framework.html#products">Permissible Products</a>
        <a href="framework.html#application">Application Requirements</a>
        <a href="framework.html#process">Sandbox Process</a>
      </div>
    </div>
    <div class="nav-item" id="nav-policies">
      <span>Policies &amp; Guidelines</span>
      <div class="nav-dropdown">
        <a href="policies.html#guidelines">Guidelines on the Regulatory Sandbox</a>
        <a href="policies.html#nrb-act">Nepal Rastra Bank Act, 2058</a>
        <a href="policies.html#payment-act">Payment and Settlement Act, 2075</a>
        <a href="policies.html#forex-act">Foreign Exchange Regulations Act, 2019</a>
      </div>
    </div>
    <div class="nav-item" id="nav-stats">
      <span>Sandbox Statistics</span>
      <div class="nav-dropdown">
        <a href="statistics.html#active">Active Sandbox Participants</a>
        <a href="statistics.html#graduated">Graduated Solutions</a>
        <a href="statistics.html#highlights">Innovation Highlights</a>
      </div>
    </div>
    <div class="nav-item" id="nav-knowledge">
      <span>Knowledge Hub</span>
      <div class="nav-dropdown">
        <a href="knowledge.html#faq">Frequently Asked Questions</a>
        <a href="knowledge.html#reports">Monthly/Quarterly Reports</a>
        <a href="knowledge.html#annual">Annual Reports</a>
        <a href="knowledge.html#blogs">Innovation Blogs</a>
        <a href="knowledge.html#insights">FinTech Insights</a>
        <a href="knowledge.html#case-studies">International Case Studies</a>
        <a href="knowledge.html#infographics">Infographics</a>
        <a href="knowledge.html#videos">Informative Videos</a>
      </div>
    </div>
    <div class="nav-item" id="nav-events">
      <span>Events &amp; Announcements</span>
      <div class="nav-dropdown">
        <a href="events.html#cohort">Cohort Announcements</a>
        <a href="events.html#workshops">Workshops</a>
        <a href="events.html#challenges">Innovation Challenges</a>
      </div>
    </div>
    <a href="apply.html" class="btn nav-apply" id="nav-apply">Apply Now →</a>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer class="main-footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <img src="assets/logo.png" alt="NRB RegHub Logo" class="footer-logo-img">
      <p>A Nepal Rastra Bank initiative to enable responsible financial innovation within a structured regulatory environment.</p>
    </div>
    <div class="footer-col">
      <h5>Quick Links</h5>
      <ul>
        <li><a href="apply.html">Apply Now</a></li>
        <li><a href="statistics.html">Key Statistics</a></li>
        <li><a href="events.html">Events &amp; Announcements</a></li>
        <li><a href="apply.html#template">Application Template</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h5>Document Repository</h5>
      <ul>
        <li><a href="policies.html#guidelines">Guidelines on the Regulatory Sandbox</a></li>
        <li><a href="policies.html">Key Regulations</a></li>
        <li><a href="knowledge.html#reports">Press Releases</a></li>
        <li><a href="knowledge.html#reports">Reports</a></li>
        <li><a href="knowledge.html#blogs">Blog</a></li>
        <li><a href="knowledge.html#case-studies">International Case Studies</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h5>Contact</h5>
      <dl class="footer-contact-row">
        <dt>Office Address</dt>
        <dd>Baluwatar, Kathmandu, Nepal</dd>
        <dt>Email</dt>
        <dd>sandbox@nrb.org.np</dd>
        <dt>Phone</dt>
        <dd>+977-1-4419804</dd>
      </dl>
      <dl class="footer-contact-row" style="margin-top:16px">
        <dt>Innovation Support</dt>
        <dd>fintech@nrb.org.np</dd>
      </dl>
    </div>
  </div>
  <div class="footer-bottom">
    <span>Copyright © 2026 NRB Regulatory Sandbox. All Rights Reserved.</span>
    <div class="footer-bottom-links">
      <a href="#">Terms of Use</a>
      <a href="#">Privacy Policy</a>
      <a href="#">Terms &amp; Conditions</a>
      <a href="#">Support</a>
      <a href="knowledge.html#faq">FAQs</a>
    </div>
  </div>
</footer>`;

// Inject and highlight active nav
function initPage(activeNavId) {
  const navContainer = document.getElementById('nav-container');
  const footerContainer = document.getElementById('footer-container');

  if (navContainer && !navContainer.dataset.injected) {
    navContainer.innerHTML = NAV_HTML;
    navContainer.dataset.injected = 'true';
  }

  if (footerContainer && !footerContainer.dataset.injected) {
    footerContainer.innerHTML = FOOTER_HTML;
    footerContainer.dataset.injected = 'true';
  }

  if (activeNavId) {
    const el = document.getElementById(activeNavId);
    if (el) el.classList.add('active');
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function updateSidebarState(layout) {
  const links = Array.from(layout.querySelectorAll('.sidebar-links a[href^="#"]'));
  if (!links.length) return;

  const sections = links
    .map(link => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  if (!sections.length) return;

  const setActive = id => {
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  const onScroll = () => {
    let current = sections[0].id;
    const triggerPoint = window.scrollY + 160;

    sections.forEach(section => {
      if (section.offsetTop <= triggerPoint) {
        current = section.id;
      }
    });

    setActive(current);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

function initSharedInteractions() {
  if (window.__nrbSharedInteractions) return;
  window.__nrbSharedInteractions = true;

  document.addEventListener('click', e => {
    const rippleTarget = e.target.closest('.btn, .download-btn, .event-tag');
    if (rippleTarget) {
      const rect = rippleTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText = [
        `width:${size}px`,
        `height:${size}px`,
        `left:${e.clientX - rect.left - size / 2}px`,
        `top:${e.clientY - rect.top - size / 2}px`
      ].join(';');
      rippleTarget.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }

    const faqButton = e.target.closest('.faq-q');
    if (faqButton) {
      const item = faqButton.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(faq => faq.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
      faqButton.setAttribute('aria-expanded', String(!isOpen));
      return;
    }

    const eventTag = e.target.closest('.event-tag');
    if (eventTag) {
      const label = eventTag.textContent.trim().toLowerCase();
      if (label.includes('register')) {
        e.preventDefault();
        showToast('Registration form will open shortly. Check your email for confirmation.', 'info');
      } else if (label.includes('join waitlist')) {
        e.preventDefault();
        showToast('Waitlist requests will be accepted when the next session opens.', 'info');
      }
      return;
    }

    const downloadBtn = e.target.closest('.download-btn');
    if (downloadBtn) {
      e.preventDefault();
      showToast('Download starting... Check your downloads folder.', 'success');
      return;
    }
  });

  document.addEventListener('change', e => {
    const input = e.target.closest('.upload-box input[type="file"]');
    if (!input) return;

    const box = input.closest('.upload-box');
    const label = box && box.querySelector('p');
    if (!box || !label) return;

    if (!box.dataset.defaultMarkup) {
      box.dataset.defaultMarkup = label.innerHTML;
    }

    const files = Array.from(input.files || []);
    if (!files.length) {
      label.innerHTML = box.dataset.defaultMarkup;
      return;
    }

    label.innerHTML = `<strong style="color:var(--crimson)">✓ ${escapeHtml(files.map(file => file.name).join(', '))}</strong>`;
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.sidebar-layout').forEach(updateSidebarState);

    const heroCountdown = document.getElementById('hero-countdown');
    if (heroCountdown && heroCountdown.dataset.countdownTarget && typeof window.initCountdown === 'function') {
      heroCountdown.style.fontSize = '18px';
      initCountdown('hero-countdown', heroCountdown.dataset.countdownTarget);
    }

    const cohortSection = document.getElementById('cohort');
    if (cohortSection && !document.getElementById('event-countdown')) {
      const cdBox = document.createElement('div');
      cdBox.style.cssText = 'background:var(--crimson,#1A3A6B);border-radius:8px;padding:28px 32px;margin-top:24px;text-align:center;';
      cdBox.innerHTML = `
        <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.6);margin-bottom:16px">⏳ Time Remaining — Cohort 4 Deadline</div>
        <div id="event-countdown" class="countdown-wrap" style="justify-content:center;flex-wrap:wrap;gap:10px;"></div>
      `;
      cohortSection.appendChild(cdBox);
      if (typeof window.initCountdown === 'function') {
        initCountdown('event-countdown', '2026-06-30T23:59:59');
      }
    }

    document.querySelectorAll('.apply-form-section textarea').forEach(textarea => {
      if (textarea.dataset.charCountBound) return;
      textarea.dataset.charCountBound = 'true';

      const count = document.createElement('div');
      count.className = 'char-count';
      count.style.cssText = 'font-size:11px;color:#888;text-align:right;margin-top:4px;';
      textarea.insertAdjacentElement('afterend', count);

      const updateCount = () => {
        count.textContent = `${textarea.value.length} characters`;
      };

      textarea.addEventListener('input', updateCount);
      updateCount();
    });
  });
}

initSharedInteractions();
