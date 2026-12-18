const $ = (q) => document.querySelector(q),
  main = $("main"),
  modal = $("dialog");
const icons = {
  book: "M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21",
  home: "M3 10L12 3 21 10V21H15V14H9V21H3Z",
  chat: "M4 18Q-2 3 12 3Q22 3 22 12Q22 22 9 20L3 22ZM8 11h.1m4 0h.1m4 0h.1",
  game: "M7 6H17Q21 6 22 17Q22 22 16 16H8Q2 22 2 17Q3 6 7 6ZM6 11h5M8.5 8.5v5M16 12h.1M18 10h.1",
  chart: "M4 20V12H7V20ZM11 20V4H14V20ZM18 20V8H21V20Z",
  mic: "M9 5a3 3 0 0 1 6 0v7a3 3 0 1 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6",
  fire: "M11 2Q20 8 20 14a8 8 0 0 1-16 0Q4 10 8 8L9 12Q13 8 11 2Z",
  xp: "M14 2L3 14H10L9 22L21 9H14Z",
  down: "M6 9L12 15 18 9",
  sound: "M3 9H7L13 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19",
  close: "M5 5L19 19M5 19L19 5",
  target:
    "M22 12A10 10 0 1 1 12 2M17 12A5 5 0 1 1 12 7M12 12L21 3M21 3V7M21 3H17",
  clock: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 6V12L16 15",
};
function icon(k, c = "none") {
  return `<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="${c}" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
}
const art = [
  '<g transform="rotate(-15 56 60)"><rect x="14" y="16" width="68" height="85" rx="10" fill="#9875ef"/><path d="M31 34H65M31 44H59"/></g><g transform="rotate(12 78 70)"><rect x="44" y="29" width="68" height="84" rx="10"/><path d="M60 87L78 49 96 87M66 75H90" stroke-width="7"/></g>',
  '<g transform="rotate(-12 64 60)"><path fill="#ff9659" d="M18 78V56C18 -8 114 -8 114 56V78H101V56C101 8 31 8 31 56V78Z"/><rect x="11" y="59" width="29" height="47" rx="12"/><rect x="91" y="59" width="29" height="47" rx="12"/><path d="M27 60V104M105 60V104M52 78V66M65 89V55M78 78V66" stroke-width="5"/></g>',
  '<g transform="rotate(10 65 65)"><path fill="#6ab6ff" d="M19 22H57Q45 -1 69 1Q89 2 79 22H109V56Q133 45 129 67Q127 84 109 76V108H73Q83 86 62 86Q44 86 54 108H19V75Q-3 82 2 64Q4 48 19 54Z"/><path d="M43 51V60M79 51V60M50 69Q61 81 72 69" stroke-width="5"/></g>',
];
const titles = ["Kelime Avı", "Dinle ve Bul", "Harf Bulmaca"],
  desc = ["Türkçesini seç", "Duyduğunu eşleştir", "Harfleri sırala"];
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const fresh = () => ({
  l: 0,
  name: "Dostum",
  days: {},
  miss: [],
  known: [],
  talk: 0,
  goal: 50,
  rounds: 0,
});
const db = fresh();
let l = db.l,
  page = 0;
function save() {
  persist();
}
function day(offset = 0) {
  let d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toDateString();
}
function streak() {
  let n = 0,
    i = db.days[day()] ? 0 : 1;
  while (db.days[day(-i++)]) n++;
  return n;
}
function earn(n) {
  db.days[day()] = (db.days[day()] || 0) + n;
  markBadges();
  save();
  header();
}
function header() {
  $("nav").innerHTML = ["Ana Sayfa", "Konuşma", "Oyunlar", "İlerleme", "Öğren"]
    .map(
      (t, i) =>
        `<button class="${page === i ? "on" : ""}" onclick="go(${i})">${icon(["home", "chat", "game", "chart", "book"][i])}${t}</button>`,
    )
    .join("");
  $("#stats").innerHTML =
    `<span title="Günlük seri">${icon("fire", "#ff9036")}${streak()}</span><span>${icon("xp", "#ffd94e")}${Object.values(db.days).reduce((a, b) => a + b, 0)} XP</span><button class="avatar" aria-label="Profil" onclick="profile()">${esc(db.name[0].toLocaleUpperCase("tr"))}</button>`;
}
function popup(title, body) {
  modal.innerHTML = `<div class="row"><h2>${title}</h2><button aria-label="Kapat" onclick="modal.close()">${icon("close")}</button></div><div class="stack">${body}</div>`;
  modal.showModal();
}
function profile() {
  popup(
    "Profil",
    `<label>Adın<input id="person" maxlength="18"></label><label>Günlük hedef <select id="target">${[25, 50, 100, 150].map((n) => `<option ${db.goal === n ? "selected" : ""} value="${n}">${n} XP</option>`).join("")}</select></label><button class="light" onclick="modal.close();audioSettings()">Ses ayarları</button>${profileExtras()}<button class="dark" onclick="db.name=$('#person').value.trim()||db.name;db.goal=+$('#target').value;save();modal.close();go(page)">Kaydet</button>`,
  );
  $("#person").value = db.name;
}
function choose() {
  popup(
    "Seviyeni seç",
    levels
      .map(
        (x, i) =>
          `<button class="light ${i === l ? "ok" : ""}" onclick="db.l=l=${i};save();modal.close();go(page)">${x} · ${["Başlangıç", "Temel", "Orta", "Orta üstü", "İleri", "Ustalık"][i]}</button>`,
      )
      .join(""),
  );
}
function goal() {
  let xp = db.days[day()] || 0,
    start = (new Date().getDay() + 6) % 7;
  return `<section class="panel goal"><div class="row"><h2>Günlük hedef</h2><button aria-label="Hedefi değiştir" onclick="profile()">${icon("target")}</button></div>
<div><strong>${xp}</strong> <b class="muted">/ ${db.goal} XP</b><progress max="${db.goal}" value="${xp}"></progress></div>
<div class="row week">${["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map((w, i) => `<small>${w}<i class="${i === start ? "today" : ""} ${db.days[day(i - start)] ? "done" : ""}">${db.days[day(i - start)] ? "✓" : "·"}</i></small>`).join("")}</div>
<div class="line row"><b class="row">${icon("fire", "#ff9343")}${streak()} günlük seri</b><small>${xp >= db.goal ? "Hedef tamamlandı" : db.goal - xp + " XP kaldı"}</small></div></section>`;
}
function games() {
  return `<div class="games">${[3, 0, 1, 2, 4, 5]
    .map((i) => [titles[i], i])
    .map(
      ([t, i]) =>
        `<button class="game" onclick="play(${i})"><span class="tag">${icon("clock")} 5 soru</span><h3>${t}</h3><small>${desc[i]}</small><svg class="art" viewBox="-6 -6 145 135" stroke="#191b18" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#fffef5">${art[i]}<path d="M109 5v15M101 12h16M6 99v14M0 106h12" stroke-width="3"/></svg></button>`,
    )
    .join("")}</div>`;
}
function hero() {
  return `<section class="hero"><img src="cup.svg" alt=""><div><span class="tag">${icon("chat")} Günün konuşması</span><h2>${scenarios[l][0]}</h2><p>${scenarios[l][1]}</p><button class="dark" onclick="start(0)">${icon("mic")}Konuşmaya başla</button></div></section>`;
}
function review() {
  return `<div class="panel stack"><h2>Tekrar listem · ${db.miss.length + lessons[l].filter((x) => db.gaps.includes(x.id)).length}</h2>${gapReview()}${db.miss.length ? '<button class="dark" onclick="play(0,true)">Yanlışlarımı çalış</button>' : "<p>Yanlış yaptığın kelimeleri ve bu seviyedeki cümleleri burada çalışabilirsin.</p>"}</div>`;
}
function go(i) {
  if (!ready) return;
  stopAudio();
  page = i;
  header();
  window.scrollTo(0, 0);
  main.innerHTML =
    `<div class="row welcome"><div><h1>${["Merhaba, " + esc(db.name) + "!", "Konuşma pratiği", "Pratik oyunları", "İlerlemen", "Öğren"][i]}</h1><p>${["Bugün ne çalışmak istersin?", "Bir senaryo seç. Yazarak veya sesinle yanıtla.", "Her doğru cevap 5 XP kazandırır.", "Tüm seviyelerdeki çalışmaların.", "Bir konu seç, örnekleri dinle ve kendini dene."][i]}</p></div><button aria-label="Seviye seç, ${levels[l]}" class="level" onclick="choose()"><b>${levels[l]}</b>${["Başlangıç", "Temel", "Orta", "Orta üstü", "İleri", "Ustalık"][l]}${icon("down")}</button></div>` +
    [
      `${entry9()}<div class="grid">${hero()}${goal()}</div>${welcome8()}${plan()}<button class="listenEntry" onclick="listeningHub()">${icon("sound")} Dinleme atölyesi · ${levels[l]} <span>Başla →</span></button><div class="row"><h2>Hızlı pratik</h2><button class="muted" onclick="go(2)">Tüm oyunlar</button></div>${games()}`,
      `<div class="grid">${hero()}<section class="panel stack"><span>İkinci senaryo</span><h2>${extra[l][0]}</h2><button class="light" onclick="start(1)">Pratiğe başla</button><button class="dark" onclick="start(2)">Konu pratiği</button></section></div>${studio()}`,
      '<div class="bank"><button class="dark" onclick="route()">Ders haritası</button><button class="light" onclick="placement()">Seviyemi ölç</button></div>' +
        games() +
        arcade8() +
        bonusMenu() +
        review(),
      `<div class="grid"><div class="panel stack"><h2>Toplam çalışma</h2>${[
        [db.known.length, "doğru bildiğin farklı kelime"],
        [db.rounds, "tamamlanan oyun"],
        [db.talk, "tamamlanan diyalog"],
        [Object.keys(db.days).length, "aktif gün"],
      ]
        .map(([n, t]) => `<div class="line row">${t}<b>${n}</b></div>`)
        .join("")}</div>${goal()}</div>` +
        stats8() +
        progressPanel() +
        review(),
      academy(),
    ][i];
}
let rec,
  muted = false,
  session = 0;
function stopAudio() {
  window.speechSynthesis?.cancel?.();
  if (typeof sprintTimer8 !== "undefined" && sprintTimer8)
    clearInterval(sprintTimer8);
  if (typeof stopLesson === "function") stopLesson();
  if (typeof cancelBonus === "function") cancelBonus();

  handsOff();
  lastSpeech = 0;
  session++;
  rec?.abort();
  rec = null;
  cancelPlayback();
}
function audioNotice(retry) {
  const host = modal.open ? modal : $(".practice");
  if (!host || host.querySelector(".audioNotice")) return;
  const notice = document.createElement("small");
  notice.className = "audioNotice";
  notice.role = "status";
  notice.textContent = retry
    ? "Ses başlatılamadı. Medya sesini kontrol edip tekrar dene."
    : "İngilizce ses bulunamadı. Cihazının ses ayarlarını kontrol et.";
  if (retry) {
    const button = document.createElement("button");
    button.textContent = "Kaydı oynat";
    button.onclick = retry;
    notice.append(button);
  }
  if (!modal.open) {
    const b = document.createElement("button");
    b.textContent = "Ses ayarları";
    b.onclick = audioSettings;
    notice.append(b);
  }
  host.append(notice);
}
// Ses değişimi eski turun mikrofonunu veya bitiş olayını tetiklememeli.
let playback = null;
function cancelPlayback() {
  const prev = playback;
  playback = null;
  if (prev?.timer) clearTimeout(prev.timer);
  if (prev?.player) prev.player.pause();
  if (prev?.utterance) window.speechSynthesis?.cancel();
}
function say(t, finished, forceClip = false) {
  cancelPlayback();
  const run = (playback = {});
  const clip =
    typeof listeningClips !== "undefined" && Object.hasOwn(listeningClips, t)
      ? listeningClips[t]
      : null;
  const synth = window.speechSynthesis;
  const rate = db.rate || [0.9, 0.93, 0.96, 0.98, 1, 1][l];
  function started() {
    if (playback !== run) return;
    if (run.timer) clearTimeout(run.timer);
    document.querySelectorAll(".audioNotice").forEach((n) => n.remove());
  }
  function end() {
    if (playback !== run) return;
    started();
    playback = null;
    finished?.();
  }
  function failed() {
    if (playback !== run) return;
    cancelPlayback();
    handsOff();
    audioNotice(clip ? () => say(t, finished, true) : null);
  }
  function playFile() {
    if (playback !== run) return;
    if (!clip || typeof Audio === "undefined") return failed();
    try {
      const player = (run.player = new Audio("data:audio/mpeg;base64," + clip));
      player.playbackRate = rate;
      player.onplaying = started;
      player.onended = end;
      player.onerror = failed;
      run.timer = setTimeout(failed, 5000);
      player.play()?.catch(failed);
    } catch {
      failed();
    }
  }
  // Kullanıcı dokunuşu sırasında başlat. İlk açılışta ses listesi henüz boş olabilir.
  if (
    forceClip ||
    !synth ||
    typeof SpeechSynthesisUtterance === "undefined" ||
    (clip && (!db.voice || !englishVoices().length))
  )
    return playFile();
  function fallback() {
    if (playback !== run || run.player) return;
    if (run.timer) clearTimeout(run.timer);
    const old = run.utterance;
    if (old) {
      old.onstart = old.onend = old.onerror = null;
      run.utterance = null;
      synth.cancel();
    }
    playFile();
  }
  try {
    const u = (run.utterance = new SpeechSynthesisUtterance(t));
    const voice = currentVoice();
    if (voice) u.voice = voice;
    u.lang = voice?.lang || "en-US";
    u.rate = rate;
    u.onstart = started;
    u.onerror = fallback;
    u.onend = end;
    run.timer = setTimeout(fallback, 3000);
    if (synth.paused) synth.resume();
    synth.speak(u);
  } catch {
    fallback();
  }
}
function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function frame(title, body) {
  window.scrollTo(0, 0);
  main.innerHTML = `<section class="practice panel"><div class="row"><span class="badge">${levels[l]}</span><h2>${title}</h2><button class="zoom8" aria-label="Tam ekran" title="Tam ekran" onclick="focus8()">⛶</button><button aria-label="Çık" onclick="if(document.body.classList.contains('focus8'))focus8();go(page)">${icon("close")}</button></div>${body}</section>`;
}
let quiz;
function play(mode, review = false) {
  stopAudio();
  page = 2;
  header();
  if (mode >= 3) return beginLesson(mode, review);
  let pool = review
    ? words.flat().filter(([en]) => db.miss.includes(en))
    : words[l];
  quiz = {
    mode,
    list: review ? shuffle(pool).slice(0, 5) : adaptive8(5),
    index: 0,
    score: 0,
    wrong: [],
    review,
  };
  question();
}
function question() {
  if (quiz.mode >= 3) return lessonStep();
  let q = quiz,
    [en, tr] = q.list[q.index],
    m = q.mode;
  q.lock = false;
  // Başarı oturduğunda beş, desteğe ihtiyaç olduğunda üç seçenek sun.
  const stat = db.stats[l + "-" + m],
    count =
      !stat || stat.total < 5
        ? 4
        : stat.right / stat.total >= 0.85
          ? 5
          : stat.right / stat.total < 0.55
            ? 3
            : 4;
  let choices = shuffle([
    tr,
    ...shuffle(
      words
        .find((group) => group.some((w) => w[0] === en))
        .map((w) => w[1])
        .filter((t) => t !== tr),
    ).slice(0, count - 1),
  ]);
  if (q.choiceIndex === q.index) choices = q.choiceList;
  else {
    q.choiceIndex = q.index;
    q.choiceList = choices;
  }
  saveCore(q);
  let letters = shuffle(en);
  if (letters.join("") === en) letters.reverse();
  frame(
    q.review ? "Yanlışlarım" : titles[m],
    `<div class="center stack"><progress value="${q.index + 1}" max="${q.list.length}"></progress><small>Soru ${q.index + 1} / ${q.list.length} · ${desc[m]}</small>
${
  m === 2
    ? `<h2>${tr}</h2><h2 id="answer">…</h2><div class="row wraptext" style="justify-content:center">${letters.map((c) => `<button class="light tile" onclick="tile(this)">${c}</button>`).join("")}</div><button id="undo" onclick="undo()">Geri al</button>`
    : `<h1><button aria-label="Dinle ${m ? "" : en}" class="${m ? "dark" : ""}" onclick="say('${en}')">${icon("sound")}${m ? "Tekrar dinle" : en}</button></h1>${choices.map((t) => `<button class="light choice" onclick="check(this.textContent)">${t}</button>`).join("")}`
}
<div id="feedback" role="status"></div></div>`,
  );
  q.tiles = [];
  if (m === 1) say(en);
}
function tile(btn) {
  if (quiz.lock) return;
  btn.disabled = true;
  quiz.tiles.push(btn);
  let s = quiz.tiles.map((b) => b.textContent).join("");
  $("#answer").textContent = s;
  if (s.length === quiz.list[quiz.index][0].length) check(s);
}
function undo() {
  if (quiz.lock || !quiz.tiles.length) return;
  quiz.tiles.pop().disabled = false;
  $("#answer").textContent =
    quiz.tiles.map((b) => b.textContent).join("") || "…";
}
function check(value) {
  let q = quiz;
  if (q.lock) return;
  q.lock = true;
  let [en, tr] = q.list[q.index],
    ok = value === (q.mode === 2 ? en : tr);
  document.querySelectorAll(".choice").forEach((b) => {
    b.disabled = true;
    if (b.textContent === tr) b.classList.add("ok");
    else if (b.textContent === value) b.classList.add("bad");
  });
  logAnswer("w:" + en, ok, q.mode);
  if (ok) {
    q.score++;
    db.miss = db.miss.filter((t) => t !== en);
    if (!db.known.includes(en)) db.known.push(en);
    earn(5);
  } else {
    q.wrong.push(en + " · " + tr);
    if (!db.miss.includes(en)) db.miss.push(en);
    save();
  }
  saveCore(q, 1);
  if (q.index + 1 === q.list.length) {
    db.rounds++;
    save();
  }
  $("#feedback").innerHTML =
    `<div class="stack"><div class="light ${ok ? "ok" : "bad"}">${ok ? "Doğru! +5 XP" : "Tekrar listene eklendi"}<p>${en} · ${tr}</p></div><button class="dark" onclick="next()">${q.index + 1 === q.list.length ? "Sonucu gör" : "Sıradaki soru"}</button></div>`;
}
function next() {
  cancelPlayback();
  if (!quiz.lock) return;
  quiz.lock = false;
  if (++quiz.index < quiz.list.length) return question();
  if (endRound(quiz)) return;
  frame(
    "Tur tamamlandı",
    `<div class="center stack"><h1>${quiz.score} / ${quiz.list.length} doğru</h1><b>+${quiz.score * 5} XP</b>${quiz.wrong.map((w) => "<p>" + w + "</p>").join("")}<button class="dark" onclick="play(${quiz.mode})">Yeni tur</button><button onclick="go(2)">Oyunlara dön</button></div>`,
  );
}
let chat;
// Wait for the virtual keyboard or a new message to finish changing the layout.
let pendingScroll;
function revealReply() {
  cancelAnimationFrame(pendingScroll);
  pendingScroll = requestAnimationFrame(() => {
    const end = $("#end");
    if (!end) return;
    const input = end.querySelector("input");
    const focus = input && document.activeElement === input;
    const view = window.visualViewport;
    const target = focus ? input.closest("form") : end;
    const rect = target.getBoundingClientRect();
    const dock = $("nav");
    const navHeight =
      getComputedStyle(dock).position === "fixed" ? dock.offsetHeight : 0;
    const bottom =
      (view?.height || innerHeight) + (view?.offsetTop || 0) - navHeight - 16;
    if (rect.bottom > bottom) window.scrollBy(0, rect.bottom - bottom);
  });
}
window.visualViewport?.addEventListener("resize", () => {
  if (document.activeElement.matches("#end input")) revealReply();
});
document.addEventListener("focusin", (event) => {
  if (event.target.matches("#end input")) revealReply();
});
function bubble(t, mine = false, tr = translateLine(t)) {
  let el = document.createElement("div");
  el.className = "bubble" + (mine ? " me" : "");
  el.textContent = t;
  if (!mine) {
    let b = document.createElement("button");
    b.innerHTML = icon("sound");
    b.ariaLabel = "Dinle";
    b.onclick = () => say(t);
    el.append(b);
    el.insertAdjacentHTML("beforeend", translation(tr));
    if (!muted)
      say(t, () => {
        if (chat?.auto && $("#end input") && !document.hidden && !rec) listen();
      });
  }
  $("#messages").append(el);
  if (!mine) chat.lastQuestion = t;
  revealReply();
}
function start(kind, unit = false, resumed = null) {
  stopAudio();
  page = 1;
  header();
  let [title, , turns, last] = [
    scenarios[l],
    extra[l],
    ["Konu pratiği"],
    ...simulations,
  ][kind];
  chat = { unit, turns, last, n: 0, kind, lastQuestion: "" };
  frame(
    title,
    `<div class="stack"><div class="row wraptext"><small id="count">${turns ? "Senaryolu pratik · 1 / " + turns.length : "Finn · Kurallı sohbet"}</small><button class="audio" onclick="audioSettings()">${icon("sound")} Ses ayarı</button><button class="audio" id="toggle" onclick="toggleVoice()">Ses ${muted ? "kapalı" : "açık"}</button></div><div class="stack" id="messages"></div><div id="tip" role="status"></div></div>
<div id="end"><div class="row wraptext"><button class="audio" id="hands" onclick="toggleHands()">Eller serbest</button><small>Açıldığında duyulan yanıt konuşmaya otomatik eklenir.</small></div><form class="row" onsubmit="send(event)"><button class="light" id="mic" type="button" aria-label="Mikrofon" onclick="listen()">${icon("mic")}</button><input required maxlength="600" aria-label="İngilizce cevap" enterkeyhint="send" lang="en" placeholder="İngilizce cevapla…" autocomplete="off"><button class="dark send" aria-label="Gönder"><span>Gönder</span><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 3L22 12 3 21 6 12Z M6 12H22"/></svg></button></form><div class="row" style="margin-top:14px">${turns ? '<button class="muted" onclick="hint()">Örnek cevap</button><button class="muted" onclick="advance(true)">Soruyu geç</button>' : "<small>Konuya göre hazır sorular sorarım. İş, aile, hobiler, seyahat veya yemek hakkında konuşabiliriz.</small>"}</div></div>`,
  );
  if (resumed) {
    chat.n = resumed.n;
    chat.skips = resumed.skips;
    $("#count").textContent =
      "Senaryolu pratik · " + (chat.n + 1) + " / " + turns.length;
  }
  if (turns)
    checkpoint("chat", title, {
      kind,
      unit,
      n: chat.n,
      skips: chat.skips || 0,
    });
  bubble(turns ? turns[chat.n][0] : openings[l]);
}
function toggleVoice() {
  if (chat.auto) toggleHands();
  muted = !muted;
  if (muted) cancelPlayback();
  $("#toggle").textContent = "Ses " + (muted ? "kapalı" : "açık");
}
function hint() {
  let a = chat.turns[chat.n][1];
  revealReply();
  $("#tip").innerHTML = "Örnek: " + esc(a) + translation(translateLine(a));
}
function listen() {
  if (rec) {
    rec.stop();
    return;
  }
  let Voice = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Voice) handsOff();
  if (!Voice)
    return ($("#tip").textContent =
      "Bu tarayıcıda mikrofonla yazma yok. Klavyenin dikte özelliğini kullanabilirsin.");
  cancelPlayback();
  let r = (rec = new Voice());
  r.lang = "en-US";
  let field = $("input"),
    mic = $("#mic"),
    tip = $("#tip");
  let heard = false;
  const currentChat = chat;
  r.onresult = (e) => {
    if (rec !== r || chat !== currentChat) return;
    heard = true;
    field.value = e.results[0][0].transcript;
    tip.textContent = "Metni kontrol edip gönder.";
  };
  r.onerror = () =>
    (tip.textContent =
      "Ses alınamadı. Mikrofon iznini kontrol et veya yazarak devam et.");
  r.onend = () => {
    if (rec !== r) return;
    rec = null;
    if (chat === currentChat && chat.auto) {
      if (heard && field.isConnected) field.form.requestSubmit();
      else handsOff();
    }
    mic.innerHTML = icon("mic");
  };
  try {
    r.start();
    mic.textContent = "Dur";
    tip.textContent = "Dinliyorum…";
  } catch {
    rec = null;

    handsOff();
    tip.textContent = "Mikrofon açılamadı.";
  }
}
function send(e) {
  e.preventDefault();
  let input = $("input"),
    v = input.value.trim(),
    c = chat;
  if (!v) return;
  rec?.abort();
  input.value = "";
  activeChat();
  bubble(v, true);
  let tip = $("#tip");
  tip.textContent = "";
  if (c.kind === 2) {
    bubble(localReply(v, c));
    return;
  }
  let pattern = c.turns[c.n][2],
    min = c.kind >= 3 ? 1 : [1, 2, 3, 5, 7, 8][l];
  if (
    pattern === "*"
      ? (v.match(/[a-z]+/gi) || []).length < min
      : !new RegExp("\\b(" + pattern + ")", "i").test(v)
  ) {
    handsOff();
    tip.textContent =
      (pattern === "*"
        ? "En az " + min + " İngilizce kelimeyle dene."
        : "Beklediğim ifadeyi duyamadım.") +
      " Örnek: " +
      c.turns[c.n][1];
    return;
  }
  advance(false);
}
function advance(skip) {
  let c = chat;
  rec?.abort();
  rec = null;
  if (skip) c.skips = (c.skips || 0) + 1;
  $("#tip").textContent = "";
  if (++c.n < c.turns.length) {
    $("#count").textContent =
      "Senaryolu pratik · " + (c.n + 1) + " / " + c.turns.length;
    checkpoint("chat", "Konuşma", {
      kind: c.kind,
      unit: c.unit,
      n: c.n,
      skips: c.skips || 0,
    });
    bubble(c.turns[c.n][0]);
    return;
  }
  let xp = (c.turns.length - (c.skips || 0)) * 5;

  handsOff();
  if (!c.skips) {
    db.talk++;
    metrics8().done.talk = 1;
  }
  forget8("chat");
  if (c.unit) recordUnit(2, c.turns.length - (c.skips || 0), c.turns.length);
  if (xp) earn(xp);
  $("#end").innerHTML =
    `<div class="stack"><b>Pratik bitti · +${xp} XP</b><small>Örnek cevaplarla karşılaştır. Senaryo modu dil bilgisi puanlamaz.</small>${c.turns.map((t) => "<div>" + esc(t[1]) + translation(translateLine(t[1])) + "</div>").join("")}${c.unit ? '<button class="dark" onclick="route()">Haritaya dön</button>' : '<button class="dark" onclick="go(1)">Konuşmalara dön</button>'}</div>`;
  bubble(c.skips ? "Let’s practise again soon!" : c.last);
}
// Match topics locally and advance through the prepared questions.
function localReply(v, c) {
  const name = v.match(
    /^(?:my name is|call me) ([a-zA-ZçğıöşüÇĞİÖŞÜ'-]{2,24})/i,
  );
  if (name) c.name = name[1];
  if (/what('s| is) your name/i.test(v))
    return "I'm Finn. What should I call you?";
  if (/how are you/i.test(v))
    return "I'm doing well, thanks! How was your day?";
  if (/^(bye|goodbye|see you)/i.test(v))
    return "See you soon! Keep practising.";
  if (/^(repeat|say that again|pardon)/i.test(v)) return c.lastQuestion;
  const match = topics.find((t) => t[0].test(v));
  if (match !== topics.at(-1) && match !== c.topic) {
    c.topic = match;
    c.n = 0;
  }
  let set = c.topic || topics.at(-1),
    band = 2 + Math.floor(l / 2);
  if (c.n >= set[band].length) {
    set = c.topic = topics[(topics.indexOf(set) + 1) % topics.length];
    c.n = 0;
  }
  let intro = name
    ? "Nice to meet you, " + c.name + "! "
    : c.n === 0
      ? "Let's talk about " + set[1] + ". "
      : "";
  for (const [pattern, fix] of [
    [/\bi am agree\b/i, "I agree"],
    [/\bi am go\b/i, "I go / I am going"],
    [/\bi has\b/i, "I have"],
    [/\bi want learn\b/i, "I want to learn"],
    [/\byesterday i go\b/i, "Yesterday I went"],
    [/\bi am from turkey\b/i, "I am from Turkey"],
  ]) {
    if (pattern.test(v) && !v.includes(fix))
      $("#tip").textContent = "Öneri: " + fix;
  }
  return intro + set[band][c.n++];
}
