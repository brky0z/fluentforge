let account = { provider: "Yerel" },
  revision = "",
  storageKey = "forge-pages9",
  syncStatus = "Cihaz kaydı",
  writing = false,
  dirty = false,
  conflict = false,
  ready = false;
function setSyncStatus(text) {
  syncStatus = text;
  let el = $("#syncInfo");
  if (el) el.textContent = text;
}
function restore(source) {
  Object.keys(db).forEach((k) => delete db[k]);
  Object.assign(db, fresh(), source || {});
  upgrade();
  l = db.l;
}
function loadCopy(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}
// Önce bu hesabın yerel kopyasını güncelle. Bağlantı kesilirse bekleyen
// revizyon, tarayıcı tekrar açıldığında çakışmaları görmemizi sağlar.
function persist() {
  if (!ready) return;
  localStorage.setItem(storageKey, JSON.stringify(db));
  if (!account.id) return;
  dirty = true;
  localStorage.setItem(storageKey + "-pending", revision);
  flush();
}
// Tek seferde tek PUT gönder. Yanıt gelmeden yeni puan kazanılırsa
// dirty tekrar true olur ve döngü en son veriyi yeni revizyon ile yollar.
async function flush() {
  if (!ready || writing || !dirty || conflict || !account.id) return;
  writing = true;
  try {
    while (dirty) {
      dirty = false;
      setSyncStatus("Eşitleniyor…");
      const r = await fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-Forge": "1" },
        body: JSON.stringify({ revision, data: db, owner: account.id }),
      });
      if (r.status === 401) {
        dirty = true;
        ready = false;
        stopAudio();
        modal.close();
        $("header").hidden = true;
        main.innerHTML =
          '<section class="panel stack auth"><h2>Oturumun değişti</h2><p>Gönderilemeyen ilerleme bu tarayıcıda hesabına ayrıldı. Aynı hesapla tekrar giriş yap.</p><button class="dark" onclick="location.reload()">Hesaba dön</button></section>';
        break;
      }
      if (r.status === 409) {
        conflict = true;
        dirty = true;
        setSyncStatus("Diğer cihazda yeni kayıt var. Kaydı seç.");
        if (!modal.open) resolveCopy();
        break;
      }
      if (!r.ok) throw Error();
      const v = await r.json();
      revision = v.revision;
      if (!dirty) {
        localStorage.removeItem(storageKey + "-pending");
        setSyncStatus("İlerleme eşitlendi");
      } else localStorage.setItem(storageKey + "-pending", revision);
    }
  } catch {
    dirty = true;
    setSyncStatus("Cihaza kaydedildi. Bağlanınca yeniden denenecek.");
  } finally {
    writing = false;
  }
}
window.addEventListener("online", flush);
setInterval(() => {
  if (!document.hidden && dirty) flush();
}, 20000);
async function request(url, body) {
  const r = await fetch(url, {
    cache: "no-store",
    ...(body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Forge": "1" },
          body: JSON.stringify(body),
        }
      : {}),
  });
  if (!r.ok) throw Error(String(r.status));
  return r.json();
}
// Kimlik doğrulama tamamlanmadan eski bir kullanıcının ekranını gösterme.
async function boot() {
  ready = false;
  $("header").hidden = true;
  main.innerHTML = '<p role="status">Hesabın kontrol ediliyor…</p>';
  let source = loadCopy("forge-pages9");
  try {
    const a = {provider:"Bu tarayıcı"};
    account = a;
    if (a.id) {
      storageKey = "forge-account-" + a.id;
      const local = loadCopy(storageKey),
        pending = localStorage.getItem(storageKey + "-pending");
      revision = a.revision || "";
      conflict = pending !== null && pending !== revision;
      dirty = pending !== null;
      source = dirty && local ? local : a.data || local || { name: a.name };
      setSyncStatus(
        conflict
          ? "Diğer cihazda yeni kayıt var. Kaydı seç."
          : "İlerleme eşitlendi",
      );
    } else if (a.provider === "SQLite") return loginBox();
  } catch {
    main.innerHTML =
      '<section class="panel stack auth"><h2>Sunucuya ulaşılamadı</h2><p>Uygulamanın çalıştığını kontrol et. Kayıtların değiştirilmedi.</p><button class="dark" onclick="location.reload()">Tekrar dene</button></section>';
    return;
  }
  $("header").hidden = false;
  restore(source);
  ready = true;
  go(0);
  if (account.id && (!account.data || dirty) && !conflict) persist();
  if (conflict) resolveCopy();
}
// İki cihaz farklı kayıt ürettiyse yüksek XP her zaman en güncel veri
// olmayabilir. Birini sessizce silmek yerine kullanıcının seçmesini bekle.
async function resolveCopy() {
  try {
    const cloud = await request("/api/account");
    if (!cloud.id || cloud.id !== account.id || writing) throw Error();
    const total = (x) =>
      Object.values(x?.days || {}).reduce((a, b) => a + b, 0);
    popup(
      "Kayıtları karşılaştır",
      `<p>İki cihazda farklı ilerlemeler var. Seçtiğin kayıt diğerinin yerini alır. Önce bu cihazın kopyasını indirebilirsin.</p><button class="light" onclick="exportProgress()">Yedeği indir</button><button class="light" id="useCloud">Hesap · ${total(cloud.data)} XP</button><button class="light" id="useLocal">Bu cihaz · ${total(db)} XP</button>`,
    );
    $("#useCloud").onclick = () => {
      revision = cloud.revision;
      conflict = dirty = false;
      restore(cloud.data);
      localStorage.setItem(storageKey, JSON.stringify(db));
      localStorage.removeItem(storageKey + "-pending");
      modal.close();
      setSyncStatus("İlerleme eşitlendi");
      go(0);
    };
    $("#useLocal").onclick = () => {
      revision = cloud.revision;
      conflict = false;
      modal.close();
      persist();
    };
  } catch {
    setSyncStatus("Bağlantını kontrol et.");
  }
}
function exportProgress() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(db, null, 2)], { type: "application/json" }),
  );
  a.download = "FluentForge-" + stamp() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function theme(value) {
  localStorage.setItem("forge-theme", value);
  document.documentElement.dataset.theme = value;
  document.querySelector('meta[name="theme-color"]').content =
    value === "dark" ? "#161915" : "#f8f9f6";
}
function profileExtras() {
  return `<button class="light" onclick="modal.close();focus8()">Tam ekran</button><button class="light" onclick="theme(document.documentElement.dataset.theme==='dark'?'light':'dark');this.textContent=document.documentElement.dataset.theme==='dark'?'Açık moda geç':'Koyu moda geç'">${document.documentElement.dataset.theme === "dark" ? "Açık moda geç" : "Koyu moda geç"}</button>
<button class="light" onclick="reminder()">Hatırlatma · ${localStorage.getItem("ff-alarm") || "Kapalı"}</button>
${location.protocol === "https:" ? '<button class="light" onclick="installHelp()">Uygulamayı yükle</button>' : ""}
<small>${esc(account.provider)} ${esc(account.name || "")} · <span id="syncInfo">${esc(syncStatus)}</span></small>
${account.id ? '<button class="light" onclick="resolveCopy()">Cihaz ve hesap kaydını karşılaştır</button>' : ""}
${account.id ? '<button class="light" onclick="passwordForm()">Parola değiştir</button><button class="light" onclick="logout()">Çıkış yap</button>' : ""}
<button class="light" onclick="exportProgress()">Yedeği indir</button>`;
}

// Kayıt olurken cihazın eski misafir verilerini yeni hesaba taşımıyoruz.
function loginBox(register = false) {
  const allow = account.registration !== false;
  register = register && allow;
  main.innerHTML = `<section class="loginGrid">
 <div class="intro7"><strong>FluentForge</strong><h1>Üç dile <br>kulak ver.</h1><p>Dinle, anlamını yakala ve kendi hızında tekrar et.</p><div class="wave7" aria-hidden="true">${[14, 26, 44, 34, 57, 82, 52, 27, 38, 57, 36, 16, 28, 52, 70, 45, 22, 12].map((h) => '<i style="height:' + h + 'px"></i>').join("")}</div><b>A1 – C2 · 30.000 kelime</b></div>
 <div class="panel stack auth"><h2>${register ? "Hesabını oluştur" : "Giriş yap"}</h2><p>${register ? "İlerlemen kendi hesabına kaydedilir." : "Kaldığın yerden devam et."}</p>
 <form class="stack" id="accountForm"><label>Kullanıcı adı<input name="username" required minlength="3" maxlength="32" autocomplete="username" autocapitalize="none" pattern="[a-zA-Z0-9_çÇğĞıİöÖşŞüÜ]{3,32}"></label>
 <label>Parola<input type="password" name="password" required minlength="10" maxlength="128" autocomplete="${register ? "new-password" : "current-password"}"></label>
 ${register ? '<label>Parolayı tekrar yaz<input type="password" name="confirm" autocomplete="new-password" required></label><small>Kullanıcı adında 3–32 harf, rakam veya alt çizgi kullan. Parolan en az 10 karakter olsun.</small>' : ""}
 <small role="alert" id="loginError"></small><button class="dark">${register ? "Kaydol" : "Giriş yap"}</button></form>
 ${allow ? '<button class="light" id="switchAuth">' + (register ? "Hesabım var, giriş yap" : "Yeni hesap oluştur") + "</button>" : ""}
 </div></section>`;
  if (allow) $("#switchAuth").onclick = () => loginBox(!register);
  $("#accountForm").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget,
      btn = form.querySelector("button"),
      msg = $("#loginError");
    const { username, password, confirm } = Object.fromEntries(
      new FormData(form),
    );
    if (register && password !== confirm) {
      msg.textContent = "Parolalar aynı değil.";
      return;
    }
    btn.disabled = true;
    try {
      await request(register ? "/api/register" : "/api/login", {
        username,
        password,
      });
      location.reload();
    } catch (err) {
      msg.textContent =
        err.message === "429"
          ? "Çok fazla deneme yaptın. Bir dakika bekle."
          : err.message === "401"
            ? "Bilgilerini kontrol et. Çok sayıda hatalı denemede 10 dakika bekle."
            : err.message === "400"
              ? "Kullanıcı adı alınmış veya bilgiler geçersiz."
              : err.message === "403"
                ? "Yeni hesap açma kapalı."
                : "Sunucuya bağlanılamadı.";
      btn.disabled = false;
    }
  };
}
function passwordForm() {
  popup(
    "Parolayı değiştir",
    `<form id="changePassword" class="stack"><label>Şu anki parola<input name="current" required type="password" autocomplete="current-password"></label><label>Yeni parola · en az 10 karakter<input name="next" minlength="10" maxlength="128" required type="password" autocomplete="new-password"></label><label>Yeni parolayı tekrarla<input name="confirm" type="password" required autocomplete="new-password"></label><small role="alert" id="passwordError"></small><button class="dark">Kaydet</button></form>`,
  );
  $("#changePassword").onsubmit = async (e) => {
    e.preventDefault();
    const { current, next, confirm } = Object.fromEntries(
      new FormData(e.currentTarget),
    );
    if (next !== confirm || next === current) {
      $("#passwordError").textContent = "Yeni parolaları kontrol et.";
      return;
    }
    try {
      await request("/api/password", { current, next });
      popup(
        "Parolan güncellendi",
        '<button class="dark" onclick="modal.close()">Tamam</button>',
      );
    } catch {
      $("#passwordError").textContent =
        "Değişiklik kaydedilemedi. Mevcut parolanı kontrol et.";
    }
  };
}
async function logout() {
  if (dirty || writing || conflict) {
    setSyncStatus("Çıkıştan önce kayıtları eşitle.");
    flush();
    return;
  }
  try {
    await request("/api/logout", {});
    localStorage.removeItem(storageKey);
    location.reload();
  } catch {
    setSyncStatus("Çıkış yapılamadı. Tekrar dene.");
  }
}
let installEvent;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installEvent = e;
});
async function installHelp() {
  if (installEvent) {
    let evt = installEvent;
    installEvent = null;
    await evt.prompt();
    return;
  }
  popup(
    "Ana ekrana ekle",
    matchMedia("(display-mode: standalone)").matches
      ? "Uygulama zaten bağımsız pencerede açık."
      : "<p>iPhone ve iPad’de Safari ile aç. Paylaş menüsünden Ana Ekrana Ekle seçeneğini kullan.</p><p>Android ve masaüstünde tarayıcı menüsünden Uygulamayı yükle veya Ana ekrana ekle seçeneğini kullan. Menü tarayıcıya göre değişir.</p>",
  );
}
if (location.protocol !== "file:" && window.isSecureContext && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
boot();
