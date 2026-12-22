yukla("firebase-config.js", function () {

    if (!firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith("BU_YERGA")) {
        console.log("Firebase sozlanmagan: ro'yxatdan o'tish o'chiq.");
    } else {
        yukla("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js", function () {
            yukla("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js", boshla);
        });
    }
});

function yukla(manzil, keyin) {
    let s = document.createElement("script");
    s.src = manzil;
    s.onload = keyin;
    document.head.appendChild(s);
}

function xatoMatni(kod) {
    let matnlar = {
        "auth/invalid-email": "Email noto'g'ri yozilgan",
        "auth/email-already-in-use": "Bu email bilan allaqachon ro'yxatdan o'tilgan",
        "auth/weak-password": "Parol kamida 6 ta belgidan iborat bo'lsin",
        "auth/invalid-credential": "Email yoki parol noto'g'ri",
        "auth/wrong-password": "Email yoki parol noto'g'ri",
        "auth/user-not-found": "Email yoki parol noto'g'ri",
        "auth/missing-password": "Parolni yozing",
        "auth/too-many-requests": "Juda ko'p urinish bo'ldi. Birozdan keyin qayta urinib ko'ring",
        "auth/network-request-failed": "Internet bilan aloqa yo'q",
        "auth/unauthorized-domain": "Bu sayt manzili Firebase'da ruxsat etilmagan"
    };
    return matnlar[kod] || "Xatolik yuz berdi (" + kod + ")";
}

function boshla() {
    firebase.initializeApp(firebaseConfig);
    let auth = firebase.auth();
    let rejim = "kirish";

    let oyna = document.createElement("div");
    oyna.id = "kirish";
    oyna.innerHTML = `
    <form id="kirishForma">
      <div class="belgi">🎬</div>
      <h2>SHERALI<span>YEWW</span></h2>
      <p class="shior">Kinolar olamiga xush kelibsiz</p>
      <div class="rejim">
        <button type="button" id="kirishTugma" class="faol">Kirish</button>
        <button type="button" id="royxatTugma">Ro'yxatdan o'tish</button>
      </div>
      <input type="text" id="ism" placeholder="Ismingiz" autocomplete="name" hidden>
      <input type="email" id="email" placeholder="Email" autocomplete="email" required>
      <div class="parolQator">
        <input type="password" id="parol" placeholder="Parol" autocomplete="current-password" required>
        <button type="button" id="korsat" aria-label="Parolni ko'rsatish">👁</button>
      </div>
      <p id="xabar"></p>
      <button type="submit" id="yuborish">Kirish</button>
      <a href="#" id="unutdim">Parolni unutdingizmi?</a>
    </form>
    <p id="yuklanmoqda">Yuklanmoqda...</p>`;
    document.body.appendChild(oyna);

    let chiqish = document.createElement("button");
    chiqish.id = "chiqish";
    chiqish.hidden = true;
    document.body.appendChild(chiqish);

    let ism = document.getElementById("ism");
    let email = document.getElementById("email");
    let parol = document.getElementById("parol");
    let xabar = document.getElementById("xabar");
    let yuborish = document.getElementById("yuborish");
    let kirishTugma = document.getElementById("kirishTugma");
    let royxatTugma = document.getElementById("royxatTugma");

    let korsat = document.getElementById("korsat");
    korsat.onclick = function () {
        if (parol.type == "password") {
            parol.type = "text";
            korsat.innerText = "🙈";
            korsat.setAttribute("aria-label", "Parolni yashirish");
        } else {
            parol.type = "password";
            korsat.innerText = "👁";
            korsat.setAttribute("aria-label", "Parolni ko'rsatish");
        }
    };

    function rejimniOzgartir(yangi) {
        rejim = yangi;
        ism.hidden = rejim == "kirish";
        kirishTugma.className = rejim == "kirish" ? "faol" : "";
        royxatTugma.className = rejim == "royxat" ? "faol" : "";
        yuborish.innerText = rejim == "kirish" ? "Kirish" : "Ro'yxatdan o'tish";
        parol.autocomplete = rejim == "kirish" ? "current-password" : "new-password";
        xabar.innerText = "";
    }
    kirishTugma.onclick = function () { rejimniOzgartir("kirish"); };
    royxatTugma.onclick = function () { rejimniOzgartir("royxat"); };

    document.getElementById("kirishForma").onsubmit = function (e) {
        e.preventDefault();
        xabar.innerText = "";
        yuborish.disabled = true;

        let ish;
        if (rejim == "kirish") {
            ish = auth.signInWithEmailAndPassword(email.value, parol.value);
        } else {
            ish = auth.createUserWithEmailAndPassword(email.value, parol.value).then(function (natija) {
                return natija.user.updateProfile({ displayName: ism.value.trim() });
            });
        }

        ish.catch(function (xato) {
            xabar.innerText = xatoMatni(xato.code);
        }).finally(function () {
            yuborish.disabled = false;
        });
    };

    document.getElementById("unutdim").onclick = function (e) {
        e.preventDefault();
        if (!email.value) {
            xabar.innerText = "Avval emailingizni yozing";
            return;
        }
        auth.sendPasswordResetEmail(email.value).then(function () {
            xabar.innerText = "Parolni tiklash havolasi emailingizga yuborildi";
        }).catch(function (xato) {
            xabar.innerText = xatoMatni(xato.code);
        });
    };

    chiqish.onclick = function () { auth.signOut(); };

    auth.onAuthStateChanged(function (user) {
        oyna.className = "tayyor";
        oyna.hidden = !!user;
        chiqish.hidden = !user;
        if (user) {
            chiqish.innerText = "Chiqish (" + (user.displayName || user.email) + ")";
            parol.value = "";
            parol.type = "password";
            korsat.innerText = "👁";
        }
    });
}