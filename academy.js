const sections = [
  ["Gramer ve zamanlar", "12 zaman · toplam 80 konu", "grammarList()"],
  ["Sözlüğüm", "30.000 madde ve favorilerin", "dictionary()"],
  ["Düzensiz fiiller", verbs.length + " fiil · V1, V2, V3", "reference(0)"],
  ["Phrasal verbs", phrases.length + " fiil kalıbı", "reference(1)"],
  ["Dinleme atölyesi", "Sesli metinler ve anlama soruları", "listeningHub()"],
  ["Hikâyeler", "Seviyene göre oku ve dinle", "storyList()"],
  ["Yazılım İngilizcesi", "SQL, geliştirme ve destek", "reference(2)"],
];
function academy() {
  return (
    '<div class="bank"><button class="dark" onclick="personal8()">İçerik paneli</button><button class="light" onclick="career8()">Kariyer</button></div><div class="libraryGrid">' +
    sections
      .map(
        ([title, desc, fn], i) =>
          `<button class="libraryCard" onclick="${fn}"><span>${["Aa", "A–Z", "V3", "Up", "♫", "Ab", "&lt;/&gt;"][i]}</span><div><h3>${title}</h3><small>${desc}</small></div></button>`,
      )
      .join("") +
    '</div><div class="bank"><button class="dark" onclick="route()">Ders haritası</button><button class="light" onclick="placement()">Seviyemi ölç</button></div>'
  );
}
function openSection(title, body) {
  stopAudio();
  page = 4;
  header();
  frame(title, '<div class="stack">' + body + "</div>");
}
function grammarList() {
  openSection(
    "Gramer ve zamanlar",
    `<p>V1 yalın fiil, V2 geçmiş zaman, V3 ise fiilin üçüncü hâlidir.</p><button class="dark" onclick="bonus(12)">Karışık test</button>` +
      grammar
        .map(
          ([title, desc], i) =>
            `${i === 0 ? "<h3>Zamanlar</h3>" : i === 12 ? "<h3>Gramer</h3>" : ""}<button class="pathStep" onclick="grammarPage(${i})"><span>${db.read.includes("g" + i) ? "✓" : i + 1}</span><div>${title}<small>${esc(desc)}</small></div></button>`,
        )
        .join(""),
  );
}
function grammarPage(i) {
  const [title, desc, form, en, tr, stem, ...answers] = grammar[i];
  openSection(
    title,
    `<p>${desc}</p><div class="formula">${form}</div><button class="light" id="example">${icon("sound")}${en}</button>${translation(tr)}
 <h3>Kendini dene</h3><div class="prompt">${stem.replace("_", "_____")}</div><div class="bank">${shuffle(
   answers,
 )
   .map((a) => '<button class="light grammarChoice">' + a + "</button>")
   .join(
     "",
   )}</div><div id="mark" role="status"></div><button class="light" onclick="grammarList()">Konu listesi</button>`,
  );
  $("#example").onclick = () => say(en);
  singleCheck(
    "grammarChoice",
    answers[0],
    "g" + i,
    desc,
    i + 1 < grammar.length ? "grammarPage(" + (i + 1) + ")" : "grammarList()",
  );
}
function singleCheck(cls, right, key, why, nextStep) {
  let done = false;
  const choices = document.querySelectorAll("." + cls);
  choices.forEach(
    (btn) =>
      (btn.onclick = () => {
        if (done) return;
        done = true;
        let ok = btn.textContent === right,
          first = !db.read.includes(key);
        choices.forEach((b) => {
          b.disabled = true;
          if (b.textContent === right) b.classList.add("ok");
        });
        if (!ok) btn.classList.add("bad");
        const gram = key.startsWith("g"),
          idx = Number(key.slice(1));
        if (gram) {
          db.weakGrammar[idx] = Math.max(
            0,
            (db.weakGrammar[idx] || 0) + (ok ? -1 : 1),
          );
          if (ok) metrics8().done.grammar = 1;
        }
        record8(
          gram ? "Gramer" : "Okuma",
          ok,
          gram ? grammar[idx][0] : stories[idx][1],
        );
        save();
        if (ok && first) {
          db.read.push(key);
          earn(5);
        }
        $("#mark").innerHTML =
          `<div class="stack"><b>${ok ? (first ? "Doğru! +5 XP" : "Doğru!") : "Doğru cevap · " + esc(right)}</b><p>${esc(why)}</p><button class="dark" onclick="${nextStep}">Devam et</button></div>`;
        $("#mark").scrollIntoView({ block: "nearest" });
      }),
  );
}
function storyList() {
  openSection(
    "Okuma odası",
    '<label>Seviyeye göre süz<select id="storyFilter"><option value="">Tümü</option>' +
      levels.map((t) => "<option>" + t + "</option>").join("") +
      "</select></label>" +
      stories
        .map(
          ([level, title], i) =>
            `<button class="pathStep" data-story="${level}" onclick="readStory(${i})"><span>${level}</span><div>${title}<small>${db.read.includes("r" + i) ? "Tamamlandı" : level === levels[l] ? "Senin seviyen" : "Oku ve dinle"}</small></div></button>`,
        )
        .join(""),
  );
  $("#storyFilter").onchange = (e) =>
    document
      .querySelectorAll("[data-story]")
      .forEach(
        (b) =>
          (b.hidden = !!e.target.value && b.dataset.story !== e.target.value),
      );
}
function readStory(i) {
  const [level, title, en, tr, q, ...opts] = stories[i];
  openSection(
    title,
    `<button class="light" onclick="say(stories[${i}][2])">${icon("sound")} ${level} · Dinle</button><div class="prose" lang="en">${esc(en)}</div>${translation(tr)}<h3>${q}</h3>${shuffle(
      opts,
    )
      .map((o) => '<button class="light storyChoice">' + esc(o) + "</button>")
      .join(
        "",
      )}<div id="mark" role="status"></div><button class="light" onclick="storyList()">Tüm hikâyeler</button>`,
  );
  singleCheck("storyChoice", opts[0], "r" + i, tr, "storyList()");
}
function norm(t) {
  return t
    .toLowerCase()
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}
function reference(n) {
  const source = [verbs, phrases, technical][n];
  openSection(
    ["Düzensiz fiiller", "Phrasal verbs", "Yazılım İngilizcesi"][n],
    `<button class="dark" onclick="bonus(${[10, 11, 13][n]})">5 soruyla çalış</button>${n === 0 ? "<small>V1 → V2 → V3 · Read fiilinin geçmiş hâlleri “red” diye okunur.</small>" : ""}<input id="lookup" type="search" aria-label="Ara" placeholder="İngilizce veya Türkçe ara"><div id="results"></div>`,
  );
  function draw() {
    const term = norm($("#lookup").value);
    $("#results").innerHTML =
      source
        .map((r, i) =>
          norm(r.join(" ")).includes(term)
            ? `<div class="lexRow"><div><b>${esc(n ? r[0] : r.slice(0, 3).join(" · "))}</b><p>${esc(n ? r[1] : r[3])}</p>${n ? "<small>" + esc(r[2]) + "</small>" : ""}</div><button data-voice="${i}" aria-label="Dinle">${icon("sound")}</button></div>`
            : "",
        )
        .join("") || "<p>Sonuç bulunamadı.</p>";
    document.querySelectorAll("[data-voice]").forEach(
      (btn) =>
        (btn.onclick = () => {
          let r = source[btn.dataset.voice];
          say(
            n
              ? r[2] || r[0]
              : r[0] === "read"
                ? "I read books. Yesterday I read a book. I have read it."
                : r.slice(0, 3).join(". "),
          );
        }),
    );
  }
  $("#lookup").oninput = draw;
  draw();
}
let favoritesOnly = false;
function dictionary(favs = false) {
  favoritesOnly = favs;
  openSection(
    "Sözlüğüm",
    `<input type="search" id="lookup" aria-label="Sözlükte ara" placeholder="İngilizce veya Türkçe ara"><div class="bank"><button id="filterFav" class="light"></button><button class="light" onclick="bonus(15)" id="favQuiz">Favorilerimi çalış</button></div>
 <div class="row" id="setBar"><button class="light" aria-label="Önceki set" onclick="showSet(-1)">−</button><label>Set <input type="number" min="1" max="1500" id="setNo" value="${db.lexPage + 1}"> / 1500</label><button class="light" aria-label="Sonraki set" onclick="showSet(1)">+</button></div>
 <button class="dark" id="studySet" onclick="bonus(16)">Seti çalış</button><small id="found"></small><div id="results"></div><div class="bank" id="more"></div>
 <small>Kaynak · <a href="https://github.com/stkhat/langle" target="_blank" rel="noopener">Langle EN–TR</a> ve Vikisözlük katkıcıları. Seçilen maddeler kısaltıldı ve yeniden sıralandı. <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Anlamlar bağlama göre değişebilir.</small>`,
  );
  $("#lookup").oninput = () => renderLex();
  $("#filterFav").onclick = () => {
    favoritesOnly = !favoritesOnly;
    renderLex();
  };
  $("#setNo").onchange = () => showSet(0);
  renderLex();
}
function showSet(delta) {
  db.lexPage = Math.max(
    0,
    Math.min(1499, Math.floor(+$("#setNo").value || 1) - 1 + delta),
  );
  $("#setNo").value = db.lexPage + 1;
  save();
  renderLex();
}
function renderLex(offset = 0) {
  const favSet = new Set(db.favs);
  const term = norm($("#lookup").value),
    all = !term && !favoritesOnly;
  let hits = all
    ? lexicon.slice(db.lexPage * 20, db.lexPage * 20 + 20)
    : favoritesOnly
      ? lexicon.filter((w) => favSet.has(w[0]))
      : lexicon;
  if (term)
    hits = hits
      .filter(
        ([e, t]) => e.toLowerCase().includes(term) || norm(t).includes(term),
      )
      .sort((a, b) => lexRank(a, term) - lexRank(b, term));
  const batch = hits.slice(offset, offset + 30);
  $("#setBar").hidden = $("#studySet").hidden = !all;
  $("#studySet").textContent =
    "Set " +
    (db.lexPage + 1) +
    " · 20 kelimeyi çalış" +
    (db.sets[db.lexPage] ? " · %" + db.sets[db.lexPage] : "");
  $("#filterFav").textContent = favoritesOnly
    ? "Tüm kelimeler"
    : "Favoriler · " + db.favs.length;
  $("#favQuiz").disabled = !db.favs.length;
  $("#found").textContent = all
    ? "30.000 madde · " +
      Object.values(db.sets).filter((v) => v >= 80).length +
      " set tamamlandı"
    : hits.length + " sonuç";
  const renderOne = ([e, t]) =>
    `<div class="lexRow"><div><b>${e}</b><p>${esc(t)}</p></div><button aria-label="Dinle" onclick="say('${e}')">${icon("sound")}</button><button aria-label="Favori ${e}" aria-pressed="${db.favs.includes(e)}" class="star" onclick="toggleFav('${e}',${offset})">${db.favs.includes(e) ? "★" : "☆"}</button></div>`;
  $("#results").innerHTML =
    batch.map(renderOne).join("") || "<p>Burada gösterilecek kelime yok.</p>";
  $("#more").innerHTML =
    (offset
      ? '<button class="light" onclick="renderLex(' +
        (offset - 30) +
        ');window.scrollTo(0,0)">Önceki</button>'
      : "") +
    (hits.length > offset + 30
      ? '<button class="light" onclick="renderLex(' +
        (offset + 30) +
        ');window.scrollTo(0,0)">Sonraki</button>'
      : "");
}
function lexRank([e, t], term) {
  return e.toLowerCase() === term
    ? 0
    : norm(t)
          .split(/[,/]/)
          .some((w) => w.trim() === term)
      ? 1
      : e.toLowerCase().startsWith(term)
        ? 2
        : 3;
}
function toggleFav(e, offset) {
  if (db.favs.includes(e)) db.favs = db.favs.filter((t) => t !== e);
  else db.favs.push(e);
  save();
  renderLex(
    favoritesOnly && offset >= db.favs.length
      ? Math.max(0, offset - 30)
      : offset,
  );
}
function journal() {
  let dates = Array.from({ length: 7 }, (_, i) => day(i - 6)),
    data = dates.map((d) => db.days[d] || 0),
    max = Math.max(...data, 1);
  return `<h2>Son 7 gün · ${data.reduce((a, b) => a + b, 0)} XP</h2><div class="chart">${data.map((n, i) => `<div><b>${n}</b><div><i style="height:${(n * 100) / max}%"></i></div><small>${new Date(dates[i]).toLocaleDateString("tr-TR", { weekday: "short" })}</small></div>`).join("")}</div>
 <h3>Dinleme atölyesi</h3><button class="light" onclick="listeningHub()">Tam puan · ${Object.values(db.listening).filter((x) => x === 2).length} / 100 metin</button><h3>Sınav geçmişi</h3>${
   db.history.length
     ? db.history
         .slice(-6)
         .reverse()
         .map(
           (r) =>
             `<div class="row"><small>${new Date(r.date * 86400000).toLocaleDateString("tr-TR", { timeZone: "UTC" })} · ${esc(r.title)}</small><b>${r.score}/${r.total}</b></div><progress max="${r.total}" value="${r.score}"></progress>`,
         )
         .join("")
     : "<p>İlk sınavını bitirdiğinde sonucun burada görünecek.</p>"
 }
 <div class="row wraptext"><b>${db.favs.length} favori · ${db.read.length} okuma ve konu</b><button class="light" onclick="dictionary(true)">Favoriler</button></div><h3>Rozetler</h3>`;
}
function rememberExam(title, score, total) {
  db.history.push({ date: stamp(), title, score, total });
  db.history = db.history.slice(-60);
}
function reminder() {
  const value = localStorage.getItem("ff-alarm") || "19:00";
  popup(
    "Günlük hatırlatma",
    `<p>Bu cihazda site açıkken seçtiğin saatte hatırlatır. Sekme uyursa tekrar açtığında gösterilir.</p><input type="time" value="${value}" id="alarmTime" aria-label="Çalışma saati"><button class="dark" id="enableAlarm">Hatırlatmayı aç</button><button class="light" onclick="localStorage.removeItem('ff-alarm');modal.close()">Kapat</button>`,
  );
  $("#enableAlarm").onclick = async () => {
    if (!$("#alarmTime").value) return;
    localStorage.setItem("ff-alarm", $("#alarmTime").value);
    if ("Notification" in window && Notification.permission === "default")
      try {
        await Notification.requestPermission();
      } catch {}
    modal.close();
    checkAlarm();
  };
}
function checkAlarm() {
  const alarm = localStorage.getItem("ff-alarm");
  if (
    !alarm ||
    !ready ||
    modal.open ||
    localStorage.getItem("ff-notified") === String(stamp()) ||
    new Date().toTimeString().slice(0, 5) < alarm
  )
    return;
  const text = "Bugünün İngilizce pratiği seni bekliyor.";
  if (document.hidden) {
    if (!("Notification" in window) || Notification.permission !== "granted")
      return;
    try {
      new Notification("FluentForge", { body: text });
    } catch {
      return;
    }
  } else {
    if ($(".practice")) return;
    popup(
      "Pratik zamanı",
      text +
        '<button class="dark" onclick="modal.close();go(0)">Planımı aç</button>',
    );
  }
  localStorage.setItem("ff-notified", String(stamp()));
}
setInterval(checkAlarm, 30000);
document.addEventListener("visibilitychange", checkAlarm);
