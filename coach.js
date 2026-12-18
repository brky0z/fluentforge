// Günleri yerel takvime göre kaydet. Eski hesapların XP verilerini aynen kullan.
function metrics8(d = stamp()) {
  return (db.log8[d] ??= { seconds: 0, skills: {}, done: {} });
}
function record8(skill, ok, label, tag) {
  const today = metrics8(),
    s = (today.skills[skill] ??= [0, 0]);
  s[0] += Number(ok);
  s[1]++;
  if (tag) today.done[tag] = (today.done[tag] || 0) + 1;
  if (!ok && label) {
    const key = "!" + label.slice(0, 125);
    db.faults[key] = (db.faults[key] || 0) + 1;
    if (Object.keys(db.faults).length > 600)
      delete db.faults[
        Object.keys(db.faults).sort((a, b) => db.faults[a] - db.faults[b])[0]
      ];
  }
}
let lastAction8 = 0;
for (const event of ["pointerdown", "keydown", "input"])
  document.addEventListener(event, () => (lastAction8 = Date.now()), {
    passive: true,
  });
setInterval(() => {
  if (
    !ready ||
    document.hidden ||
    !$(".practice") ||
    Date.now() - lastAction8 > 45000
  )
    return;
  const m = metrics8();
  m.seconds += 5;
  if (m.seconds % 30 === 0) save();
}, 5000);
// Her tur türünün ayrı kontrol noktası vardır. DOM düğümleri, ses verisi ve kullanıcı mesajları saklanmaz.
function checkpoint(type, title, state) {
  db.resume8[type] = { title, l, state, at: Date.now() };
  save();
}
function forget8(type) {
  delete db.resume8[type];
  save();
}
function saveCore(q, offset = 0) {
  const index = q.index + offset;
  if (index >= q.list.length) {
    if (q.unit !== undefined && !q.recorded) {
      recordUnit(q.unit, q.score, q.list.length);
      q.recorded = true;
    }
    return forget8("core");
  }
  const {
    mode,
    list,
    score,
    wrong,
    scheduled,
    unit,
    review,
    choiceIndex,
    choiceList,
    flags,
  } = q;
  checkpoint("core", titles[mode], {
    mode,
    list,
    index,
    score,
    wrong: [...wrong],
    scheduled,
    unit,
    review,
    choiceIndex,
    choiceList,
    flags,
  });
}
function saveBonus(r) {
  if (r.mode === 7) return;
  if (r.index >= r.list.length) return forget8("bonus");
  checkpoint("bonus", r.title, {
    ...r,
    source: null,
    errors: [...r.errors],
    set: db.lexPage,
  });
}
function resume8(type) {
  const mark = db.resume8[type];
  if (!mark) return go(0);
  const s = JSON.parse(JSON.stringify(mark.state));
  stopAudio();
  l = db.l = mark.l;
  page = 2;
  header();
  if (type === "core") {
    quiz = s;
    return question();
  }
  if (type === "test") {
    exam = s;
    return testStep();
  }
  if (type === "bonus") {
    db.lexPage = s.set;
    roundExtra = {
      ...s,
      source: [verbs, phrases, grammar, technical][s.mode - 10] || words[l],
    };
    return s.mode === 6 ? pairsGame(roundExtra) : extraStep(roundExtra);
  }
  if (type === "listen") return listenLesson(s.id, s);
  if (type === "chat") return start(s.kind, s.unit, s);
  if (type === "study") return study(s.n, s.i, s.list);
  if (type === "puzzle") return puzzle8(s.mode, s);
  if (type === "memory") return memory8(s);
  if (type === "cross") return cross8(s);
  if (type === "mini" || type === "career") return run8(s);
}
function welcome8() {
  const pending = Object.entries(db.resume8)
    .filter(([k]) => /^[a-z]+$/.test(k))
    .sort((a, b) => b[1].at - a[1].at);
  return (
    `<section class="dash8"><button onclick="career8()"><small>KARİYER · ${db.path8}/36</small><b>${db.path8 === 36 ? "Yol tamamlandı" : levels[Math.floor(db.path8 / 6)] + " · " + pathNames[db.path8 % 6]}</b><progress max="36" value="${db.path8}"></progress></button><button onclick="personal8()"><small>İÇERİK PANELİ</small><b>Kendi derslerim</b><small>${db.my8.length} içerik · Ekle veya çalış</small></button></section>` +
    (pending.length
      ? `<section class="resume8"><h3>Kaldığın yerden devam et</h3><div class="bank">${pending.map(([k, v]) => `<button class="light" onclick="resume8('${k}')">${esc(v.title)} · ${levels[v.l]} →</button>`).join("")}</div></section>`
      : "")
  );
}
const pathNames = [
  "Kelime",
  "Dil bilgisi",
  "Okuma",
  "Dinleme",
  "Yazma",
  "Bölüm sınavı",
];
function career8() {
  openSection(
    "Kariyer modu",
    `<h3>${db.path8} / 36 adım · %${Math.round((db.path8 / 36) * 100)}</h3><progress max="36" value="${db.path8}"></progress><p>Her adımda %80 başarı gerekiyor. Bölüm sınavı beş beceriyi birlikte ölçer. Başarı oranı kariyer yolundaki ilerlemendir.</p>` +
      levels
        .map(
          (lv, k) =>
            `<details ${Math.min(5, Math.floor(db.path8 / 6)) === k ? "open" : ""}><summary>${lv} · ${Math.min(6, Math.max(0, db.path8 - 6 * k))} / 6</summary><div class="stack">${pathNames
              .map((t, j) => {
                const id = k * 6 + j,
                  active = db.resume8.career?.state.step === id;
                return `<button class="pathStep" ${id > db.path8 ? "disabled" : ""} onclick="${active ? "resume8('career')" : "path8(" + id + ")"}"><span>${id < db.path8 ? "✓" : j + 1}</span>${t}<small>${active ? "Devam et" : id > db.path8 ? "Kilitli" : db.best8[id] !== undefined ? "En iyi %" + db.best8[id] : "Başla"}</small></button>`;
              })
              .join("")}</div></details>`,
        )
        .join(""),
  );
}
function path8(step) {
  if (step > db.path8) return;
  l = db.l = Math.floor(step / 6);
  const kind = step % 6;
  const cards =
    kind === 5
      ? shuffle([0, 1, 2, 3, 4].flatMap((k) => pack8(k, 2)))
      : pack8(kind, 5);
  run8({
    title: levels[l] + " · " + pathNames[kind],
    step,
    cards,
    index: 0,
    score: 0,
    miss: [],
  });
}
function pack8(k, n) {
  const related = stories.filter((a) => a[0] === levels[l]),
    audio = audioLessons.filter((a) => a.level === levels[l]);
  if (k === 0)
    return adaptive8(n).map(([e, t]) => ({
      prompt: e,
      right: t,
      options: shuffle([
        t,
        ...shuffle(words[l].map((w) => w[1]).filter((x) => x !== t)).slice(
          0,
          3,
        ),
      ]),
      key: "w:" + e,
      skill: "Kelime",
    }));
  if (k === 1)
    return shuffle(lessons[l])
      .slice(0, n)
      .map((a) => ({
        prompt: a.stem.replace("_", "___"),
        right: a.options[0],
        options: shuffle(a.options),
        why: a.note,
        key: "s:" + a.id,
        skill: "Gramer",
      }));
  if (k === 2)
    return shuffle(related)
      .slice(0, n)
      .map((a) => ({
        prompt: a[2] + " " + a[4],
        right: a[5],
        options: shuffle(a.slice(5)),
        why: a[3],
        skill: "Okuma",
      }));
  if (k === 3)
    return shuffle(audio)
      .slice(0, n)
      .map((a) => {
        const [prompt, right, b, c, j] = shuffle(a.questions)[0];
        return {
          prompt,
          right,
          options: shuffle([right, b, c]),
          sound: a.lines[j - 1][0],
          why: a.lines[j - 1].join(" · "),
          skill: "Dinleme",
        };
      });
  return shuffle(lessons[l])
    .slice(0, n)
    .map((a) => ({
      prompt: a.tr,
      right: a.full,
      why: a.note,
      skill: "Yazma",
      hint: a.full
        .split(" ")
        .map((w) => w[0] + "…")
        .join(" "),
    }));
}
// Son zayıf kelimeleri ve zamanı gelen kartları öne al. İyi sonuçta yeni sözcük payı artar.
function adaptive8(n) {
  const bad = db.stats[l + "-0"],
    fraction = bad && bad.right / bad.total >= 0.8 ? 0.25 : 0.6;
  const weight = ([e]) =>
    (db.miss.includes(e) ? 20 : 0) +
    (db.cards["w:" + e]?.due <= stamp() ? 10 : 0) +
    Math.min(6, db.faults["!" + e] || 0);
  const pool = shuffle(words[l]),
    focus = pool
      .filter((w) => weight(w) > 0)
      .sort((a, b) => weight(b) - weight(a))
      .slice(0, Math.ceil(n * fraction));
  return [
    ...focus,
    ...pool
      .filter((w) => !focus.includes(w))
      .sort(
        (a, b) =>
          Number(db.known.includes(a[0])) - Number(db.known.includes(b[0])),
      ),
  ].slice(0, n);
}
function mini8(title, cards, tag = "") {
  if (cards.length) run8({ title, cards, tag, index: 0, score: 0, miss: [] });
}
function run8(r) {
  stopAudio();
  page = r.step === undefined ? 2 : 4;
  header();
  const key = r.step === undefined ? "mini" : "career",
    item = r.cards[r.index];
  if (!item) {
    const percent = Math.round((100 * r.score) / r.cards.length);
    if (key === "career") {
      db.best8[r.step] = Math.max(percent, db.best8[r.step] || 0);
      if (percent >= 80 && r.step === db.path8) db.path8++;
    }
    if (r.tag) metrics8().done[r.tag] = 1;
    db.rounds++;
    rememberExam(r.title, r.score, r.cards.length);
    forget8(key);
    frame(
      esc(r.title),
      `<div class="stack"><h1>${r.score} / ${r.cards.length} · %${percent}</h1>${key === "career" ? "<b>" + (percent >= 80 ? "Adımı geçtin." : "Geçmek için %80 gerekiyor.") + "</b>" : ""}${r.miss.map((i) => '<div class="line">' + esc(r.cards[i].prompt) + " → <b>" + esc(r.cards[i].right) + "</b></div>").join("")}<div id="fix8"></div><button class="dark" onclick="${key === "career" ? "career8()" : "go(0)"}">${key === "career" ? "Kariyere dön" : "Ana sayfa"}</button></div>`,
    );
    if (r.miss.length) {
      $("#fix8").innerHTML =
        '<button class="light">Hataları tekrar çöz</button>';
      $("#fix8 button").onclick = () =>
        mini8(
          "Hata tekrarı",
          r.miss.map((i) => r.cards[i]),
        );
    }
    return;
  }
  checkpoint(key, r.title, r);
  frame(
    esc(r.title),
    `<div class="stack"><small>${esc(item.skill)} · ${r.index + 1} / ${r.cards.length}</small><progress value="${r.index}" max="${r.cards.length}"></progress>${item.sound ? '<button class="dark" id="sound8">Dinle</button>' : ""}${item.image ? draw8(item.image) : ""}<h3>${esc(item.prompt)}</h3>${item.options ? item.options.map((x) => '<button class="light answer8">' + esc(x) + "</button>").join("") : '<form class="stack" id="write8"><input id="value8" required placeholder="İngilizce yaz" autocomplete="off" spellcheck="false" autocapitalize="off"><button class="dark">Kontrol et</button></form>' + (item.hint ? "<details><summary>İlk harfler</summary>" + esc(item.hint) + "</details>" : "") + '<button class="muted" id="pass8">Cevabı göster</button>'}<div id="result8" role="status"></div></div>`,
  );
  if (item.sound) $("#sound8").onclick = () => say(item.sound);
  let locked = false;
  function submit(v) {
    if (locked) return;
    locked = true;
    const ok = item.options
      ? v === item.right
      : standard8(v) === standard8(item.right);
    if (item.key) logAnswer(item.key, ok, item.key.startsWith("w:") ? 0 : 3);
    else record8(item.skill, ok, item.prompt + " → " + item.right);
    if (item.key?.startsWith("w:")) {
      const e = item.key.slice(2);
      if (ok) {
        db.miss = db.miss.filter((x) => x !== e);
        if (!db.known.includes(e)) db.known.push(e);
      } else if (!db.miss.includes(e)) db.miss.push(e);
    }
    if (ok) r.score++;
    else r.miss.push(r.index);
    r.index++;
    document
      .querySelectorAll(".answer8,#write8 button,#value8,#pass8")
      .forEach((b) => {
        b.disabled = true;
        if (b.textContent === item.right) b.classList.add("ok");
        else if (b.textContent === v) b.classList.add("bad");
      });
    // Kayıt cevapla birlikte sonraki soruya geçer. Yenileme çift XP oluşturmaz.
    if (ok) earn(5);
    else save();
    $("#result8").innerHTML =
      `<div class="stack"><b>${ok ? "Doğru! +5 XP" : "Cevap · " + esc(item.right)}</b><p>${esc(item.why || "")}</p><button id="continue8" class="dark">${r.index === r.cards.length ? "Sonucu gör" : "Devam et"}</button></div>`;
    $("#continue8").onclick = () => run8(r);
    $("#continue8").focus();
  }
  document
    .querySelectorAll(".answer8")
    .forEach((b) => (b.onclick = () => submit(b.textContent)));
  if (!item.options) {
    $("#write8").onsubmit = (e) => {
      e.preventDefault();
      submit($("#value8").value);
    };
    $("#pass8").onclick = () => submit("");
  }
}
function standard8(v) {
  return v
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
