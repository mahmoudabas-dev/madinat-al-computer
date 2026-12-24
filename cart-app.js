/* Cart page logic for /cart/ and /en/cart/.
   Reads and writes the same localStorage shape the storefront's cart drawer uses:
   madinat_demo_cart_v1 = [{ product: {...}, qty: n }, ...]
   so an item added on a product page shows up here, and edits here show up in
   the header badge everywhere. */
(function () {
  var BASE = "/madinat-al-computer";
  var KEY = "madinat_demo_cart_v1";
  var cfg = window.MADINAT_CONFIG || {};
  var num = String(cfg.whatsapp || "966000000000").replace(/\D/g, "");
  var lang = String(document.documentElement.lang || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";

  var T = {
    ar: {
      unit: "ر.س",
      sku: "SKU",
      remove: "حذف",
      dec: "إنقاص الكمية",
      inc: "زيادة الكمية",
      subtotal: "المجموع الفرعي (شامل الضريبة)",
      vat: "منها ضريبة القيمة المضافة (15%)",
      total: "الإجمالي",
      checkout: "أرسل الطلب عبر واتساب",
      clear: "إفراغ السلة",
      preview: "معاينة رسالة واتساب",
      countLabel: function (n) { return "عدد القطع: " + n; },
      intro: "السلام عليكم، أرغب بطلب ما يلي من متجر مدينة الكمبيوتر:",
      totalLine: "الإجمالي (شامل ضريبة القيمة المضافة 15%)",
      totalLineLabel: "الإجمالي (شامل ضريبة القيمة المضافة __P__)",
      vatLine: "منها ضريبة القيمة المضافة",
      emptyHint: "لم تُضف أي منتج بعد. تصفح الأقسام واختر ما يناسبك، ثم عد إلى هنا لإتمام الطلب عبر واتساب.",
      vatNote: "الأسعار تشمل ضريبة القيمة المضافة 15%، وهي مبينة أعلاه ضمن الإجمالي وليست مضافة عليه."
    },
    en: {
      unit: "SAR",
      sku: "SKU",
      remove: "Remove",
      dec: "Decrease quantity",
      inc: "Increase quantity",
      subtotal: "Subtotal (VAT included)",
      vat: "of which VAT (15%)",
      total: "Total",
      checkout: "Send the order on WhatsApp",
      clear: "Empty the cart",
      preview: "Preview the WhatsApp message",
      countLabel: function (n) { return "Items: " + n; },
      intro: "Hello, I would like to order the following from Madinat Al Computer:",
      totalLine: "Total (VAT 15% included)",
      totalLineLabel: "Total (VAT __P__ included)",
      vatLine: "of which VAT",
      emptyHint: "Nothing here yet. Browse the categories, pick what you need, then come back to send the order on WhatsApp.",
      vatNote: "Prices include 15% VAT. The VAT portion is shown above, already inside the total, not added to it."
    }
  };
  var t = T[lang];

  function productName(p) {
    if (lang === "en") return p.nameEn || p.nameAr || p.sku || p.id;
    return p.nameAr || p.nameEn || p.sku || p.id;
  }

  function unitHalalas(p) {
    if (typeof p.priceHalalas === "number") return p.priceHalalas;
    if (typeof p.priceSar === "number") return p.priceSar;
    return 0;
  }

  function maxQty(p) {
    var stock = typeof p.stock === "number" ? p.stock : 10;
    return Math.max(1, Math.min(stock, 10));
  }

  function moneyText(halalas) {
    var v = halalas / 100;
    var s = v.toLocaleString("en-US", {
      minimumFractionDigits: v % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
    return s + " " + t.unit;
  }

  function moneyNode(halalas) {
    var bdi = document.createElement("bdi");
    bdi.setAttribute("dir", "ltr");
    bdi.textContent = moneyText(halalas);
    return bdi;
  }

  function read() {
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

  function write(items) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(items));
      window.dispatchEvent(new Event("madinat:cart-updated"));
    } catch (e) {
      /* private mode / quota: the page still works for this session */
    }
  }

  function totals(items) {
    var total = items.reduce(function (sum, x) { return sum + unitHalalas(x.product) * x.qty; }, 0);
    var vat = Math.round((total * 15) / 115);
    return { total: total, vat: vat, net: total - vat, count: items.reduce(function (n, x) { return n + x.qty; }, 0) };
  }

  function productUrl(p) {
    return BASE + (lang === "en" ? "/en/products/" : "/products/") + p.id + "/";
  }

  function imageUrl(p) {
    var src = p.image || (p.images && p.images[0]) || "";
    if (!src) return "";
    if (/^https?:\/\//.test(src)) return src;
    return BASE + src;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* Directional isolates so Latin/numeric runs do not reorder the Arabic sentence */
  function iso(s) {
    return '<bdi dir="ltr">' + esc(s) + "</bdi>";
  }

  function previewHtml(items) {
    var sum = totals(items);
    var out = [esc(t.intro)];
    items.forEach(function (x) {
      var p = x.product;
      var line = esc(String(x.qty)) + " × " + esc(productName(p));
      if (p.sku) line += " " + iso("(" + t.sku + " " + p.sku + ")");
      line += " — " + esc(moneyText(unitHalalas(p) * x.qty));
      out.push(line);
    });
    out.push("");
    out.push(esc(t.totalLineLabel).replace("__P__", iso("15%")) + ": " + esc(moneyText(sum.total)));
    out.push(esc(t.vatLine) + ": " + esc(moneyText(sum.vat)));
    return out.join("\n");
  }

  function messageFor(items) {
    var sum = totals(items);
    var lines = [t.intro];
    items.forEach(function (x) {
      var p = x.product;
      var label = productName(p) + (p.sku ? " (" + t.sku + " " + p.sku + ")" : "");
      lines.push(x.qty + " × " + label + " — " + moneyText(unitHalalas(p) * x.qty));
    });
    lines.push("");
    lines.push(t.totalLine + ": " + moneyText(sum.total));
    lines.push(t.vatLine + ": " + moneyText(sum.vat));
    return lines.join("\n");
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function row(x, items, index) {
    var p = x.product;
    var wrap = el("li", "c-row");

    var link = el("a", "c-thumb-link");
    link.href = productUrl(p);
    link.setAttribute("aria-label", productName(p));
    var img = el("img", "c-thumb");
    img.src = imageUrl(p);
    img.alt = productName(p);
    img.loading = "lazy";
    img.width = 76;
    img.height = 76;
    link.appendChild(img);

    var body = el("div", "c-body");
    var nameLink = el("a", "c-name");
    nameLink.href = productUrl(p);
    nameLink.textContent = productName(p);
    body.appendChild(nameLink);
    if (p.sku) {
      var skuLine = el("p", "c-sku");
      skuLine.appendChild(document.createTextNode(t.sku + ": "));
      var skuVal = document.createElement("bdi");
      skuVal.setAttribute("dir", "ltr");
      skuVal.textContent = p.sku;
      skuLine.appendChild(skuVal);
      body.appendChild(skuLine);
    }

    var unit = el("p", "c-unit");
    unit.appendChild(moneyNode(unitHalalas(p)));
    var qtyIso = document.createElement("bdi");
    qtyIso.setAttribute("dir", "ltr");
    qtyIso.textContent = String(x.qty);
    unit.appendChild(document.createTextNode(" × "));
    unit.appendChild(qtyIso);
    body.appendChild(unit);

    var foot = el("div", "c-row-foot");
    var qty = el("div", "c-qty");
    var dec = el("button", "c-step", "−");
    dec.type = "button";
    dec.setAttribute("aria-label", t.dec);
    dec.addEventListener("click", function () { setQty(index, x.qty - 1); });
    var val = el("span", "c-qty-val", String(x.qty));
    val.setAttribute("aria-live", "polite");
    var inc = el("button", "c-step", "+");
    inc.type = "button";
    inc.setAttribute("aria-label", t.inc);
    inc.disabled = x.qty >= maxQty(p);
    inc.addEventListener("click", function () { setQty(index, x.qty + 1); });
    qty.appendChild(dec);
    qty.appendChild(val);
    qty.appendChild(inc);

    var lineTotal = el("span", "c-line-total");
    lineTotal.appendChild(moneyNode(unitHalalas(p) * x.qty));

    var remove = el("button", "c-remove", t.remove);
    remove.type = "button";
    remove.addEventListener("click", function () {
      var next = read();
      next.splice(index, 1);
      write(next);
      render();
    });

    foot.appendChild(qty);
    foot.appendChild(lineTotal);
    foot.appendChild(remove);

    body.appendChild(foot);
    wrap.appendChild(link);
    wrap.appendChild(body);
    return wrap;
  }

  function setQty(index, qty) {
    var items = read();
    if (!items[index]) return;
    var cap = maxQty(items[index].product);
    var next = Math.max(1, Math.min(qty, cap));
    items[index].qty = next;
    write(items);
    render();
  }

  function render() {
    var items = read();
    var view = document.getElementById("cart-view");
    var empty = document.getElementById("cart-empty");
    var list = document.getElementById("cart-items");
    var summary = document.getElementById("cart-summary");
    var checkout = document.getElementById("cart-checkout");
    var preview = document.getElementById("wa-preview");
    var countLine = document.getElementById("cart-count-line");
    var badge = document.getElementById("cart-page-badge");

    var sum = totals(items);
    if (badge) badge.textContent = String(sum.count);
    if (countLine) countLine.textContent = t.countLabel(sum.count);

    if (!items.length) {
      view.hidden = true;
      empty.hidden = false;
      return;
    }
    view.hidden = false;
    empty.hidden = true;

    list.textContent = "";
    items.forEach(function (x, i) { list.appendChild(row(x, items, i)); });

    summary.textContent = "";
    var l1 = el("div", "c-line");
    l1.appendChild(el("span", null, t.subtotal));
    var v1 = el("span", "c-line-val");
    v1.appendChild(moneyNode(sum.total));
    l1.appendChild(v1);
    var l2 = el("div", "c-line c-line-muted");
    l2.appendChild(el("span", null, t.vat));
    var v2 = el("span", "c-line-val");
    v2.appendChild(moneyNode(sum.vat));
    l2.appendChild(v2);
    var l3 = el("div", "c-line c-line-total");
    l3.appendChild(el("span", null, t.total));
    var v3 = el("span", "c-line-val");
    v3.appendChild(moneyNode(sum.total));
    l3.appendChild(v3);
    summary.appendChild(l1);
    summary.appendChild(l2);
    summary.appendChild(l3);

    var msg = messageFor(items);
    var href = "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
    checkout.href = href;
    preview.textContent = "";
    previewHtml(items).split("\n").forEach(function (lineHtml) {
      var line = document.createElement("div");
      line.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      line.innerHTML = lineHtml;
      preview.appendChild(line);
    });
    checkout.setAttribute("aria-label", t.checkout);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var clear = document.getElementById("cart-clear");
    if (clear) {
      clear.addEventListener("click", function () {
        write([]);
        render();
      });
    }
    render();
  });

  window.addEventListener("storage", function (e) { if (e.key === KEY) render(); });
  window.addEventListener("madinat:cart-updated", render);
})();
