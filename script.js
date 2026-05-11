const names = {
  kids: ["Victoria","Teddy Spielzeit","Fuchs im Wald","Dino Abenteuer","Zug Entdecker","Dschungel Freunde","Regenbogen Traum","Gute Nacht Sterne"],
  cars: ["Racing Helm Design","Muscle Car Silhouette","Speedline Rot","Retro Rennsport","Bold Cars Typo","Track Lounge","Auto Retro Blau","Neon Racing Helm"],
  wellness: ["Aqua Wellness","Line Art Balance","Leaf Harmony","Natural Flow","Lotus Serenity","Eucalyptus Calm","Mandala Peace","Yoga Essence"],
  living: ["Kitchen Living","Minimal Home","Kids Dream","Retro Lounge","Botanical Calm","Modern Shapes","Elegant Script","World Explorer"]
};
const prices = ["€39,90","€49,90","€44,90","€54,90","€37,90","€42,90","€59,90","€34,90"];

document.querySelectorAll(".product-grid").forEach(grid=>{
  const prefix = grid.dataset.prefix;
  grid.innerHTML = names[prefix].map((name,i)=>`
    <article class="product reveal">
      <img src="assets/${prefix}-product-${i+1}.jpg" alt="${name}">
      <div><h3>${name}</h3><p>${prices[i]}</p></div>
    </article>
  `).join("");
});

const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add("visible"); });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

const burger = document.querySelector(".burger");
const menu = document.querySelector(".mobile-menu");
burger.addEventListener("click",()=>{ burger.classList.toggle("open"); menu.classList.toggle("open"); });
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{ burger.classList.remove("open"); menu.classList.remove("open"); }));
