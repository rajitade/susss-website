// SUSSS site — shared header & footer, injected on every page.
// Kept in one file so the nav/footer only ever need to be edited once.

const SUSSS_PAGES = [
  { href: "index.html", label: "Home" },
  { href: "about.html", label: "About" },
  { href: "academics.html", label: "Academics" },
  { href: "admissions.html", label: "Admissions" },
  { href: "faculty.html", label: "Faculty" },
  { href: "student-life.html", label: "Student Life" },
  { href: "news.html", label: "News" },
  { href: "contact.html", label: "Contact" },
];

function susssCurrentPage() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  return path;
}

function renderHeader() {
  const current = susssCurrentPage();
  const links = SUSSS_PAGES.map(
    (p) =>
      `<li><a href="${p.href}" class="${p.href === current ? "active" : ""}">${p.label}</a></li>`
  ).join("");

  const el = document.getElementById("site-header");
  if (!el) return;
  el.innerHTML = `
    <div class="container nav">
      <a href="index.html" class="brand">
        <span class="brand-mark">S</span>
        <span class="brand-text">
          <strong>SUSSS</strong>
          <span>Salale University Special Secondary School</span>
        </span>
      </a>
      <ul class="nav-links" id="nav-links">${links}</ul>
      <div class="nav-cta">
        <a href="admissions.html" class="btn btn-ghost">Admissions</a>
        <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>`;

  document.getElementById("nav-toggle").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
  });
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const year = new Date().getFullYear();
  el.innerHTML = `
    <div class="container footer-grid">
      <div>
        <h4>SUSSS</h4>
        <p style="max-width:280px; color:var(--paper-dim); font-size:.92rem;">
          Salale University Special Secondary School — a selective, university-affiliated
          secondary school in Fitche, Oromia, educating academically talented students
          in grades 9&ndash;12 since 2020.
        </p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="about.html">About the school</a></li>
          <li><a href="academics.html">Academics</a></li>
          <li><a href="admissions.html">Admissions</a></li>
          <li><a href="student-life.html">Student life</a></li>
        </ul>
      </div>
      <div>
        <h4>Community</h4>
        <ul>
          <li><a href="faculty.html">Faculty &amp; staff</a></li>
          <li><a href="news.html">News &amp; announcements</a></li>
          <li><a href="contact.html">Contact us</a></li>
        </ul>
      </div>
      <div>
        <h4>Visit</h4>
        <ul>
          <li>Commando Street, Tadesse Birru Memorial</li>
          <li>Fitche, Oromia, Ethiopia</li>
          <li><a href="mailto:susssdirector@gmail.com">susssdirector@gmail.com</a></li>
          <li><a href="tel:+251913879118">+251 91 387 9118</a></li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>&copy; ${year} Salale University Special Secondary School</span>
      <span>Governed by Salale University &amp; the Oromia Education Bureau</span>
    </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
});
