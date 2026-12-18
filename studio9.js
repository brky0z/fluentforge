// V8 verilerini değiştirmeden her dilin ders, hata ve tekrar kayıtlarını ayrı tut.
const names9 = ["", "İngilizce", "Almanca", "İspanyolca"],
  codes9 = ["", "en-US", "de-DE", "es-ES"];
function lang9() {
  return [1, 2, 3].includes(db.lang9) ? db.lang9 : 1;
}
function book9() {
  return lang9() === 1 ? routes9.concat(plus9) : routes9;
}
function state9() {
  return ((db.books9 ??= {})[lang9()] ??= {
    best: {},
    errors: {},
    ends: [],
    days: {},
    voice: "",
    accent: codes9[lang9()],
  });
}
function switch9(i) {
  db.lang9 = i;
  save();
  studio9();
}
function entry9() {
  return (
    '<section class="entry9"><div><small>DİL STÜDYOSU</small><h2>Bugün hangi dil?</h2></div><div class="bank">' +
    names9
      .slice(1)
      .map(
        (name, i) =>
          '<button class="light" onclick="switch9(' +
          (i + 1) +
          ')">' +
          name +
          " →</button>",
      )
      .join("") +
    "</div></section>"
  );
}
function show9(title, body) {
  stopAudio();
  window.scrollTo(0, 0);
  main.innerHTML = `<div class="lab9 practice"><div class="bank"><button class="light" onclick="studio9()">← ${names9[lang9()]}</button><button class="light" onclick="settings9()">${icon("sound")} Ses</button><button class="light" onclick="focus8()">Tam ekran</button></div><h1>${esc(title)}</h1>${body}<div role="status" id="notice9"></div></div>`;
}
function studio9() {
  const s = state9(),
    book = book9(),
    i = lang9(),
    due = Object.keys(s.errors).length,
    weak = weakest();
  // Önce zorlanılan konu, ardından yeni ders. Aynı puandaki derslerde sırayı koru.
  const next =
    book
      .map((_, j) => j)
      .filter((j) => (s.best[j] || 0) < 4)
      .sort((a, b) => (s.best[b] || 0) - (s.best[a] || 0))[0] ??
    Math.floor(Date.now() / 86400000) % book.length;
  const p = s.days[day()] || 0;
  const unit = (u, j) =>
    `<button class="tile9" onclick="unit9(${j})"><small>${String(j + 1).padStart(2, "0")} · ${j < 8 ? "A1" : j < 16 ? "A2" : j < 20 ? "İş hayatı" : j < 24 ? "Teknik" : "Dizi ve film"}</small><b>${u.name}</b><progress max="5" value="${s.best[j] || 0}"></progress><small>${s.best[j] || 0}/5 doğru</small></button>`;
  show9(
    names9[i] + " stüdyosu",
    `${entry9()}<section class="sky9"><small>BUGÜNKÜ PLAN · ${Math.min(p, 10)}/10 DOĞRU</small><h2>${p >= 10 ? "Günlük hedef tamamlandı" : due ? "Önce " + due + " ifadeyi hatırla" : book[next].name}</h2><p>${Object.values(s.best).filter((n) => n >= 4).length} / ${book.length} ders geçildi · ${Object.values(s.days).reduce((a, b) => a + b, 0)} doğru</p><div class="bank">
 ${s.run ? '<button class="dark" onclick="quiz9()">Devam et · ' + (s.run.n + 1) + "/" + s.run.ids.length + "</button>" : ""}
 ${due ? '<button class="light" onclick="start9(-1,0)">Yanlışları çalış</button>' : ""}
 <button class="light" onclick="unit9(${next})">Ders · ${book[next].name}</button>
 <button class="light" onclick="coach9(${next},0)">Telaffuz koçu</button></div>
 ${i === 1 ? '<div class="bank">' + (dueList().length ? '<button class="light" onclick="duePractice()">Zamanı gelen kartlar · ' + dueList().length + "</button>" : "") + (weak ? '<button class="light" onclick="play(' + weak.i + ')">Odak · ' + weak.v + "</button>" : "") + '<button class="light" onclick="career8()">A1–C2 kariyeri</button></div>' : ""}</section>
 <button class="panel row" onclick="tale9()"><b>${icon("book")} ${tales9[i - 1][0]}</b><span>Hikâye · ${s.ends.length}/4 son →</span></button>
 ${[
   [0, 8, "İlk adımlar"],
   [8, 16, "Şehirde yaşam"],
   [16, 20, "Kariyer · Yeni bir başlangıç"],
   [20, 24, "Teknik İngilizce"],
   [24, 28, "Dizi ve film dili"],
 ]
   .filter(([a]) => a < book.length)
   .map(
     ([a, b, t]) =>
       "<h2>" +
       t +
       '</h2><div class="tiles9">' +
       book
         .slice(a, b)
         .map((u, j) => unit(u, a + j))
         .join("") +
       "</div>",
   )
   .join("")}
 <button class="light" onclick="install9()">Telefona kur</button><small>Üst menü İngilizce ana kursunu açar. Stüdyo puanları dile özeldir. XP hesap genelinde toplanır.</small>`,
  );
}
function line9(j, k) {
  return book9()[j].rows[k][lang9()];
}
function unit9(j) {
  const u = book9()[j];
  show9(
    u.name,
    `${j >= 16 && j < 20 ? '<button class="dark" onclick="start9(' + j + ',4)">Rolü oyna · Diyaloğa katıl</button>' : ""}<p>Önce dinle, ardından kendin söyle. Beş sorudan dördünü doğru yanıtlayınca dersi geçersin.</p><div class="bank">${["Anlamı seç", "Dinle ve bul", "Cümle kur", "Dikte"].map((t, m) => '<button class="dark" onclick="start9(' + j + "," + m + ')">' + t + "</button>").join("")}</div>` +
      u.rows
        .map(
          (row, k) =>
            `<article class="panel stack"><h2 lang="${codes9[lang9()]}">${line9(j, k)}</h2>${translation(row[0])}${j >= 16 ? "<p>" + row[2] + "</p>" : ""}<div class="bank"><button class="light" onclick="voice9(line9(${j},${k}),${k})">${icon("sound")} Dinle</button><button class="light" onclick="coach9(${j},${k})">${icon("mic")} Tekrarla</button></div></article>`,
        )
        .join(""),
  );
}
function uIds9(j) {
  return book9()[j].rows.map((_, k) => j + "-" + k);
}
function start9(j, m) {
  const s = state9();
  if (
    s.run &&
    !window.confirm(
      "Yarım kalan stüdyo turu yerine yeni bir tur başlatılsın mı?",
    )
  )
    return;
  s.run = {
    j,
    m,
    n: 0,
    score: 0,
    ids:
      m === 4
        ? uIds9(j)
        : shuffle(
            j < 0
              ? Object.keys(s.errors)
              : book9()[j].rows.map((_, k) => j + "-" + k),
          ).slice(0, 10),
  };
  save();
  quiz9();
}
function quiz9() {
  const s = state9(),
    r = s.run,
    id = r.ids[r.n],
    [j, k] = id.split("-").map(Number),
    u = book9()[j],
    target = line9(j, k),
    meaning = u.rows[k][0],
    written = r.m === 2 || r.m === 3,
    role = r.m === 4;
  show9(
    u.name + " · " + (r.n + 1) + " / " + r.ids.length,
    `<progress max="${r.ids.length}" value="${r.n}"></progress><section class="panel stack"><small>${["Türkçesini seç", "Duyduğunun anlamını seç", "Kelimeleri sıraya koy", "Duyduğunu yaz", "Konuşmaya uygun yanıtı seç"][r.m]}</small><h2>${[target, "", meaning, "", role ? partner9[j - 16][k] : ""][r.m]}</h2>${role ? translation(partnerTr9[j - 16][k]) : ""}<button class="light" id="listen9">${icon("sound")} Dinle</button><div id="opts9" class="stack"></div><div id="result9" class="stack" aria-live="polite"></div></section>`,
  );
  $("#listen9").onclick = () =>
    voice9(role ? partner9[j - 16][k] : target, role ? 0 : k);
  const el = $("#opts9"),
    result = $("#result9");
  const button = (t, f) => {
    const b = document.createElement("button");
    b.className = "light";
    b.textContent = t;
    b.onclick = f;
    el.append(b);
    return b;
  };
  function check(ok) {
    if (s.run !== r || !el.isConnected) return;
    el.remove();
    if (ok) {
      r.score++;
      delete s.errors[id];
      s.days[day()] = (s.days[day()] || 0) + 1;
    } else s.errors[id] = true;
    r.n++;
    const done = r.n === r.ids.length;
    if (done) {
      if (r.j >= 0) s.best[j] = Math.max(s.best[j] || 0, r.score);
      s.run = null;
    }
    record8(names9[lang9()] + " · Stüdyo", ok, target);
    if (ok) earn(5);
    else save();
    result.innerHTML = `${role ? '<button class="light" onclick="voice9(line9(' + j + "," + k + '),1)">Yanıtı dinle</button>' : ""}<strong>${ok ? "Doğru · +5 XP" : "Tekrar listene eklendi"}</strong><b>${target}</b><p>${meaning}</p>${j >= 16 ? u.rows[k][2] : ""}<button class="dark" onclick="${done ? "studio9()" : "quiz9()"}">${done ? r.score + "/" + r.ids.length + " · Stüdyoya dön" : "Sonraki soru →"}</button>`;
  }
  if (!written)
    shuffle(u.rows).forEach((row) =>
      button(row[role ? 1 : 0], () => check(row[0] === meaning)),
    );
  else if (r.m === 2) {
    const parts = [],
      out = document.createElement("p");
    el.append(out);
    const bank = shuffle(target.split(" ")).map((word) => {
      const b = button(word, () => {
        parts.push(word);
        out.textContent = parts.join(" ");
        b.disabled = true;
      });
      return b;
    });
    button("Temizle", () => {
      parts.length = 0;
      out.textContent = "";
      bank.forEach((b) => (b.disabled = false));
    });
    button("Kontrol et", () => check(parts.join(" ") === target));
  } else {
    el.innerHTML =
      '<form class="stack"><input required aria-label="Duyduğun ifade" autocomplete="off" spellcheck="false"><button class="dark">Kontrol et</button></form>';
    el.firstChild.onsubmit = (e) => {
      e.preventDefault();
      check(
        tokens(target).join(" ") ===
          tokens(el.querySelector("input").value).join(" "),
      );
    };
  }
  button("Bilmiyorum", () => check(false));
}
function tale9(n = state9().scene || 1) {
  const i = lang9() - 1,
    t = tales9[i],
    s = state9(),
    end = n >= 10;
  s.scene = end ? 1 : n;
  if (end && !s.ends.includes(n)) {
    s.ends.push(n);
    earn(15);
  } else save();
  const choices =
    n === 1
      ? [
          [2, 4],
          [3, 5],
        ]
      : n === 4
        ? [
            [6, 10],
            [7, 11],
          ]
        : [
            [8, 12],
            [9, 13],
          ];
  show9(
    t[0],
    `<section class="sky9"><small>${end ? "SON · " + (n - 9) + "/4" : "SEÇİM SENİN"}</small><h2>${t[n]}</h2><button class="light" onclick="voice9(tales9[lang9()-1][${n}],${n})">Dinle</button>${translation(gloss9[i][n - 1])}</section>` +
      (end
        ? '<button class="dark" onclick="tale9(1)">Başka bir yol dene</button>'
        : choices
            .map(
              ([k, next]) =>
                '<div class="panel stack"><button class="dark" onclick="tale9(' +
                next +
                ')">' +
                t[k] +
                "</button>" +
                translation(gloss9[i][k - 1]) +
                "</div>",
            )
            .join("")),
  );
}
// Ses envanteri cihaza özgü. Seçilen aksan yüklü değilse aynı dildeki sese dön.
function voices9() {
  return (window.speechSynthesis?.getVoices() || [])
    .filter(
      (v) => v.lang.slice(0, 2).toLowerCase() === codes9[lang9()].slice(0, 2),
    )
    .sort((a, b) => rank(b) - rank(a));
  function rank(v) {
    return (
      10 * Number(v.lang.replace("_", "-") === state9().accent) +
      5 * Number(/natural|premium|neural|enhanced/i.test(v.name))
    );
  }
}
function settings9() {
  const s = state9(),
    list = voices9();
  popup(
    "Ses stüdyosu",
    `<label>Tercih edilen aksan<select id="accent9">${[[], ["en-US", "en-GB"], ["de-DE", "de-AT", "de-CH"], ["es-ES", "es-MX", "es-US"]][lang9()].map((x) => "<option " + (x === s.accent ? "selected" : "") + ">" + x + "</option>").join("")}</select></label><label>Konuşmacı<select id="speaker9"><option value="">Otomatik · İki ses arasında geçiş</option></select></label><label>Hız<select id="speed9">${[0.7, 0.85, 1, 1.15].map((v) => "<option " + (v === (s.rate || 0.85) ? "selected" : "") + ">" + v + "</option>").join("")}</select></label><small>${list.length ? "Sesler cihazdan gelir. Otomatik mod seçilen aksanı önceliklendirir." : "Ses listesi boş. Cihazına bu dilin konuşma paketini yükle veya tarayıcıda tekrar dene."}</small><button class="light" onclick="voice9(line9(0,2))">Sesi dene</button><button class="dark" onclick="modal.close()">Tamam</button>`,
  );
  const sel = $("#speaker9");
  list.forEach((v) =>
    sel.add(
      new Option(
        v.name + " · " + v.lang,
        v.voiceURI,
        false,
        s.voice === v.voiceURI,
      ),
    ),
  );
  sel.onchange = () => {
    s.voice = sel.value;
    save();
  };
  $("#accent9").onchange = (e) => {
    s.accent = e.target.value;
    s.voice = "";
    save();
    modal.close();
    settings9();
  };
  $("#speed9").onchange = (e) => {
    s.rate = Number(e.target.value);
    save();
  };
}
function voice9(t, k = 0) {
  stopAudio();
  const s = state9(),
    list = voices9(),
    same = list.filter((v) => v.lang.replace("_", "-") === s.accent),
    pool = same.length ? same : list;
  const live = $("#notice9");
  const fail = () => {
    if (live)
      live.textContent =
        "Ses açılamadı. Cihaz ayarlarından " +
        names9[lang9()] +
        " konuşma sesi yükleyip yeniden dene.";
  };
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance)
    return fail();
  const a = new SpeechSynthesisUtterance(t),
    v =
      list.find((x) => x.voiceURI === s.voice) ||
      pool[k % Math.min(2, pool.length)];
  a.lang = v?.lang || s.accent;
  if (live)
    live.textContent = v ? v.name + " · " + v.lang : "Cihaz sesi · " + s.accent;
  if (v) a.voice = v;
  a.rate = s.rate || 0.85;
  a.onerror = (e) => {
    if (!["interrupted", "canceled"].includes(e.error)) fail();
  };
  speechSynthesis.cancel();
  speechSynthesis.speak(a);
}
function coach9(j, k) {
  const t = line9(j, k),
    s = state9();
  show9(
    "Telaffuz koçu",
    `<section class="panel stack"><small>${book9()[j].name} · ${k + 1}/5 · En iyi eşleşme %${s.speech?.[j + "-" + k] || 0}</small><h2>${t}</h2>${translation(book9()[j].rows[k][0])}<button class="light" onclick="voice9(line9(${j},${k}),${k})">Modeli dinle</button><small>Tarayıcı sesini çevrim içi işleyebilir. Puan, tanınan kelimelerin eşleşmesidir. Aksan veya fonem ölçümü yapmaz.</small><button class="dark" id="mic9">${icon("mic")} Konuş</button><div id="heard9" aria-live="polite"></div><button class="light" onclick="${k === 4 ? "unit9(" + j + ")" : "coach9(" + j + "," + (k + 1) + ")"}">${k === 4 ? "Derse dön" : "Sonraki ifade"}</button></section>`,
  );
  const btn = $("#mic9"),
    out = $("#heard9"),
    R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) {
    btn.disabled = true;
    out.textContent =
      "Bu tarayıcı ses tanımıyor. Modeli dinleyip yüksek sesle tekrar edebilirsin.";
    return;
  }
  btn.onclick = () => {
    stopAudio();
    const r = (rec = new R());
    r.lang = s.accent;
    btn.disabled = true;
    out.textContent = "Dinliyorum…";
    r.onresult = (e) => {
      if (!out.isConnected || rec !== r) return;
      const text = e.results[0][0].transcript,
        { score, marks } = compareSpeech(t, text);
      out.innerHTML =
        "<p>Duyulan · " +
        esc(text) +
        "</p><b>%" +
        score +
        " eşleşme</b><p>Tekrar dinlemek için kelimeye dokun.</p>";
      marks.forEach(([word, ok]) => {
        const b = document.createElement("button");
        b.textContent = (ok ? "✓ " : "↻ ") + word;
        b.className = ok ? "light" : "dark";
        b.onclick = () => voice9(word);
        out.append(b);
      });
      const id = j + "-" + k;
      (s.speech ??= {})[id] = Math.max(s.speech[id] || 0, score);
      if (score < 80) s.errors[id] = true;
      else delete s.errors[id];
      record8("Konuşma · " + names9[lang9()], score >= 80, t);
      save();
    };
    r.onerror = () =>
      (out.textContent =
        "Ses algılanamadı. Mikrofon iznini, ağı ve dil desteğini kontrol et.");
    r.onend = () => {
      btn.disabled = false;
      if (out.textContent === "Dinliyorum…") out.textContent = "Tekrar dene.";
    };
    try {
      r.start();
    } catch {
      btn.disabled = false;
      r.onerror();
    }
  };
}

let prompt9;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  prompt9 = e;
});
async function install9() {
  if (prompt9) {
    const p = prompt9;
    prompt9 = null;
    await p.prompt();
    return;
  }
  popup(
    "Cihaza kur",
    "<p>Telefonda sunucunun HTTPS adresini aç. iPhone’da Safari paylaşım menüsünden Ana Ekrana Ekle, Android’de Chrome menüsünden Uygulamayı yükle veya Ana ekrana ekle seçeneğini kullan.</p><small>Bilgisayarın yerel adresi telefonda açılmaz. Hesap için sunucu bağlantısı gerekir. Çevrimdışı mini dersler puan kaydetmez.</small>",
  );
}
