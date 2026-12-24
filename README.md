# مدينة الكمبيوتر · MADINAT AL COMPUTER

A bilingual Arabic / English storefront for a computer shop in Riyadh: laptops, desktops, monitors, graphics cards, processors and peripherals.

**Live demo:** <https://mahmoudabas-dev.github.io/madinat-al-computer/>
**English version:** <https://mahmoudabas-dev.github.io/madinat-al-computer/en/>

![Homepage, desktop](screenshots/home-desktop.png)

## What it is

A demo storefront, not a live shop. It exists to show what the shop would look like as a working website: a real catalogue of 50 products, product pages, a cart, and a bilingual Arabic and English build.

## What is in it

**A use-case hero.** The first thing on the page asks what you will use the machine for, instead of listing categories at a stranger. Three choices, each with a live count and a starting price, each leading to a list already filtered to that use:

| Choice | What it selects | Items |
| --- | --- | --- |
| ألعاب / Gaming | Machines with a dedicated gaming GPU, plus monitors at 144 Hz and up | 16 |
| عمل ومكتب / Work and office | Business and thin-and-light machines (ThinkPad, EliteBook, MacBook, IdeaPad, Yoga), no gaming GPU | 10 |
| دراسة وجامعة / Study | Laptops at 3,500 SAR or less, no gaming GPU | 6 |

The lists live at `/gaming/`, `/work/` and `/study/`, with English mirrors under `/en/`.

**Six categories with live counts**, from the same catalogue: laptops 18, desktops 8, monitors 8, peripherals 7, graphics cards 5, processors 4. That is 50 products in total, and 50 product pages in each language.

**Product pages.** Gallery with thumbnails, spec chips (GPU, memory, storage, screen size), price with the VAT note, SKU and brand, warranty line, a WhatsApp enquiry button, and add to cart.

![Product page, desktop](screenshots/product-desktop.png)

**A working cart** at `/cart/` and `/en/cart/`. Quantity steppers capped at the stock on hand, remove, line totals, a subtotal, and the VAT portion broken out of the total rather than added to it, followed by a WhatsApp order message with one line per item and the total.

**Search** by product name, model or SKU.

**Two full languages.** Arabic at the root, RTL throughout. English at `/en/`, LTR, same pages. 128 pages in the build.

<p align="center">
  <img src="screenshots/home-mobile.png" alt="Homepage, mobile" width="320">
</p>

## Built with

Next.js, exported as a static site and served by GitHub Pages with a `.nojekyll` file at the root. No server, no database.

**This repository holds the built output, not the source.** `index.html`, the `_next/` folder, the page folders and `images/` are what the build produced. If you want the source tree, it is a separate project.

## Changing the contact details

`site-config.js` at the root is the single place the shop's contact details live:

```js
window.MADINAT_CONFIG = {
  whatsapp: "966000000000",
  phoneDisplay: "+966 00 000 0000",
  storeNameAr: "مدينة الكمبيوتر",
  storeNameEn: "Madinat Al Computer"
};
```

Every WhatsApp link on the site, and the cart checkout, reads that one value.

## Read this before you judge it

- **It is a demo.** Nothing is ordered, nothing is paid, no order reaches anyone. There is no backend and no accounts. The cart is kept in the browser's `localStorage`, so it is per device and disappears with the browser data.
- **The contact details are placeholders.** The WhatsApp number above is `966000000000`, which is not a real line. The phone number shown is a placeholder too.
- **Prices are reference prices from the local market**, typed into the catalogue. They are not a live price feed and no stock is checked against a real inventory.
- **The product photos are stored in this repo** under `images/` (about 13 MB) and were collected from retailer listings for the demo. The bundled product data in one JS chunk still carries the original retailer CDN URLs, though the pages render the local copies.
- **Every page is marked `noindex, nofollow`**, so search engines leave it alone. That is deliberate for a demo.

---

<div dir="rtl" align="right">

# مدينة الكمبيوتر

واجهة متجر إلكتروني بالعربي والإنجليزي لمحل حواسيب في الرياض: لابتوبات، أجهزة مكتبية، شاشات، كروت شاشة، معالجات وملحقات.

**الديمو المباشر:** <https://mahmoudabas-dev.github.io/madinat-al-computer/>
**النسخة الإنجليزية:** <https://mahmoudabas-dev.github.io/madinat-al-computer/en/>

## إيه اللي في الموقع

**هيدر بيسأل عن الاستخدام، مش بيعرض أقسام.** أول حاجة تقابل الزائر سؤال «بتستخدمه في إيه؟» وتلات اختيارات، كل واحد فيه عدد الأجهزة وأقل سعر، وكل واحد بيوديك لقائمة متفلترة على الاستخدام ده:

- **ألعاب:** أجهزة بكروت شاشة مخصصة للألعاب، وشاشات 144 هرتز وأعلى. 16 جهاز.
- **عمل ومكتب:** أجهزة أعمال وخفيفة زي ThinkPad وEliteBook وMacBook وIdeaPad وYoga، بدون كرت ألعاب. 10 أجهزة.
- **دراسة وجامعة:** لابتوبات بـ 3500 ر.س أو أقل، بدون كرت ألعاب. 6 أجهزة.

القوايم على `/gaming/` و`/work/` و`/study/`، وليها نسخ إنجليزية تحت `/en/`.

**ستة أقسام بعدّادات حقيقية** من نفس الكتالوج: لابتوبات 18، أجهزة مكتبية 8، شاشات 8، ملحقات 7، كروت شاشة 5، معالجات 4. يعني 50 منتج، و50 صفحة منتج في كل لغة.

**صفحة المنتج:** صور بمعرض مصغرات، مواصفات (كرت الشاشة، الذاكرة، التخزين، مقاس الشاشة)، السعر مع ملاحظة الضريبة، رقم SKU والماركة، سطر الضمان، زرار استفسار على واتساب، وزرار إضافة للسلة.

**سلة شغالة** على `/cart/` و`/en/cart/`: زيادة ونقصان بحد أقصى المخزون، حذف، إجمالي لكل سطر، والمجموع، وجزء ضريبة القيمة المضافة متفرز من الإجمالي مش مضاف عليه، وبعدها رسالة طلب على واتساب فيها كل صنف في سطر والمجموع.

**بحث** بالاسم أو الموديل أو رقم SKU.

**لغتين كاملين:** العربي في الجذر بتنسيق RTL، والإنجليزي على `/en/` بتنسيق LTR. 128 صفحة في البيلد.

## اتبنى بإيه

Next.js مع تصدير ستاتيك، ومستضاف على GitHub Pages بملف `.nojekyll` في الجذر. مفيش سيرفر ولا داتابيز.

**الريبو ده فيه ناتج البيلد، مش الكود المصدري.** لو عايز السورس، فهو مشروع منفصل.

## تغيير بيانات التواصل

`site-config.js` في الجذر هو المكان الوحيد لبيانات التواصل. كل لينكات الواتساب في الموقع، وكاشير السلة، بيقروا من الرقم اللي فيه.

## اقرا ده قبل ما تحكم عليه

- **ده ديمو.** مفيش طلب بيتم، ومفيش دفع، ومفيش أوردر بيوصل لحد. مفيش باك إند ولا حسابات. السلة متخزنة في `localStorage` بتاع المتصفح، يعني على الجهاز ده بس وبتضيع مع بيانات المتصفح.
- **بيانات التواصل وهمية.** رقم الواتساب `966000000000` مش رقم حقيقي، ورقم التليفون المعروض كده كمان.
- **الأسعار أسعار مرجعية من السوق المحلي** ومكتوبة في الكتالوج. مش مرتبطة بسعر حي ولا بمخزون حقيقي.
- **صور المنتجات متخزنة جوه الريبو** في `images/` (حوالي 13 ميجا) ومجمعة من صفحات متاجر للمعاينة. فيه ملف JS واحد فيه بيانات المنتجات لسه شايل لينكات CDN بتاعة المتجر الأصلي، لكن الصفحات بتعرض النسخ المحلية.
- **كل الصفحات عليها `noindex, nofollow`**، يعني محركات البحث مش هتفهرسها. ده مقصود في الديمو.

</div>
