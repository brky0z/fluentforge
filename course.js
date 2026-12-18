// All scheduling uses local calendar days, including across daylight-saving changes.
function stamp(offset = 0) {
  let d = new Date();
  return (
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() + offset) / 86400000
  );
}
// Eski sürümlerin kayıtlarına yeni alanları ekler, mevcut puanları korur.
function upgrade() {
  // V7 verilerine dokunmadan kişisel planı ve yarım kalan oturumları ekle.
  db.resume8 ??= {};
  db.my8 ??= [];
  db.path8 ??= 0;
  db.best8 ??= {};
  db.weakGrammar ??= {};
  db.faults ??= {};
  db.log8 ??= {};
  db.gaps ??= [];
  db.cards ??= {};
  db.units ??= {};
  db.stats ??= {};
  db.achievements ??= [];
  db.speech ??= {};
  db.passed ??= [];
  db.history ??= [];
  db.read ??= [];
  db.listening ??= {};
  db.favs ??= [];
  db.lexPage ??= 0;
  db.sets ??= {};
  db.bonusStats ??= {};
  if (!db.history.length && db.placement?.scores)
    db.history.push({
      date: db.placement.date,
      title: "Seviye · " + levels[db.placement.recommended],
      score: db.placement.scores.reduce((a, b) => a + b, 0),
      total: 18,
    });
  for (let w of db.miss) db.cards["w:" + w] ??= { stage: 0, due: stamp() };
  for (let id of db.gaps) db.cards["s:" + id] ??= { stage: 0, due: stamp() };
}
upgrade();
function daily() {
  if (db.daily?.date !== stamp())
    db.daily = { date: stamp(), words: [], sentences: 0, speech: 0, review: 0 };
  return db.daily;
}
const interval = [1, 3, 7, 14, 30];
// Doğru cevaplarda aralığı uzat, hata olursa kartı bugün tekrar göster.
function logAnswer(key, ok, mode) {
  const subject = key.startsWith("s:")
    ? lessons.flat().find((a) => "s:" + a.id === key)?.full
    : key.slice(2);
  record8(
    ["Kelime", "Dinleme", "Yazma", "Gramer", "Yazma", "Okuma"][mode],
    ok,
    subject,
    mode === 3 ? "gaps" : null,
  );
  let today = daily(),
    c = db.cards[key],
    prior = c?.stage ?? 0;
  if (ok && c && c.due <= stamp()) today.review++;
  if (!ok) db.cards[key] = { stage: 0, due: stamp() };
  else if (!c || c.due <= stamp()) {
    db.cards[key] = {
      stage: Math.min(prior + 1, 5),
      due: stamp(interval[Math.min(prior, 4)]),
    };
  }
  if (ok && key.startsWith("w:") && !today.words.includes(key))
    today.words.push(key);
  if (ok && key.startsWith("s:")) today.sentences++;
  const stat = (db.stats[l + "-" + mode] ??= { right: 0, total: 0 });
  stat.total++;
  if (ok) stat.right++;
}
function dueList() {
  return Object.entries(db.cards)
    .filter(([, c]) => c.due <= stamp())
    .sort((a, b) => a[1].due - b[1].due)
    .map(([k]) => k);
}
function duePractice() {
  const keys = dueList();
  if (!keys.length)
    return popup(
      "Tekrar zamanı",
      "Bugün bekleyen tekrarın yok. Yeni bir dersle devam edebilirsin.",
    );
  const word = keys[0].startsWith("w:");
  const items = word
    ? keys
        .map((k) => words.flat().find((w) => "w:" + w[0] === k))
        .filter(Boolean)
    : keys
        .map((k) => lessons.flat().find((w) => "s:" + w.id === k))
        .filter(Boolean);
  if (!items.length) return go(3);
  const group = (word ? words : lessons).findIndex((g) => g.includes(items[0]));
  l = db.l = group;
  save();
  launchRound(
    word ? 0 : 3,
    items
      .filter((i) => (word ? words : lessons)[group].includes(i))
      .slice(0, 5),
    { scheduled: true },
  );
}
function launchRound(mode, list, extra = {}) {
  stopAudio();
  page = 2;
  header();
  quiz = { mode, list, index: 0, score: 0, wrong: [], ...extra };
  question();
}
const units = [
  "Kelime temeli",
  "Cümle yapısı",
  "Günlük konuşma",
  "Bölüm sınavı",
];
function unitKey(n) {
  return levels[l] + "-" + n;
}
function stage() {
  return units.findIndex((_, i) => !db.units[unitKey(i)]?.pass);
}
function recordUnit(n, score, total) {
  let id = unitKey(n),
    best = Math.max(db.units[id]?.best || 0, Math.round((100 * score) / total));
  if (n === 3) rememberExam(levels[l] + " · Bölüm sınavı", score, total);
  db.units[id] = { best, pass: best >= 80 };
  save();
}
function startUnit(n) {
  if (n > 0 && !db.units[unitKey(n - 1)]?.pass) return;
  if (n === 2) return start(0, true);
  if (n === 0)
    return launchRound(0, shuffle(words[l]).slice(0, 10), { unit: n });
  launchRound(3, shuffle(lessons[l]).slice(0, n === 1 ? 5 : 10), { unit: n });
}
function route() {
  stopAudio();
  page = 2;
  header();
  frame(
    "Öğrenme haritası",
    `<div class="stack"><div class="row"><b>${levels[l]} · ${stage() < 0 ? 4 : stage()} / 4 adım</b><button class="light" onclick="choose()">Seviye seç</button></div>
 <p>Bir sonraki adım için en az %80 başarı gerekiyor. Konuşmada tüm soruları yanıtla.</p>
 ${units
   .map((title, n) => {
     const done = db.units[unitKey(n)],
       locked = n > 0 && !db.units[unitKey(n - 1)]?.pass;
     return `<button class="pathStep ${done?.pass ? "passed" : ""}" onclick="study(${n})" ${locked ? "disabled" : ""}><span>${done?.pass ? "✓" : n + 1}</span><div>${title}<small>${["10 kelime", "5 boşluk doldurma", scenarios[l][0], "10 karma dil bilgisi sorusu"][n]}</small></div><b>${locked ? "Kilitli" : done ? "%" + done.best : "Başla"}</b></button>`;
   })
   .join("")}
 ${stage() === -1 ? (l === 5 ? "<b>C2 yolunu tamamladın!</b>" : '<button class="dark" onclick="db.l=++l;save();route()">Yeni seviyeye geç · ' + levels[l + 1] + "</button>") : ""}
 <button class="light" onclick="placement()">Seviye tespit sınavı</button></div>`,
  );
}
function endRound(q) {
  if (q.unit === undefined && !q.scheduled) return false;
  const unit = q.unit !== undefined;
  if (unit && !q.recorded) recordUnit(q.unit, q.score, q.list.length);
  const passed = q.score / q.list.length >= 0.8;
  frame(
    unit ? (passed ? "Adımı geçtin" : "Biraz daha pratik") : "Tekrar bitti",
    `<div class="stack center"><h1>${q.score} / ${q.list.length}</h1><b>+${q.score * 5} XP</b>
 ${q.wrong.map((x) => "<p>" + esc(x) + "</p>").join("")}
 ${unit ? '<button class="dark" onclick="route()">Haritaya dön</button>' : dueList().length ? '<button class="dark" onclick="duePractice()">Sıradaki tekrar</button>' : ""}
 <button class="light" onclick="go(0)">Ana sayfa</button></div>`,
  );
  return true;
}
let exam;
function placement() {
  modal.close();
  stopAudio();
  page = 2;
  header();
  frame(
    "Seviye tespiti",
    '<div class="stack"><h2>18 soruyla başlangıç seviyeni bul</h2><p>A1’den C2’ye kadar her seviyede üç soru var. Yanıtları sınav sonunda göreceksin. Bu kısa test kelime ve dil bilgisi için tahmini bir başlangıç önerir. Konuşma becerini ölçmez.</p><button class="dark" onclick="beginExam()">Sınava başla</button></div>',
  );
}
function beginExam() {
  exam = {
    index: 0,
    scores: Array(6).fill(0),
    errors: [],
    list: lessons.flatMap((g, i) => {
      let [en, tr] = shuffle(words[i])[0];
      return [
        ...shuffle(g).slice(0, 2),
        {
          stem: "“" + en + "” ne demek?",
          options: [
            tr,
            ...shuffle(words[i].map((p) => p[1]).filter((x) => x !== tr)).slice(
              0,
              3,
            ),
          ],
          full: en + " · " + tr,
          note: "Kelime anlamı",
        },
      ];
    }),
  };
  testStep();
}
function testStep() {
  let item = exam.list[exam.index];
  if (item) checkpoint("test", "Seviye sınavı", exam);
  else forget8("test");
  if (!item) {
    let recommended = 0;
    for (let i = 0; i < 6; i++) {
      if (exam.scores[i] < 2) break;
      recommended = i;
    }
    const sum = exam.scores.reduce((a, b) => a + b, 0);
    db.placement = { date: stamp(), recommended, scores: exam.scores };
    rememberExam("Seviye · " + levels[recommended], sum, 18);
    save();
    frame(
      "Sınav sonucu",
      `<div class="stack center"><h1>${levels[recommended]} · ${sum}/18</h1><p>Her aşamada en az iki doğru verdiğin son kesintisiz seviyeyi öneriyoruz. Başlangıç düzeyi A1.</p><div class="bank">${exam.scores.map((s, i) => `<span class="badge ${s < 2 ? "bad" : ""}">${levels[i]} · ${s}/3</span>`).join("")}</div><button class="dark" onclick="l=db.l=${recommended};save();route()">${levels[recommended]} ile devam et</button><button class="light" onclick="go(0)">Seviyemi koru</button>${exam.errors.length ? "<h2>Tekrar bakman gerekenler</h2>" : ""}${exam.errors.map((r) => '<div class="line">' + esc(r.full) + "<p>" + esc(r.note) + "</p></div>").join("")}</div>`,
    );
    return;
  }
  const choices = shuffle(item.options);
  frame(
    "Seviye tespiti",
    `<div class="stack center"><progress max="18" value="${exam.index + 1}"></progress><small>${exam.index + 1} / 18 · ${levels[Math.floor(exam.index / 3)]}</small><div class="prompt">${esc(item.stem.replace("_", "_____"))}</div>${choices.map((c) => '<button class="light examChoice">' + esc(c) + "</button>").join("")}<button class="muted examChoice">Bilmiyorum</button></div>`,
  );
  document.querySelectorAll(".examChoice").forEach(
    (b, i) =>
      (b.onclick = () => {
        if (item !== exam.list[exam.index]) return;
        if (choices[i] === item.options[0])
          exam.scores[Math.floor(exam.index / 3)]++;
        else exam.errors.push(item);
        exam.index++;
        testStep();
      }),
  );
}
function weakest() {
  return titles
    .map((v, i) => ({ v, i, s: db.stats[l + "-" + i] }))
    .filter((x) => x.s?.total >= 3)
    .sort((a, b) => a.s.right / a.s.total - b.s.right / b.s.total)[0];
}
function tasks() {
  const d = daily(),
    due = dueList().length;
  return [
    ["Kelime", d.words.length, 10, "play(0)"],
    ["Cümle", d.sentences, 10, "play(3)"],
    ["Konuşma", Math.floor(d.speech / 60), 5, "go(1)"],
    ["Tekrar", d.review, d.review + due, "duePractice()"],
  ];
}
function plan() {
  const due = dueList().length,
    weak = weakest(),
    n = stage(),
    d = daily();
  let tip = due
    ? due + " kartın tekrar zamanı geldi"
    : weak && weak.s.right / weak.s.total < 0.8
      ? weak.v +
        " · %" +
        Math.round((100 * weak.s.right) / weak.s.total) +
        " doğruluk"
      : n < 0
        ? "Bölüm tamamlandı"
        : units[n];
  const action = due
    ? "duePractice()"
    : weak && weak.s.right / weak.s.total < 0.8
      ? "play(" + weak.i + ")"
      : "route()";
  return `<section class="plan panel"><div class="row wraptext"><div><h2>Bugünün planı</h2><p>${levels[l]} · ${tip}</p></div><div class="row wraptext"><button class="light" onclick="placement()">Seviyemi ölç</button><button class="dark" onclick="${action}">${action === "route()" ? "Ders haritası" : "Pratiğe başla"}</button></div></div>
 ${daily8()} </section>`;
}
function progressPanel() {
  const badges = [
    ["Kitap kurdu", db.read.filter((x) => x.startsWith("r")).length >= 3],
    ["Gramer ustası", db.read.filter((x) => x.startsWith("g")).length >= 80],
    ["İlk set", Object.values(db.sets).some((v) => v >= 80)],
    ["İlk tur", db.rounds >= 1],
    ["Sözcü", db.talk >= 1],
    ["Kelime ustası", db.known.length >= 50],
    ["İstikrarlı", streak() >= 7],
    [
      "Mezun",
      Object.keys(db.units).some((k) => k.endsWith("-3") && db.units[k].pass),
    ],
    ["Net konuşma", Object.values(db.speech).some((v) => v >= 90)],
    ["Günlük hedef", (db.days[day()] || 0) >= db.goal],
  ];
  const upcoming = Object.values(db.cards)
    .filter((x) => x.due > stamp())
    .sort((a, b) => a.due - b.due);
  return `<section class="panel stack">${journal()}<div class="bank">${badges.map(([b, w]) => `<span class="badge ${w || db.achievements.includes(b) ? "" : "locked"}">${w || db.achievements.includes(b) ? "✓ " : ""}${b}</span>`).join("")}</div><h2>${levels[l]} başarı oranları</h2>
 ${titles
   .map((name, i) => {
     const stat = db.stats[l + "-" + i];
     return `<button class="row line" onclick="play(${i})">${name}<small>${stat ? stat.right + "/" + stat.total + " · %" + Math.round((100 * stat.right) / stat.total) : "Başla"}</small></button>`;
   })
   .join("")}
 <p>${dueList().length} kart bugün hazır. ${upcoming.length ? "Sonraki tekrar " + (upcoming[0].due - stamp()) + " gün sonra." : ""}</p>
 <button class="light" onclick="route()">Öğrenme haritası</button></section>`;
}
function markBadges() {
  if (streak() >= 7 && !db.achievements.includes("İstikrarlı"))
    db.achievements.push("İstikrarlı");
  if (db.days[day()] >= db.goal && !db.achievements.includes("Günlük hedef"))
    db.achievements.push("Günlük hedef");
}
// Count only active time after a learner responds, never idle background time.
let lastSpeech = 0;
function activeChat() {
  lastSpeech = Date.now();
}
setInterval(() => {
  if (document.hidden || !$("#end input") || Date.now() - lastSpeech > 30000)
    return;
  daily().speech += 5;
  save();
}, 5000);

// Study the same material before testing it, without awarding points for viewing.
let studySet;
function study(n, i = 0, resumed) {
  if (n > 1) return startUnit(n);
  if (n === 1 && !db.units[unitKey(0)]?.pass) return;
  if (resumed) studySet = resumed;
  else if (!i) studySet = n ? shuffle(lessons[l]).slice(0, 5) : adaptive8(10);
  checkpoint("study", units[n], { n, i, list: studySet });
  const item = studySet[i],
    en = n ? item.full : item[0],
    tr = n ? item.tr : item[1];
  frame(
    units[n],
    `<div class="stack center"><small>Öğren · ${i + 1} / ${studySet.length}</small><progress value="${i + 1}" max="${studySet.length}"></progress><div class="prompt">${esc(en)}</div><button class="light" id="readCard">${icon("sound")} Dinle</button><h2>${esc(tr)}</h2>${n ? "<p>" + esc(item.note) + "</p>" : ""}
 <button class="dark" onclick="${i + 1 === studySet.length ? "studyQuiz(" + n + ")" : "study(" + n + "," + (i + 1) + ")"}">${i + 1 === studySet.length ? "Şimdi kendini dene" : "Sonraki kart"}</button><button class="light" onclick="studyQuiz(${n})">Doğrudan sorulara geç</button></div>`,
  );
  $("#readCard").onclick = () => say(en);
}
function studyQuiz(n) {
  forget8("study");
  launchRound(n === 0 ? 0 : 3, shuffle(studySet), { unit: n });
}
