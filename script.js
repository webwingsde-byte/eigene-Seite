/* ============================================================
   WEBWINGS · shared script
   Auto-injects Nav & Footer, handles FAQ, Tabs, Reveal
   ============================================================ */

(function () {
  const isSub = !!document.body.dataset.sub;
  const P = isSub ? '../' : '';
  const activePage = document.body.dataset.page || '';

  // ==== NAV ====
  const navHTML = `
    <nav class="nav">
      <a href="${P}index.html" class="logo-block">
        <span class="logo-mark"></span>
        <span class="logo-text">
          WebWings
          <span class="sub">Digital · EST. 2024</span>
        </span>
      </a>
      <ul class="nav-links">
        <li${activePage==='leistungen'?' class="active"':''}><a href="${P}leistungen.html" data-num="01">Leistungen</a></li>
        <li${activePage==='pakete'?' class="active"':''}><a href="${P}pakete.html" data-num="02">Pakete</a></li>
        <li${activePage==='arbeitsweise'?' class="active"':''}><a href="${P}arbeitsweise.html" data-num="03">Arbeitsweise</a></li>
        <li${activePage==='referenzen'?' class="active"':''}><a href="${P}referenzen.html" data-num="04">Referenzen</a></li>
        <li${activePage==='ueber-uns'?' class="active"':''}><a href="${P}ueber-uns.html" data-num="05">Über uns</a></li>
        <li${activePage==='blog'?' class="active"':''}><a href="${P}blog.html" data-num="06">Blog</a></li>
      </ul>
      <a href="${P}kontakt.html" class="nav-cta">
        <span>Projekt starten</span>
      </a>
      <button class="menu-btn" aria-label="Menü">≡</button>
    </nav>`;

  // ==== FOOTER ====
  const footerHTML = `
    <footer>
      <div class="footer-top">
        <div class="footer-col footer-brand">
          <a href="${P}index.html" class="logo-block">
            <span class="logo-mark"></span>
            <span class="logo-text">
              WebWings
              <span class="sub">Digital · EST. 2024</span>
            </span>
          </a>
          <p class="footer-tagline">
            Digitalagentur aus <span class="accent">Wiesbaden</span>. Für Marken, die nicht unsichtbar bleiben wollen.
          </p>
        </div>

        <div class="footer-col">
          <h4>Leistungen</h4>
          <ul>
            <li><a href="${P}leistungen/webseiten.html">Webseiten</a></li>
            <li><a href="${P}leistungen/chatbots.html">KI-Chatbots</a></li>
            <li><a href="${P}leistungen/voice-agents.html">Voice-Agents</a></li>
            <li><a href="${P}leistungen/seo.html">SEO &amp; GEO</a></li>
            <li><a href="${P}leistungen/branding.html">Branding</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Firma</h4>
          <ul>
            <li><a href="${P}ueber-uns.html">Über uns</a></li>
            <li><a href="${P}arbeitsweise.html">Arbeitsweise</a></li>
            <li><a href="${P}referenzen.html">Referenzen</a></li>
            <li><a href="${P}blog.html">Blog</a></li>
            <li><a href="${P}kontakt.html">Kontakt</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="${P}impressum.html">Impressum</a></li>
            <li><a href="${P}datenschutz.html">Datenschutz</a></li>
            <li><a href="${P}agb.html">AGB</a></li>
            <li><a href="${P}barrierefreiheit.html">Barrierefreiheit</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div>© 2026 WebWings Digital</div>
        <div class="center">Handgeschrieben · Kein Template</div>
        <div>Wiesbaden · DE · AT · CH</div>
      </div>
    </footer>`;

  // Inject
  const navMount = document.getElementById('nav-mount');
  if (navMount) navMount.outerHTML = navHTML;

  const footerMount = document.getElementById('footer-mount');
  if (footerMount) footerMount.outerHTML = footerHTML;

  // ==== MOBILE MENU ====
  const menuBtn = document.querySelector('.menu-btn');
  const navEl = document.querySelector('.nav');
  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navEl.classList.toggle('menu-open');
      document.body.classList.toggle('menu-open', isOpen);
      menuBtn.textContent = isOpen ? '✕' : '≡';
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // Close menu when a link is tapped
    document.querySelectorAll('.nav-links li a').forEach(a => {
      a.addEventListener('click', () => {
        navEl.classList.remove('menu-open');
        document.body.classList.remove('menu-open');
        menuBtn.textContent = '≡';
      });
    });
    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navEl.classList.contains('menu-open')) {
        navEl.classList.remove('menu-open');
        document.body.classList.remove('menu-open');
        menuBtn.textContent = '≡';
      }
    });
  }

  // ==== FAQ ====
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      q.parentElement.classList.toggle('open');
    });
  });

  // ==== TABS ====
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      const bar = tab.closest('.tabs-bar');
      const scope = bar ? bar.parentElement : document;
      scope.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      scope.querySelectorAll('.tab-panel').forEach(p => {
        p.style.display = p.dataset.panel === target ? 'grid' : 'none';
      });
    });
  });

  // ==== REVEAL ====
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
