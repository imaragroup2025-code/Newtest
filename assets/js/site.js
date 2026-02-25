// ==============================
// ADU Canada — site.js (static-site safe)
// - No assumptions about page contents
// - Sticky nav + mobile menu toggle
// - All CTAs standardized to "Start Your Build" -> mailto
// ==============================

const SALES_EMAIL = "sales@aducanada.com";

/** Build a mailto URL with a consistent subject */
function mailto(subject) {
  const s = encodeURIComponent(subject);
  return `mailto:${SALES_EMAIL}?subject=${s}`;
}

/** True if an element is within the main navigation area */
function isInsideNav(el) {
  return !!el.closest("nav");
}

/** Normalize all CTA labels + wiring */
function wireStartYourBuildCTAs() {
  const targetHref = mailto("ADU Canada - Start Your Build");

  // A-tags
  document.querySelectorAll("a").forEach(a => {
    const text = (a.textContent || "").trim();
    if (/^start your build$/i.test(text)) {
      // Don't override if it's already a mailto to the same email
      a.setAttribute("href", targetHref);
    }
  });

  // Buttons (and button-like inputs)
  const buttonCandidates = [
    ...document.querySelectorAll("button"),
    ...document.querySelectorAll('input[type="button"]'),
    ...document.querySelectorAll('input[type="submit"]')
  ];

  buttonCandidates.forEach(btn => {
    const label = (btn.textContent || btn.value || "").trim();
    if (/^start your build$/i.test(label)) {
      btn.addEventListener("click", (e) => {
        // Let real links behave normally
        if (btn.tagName.toLowerCase() === "a") return;
        e.preventDefault();
        window.location.href = targetHref;
      });
    }
  });
}

/** Mobile nav toggle:
    Uses existing .menu-toggle if present; otherwise creates one.
    Toggles .nav-open on the <nav>.
*/
function setupMobileNavToggle() {
  const nav = document.querySelector("nav");
  if (!nav) return; // critical stability fix

  let toggle = nav.querySelector(".menu-toggle");

  if (!toggle) {
    toggle = document.createElement("button");
    toggle.className = "menu-toggle";
    toggle.type = "button";
    toggle.textContent = "☰";
    toggle.setAttribute("aria-label", "Toggle menu");
    toggle.setAttribute("aria-expanded", "false");
    nav.appendChild(toggle);
  }

  // Ensure button has a type to avoid accidental form submits
  toggle.setAttribute("type", "button");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.textContent = isOpen ? "✕" : "☰";
  });

  // Close menu when any nav link is clicked (mobile)
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMobileNavToggle();
  wireStartYourBuildCTAs();
});
