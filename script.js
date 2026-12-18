/* ============ EDIT THIS PART ============ */
const CONFIG = {
  herName: "Love",
  yourName: "Me",
  anniversaryDate: "2026-12-20",            // YYYY-MM-DD
  youtubeId: "rHYZsbM7Dp8",                 // your song's YouTube video ID
  // Put your photos in the /photos folder (photo1.jpg ... photo6.jpg). Add more names here if you like.
  // Each photo has a file and a caption (shown under the polaroid). Edit the captions freely.
  photos: [
    { src: "photos/photo1.jpg", caption: "Lazy days with you" },
    { src: "photos/photo2.jpg", caption: "Don Macchiato" },
    { src: "photos/photo3.jpg", caption: "Walking with you" },
    { src: "photos/photo4.jpg", caption: "Under our umbrella" },
    { src: "photos/photo5.jpg", caption: "Prom Night" },
    { src: "photos/photo6.jpg", caption: "Prom Night" },
    { src: "photos/photo7.jpg", caption: "Prom Night" },
    { src: "photos/photo8.jpg", caption: "Valentines" },
    { src: "photos/photo9.jpg", caption: "TamBahay" },
    { src: "photos/photo10.jpg", caption: "TamBahay" },
    { src: "photos/photo11.jpg", caption: "TamBahay" },
    { src: "photos/photo12.jpg", caption: "TamBahay" },
    { src: "photos/photo13.jpg", caption: "TamBahay" },
    { src: "photos/photo14.jpg", caption: "Tali" },
    { src: "photos/photo15.jpg", caption: "Tali" },
    { src: "photos/photo16.jpg", caption: "Tali" },
    { src: "photos/photo17.jpg", caption: "First GALA" },
    { src: "photos/photo18.jpg", caption: "First GALA" },
    { src: "photos/photo19.jpg", caption: "First GALA" },
    { src: "photos/photo20.jpg", caption: "First GALA" },
    { src: "photos/photo21.jpg", caption: "Intramuros" },
    { src: "photos/photo22.jpg", caption: "Intramuros" },
    { src: "photos/photo23.jpg", caption: "Intramuros" },
    { src: "photos/photo24.jpg", caption: "Intramuros" },
    { src: "photos/photo25.jpg", caption: "Intramuros" },
    { src: "photos/photo26.jpg", caption: "Ice Cream Date" },
    { src: "photos/photo27.jpg", caption: "With Jojang" },
    { src: "photos/photo28.jpg", caption: "With Jojang" },
    { src: "photos/photo29.jpg", caption: "With Jojang" },
    { src: "photos/photo30.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo31.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo32.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo33.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo34.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo35.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo36.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo37.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo38.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo39.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo40.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo41.jpg", caption: "Birthday ni Angge" },
    { src: "photos/photo42.jpg", caption: "nanalo sa ML Tournament kaya may pangkain" },
    { src: "photos/photo43.jpg", caption: "nanalo sa ML Tournament kaya may pangkain" },
    { src: "photos/photo44.jpg", caption: "nanalo sa ML Tournament kaya may pangkain" },
    { src: "photos/photo45.jpg", caption: "nanalo sa ML Tournament kaya may pangkain" },
    { src: "photos/photo46.jpg", caption: "nanalo sa ML Tournament kaya may pangkain" },
    { src: "photos/photo47.jpg", caption: "nanalo sa ML Tournament kaya may pangkain" },
    { src: "photos/photo48.jpg", caption: "Family Date With Her" },
    { src: "photos/photo49.jpg", caption: "Family Date With Her" },
    { src: "photos/photo50.jpg", caption: "Family Date With Her" },
    { src: "photos/photo51.jpg", caption: "Family Date With Her" },
    { src: "photos/photo52.jpg", caption: "Food Date💗" },
    { src: "photos/photo53.jpg", caption: "Food Date💗" },
    { src: "photos/photo54.jpg", caption: "Food Date💗" },
    { src: "photos/photo55.jpg", caption: "Food Date💗" },
    { src: "photos/photo56.jpg", caption: "Shopping With Mama" },
    { src: "photos/photo57.jpg", caption: "Shopping With Mama" },
    { src: "photos/photo58.jpg", caption: "Shopping With Mama" },
    { src: "photos/photo59.jpg", caption: "Shopping With Mama" },
    { src: "photos/photo60.jpg", caption: "Shopping With Mama" }
  ],
  introSub: "love of my life",
  messageGreeting: "Happy Anniversary, my love. 🤍",
  message:
`Today marks another beautiful chapter of our journey together, and I honestly can't put into words how grateful I am to have you in my life. Through every smile, every laugh, every challenge, and every moment we've shared, you've become one of the best parts of me.

No matter what challenges come our way, I hope we continue to choose each other, continue to communicate, continue to grow, and continue to love one another with the same sincerity that brought us together. I know the future won't always be easy, but having you by my side makes me believe that we can overcome anything.`,
  story:
`Every photo here tells a story — a moment filled with laughter, love, and memories that I'll always cherish. Looking back at these reminds me of how many beautiful moments we've shared together and how much joy you've brought into my life.

From the simplest days to the most unforgettable adventures, every memory is special because it was spent with you. Thank you for being part of my journey and for creating countless moments that I will treasure forever. These photos are little memories with you in the years to come.`,
  flowers:
`If I could, I would hand these flowers to you in person and watch your beautiful smile light up the room. Since I can't always be there, please accept these virtual flowers as a small reminder of how much you mean to me.

Each flower represents my love, appreciation, and gratitude for having you in my life. Thank you for bringing so much happiness, warmth, and color into my world. Just like flowers bloom and grow, my love for you continues to blossom with every passing day.

These may only be virtual flowers, but the love behind them is real, endless, and all yours. 🌷🕊️`,
  final:
`Thank you for being my person, my favorite hello, and my hardest goodbye. Thank you for filling my life with love, happiness, and countless beautiful memories. I am so lucky to call you mine.

Happy Anniversary, baby. Here's to all the memories we've made, all the lessons we've learned, and all the beautiful moments still waiting for us in the future. I love you more than words can ever explain, and I will continue choosing you today, tomorrow, and every day after that. 💗`
};
/* ========================================= */

const $ = s => document.querySelector(s);
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='#f4d6d6'/><text x='100' y='120' font-size='80' text-anchor='middle'>💗</text></svg>`);

function img(i){
  const el = document.createElement("img");
  const p = CONFIG.photos[i % CONFIG.photos.length];
  el.src = p.src;
  el.loading = "lazy";
  el.alt = p.caption;
  el.onerror = () => { el.onerror = null; el.src = PLACEHOLDER; };
  return el;
}
function polaroid(i, rot){
  const d = document.createElement("div");
  d.className = "polaroid";
  d.style.setProperty("--r", rot + "deg");
  d.appendChild(img(i));
  const c = document.createElement("div");
  c.className = "cap";
  c.textContent = CONFIG.photos[i % CONFIG.photos.length].caption;
  d.appendChild(c);
  return d;
}

/* ---------- screens ---------- */
function go(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const t = document.getElementById(id);
  t.classList.add("active");
  t.scrollTop = 0;
  if (id === "s-song") {
    const f = $("#ytFrame");
    if (!f.src) f.src = `https://www.youtube.com/embed/${CONFIG.youtubeId}?rel=0`;
  }
  burst(8);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-go]");
  if (b) go(b.dataset.go);
});

/* ---------- fill content ---------- */
$("#envTitle").textContent = `Happy Anniversary, ${CONFIG.herName}!`;
$("#introSub").textContent = CONFIG.introSub;
$("#msgGreeting").textContent = CONFIG.messageGreeting;
$("#msgBody").textContent = CONFIG.message;
$("#storyText").textContent = CONFIG.story;
$("#flowerText").textContent = CONFIG.flowers;
$("#finalBody").textContent = CONFIG.final;

[0,1].forEach(i => $("#msgPolaroids").appendChild(polaroid(i, i ? 4 : -5)));
for (let i = 0; i < 4; i++) $("#strip").appendChild(img(i));
[2,3].forEach(i => $("#songPhotos").appendChild(polaroid(i, i % 2 ? 5 : -5)));

/* floating collage */
// All photos are shown in a scrollable, gently floating grid.
CONFIG.photos.forEach((_, i) => {
  const d = polaroid(i, (i % 2 ? 1 : -1) * (2 + (i * 3) % 6));
  d.style.animationDelay = (i * 0.4) + "s";
  $("#floatWrap").appendChild(d);
});

/* tap a photo to view it full size */
$("#floatWrap").addEventListener("click", e => {
  const p = e.target.closest(".polaroid");
  if (!p) return;
  const lb = $("#lightbox");
  lb.querySelector("img").src = p.querySelector("img").src;
  lb.querySelector("p").textContent = p.querySelector(".cap").textContent;
  lb.classList.add("show");
});
$("#lightbox").addEventListener("click", () => $("#lightbox").classList.remove("show"));

/* ---------- envelope ---------- */
$("#envelope").addEventListener("click", () => {
  $("#envelope").classList.add("open");
  burst(25);
  setTimeout(() => go("s-intro"), 900);
});
$("#bouquet").addEventListener("click", () => burst(30, ["🌷","🌸","🌹","🌼"]));

/* ---------- falling petals ---------- */
function burst(n = 10, set = ["🌹","🌸","❤️","🩷"]){
  const box = $("#petals");
  for (let i = 0; i < n; i++){
    const s = document.createElement("span");
    s.className = "petal";
    s.textContent = set[Math.floor(Math.random()*set.length)];
    s.style.left = Math.random()*100 + "vw";
    s.style.fontSize = (14 + Math.random()*16) + "px";
    s.style.animationDuration = (4 + Math.random()*4) + "s";
    s.style.animationDelay = (Math.random()*1.2) + "s";
    box.appendChild(s);
    setTimeout(() => s.remove(), 9500);
  }
}
