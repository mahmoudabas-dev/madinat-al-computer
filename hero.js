/* Renders the "what do you use it for?" hero into #madinat-hero.
   The React hero component was replaced by an empty section with this id, so
   React never owns these children; if a re-render ever clears them we put them
   back. Counts come from the same rule that built /gaming/, /work/ and /study/. */
(function () {
  var BASE = "/madinat-al-computer";
  var COUNTS = { gaming: 16, work: 10, study: 6 };
  var FROM = { gaming: "4,499", work: "2,299", study: "2,299" };

  var ICON = {
    gaming: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 12h3M8.5 10.5v3"/><circle cx="16" cy="11.5" r=".9"/><circle cx="18" cy="13.5" r=".9"/></svg>',
    work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7"/><path d="M2 12.5h20"/></svg>',
    study: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.6V16c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.4"/></svg>'
  };
  var GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  var T = {
    ar: {
      eyebrow: "متجر الرياض · أجهزة ومكونات",
      title: "بتستخدمه في إيه؟",
      lede: "اختار استخدامك، وندلّك على الجهاز المناسب من مخزون المعرض في أقل من دقيقة.",
      uses: {
        gaming: { t: "ألعاب", d: "كرت شاشة مخصص ومعدل تحديث عالٍ" },
        work: { t: "عمل ومكتب", d: "أداء هادئ للتصميم والاجتماعات" },
        study: { t: "دراسة وجامعة", d: "خفيف وسعره في المتناول" }
      },
      meta: function (n, p) { return n + " جهاز · تبدأ من " + p + " ر.س"; },
      trust: ["ضمان الوكيل حتى 36 شهراً", "فحص فني قبل التسليم", "توصيل الرياض · جدة · الدمام"]
    },
    en: {
      eyebrow: "Riyadh store · machines and components",
      title: "What do you use it for?",
      lede: "Pick your use and we point you at the right machine from what is in stock, in under a minute.",
      uses: {
        gaming: { t: "Gaming", d: "A dedicated GPU and a high refresh screen" },
        work: { t: "Work", d: "Quiet performance for design and meetings" },
        study: { t: "Study", d: "Light and easy on the budget" }
      },
      meta: function (n, p) { return n + " machines · from SAR " + p; },
      trust: ["Distributor warranty up to 36 months", "Bench-tested before handover", "Delivery to Riyadh, Jeddah, Dammam"]
    }
  };

  function build() {
    var lang = String(document.documentElement.lang || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
    var t = T[lang];
    var order = ["gaming", "work", "study"];
    var cards = order.map(function (k) {
      var u = t.uses[k];
      return '<a class="m-use" href="' + BASE + (lang === "en" ? "/en/" : "/") + k + '/">' +
        '<span class="m-use-ico">' + ICON[k] + "</span>" +
        '<span class="m-use-txt"><span class="m-use-t">' + u.t + "</span>" +
        '<span class="m-use-d">' + u.d + "</span>" +
        '<span class="m-use-meta"><bdi dir="ltr">' + t.meta(COUNTS[k], FROM[k]) + "</bdi></span></span>" +
        '<span class="m-use-go">' + GO + "</span></a>";
    }).join("");
    var trust = t.trust.map(function (x) { return "<li>" + CHECK + "<span>" + x + "</span></li>"; }).join("");
    return '<div class="m-hero-in">' +
      '<p class="m-eyebrow">' + t.eyebrow + "</p>" +
      '<h1 class="m-title">' + t.title + "</h1>" +
      '<p class="m-lede">' + t.lede + "</p>" +
      '<div class="m-uses">' + cards + "</div>" +
      '<ul class="m-trust">' + trust + "</ul></div>";
  }

  function fill() {
    var el = document.getElementById("madinat-hero");
    if (!el) return;
    if (el.getAttribute("data-hero") === "1" && el.firstElementChild) return;
    el.innerHTML = build();
    el.setAttribute("data-hero", "1");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill);
  else fill();

  window.addEventListener("load", fill);
  window.addEventListener("madinat:cart-updated", fill);
  window.setTimeout(fill, 400);
  window.setTimeout(fill, 1500);

  var el = document.getElementById("madinat-hero");
  if (el && window.MutationObserver) {
    new MutationObserver(function () { if (!el.firstElementChild) fill(); })
      .observe(el, { childList: true });
  }
})();
