/* CDCPDA preview — small interactions:
   0. Password gate (private preview; password shared with the client by email)
   1. Mobile navigation toggle
   2. Working on-page search (demonstrates the RFP's findability requirement)
   3. Contact form preview (front-end only; shows a confirmation, submits nothing)
   NOTE: the gate is a soft client-side preview lock, not real security — the
   password lives in this file by design. Do not use it for anything sensitive. */

(function () {
  "use strict";

  /* ---------- Password gate ---------- */
  var GATE_PASSWORD = "McKinney2026";
  var GATE_KEY = "cdcpda-preview-unlocked";
  var gate = document.getElementById("gate");
  var gateForm = document.getElementById("gate-form");
  var gateInput = document.getElementById("gate-password");
  var gateError = document.getElementById("gate-error");
  if (gate) {
    try {
      if (window.sessionStorage.getItem(GATE_KEY) === "1") {
        gate.setAttribute("hidden", "");
      }
    } catch (e) { /* storage unavailable; gate stays up */ }
    document.body.style.overflow = gate.hasAttribute("hidden") ? "" : "hidden";
  }
  if (gateForm && gateInput) {
    gateForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (gateInput.value === GATE_PASSWORD) {
        gate.setAttribute("hidden", "");
        document.body.style.overflow = "";
        try { window.sessionStorage.setItem(GATE_KEY, "1"); } catch (e) { /* ignore */ }
      } else {
        gateError.removeAttribute("hidden");
        gateInput.select();
      }
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var primaryNav = document.getElementById("primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* ---------- Site search ---------- */
  var searchButton = document.querySelector(".search-button");
  var searchPanel = document.getElementById("site-search");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");

  var INDEX = [
    { title: "McKinney Center", text: "The McKinney Center for Community & Economic Development at 2120 S Jackson St, Seattle — our historic home.", href: "#mckinney", keys: "mckinney center building soic svi jackson" },
    { title: "Rent Space", text: "Versatile space for events, classrooms, offices, and businesses at the McKinney Center.", href: "#rent", keys: "rent space rental rooms capacities rates events classroom office" },
    { title: "Tenant Directory", text: "Community organizations that call the McKinney Center home.", href: "#rent", keys: "tenant directory organizations tenants" },
    { title: "Donate", text: "Support the restoration of the McKinney Center and its community programming.", href: "#give", keys: "donate donation give giving support classy" },
    { title: "Our History", text: "SOIC since 1974, SVI, and the CDCPDA's founding in 2019 — a beacon in the community.", href: "#history", keys: "history soic svi alumni centennial exhibit oral histories 1974 2019" },
    { title: "Doing Business", text: "Procurement opportunities, public records, board materials, and meeting minutes.", href: "#business", keys: "doing business procurement rfp public records board minutes" },
    { title: "Events", text: "Event programming that brings the community together at the McKinney Center.", href: "#rent", keys: "events programming calendar" },
    { title: "About CDCPDA", text: "A state-chartered public organization established in 2019 by the Washington State Legislature.", href: "#about", keys: "about mission organization 2019 legislature" },
    { title: "Contact CDCPDA", text: "McKinney Center, 2120 S Jackson St, Seattle · info@cdcpda.org", href: "#contact", keys: "contact address phone email location" }
  ];

  function renderResults(query) {
    var q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = "";
      return;
    }
    var matches = INDEX.filter(function (item) {
      return (item.title + " " + item.text + " " + item.keys).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">No matches in this preview. Try “rent space”, “McKinney”, or “donate”.</p>';
      return;
    }
    searchResults.innerHTML = matches
      .map(function (item) {
        return (
          '<a class="search-result" role="option" href="' + item.href + '">' +
          "<strong>" + item.title + "</strong>" +
          "<span>" + item.text + "</span></a>"
        );
      })
      .join("");
  }

  if (searchButton && searchPanel && searchInput) {
    searchButton.addEventListener("click", function () {
      var hidden = searchPanel.hasAttribute("hidden");
      if (hidden) {
        searchPanel.removeAttribute("hidden");
        searchButton.setAttribute("aria-expanded", "true");
        searchInput.focus();
      } else {
        searchPanel.setAttribute("hidden", "");
        searchButton.setAttribute("aria-expanded", "false");
      }
    });
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
    searchResults.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        searchPanel.setAttribute("hidden", "");
        searchButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Contact form (preview only) ---------- */
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  if (form && note) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("form-name");
      var email = document.getElementById("form-email");
      var message = document.getElementById("form-message");
      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        note.textContent = "Please fill in your name, email, and message.";
        return;
      }
      note.textContent = "Thank you — your message has been received. (Preview form: this demo submits nothing.)";
      form.reset();
    });
  }
})();
