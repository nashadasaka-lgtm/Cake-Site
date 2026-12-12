// ---- Your links. Paste them between the quote marks. ----
const LINKS = {
  instagram: "https://www.instagram.com/cakesbynashadajones",
  form: "/order"   // your order form page
};

// ---- Occasion cards (each shows the first photo with that tag) ----
const OCCASIONS = [
  { tag: "birthday", name: "Birthdays", line: "Another year, another slice" },
  { tag: "kids", name: "Kids' parties", line: "Their favourite things, in cake" },
  { tag: "baby", name: "Baby showers", line: "Showers and gender reveals" },
  { tag: "celebration", name: "Celebrations", line: "Christenings, graduations and more" },
  { tag: "cupcakes", name: "Cupcakes", line: "Boxes of 12 for sharing" },
  { tag: "business", name: "Business and events", line: "Your logo or brand, on cupcakes" }
];

// ---- Your cakes. Add a new line for each photo. ----
// tag: birthday, kids, baby, celebration, cupcakes, business, wedding, anniversary
// The first cake with each tag is the photo on that occasion card.
const CAKES = [
  { img: "assets/cakes/pearls-and-pressed-flowers.jpg", title: "Pearls and pressed flowers", tag: "birthday", alt: "Heart cake with coral piping, pearls, pink ribbons and dried flowers" },
  { img: "assets/cakes/red-roses-and-gold-60th.jpg", title: "Red roses and gold 60th", tag: "birthday", alt: "Two-tier white and gold cake with deep red roses and a gold 60 topper" },
  { img: "assets/cakes/still-not-thirty.jpg", title: "Still not thirty", tag: "birthday", alt: "Tall cream cake with piped shells and black ribbon bows" },
  { img: "assets/cakes/twenty-one-pink-heart.jpg", title: "Twenty one in pink", tag: "birthday", alt: "Pink heart cake with shimmer, piped border and a silver crown" },
  { img: "assets/cakes/birthday-girl-heart.jpg", title: "Birthday girl", tag: "birthday", alt: "White heart cake with black piped border and gold topper" },
  { img: "assets/cakes/blossom-23.jpg", title: "Blossom 23", tag: "birthday", alt: "Cream cake with blossom flowers, gold butterflies and a pink 23 topper" },
  { img: "assets/cakes/caramel-drip-60th.jpg", title: "Caramel drip 60th", tag: "birthday", alt: "Cream cake with caramel drip, gold leaf, cookies and chocolates, with a gold 60th topper" },
  { img: "assets/cakes/chocolate-drip-amaretto.jpg", title: "Chocolate drip and amaretto", tag: "birthday", alt: "Coffee-coloured cake with chocolate drip, cookies and mini amaretto bottles" },
  { img: "assets/cakes/sprinkle-sponge-23.jpg", title: "Sprinkle sponge 23", tag: "birthday", alt: "Tall white drip cake topped with sprinkle sponge pieces and a gold 23" },
  { img: "assets/cakes/black-and-gold-30th.jpg", title: "Black and gold 30th", tag: "birthday", alt: "Tall black buttercream cake with gold topper, gold spheres and a toy motorbike" },
  { img: "assets/cakes/bows-for-bae.jpg", title: "Bows for bae", tag: "birthday", alt: "Cream cake with piped shells and black ribbon bows" },
  { img: "assets/cakes/blue-butterflies-hello-22.jpg", title: "Blue butterflies, hello 22", tag: "birthday", alt: "Tall two-tier cream and blue cake with a gold crown and cascading blue butterflies" },
  { img: "assets/cakes/black-heart-twenty-one.jpg", title: "Black heart twenty one", tag: "birthday", alt: "Black heart cake with piped border, Twenty One in white and red ribbon bows" },
  { img: "assets/cakes/another-year-becoming-her.jpg", title: "Another year becoming her", tag: "birthday", alt: "Cream heart cake with pink and blue bows and dried flowers" },
  { img: "assets/cakes/four-birthday-cakes.jpg", title: "Four birthday cakes", tag: "birthday", alt: "Four tall celebration cakes together with names and number toppers" },
  { img: "assets/cakes/hello-kitty-heart.jpg", title: "Hello Kitty heart", tag: "kids", alt: "Pink heart cake with Hello Kitty, piped roses, pearls and ribbons" },
  { img: "assets/cakes/pink-and-mint-stitch.jpg", title: "Pink and mint Stitch", tag: "kids", alt: "Tall pink and mint cake with Stitch toppers and piped roses" },
  { img: "assets/cakes/mermaid-fourth-birthday.jpg", title: "Mermaid fourth birthday", tag: "kids", alt: "Pink ridged cake with a mermaid topper, shells and sand crumbs" },
  { img: "assets/cakes/football-stars.jpg", title: "Football stars", tag: "kids", alt: "White and red cake with black stars and footballs" },
  { img: "assets/cakes/mickey-first-birthday.jpg", title: "Mickey first birthday", tag: "kids", alt: "Red and cream first birthday cake with a Mickey Mouse theme" },
  { img: "assets/cakes/peppa-third-birthday.jpg", title: "Peppa third birthday", tag: "kids", alt: "Pink marbled cake with Peppa Pig toppers, daisies and pastel spheres" },
  { img: "assets/cakes/arsenal-birthday.jpg", title: "Arsenal birthday", tag: "kids", alt: "Red and cream football club birthday cake with gold details" },
  { img: "assets/cakes/pink-paw-patrol-first-birthday.jpg", title: "Pink first birthday", tag: "kids", alt: "Pink and cream striped drip cake with puppy toppers for a first birthday" },
  { img: "assets/cakes/dinosaur-roar-birthday.jpg", title: "Dinosaur roar", tag: "kids", alt: "Green and cream drip cake with dinosaurs, leaves and chocolates" },
  { img: "assets/cakes/baby-bear-and-gold.jpg", title: "Baby bear and gold", tag: "baby", alt: "Pale yellow cake with a teddy bear, clouds, gold spheres and gold leaf" },
  { img: "assets/cakes/pregnancy-bento-box.jpg", title: "Pregnancy announcement box", tag: "baby", alt: "Small cream cake with a funny pregnancy drawing, with matching cupcakes" },
  { img: "assets/cakes/gender-reveal-drip.jpg", title: "Boy or girl? Gender reveal", tag: "baby", alt: "Cream cake with pink and blue drip, macarons and a Boy or Girl topper" },
  { img: "assets/cakes/christening-blue-and-gold.jpg", title: "Blue and gold christening", tag: "celebration", alt: "Blue and cream cake with a gold cross, gold spheres and pampas" },
  { img: "assets/cakes/friendsmas-red-bows.jpg", title: "Friendsmas red bows", tag: "celebration", alt: "Cream cake with piped shells and red ribbon bows" },
  { img: "assets/cakes/nurse-congratulations.jpg", title: "Nursing congratulations", tag: "celebration", alt: "Cream cake with a stethoscope, plasters, hearts and Congratulations Rimsha on the board" },
  { img: "assets/cakes/pink-petal-cupcakes.jpg", title: "Pink petal cupcakes", tag: "cupcakes", alt: "Pink and cream cupcakes with dried flowers and pearls" },
  { img: "assets/cakes/peach-and-gold-cupcakes.jpg", title: "Peach and gold cupcakes", tag: "cupcakes", alt: "Peach, pink and cream piped cupcakes with gold pearls" },
  { img: "assets/cakes/chocolate-and-gold-cupcakes.jpg", title: "Chocolate and gold", tag: "cupcakes", alt: "Chocolate and coffee rose cupcakes with gold pearls" },
  { img: "assets/cakes/pink-and-cream-rose-cupcakes.jpg", title: "Pink and cream roses", tag: "cupcakes", alt: "Pink and cream rose-piped cupcakes" },
  { img: "assets/cakes/pink-rose-cupcakes.jpg", title: "Pink rose cupcakes", tag: "cupcakes", alt: "Box of pink rose-piped cupcakes with pearls, gold leaf and Happy Birthday toppers" },
  { img: "assets/cakes/pink-rose-cupcakes-boxes.jpg", title: "Two boxes of roses", tag: "cupcakes", alt: "Two boxes of pink rose cupcakes with gold number 3 toppers" },
  { img: "assets/cakes/power-her-cupcakes.jpg", title: "Power Her event cupcakes", tag: "business", alt: "Pink and cream cupcakes with printed Power Her logo toppers" },
  { img: "assets/cakes/mountain-movers-cupcakes.jpg", title: "Mountain Movers logo cupcakes", tag: "business", alt: "Cupcakes with printed Mountain Movers logo toppers" },
  { img: "assets/cakes/games-night-cupcakes.jpg", title: "Games night cupcakes", tag: "business", alt: "Blue and cream cupcakes with printed games night logo toppers" },
  { img: "assets/cakes/book-launch-cupcakes.jpg", title: "Book launch cupcakes", tag: "business", alt: "Vanilla cupcakes with cookie pieces, gold pearls and printed book cover toppers" }
];

// ---- Your reviews. ----
const REVIEWS = [
  { text: "Thank you so much for today! Everyone loved the cake and said it was so moist and yummy! Sara loved it the most. Thank you, and I will definitely be returning.", who: "Asma, birthday" },
  { text: "Just wanted to say thank you so much for the cake! It was so perfect.", who: "Mahenoor, 24th birthday" },
  { text: "Thank you so much for the cake! We all absolutely loved it, it was gorgeous and tasted amazing. Your sponges are always so moist and tasty! See you in a couple of months for the next cake.", who: "Nia, returning customer" },
  { text: "Thank you so much! Both last night at the event and today on social media, I've had so many compliments. It's so beautiful, and the taste!", who: "Shamika, 22nd birthday" },
  { text: "Thank you so much! The cake was absolutely delicious, everyone loved it!", who: "Pedro" }
];

const TAG_NAMES = { birthday: "Birthday", kids: "Kids", cupcakes: "Cupcakes", celebration: "Celebration", business: "Business", baby: "Baby shower", wedding: "Wedding", anniversary: "Anniversary" };
const TAB_NAMES = { birthday: "Birthdays", kids: "Kids", cupcakes: "Cupcakes", celebration: "Celebrations", baby: "Baby showers", wedding: "Weddings", anniversary: "Anniversaries" };
const $ = (s) => document.querySelector(s);
const toast = (msg) => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2600); };

// Menu
const header = $("#header"), menuBtn = $("#menuBtn");
const setMenu = (open) => { header.classList.toggle("menu-open", open); menuBtn.setAttribute("aria-expanded", open); menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });

// Links
document.querySelectorAll("[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url;
  else a.addEventListener("click", (e) => { e.preventDefault(); toast("This link is coming soon."); });
});

if ($("#occGrid")) {
// Occasion view: tap an occasion card to see its cakes
const grid = $("#grid");
function showOccasion(tag) {
  const o = OCCASIONS.find((x) => x.tag === tag);
  const cakes = CAKES.filter((c) => c.tag === tag && c.img);
  grid.innerHTML = "";
  cakes.forEach((c) => {
    const el = document.createElement("button");
    el.className = "cake pop";
    el.innerHTML = `<span class="pic"><img src="${c.img}" alt="${c.alt || c.title}" loading="lazy"></span><span class="cap"><b>${c.title}</b></span>`;
    el.addEventListener("click", () => openLightbox(c));
    grid.appendChild(el);
  });
  $("#occTitle").innerHTML = o.name;
  $("#occCount").textContent = `${cakes.length} cake${cakes.length === 1 ? "" : "s"}`;
  document.querySelectorAll(".occ").forEach((a) => a.classList.toggle("on", a.dataset.go === tag));
  $("#occGrid").classList.add("has-pick");
  $("#occView").hidden = false;
  $("#occView").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}
$("#occClose").addEventListener("click", () => {
  $("#occView").hidden = true;
  $("#occGrid").classList.remove("has-pick");
  document.querySelectorAll(".occ").forEach((a) => a.classList.remove("on"));
  $("#occasions").scrollIntoView({ block: "start" });
});

}

// Lightbox
const lb = $("#lightbox");
function openLightbox(c) { $("#lbImg").src = c.img; $("#lbImg").alt = c.alt || c.title; $("#lbTitle").textContent = c.title; $("#lbTag").textContent = TAG_NAMES[c.tag]; lb.hidden = false; $("#lbClose").focus(); }
const closeLb = () => { lb.hidden = true; };
$("#lbClose").addEventListener("click", closeLb);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeLb(); setMenu(false); } });

// Occasion cards: tap one to see those cakes
const arrow = '<svg class="arr"><use href="#arr"/></svg>';
if ($("#occGrid")) {
const placeholderPic = '<span class="pic"><img class="ph-mark" src="assets/brand/monogram-cream.png" alt=""></span>';
$("#occGrid").innerHTML = OCCASIONS.filter((o) => CAKES.some((x) => x.tag === o.tag && x.img)).map((o) => {
  const c = CAKES.find((x) => x.tag === o.tag && x.img);
  const pic = c ? `<span class="pic"><img src="${c.img}" alt="${c.alt || c.title}" loading="lazy"></span>` : placeholderPic;
  return `<button class="occ" data-go="${o.tag}">${pic}<span class="row"><h3>${o.name}</h3>${arrow}</span><small>${o.line}</small></button>`;
}).join("");
document.querySelectorAll("[data-go]").forEach((a) => a.addEventListener("click", () => showOccasion(a.dataset.go)));

}

if ($("#dots")) {
// Reviews, one at a time
let qi = 0;
const dots = $("#dots");
dots.innerHTML = REVIEWS.map(() => "<i></i>").join("");
function showQuote(i) {
  qi = (i + REVIEWS.length) % REVIEWS.length;
  const t = $("#quoteText"), w = $("#quoteWho");
  t.classList.add("fade"); w.classList.add("fade");
  setTimeout(() => { t.textContent = REVIEWS[qi].text; w.textContent = REVIEWS[qi].who; t.classList.remove("fade"); w.classList.remove("fade"); }, 250);
  [...dots.children].forEach((d, n) => d.classList.toggle("on", n === qi));
}
$("#qPrev").addEventListener("click", () => showQuote(qi - 1));
$("#qNext").addEventListener("click", () => showQuote(qi + 1));
$("#quoteText").textContent = REVIEWS[0].text; $("#quoteWho").textContent = REVIEWS[0].who; dots.children[0].classList.add("on");

}

if ($("#eventDate")) {
// Date checker
const dateIn = $("#eventDate");
const today = new Date(); today.setHours(0, 0, 0, 0);
dateIn.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const markDate = () => document.getElementById("dateWrap").classList.toggle("has-value", !!dateIn.value);
dateIn.addEventListener("input", markDate);
dateIn.addEventListener("change", () => {
  markDate();
  if (!dateIn.value) return;
  const [y, m, d] = dateIn.value.split("-").map(Number);
  const days = Math.round((new Date(y, m - 1, d) - today) / 86400000);
  let title, text;
  if (days < 0) { title = "That date has passed"; text = "Pick a date in the future."; }
  else if (days < 14) { title = days === 0 ? "That's today!" : `${days} day${days === 1 ? "" : "s"} away`; text = "That's under 2 weeks, but don't worry. Message me and I'll do my best to fit you in."; }
  else { title = `${Math.floor(days / 7)} weeks away`; text = "Lovely, that's plenty of time. Get in touch soon to secure your date."; }
  $("#dateResult").innerHTML = `<b>${title}</b><p>${text}</p>`;
});

}

if ($("#guestRange")) {
// Size guide (a rough guide only)
const SIZES = [
  { max: 6, name: "4 inch cake", tiers: [[84, 78]], serves: "up to 6" },
  { max: 15, name: "6 inch cake", tiers: [[124, 86]], serves: "about 10 to 15" },
  { max: 25, name: "8 inch cake", tiers: [[166, 94]], serves: "about 20 to 25" },
  { max: Infinity, name: "Let's chat", tiers: [[112, 72], [166, 86]], serves: "a big crowd. We can add cupcakes or a second cake" }
];
const range = $("#guestRange");
let lastSize = null;
function setTier(el, t) {
  el.classList.toggle("off", !t);
  el.style.width = t ? t[0] + "px" : "0px";
  el.style.height = t ? t[1] + "px" : "0px";
}
function updateSize() {
  const n = +range.value; $("#guestNum").textContent = n === 40 ? "40+" : n;
  const s = SIZES.find((x) => n <= x.max);
  const two = s.tiers.length > 1;
  setTier($("#tierTop"), two ? s.tiers[0] : null);
  setTier($("#tierBottom"), s.tiers[s.tiers.length - 1]);
  $("#plate").style.width = s.tiers[s.tiers.length - 1][0] + 44 + "px";
  if (lastSize && lastSize !== s) { const st = $("#cakeStage"); st.classList.remove("bump"); void st.offsetWidth; st.classList.add("bump"); }
  lastSize = s;
  $("#sizeResult").innerHTML = `<b>${s.name}</b><p>Serves ${s.serves}. A rough guide only. I'll confirm the right size with you.</p>`;
}
range.addEventListener("input", updateSize); updateSize();

}

// All reviews as cards (reviews page)
if ($("#reviewList")) $("#reviewList").innerHTML = REVIEWS.map((r) => `<figure class="rev reveal"><blockquote>${r.text}</blockquote><figcaption>${r.who}</figcaption></figure>`).join("");

// Gentle reveal for content below the first screen
$("#year").textContent = new Date().getFullYear();
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const later = [...document.querySelectorAll(".reveal")].filter((el) => el.getBoundingClientRect().top > innerHeight);
  document.documentElement.classList.add("reveal-ready");
  document.querySelectorAll(".reveal").forEach((el) => { if (!later.includes(el)) el.classList.add("in"); });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  later.forEach((el) => io.observe(el));
}
