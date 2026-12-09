(function () {
  "use strict";

  var EN = {
    "doc.title": "Dr. Ali Abdelsabour | Business development consultant",
    "doc.desc": "Dr. Ali Abdelsabour, business development consultant and founder of SBD Consulting. More than twenty years in sales, marketing and operations, at companies including Yellow Pages, Google and Property Finder.",
    "nav.label": "Site sections",
    "brand.name": "Dr. Ali Abdelsabour",
    "nav.about": "About",
    "nav.path": "Path",
    "nav.education": "Education",
    "nav.sbd": "SBD",
    "nav.contact": "Contact",
    "head.cta": "Message me",

    "hero.eyebrow": "Business development consultant and founder of SBD Consulting",
    "hero.h1": "More than twenty years in sales, marketing and operations.",
    "hero.lede": "I have worked at companies including Yellow Pages, Google and Property Finder. Today I am the founder of SBD Consulting, working with companies on the sales and operations systems that carry growth.",
    "hero.cta1": "Message me on WhatsApp",
    "hero.cta2": "SBD Consulting",

    "photo.alt": "Dr. Ali Abdelsabour",

    "fact1": "years of experience in sales, marketing and operations",
    "fact2": "Business development, Maritime Academy",
    "fact3": "In progress, less than a year left",
    "fact4": "Founder of SBD Consulting",

    "s1.eyebrow": "About",
    "s1.h2": "Sales, marketing and operations, over twenty years.",
    "s1.sub": "Built at large companies, and at a company I founded myself.",
    "s1.p1": "More than twenty years in sales, marketing and operations, at companies including Yellow Pages, Google and Property Finder.",
    "s1.p2": "Today I am the founder of SBD Consulting, a business development consultancy working across six tracks: sales, marketing, operations, human resources, customer experience and digital transformation.",
    "s1.p3": "Working at large companies taught me two things: the number does not move on its own, and any sales or operations system has to be one the team can carry without waiting on its owner.",
    "s1.pillar1.k": "Sales",
    "s1.pillar1.p": "Building sales teams, clear roles, a written sales plan, and targets and metrics that get measured.",
    "s1.pillar2.k": "Marketing",
    "s1.pillar2.p": "Message and positioning, channels, and connecting marketing to sales.",
    "s1.pillar3.k": "Operations",
    "s1.pillar3.p": "Procedures and processes that keep the work moving without stopping on one person.",

    "s2.eyebrow": "Path",
    "s2.h2": "Companies I have worked at.",
    "s2.sub": "One path in sales, marketing and operations, from large companies to founding a consultancy.",
    "s2.role": "Founder",

    "s3.eyebrow": "Education",
    "s3.h2": "The degree, and the one after it.",
    "s3.mba.t": "Business development",
    "s3.mba.s": "Maritime Academy",
    "s3.dba.t": "Business administration",
    "s3.dba.s": "In progress, less than a year left",
    "s3.dba.tag": "In progress",

    "s4.eyebrow": "The company",
    "s4.h2": "A business development consultancy.",
    "s4.sub": "I founded SBD Consulting. We work with companies on their sales and operations systems, using the MAPS method in four stages, from diagnosis to follow-up.",
    "s4.cta1": "Company site",
    "s4.cta2": "Free scorecard",
    "s4.l1": "Business development and sales",
    "s4.l2": "Marketing",
    "s4.l3": "Operations",
    "s4.l4": "Human resources",
    "s4.l5": "Customer experience",
    "s4.l6": "Digital transformation",

    "s5.eyebrow": "Contact",
    "s5.h2": "Talk to me.",
    "s5.sub": "Messages reach me on WhatsApp or email. If it is about the company, write to SBD.",
    "s5.whatsapp": "WhatsApp",
    "s5.email": "Email",
    "s5.linkedin": "LinkedIn",
    "s5.facebook": "Facebook",
    "s5.clinkedin": "Company LinkedIn",
    "s5.cfacebook": "Company Facebook",
    "s5.cinstagram": "Company Instagram",
    "s5.csite": "Company site"
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var alts = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-alt]"));
  var originals = nodes.map(function (n) { return n.textContent; });
  var originalAlts = alts.map(function (n) { return n.getAttribute("alt") || ""; });

  var desc = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDesc = document.querySelector('meta[property="og:description"]');
  var ogLocale = document.querySelector('meta[property="og:locale"]');
  var nav = document.querySelector(".nav");
  var toggle = document.getElementById("lang-toggle");

  var originalsMeta = {
    title: document.title,
    desc: desc ? desc.getAttribute("content") : "",
    ogTitle: ogTitle ? ogTitle.getAttribute("content") : "",
    ogDesc: ogDesc ? ogDesc.getAttribute("content") : "",
    navLabel: nav ? nav.getAttribute("aria-label") : ""
  };

  function apply(lang) {
    var en = lang === "en";
    var html = document.documentElement;

    html.lang = en ? "en" : "ar";
    html.dir = en ? "ltr" : "rtl";

    nodes.forEach(function (node, i) {
      var key = node.getAttribute("data-i18n");
      var value = en ? EN[key] : null;
      node.textContent = (value === undefined || value === null) ? originals[i] : value;
    });

    alts.forEach(function (node, i) {
      var key = node.getAttribute("data-i18n-alt");
      var value = en ? EN[key] : null;
      node.setAttribute("alt", (value === undefined || value === null) ? originalAlts[i] : value);
    });

    document.title = en ? EN["doc.title"] : originalsMeta.title;
    if (desc) desc.setAttribute("content", en ? EN["doc.desc"] : originalsMeta.desc);
    if (ogTitle) ogTitle.setAttribute("content", en ? EN["doc.title"] : originalsMeta.ogTitle);
    if (ogDesc) ogDesc.setAttribute("content", en ? EN["doc.desc"] : originalsMeta.ogDesc);
    if (ogLocale) ogLocale.setAttribute("content", en ? "en_US" : "ar_EG");
    if (nav) nav.setAttribute("aria-label", en ? EN["nav.label"] : originalsMeta.navLabel);

    if (toggle) {
      toggle.textContent = en ? "العربية" : "English";
      toggle.setAttribute("lang", en ? "ar" : "en");
      toggle.setAttribute("aria-label", en ? "التبديل إلى العربية" : "Switch to English");
    }

    try { localStorage.setItem("aa-lang", lang); } catch (e) {}
  }

  var start = document.documentElement.lang === "en" ? "en" : "ar";
  apply(start);

  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(document.documentElement.lang === "en" ? "ar" : "en");
    });
  }

  // reveal on scroll
  var reveal = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add("is-in"); });
  }

  // portrait fallback if the photo file is missing
  var img = document.querySelector(".portrait-frame img");
  if (img) {
    img.addEventListener("error", function () {
      var frame = img.parentNode;
      img.remove();
      var fb = document.createElement("div");
      fb.className = "portrait-fallback";
      var s = document.createElement("span");
      s.textContent = "AA";
      fb.appendChild(s);
      frame.insertBefore(fb, frame.firstChild);
    });
  }
})();
