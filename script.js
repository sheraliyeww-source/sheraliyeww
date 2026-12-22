let qidiruv = document.getElementById("qidiruv");
let tugmalar = document.getElementById("tugmalar");
let kinolar = document.querySelectorAll(".kino");
let topilmadi = document.getElementById("topilmadi");

let tanlangan = "Hammasi";
let sevimlilar = JSON.parse(localStorage.getItem("sevimlilar")) || [];

let sanoq = document.createElement("p");
tugmalar.after(sanoq);

function chiqar() {
  let matn = qidiruv.value.toLowerCase();
  let soni = 0;

  for (let kino of kinolar) {
    let nomi = kino.querySelector("p").innerText;
    let bolimMos = tanlangan == "Hammasi" || kino.dataset.bolim == tanlangan;

    if (tanlangan == "Sevimlilar") {
      bolimMos = sevimlilar.includes(nomi);
    }

    if (bolimMos && nomi.toLowerCase().includes(matn)) {
      kino.style.display = "block";
      soni++;
    } else {
      kino.style.display = "none";
    }
  }

  sanoq.innerText = soni + " ta kino";
  topilmadi.hidden = soni > 0;
}

let bolimlar = ["Hammasi"];
for (let kino of kinolar) {
  if (!bolimlar.includes(kino.dataset.bolim)) {
    bolimlar.push(kino.dataset.bolim);
  }
}
bolimlar.push("Sevimlilar");

tugmalar.innerHTML = "";
for (let bolim of bolimlar) {
  let tugma = document.createElement("button");
  tugma.innerText = bolim;
  if (bolim == tanlangan) tugma.className = "faol";

  tugma.onclick = function () {
    tanlangan = bolim;
    for (let t of tugmalar.children) t.className = "";
    tugma.className = "faol";
    chiqar();
  };
  tugmalar.appendChild(tugma);
}

function treyler(nomi) {
  window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(nomi + " trailer"));
}

for (let kino of kinolar) {
  let nomi = kino.querySelector("p").innerText;
  let yurak = document.createElement("button");
  yurak.className = "yurak";
  yurak.innerText = sevimlilar.includes(nomi) ? "❤️" : "🤍";
  kino.appendChild(yurak);

  kino.onclick = function () {
    treyler(nomi);
  };

  yurak.onclick = function (event) {
    event.stopPropagation();

    if (sevimlilar.includes(nomi)) {
      sevimlilar = sevimlilar.filter(x => x != nomi);
      yurak.innerText = "🤍";
    } else {
      sevimlilar.push(nomi);
      yurak.innerText = "❤️";
    }
    localStorage.setItem("sevimlilar", JSON.stringify(sevimlilar));
    chiqar();
  };
}

let tasodifiy = document.createElement("button");
tasodifiy.id = "tasodifiy";
tasodifiy.innerText = "🎲 Tasodifiy kino";
tugmalar.after(tasodifiy);

let tanlov = document.createElement("dialog");
tanlov.id = "tanlov";
tanlov.innerHTML = `
  <p id="tanlovSarlavha"></p>
  <div id="tanlovKarta">
    <img alt="">
    <p></p>
  </div>
  <div id="tanlovTugmalar">
    <button id="tanlovTreyler">▶ Treyler</button>
    <button id="tanlovYana">🎲 Yana</button>
    <button id="tanlovYopish">Yopish</button>
  </div>`;
document.body.appendChild(tanlov);

let tanlovKarta = document.getElementById("tanlovKarta");
let tanlovRasm = tanlovKarta.querySelector("img");
let tanlovNom = tanlovKarta.querySelector("p");
let tanlovSarlavha = document.getElementById("tanlovSarlavha");
let tanlovTugmalar = document.getElementById("tanlovTugmalar");
let tanlovTaymer = null;
let tanlanganNom = "";

function kartaKorsat(kino) {
  let manzil = kino.querySelector("img").getAttribute("src");
  tanlovRasm.style.visibility = manzil ? "visible" : "hidden";
  tanlovRasm.src = manzil || "";
  tanlovNom.innerText = kino.querySelector("p").innerText;
}

function tasodifiyTanla() {
  clearTimeout(tanlovTaymer);


  let royxat = Array.from(kinolar).filter(k => k.style.display != "none");
  if (royxat.length == 0) royxat = Array.from(kinolar);
  let yutgan = royxat[Math.floor(Math.random() * royxat.length)];

  tanlovKarta.className = "aylanyapti";
  tanlovTugmalar.hidden = true;
  tanlovSarlavha.innerText = "Kino tanlanmoqda...";

  let qadam = 0;
  let kechikish = 50;

  function aylan() {
    qadam++;
    if (qadam < 18) {
      kartaKorsat(royxat[Math.floor(Math.random() * royxat.length)]);
      kechikish += 9;
      tanlovTaymer = setTimeout(aylan, kechikish);
    } else {
      kartaKorsat(yutgan);
      tanlanganNom = yutgan.querySelector("p").innerText;
      tanlovKarta.className = "chiqdi";
      tanlovSarlavha.innerText = "Bugun kechqurun shuni ko'ring!";
      tanlovTugmalar.hidden = false;
    }
  }
  aylan();
}

tasodifiy.onclick = function () {
  tanlov.showModal();
  tasodifiyTanla();
};

document.getElementById("tanlovYana").onclick = tasodifiyTanla;
document.getElementById("tanlovTreyler").onclick = function () { treyler(tanlanganNom); };
document.getElementById("tanlovYopish").onclick = function () { tanlov.close(); };
tanlov.addEventListener("close", function () { clearTimeout(tanlovTaymer); });

qidiruv.oninput = chiqar;
chiqar();

let zarralar = document.createElement("div");
zarralar.id = "zarralar";

for (let i = 0; i < 90; i++) {
  let z = document.createElement("span");
  z.style.left = Math.random() * 100 + "%";    
  z.style.width = z.style.height = 2 + Math.random() * 4 + "px"; 
  z.style.animationDuration = 7 + Math.random() * 10 + "s"; 
  z.style.animationDelay = -Math.random() * 20 + "s";
  zarralar.appendChild(z);
}

document.body.appendChild(zarralar);

let authFayl = document.createElement("script");
authFayl.src = "auth.js";
document.body.appendChild(authFayl);