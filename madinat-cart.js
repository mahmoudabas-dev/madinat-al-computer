/* Site-wide cart glue: keeps the header/footer cart badge honest on every page,
   sends the cart buttons to the real cart page, and applies the WhatsApp number
   from site-config.js to every wa.me link on the page. */
(function () {
  var BASE = "/madinat-al-computer";
  var KEY = "madinat_demo_cart_v1";
  var cfg = window.MADINAT_CONFIG || {};
  var num = String(cfg.whatsapp || "966000000000").replace(/\D/g, "");

  function lang() {
    return String(document.documentElement.lang || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
  }
  function cartUrl() {
    return BASE + (lang() === "en" ? "/en/cart/" : "/cart/");
  }

  function readCart() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (x) {
        return x && x.product && typeof x.product.id === "string" && Number.isInteger(x.qty) && x.qty > 0;
      });
    } catch (e) {
      return [];
    }
  }

  function cartCount() {
    return readCart().reduce(function (n, x) { return n + x.qty; }, 0);
  }

  function fixWhatsAppLinks() {
    var links = document.querySelectorAll('a[href*="wa.me/"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute("href") || "";
      var m = href.match(/^https?:\/\/wa\.me\/(\d+)(\?[\s\S]*)?$/);
      if (!m) continue;
      a.setAttribute("href", "https://wa.me/" + num + (m[2] || ""));
    }
  }

  /* Only the header and bottom-nav cart controls. The product page's
     "add to cart" button also carries a shopping-bag icon, so a bare icon
     match would hijack it; the real cart controls are the ones with a
     count badge, inside the header or the mobile bottom nav. */
  function cartHosts() {
    var out = [];
    var svgs = document.querySelectorAll("svg.lucide-shopping-bag");
    for (var i = 0; i < svgs.length; i++) {
      var host = svgs[i].closest("button, a");
      if (!host) continue;
      var inChrome = !!host.closest("header") || !!host.closest('nav[aria-label*="\u0627\u0644\u062a\u0646\u0642\u0644"]');
      var hasBadge = !!host.querySelector("span.rounded-full");
      if (inChrome && hasBadge && out.indexOf(host) === -1) out.push(host);
    }
    return out;
  }

  function paintBadges() {
    var n = String(cartCount());
    var hosts = cartHosts();
    for (var i = 0; i < hosts.length; i++) {
      var badge = hosts[i].querySelector("span.rounded-full");
      if (badge) badge.textContent = n;
    }
  }

  function wireCartButtons() {
    var hosts = cartHosts();
    for (var i = 0; i < hosts.length; i++) {
      var host = hosts[i];
      if (host.tagName === "A") {
        if (host.getAttribute("href") !== cartUrl()) host.setAttribute("href", cartUrl());
        continue;
      }
      if (host.getAttribute("data-madinat-wired") === "1") continue;
      host.setAttribute("data-madinat-wired", "1");
      host.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        window.location.href = cartUrl();
      }, true);
    }
  }

  function run() {
    fixWhatsAppLinks();
    wireCartButtons();
    paintBadges();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();

  window.addEventListener("madinat:cart-updated", paintBadges);
  window.addEventListener("storage", function (e) { if (e.key === KEY) paintBadges(); });

  /* React hydrates after the first pass and re-renders the header, so run again. */
  window.setTimeout(run, 350);
  window.setTimeout(run, 1400);
})();
