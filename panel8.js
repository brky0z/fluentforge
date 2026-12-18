// Kişisel içerik yalnızca etkin hesabın ilerleme kaydına eklenir.
// Kullanıcı metni HTML veya onclick içinde çalıştırılmaz.
function personal8(type = 0) {
  const forms = [
    ["İngilizce kelime", "Türkçe anlam"],
    ["Soru", "Doğru cevap", "Yanlış seçenek 1", "Yanlış seçenek 2"],
    [
      "Ders başlığı",
      "Konu anlatımı",
      "Kontrol sorusu",
      "Doğru cevap",
      "Yanlış seçenek 1",
      "Yanlış seçenek 2",
    ],
  ];
  const labels = ["Kelime", "Soru", "Ders"];
  openSection(
    "İçerik paneli",
    `<p>Bu içerikler yalnızca kendi hesabında görünür.</p><div class="bank">${labels.map((t, i) => `<button class="${i === type ? "dark" : "light"}" onclick="personal8(${i})">${t}</button>`).join("")}</div><form class="stack" id="custom8"><label>Seviye<select name="lv">${levels.map((v, i) => `<option value="${i}" ${i === l ? "selected" : ""}>${v}</option>`).join("")}</select></label>${forms[type].map((t, i) => `<label>${t}${i === 1 && type === 2 ? '<textarea required rows="5" maxlength="1600" name="f1"></textarea>' : '<input name="f' + i + '" required maxlength="180">'}</label>`).join("")}<button class="dark">${labels[type]} ekle</button><small role="alert" id="err8"></small></form>
 <button class="light" id="mine8" ${!db.my8.length ? "disabled" : ""}>Kendi içeriklerimle çalış · ${db.my8.length}</button><div id="customList"></div>`,
  );
  $("#custom8").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget),
      values = forms[type].map((_, i) => f.get("f" + i).trim());
    let msg = "";
    if (values.some((x) => !x)) msg = "Boş alan bırakma.";
    if (type && new Set(values.slice(-3).map(norm)).size !== 3)
      msg = "Üç farklı cevap gir.";
    if (type === 0 && !/^[a-zA-Z][a-zA-Z ’'-]*$/.test(values[0]))
      msg = "İngilizce kelime veya ifade gir.";
    if (
      db.my8.some(
        (x) => x.type === type && norm(x.values[0]) === norm(values[0]),
      )
    )
      msg = "Bu başlık zaten kayıtlı.";
    if (new Blob([JSON.stringify(db.my8)]).size > 320000)
      msg = "Kişisel içerik alanı doldu. Eski bir kaydı kaldırabilirsin.";
    if (msg) {
      $("#err8").textContent = msg;
      return;
    }
    db.my8.unshift({ values, type, level: Number(f.get("lv")) });
    save();
    personal8(type);
  };
  $("#customList").innerHTML = db.my8
    .map(
      ({ type, values, level }, i) =>
        `<details><summary>${levels[level]} · ${labels[type]} · ${esc(values[0])}</summary><div class="stack"><p>${esc(values[1])}</p><button class="dark" onclick="myQuiz8(${i})">Çalış</button><button class="light" data-remove="${i}">Sil</button></div></details>`,
    )
    .join("");
  document.querySelectorAll("[data-remove]").forEach(
    (b) =>
      (b.onclick = () => {
        if (confirm("Bu içeriği silmek istiyor musun?")) {
          db.my8.splice(Number(b.dataset.remove), 1);
          delete db.resume8.mini;
          save();
          personal8(type);
        }
      }),
  );
  $("#mine8").onclick = () => myQuiz8();
}
function myQuiz8(i) {
  const entries = i === undefined ? shuffle(db.my8).slice(0, 10) : [db.my8[i]];
  mini8(
    "Kendi içeriklerim",
    entries.map(({ type, values: v }) => {
      const answers = type
        ? v.slice(-3)
        : [
            v[1],
            ...shuffle(lexicon.slice(0, 100))
              .filter((x) => x[1] !== v[1])
              .slice(0, 3)
              .map((x) => x[1]),
          ];
      return {
        skill: type ? "Okuma" : "Kelime",
        prompt: type === 2 ? v[0] + " · " + v[1] + " — " + v[2] : v[0],
        right: answers[0],
        options: shuffle(answers),
      };
    }),
  );
}
function stats8(span = 7) {
  const times = Array.from({ length: span }, (_, i) => stamp(i - span + 1)),
    xp = times.map((n) => db.days[day(n - stamp())] || 0);
  const skills = {},
    high = Math.max(1, ...xp);
  let seconds = 0;
  for (const d of times) {
    const m = db.log8[d];
    if (!m) continue;
    seconds += m.seconds;
    for (const [k, [right, total]] of Object.entries(m.skills)) {
      const t = (skills[k] ??= [0, 0]);
      t[0] += right;
      t[1] += total;
    }
  }
  const bad = Object.entries(db.faults)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 50);
  const date8 = (n) => new Date(n * 86400000).toISOString().slice(0, 10);
  return `<section id="stats8" class="panel stack"><div class="row wraptext"><h2>Çalışma raporu</h2><div class="bank">${[1, 7, 30].map((n) => `<button class="${span === n ? "dark" : "light"}" onclick="document.querySelector('#stats8').outerHTML=stats8(${n})">${n === 1 ? "Bugün" : n + " gün"}</button>`).join("")}</div></div><b>${xp.reduce((a, b) => a + b, 0)} XP · ${Math.floor(seconds / 60)} dk ${seconds % 60} sn aktif çalışma</b>
 <small>Tüm zamanlar · ${Math.floor(Object.values(db.log8).reduce((sum, x) => sum + x.seconds, 0) / 60)} dakika · ${db.known.length} farklı kelime</small><div class="bars8">${xp.map((x, i) => `<button title="${date8(times[i])} · ${x} XP" aria-label="${date8(times[i])} · ${x} XP" onclick="document.querySelector('#bar8').textContent=this.title"><i style="height:${Math.max(3, (x * 100) / high)}%"></i></button>`).join("")}</div><small id="bar8">${date8(times[0])} – ${date8(stamp())} · Günlük XP için çubuğa dokun.</small>
 <div class="scores8">${[
   "Okuma",
   "Dinleme",
   "Yazma",
   "Konuşma",
   "Kelime",
   "Gramer",
 ]
   .map((k) => {
     const [a, b] = skills[k] || [0, 0];
     return `<div><div class="row"><b>${k}</b><small>${b ? "%" + Math.round((a / b) * 100) + " · " + a + "/" + b : "Henüz veri yok"}</small></div><progress value="${a}" max="${b || 1}"></progress></div>`;
   })
   .join(
     "",
   )}</div><small>Konuşma, telaffuzda en az %90 kelime eşleşmesine ulaşan denemeleri gösterir. Süre ve beceri ölçümü V8 ile başlar.</small>
 <h3>Çalışma takvimi · Son 12 hafta</h3><div class="heat8">${Array.from(
   { length: 84 },
   (_, i) => {
     const x = db.days[day(i - 83)] || 0;
     return `<button title="${date8(stamp(i - 83))} · ${x} XP" aria-label="${date8(stamp(i - 83))} · ${x} XP" style="background:${x >= 100 ? "#36763e" : x >= 50 ? "#76b451" : x ? "#c0ed88" : "#89988725"}" onclick="document.querySelector('#heatInfo').textContent=this.title"></button>`;
   },
 ).join(
   "",
 )}</div><small id="heatInfo">Açık yeşil 1–49, orta 50–99, koyu 100+ XP</small>
 <b>Kariyer · ${db.path8}/36 adım</b><progress max="36" value="${db.path8}"></progress>
 <details><summary>En sık yapılan hatalar · İlk 50</summary>${bad.map(([k, n]) => `<div class="line row"><span>${esc(k.slice(1))}</span><b>${n}×</b></div>`).join("") || "<p>Henüz hata kaydı yok.</p>"}</details>
 <button class="light" onclick="monthly8()">Bu ayın raporunu indir</button></section>`;
}
function monthly8() {
  const days = new Date().getDate();
  const box = document.createElement("div");
  box.innerHTML = stats8(days);
  const a = document.createElement("a");
  const text = [
    db.name +
      " · " +
      new Date().toLocaleDateString("tr-TR", {
        month: "long",
        year: "numeric",
      }),
    box.querySelector("b").textContent,
    ...Array.from(
      box.querySelectorAll(".scores8 .row"),
      (el) => el.firstChild.textContent + " " + el.lastChild.textContent,
    ),
    ...Array.from(box.querySelectorAll(".bars8 button"), (el) => el.title),
    "Kariyer · " + db.path8 + "/36 adım",
  ].join("\n");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff" + text], { type: "text/plain;charset=utf-8" }),
  );
  a.download = "FluentForge-rapor.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function focus8() {
  // Tam ekran API'si bulunmayan mobil tarayıcılarda odak görünümünü kullan.
  if (document.fullscreenElement) {
    await document.exitFullscreen();
    return;
  }
  if (
    !document.body.classList.contains("focus8") &&
    document.documentElement.requestFullscreen
  ) {
    try {
      await document.documentElement.requestFullscreen();
      document.body.classList.add("focus8");
      return;
    } catch {}
  }
  document.body.classList.toggle("focus8");
}
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) document.body.classList.remove("focus8");
});
function daily8() {
  const m = metrics8(),
    d = daily();
  const wrong = Object.keys(db.weakGrammar)
    .filter((k) => db.weakGrammar[k] > 0)
    .sort((a, b) => db.weakGrammar[b] - db.weakGrammar[a])[0];
  const g = wrong ?? grammar.findIndex((_, i) => !db.read.includes("g" + i));
  const next = audioLessons.findIndex(
    (a, i) => a.level === levels[l] && db.listening[i] !== 2,
  );
  const tasks = [
    ["10 kelime", d.words.length >= 10, "launchRound(0,adaptive8(10))"],
    ["10 tekrar", m.done.review || d.review >= 10, "dailyReview8()"],
    ["5 boşluk", m.done.gaps >= 5, "play(3)"],
    [
      "Dinleme",
      m.done.audio,
      next < 0 ? "listeningHub()" : "listenLesson(" + next + ")",
    ],
    ["Konuşma", m.done.talk, "start(0)"],
    ["Gramer", m.done.grammar, "grammarPage(" + Math.max(0, g) + ")"],
    [
      "Mini sınav",
      m.done.exam,
      "mini8('Günün sınavı',[...pack8(0,2),...pack8(1,2),...pack8(3,1)],'exam')",
    ],
  ];
  return `<div class="taskgrid">${tasks.map(([t, done, fn]) => `<button onclick="${fn}">${done ? "✓ " : ""}${t}</button>`).join("")}<button onclick="route()">Ders haritası</button></div>${wrong !== undefined ? "<p>Önerilen tekrar · " + esc(grammar[wrong][0]) + "</p>" : ""}`;
}
function dailyReview8() {
  const due = dueList()
    .slice(0, 10)
    .map((key) => {
      if (key.startsWith("s:")) {
        const a = lessons.flat().find((t) => t.id === key.slice(2));
        if (!a) return;
        return {
          key,
          prompt: a.stem.replace("_", "___"),
          right: a.options[0],
          options: shuffle(a.options),
          why: a.note,
          skill: "Gramer",
        };
      }
      const w = words.flat().find((t) => t[0] === key.slice(2));
      if (!w) return;
      return {
        key,
        prompt: w[0],
        right: w[1],
        skill: "Kelime",
        options: shuffle([
          w[1],
          ...shuffle(words[l])
            .filter((t) => t[1] !== w[1])
            .slice(0, 3)
            .map((t) => t[1]),
        ]),
      };
    })
    .filter(Boolean);
  const fill = pack8(0, 20)
    .filter((a) => !due.some((b) => b.key === a.key))
    .sort(
      (a, b) =>
        Number(db.known.includes(b.prompt)) -
        Number(db.known.includes(a.prompt)),
    );
  mini8("Günlük tekrar", [...due, ...fill].slice(0, 10), "review");
}
