function translation(tr) {
  return tr
    ? `<details class="translation"><summary>Türkçeyi <span>göster</span></summary><div lang="tr">${esc(tr)}</div></details>`
    : "";
}
function englishVoices() {
  const score = (v) =>
    (/natural|neural|premium|enhanced|online/i.test(v.name) ? 20 : 0) +
    (/Samantha|Ava|Google|Daniel|Aria|Jenny|Siri/i.test(v.name) ? 5 : 0) +
    (/en.US/i.test(v.lang) ? 2 : 0);
  return (window.speechSynthesis?.getVoices?.() || [])
    .filter((v) => /^en[-_]/i.test(v.lang))
    .sort((a, b) => score(b) - score(a));
}
function currentVoice() {
  let voices = englishVoices();
  return voices.find((v) => v.voiceURI === db.voice) || voices[0];
}
function audioSettings() {
  popup(
    "Konuşma sesi",
    `<label>İngilizce ses<select id="voices" onchange="db.voice=this.value;save()"></select></label>
<label>Konuşma hızı<select id="rate" onchange="db.rate=Number(this.value);save()">${[0, 0.75, 0.9, 1, 1.1, 1.25].map((speed) => `<option value="${speed}" ${(db.rate || 0) === speed ? "selected" : ""}>${speed ? speed + "×" : "Seviyeme göre"}</option>`).join("")}</select></label>
<small>Otomatik modda varsa paket içindeki ses kaydı çalar. Diğer metinlerde cihazın İngilizce sesi kullanılır. Kullanılabilir sesler tarayıcıya göre değişir.</small>
<button class="light" onclick="say('Hi, I’m Finn. What would you like to talk about today?')">${icon("sound")} Sesi dene</button><button class="dark" onclick="modal.close()">Tamam</button>`,
  );
  fillVoices();
}
function fillVoices() {
  let list = $("#voices");
  if (!list) return;
  let voices = englishVoices();
  list.replaceChildren(new Option("Otomatik · Kayıt veya cihaz sesi", ""));
  voices.forEach((v) =>
    list.add(new Option(v.name + " · " + v.lang, v.voiceURI)),
  );
  list.value = voices.some((v) => v.voiceURI === db.voice) ? db.voice : "";
}
window.speechSynthesis?.addEventListener?.("voiceschanged", fillVoices);
window.speechSynthesis?.getVoices?.();
titles.push("Boşluk Doldur", "Cümle Kur", "Doğru mu?");
desc.push("Eksik ifadeyi seç", "Kelimeleri sırala", "Çeviriyi kontrol et");
art.push(
  '<g transform="rotate(-9 60 60)"><rect x="14" y="17" width="95" height="96" rx="15"/><path d="M30 38H92M30 58H55M30 81H87"/><rect x="62" y="49" width="37" height="19" rx="5" stroke-dasharray="6 5" fill="#bafa68"/><path d="M61 104L74 83 112 45 125 58 87 96Z" fill="#bafa68"/><path d="M74 83L87 96"/></g>',
  '<g transform="rotate(8 65 65)"><rect x="14" y="18" width="83" height="31" rx="9"/><rect x="36" y="53" width="88" height="31" rx="9" fill="#ff98af"/><rect x="11" y="88" width="72" height="30" rx="9"/><path d="M31 33H77M57 68H105M30 103H61"/></g>',
  '<circle cx="80" cy="78" r="37" fill="#ff9c89"/><path d="M66 64L94 92M94 64L66 92" stroke-width="7"/><circle cx="46" cy="43" r="39" fill="#c0f65c"/><path d="M26 43L41 57 66 28" stroke-width="8"/>',
);
db.gaps ??= [];
function gapReview() {
  const n = lessons[l].filter((x) => db.gaps.includes(x.id)).length;
  return n
    ? `<button class="light" onclick="play(3,true)">${levels[l]} · ${n} cümleyi tekrar et</button>`
    : "";
}
function beginLesson(mode, review) {
  let pool = lessons[l].filter((x) => !review || db.gaps.includes(x.id));
  if (!pool.length) return go(2);
  quiz = {
    mode,
    review,
    list: shuffle(pool).slice(0, 5),
    index: 0,
    score: 0,
    wrong: [],
  };
  lessonStep();
}
function lessonStep() {
  let q = quiz,
    item = q.list[q.index],
    m = q.mode;
  q.lock = false;
  q.picks = [];
  let task = "";
  if (m === 3) {
    task = `<div class="prompt">${item.stem.replace("_", '<span id="gap">_____</span>')}</div>${translation(item.tr)}
<div class="bank">${shuffle(item.options)
      .map(
        (t) =>
          `<button class="light pick" onclick="gradeLesson(this.textContent,this)">${t}</button>`,
      )
      .join("")}</div>`;
  } else if (m === 4) {
    const parts = item.full.split(" ");
    let order = shuffle(parts);
    if (order.join(" ") === item.full) order.push(order.shift());
    task = `<div class="prompt">${item.tr}</div><div class="bank builder" id="built">Kelimelere dokun</div>
 <div class="bank">${order.map((w) => `<button class="light pick" onclick="takeWord(this)">${w}</button>`).join("")}</div><button class="dark" id="confirm" disabled onclick="gradeLesson(quiz.picks.map(b=>b.textContent).join(' '))">Kontrol et</button>`;
  } else {
    q.flags ??= {};
    q.isTrue = q.flags[q.index] ??= Math.random() < 0.5;

    let meaning = q.isTrue
      ? item.tr
      : shuffle(lessons[l].filter((x) => x.id !== item.id))[0].tr;
    q.flags["meaning" + q.index] ??= meaning;
    meaning = q.flags["meaning" + q.index];
    task = `<div class="prompt">${item.full} <button aria-label="Dinle" onclick="readLesson()">${icon("sound")}</button></div><p>${meaning}</p><div class="bank"><button class="light pick" onclick="gradeLesson(true,this)">Doğru</button><button class="light pick" onclick="gradeLesson(false,this)">Yanlış</button></div>`;
  }
  saveCore(q);
  frame(
    titles[m],
    `<div class="stack center"><progress value="${q.index + 1}" max="${q.list.length}"></progress><small>Soru ${q.index + 1} / ${q.list.length} · ${desc[m]}</small>${task}<div id="feedback" aria-live="polite"></div></div>`,
  );
}
function readLesson() {
  say(quiz.list[quiz.index].full);
}
function takeWord(btn) {
  if (quiz.lock) return;
  btn.disabled = true;
  quiz.picks.push(btn);
  paintWords();
}
function paintWords() {
  $("#built").replaceChildren();
  quiz.picks.forEach((b, i) => {
    let w = document.createElement("button");
    w.className = "light pick";
    w.textContent = b.textContent;
    w.onclick = () => {
      if (quiz.lock) return;
      quiz.picks.splice(i, 1);
      b.disabled = false;
      paintWords();
    };
    $("#built").append(w);
  });
  if (!quiz.picks.length) $("#built").textContent = "Kelimelere dokun";
  $("#confirm").disabled = !!document.querySelector(
    ".bank:not(.builder) .pick:not(:disabled)",
  );
}
function gradeLesson(answer, btn) {
  let q = quiz;
  if (q.lock) return;
  q.lock = true;
  let item = q.list[q.index],
    expected =
      q.mode === 3 ? item.options[0] : q.mode === 4 ? item.full : q.isTrue;
  let ok = answer === expected;
  document.querySelectorAll(".pick,#confirm").forEach((b) => {
    b.disabled = true;
    if (q.mode === 3 && b.textContent === expected) b.classList.add("ok");
  });
  if (btn) btn.classList.add(ok ? "ok" : "bad");
  if (q.mode === 3) $("#gap").textContent = expected;
  logAnswer("s:" + item.id, ok, q.mode);
  if (ok) {
    q.score++;
    if (q.mode === 3) db.gaps = db.gaps.filter((id) => id !== item.id);
    earn(5);
  } else {
    q.wrong.push(item.full);
    if (!db.gaps.includes(item.id)) db.gaps.push(item.id);
  }
  saveCore(q, 1);
  if (q.index + 1 === q.list.length) db.rounds++;
  save();
  $("#feedback").innerHTML =
    `<div class="stack"><div class="light ${ok ? "ok" : "bad"}"><b>${ok ? "Doğru! +5 XP" : "Yanlış · Tekrar listene eklendi"}</b><p>${item.full} <button aria-label="Cümleyi dinle" onclick="readLesson()">${icon("sound")}</button></p><p>${item.tr}</p><small>${item.note}</small></div><button class="dark" onclick="next()">${q.index + 1 === q.list.length ? "Sonucu gör" : "Sıradaki soru"}</button></div>`;
  $("#feedback").scrollIntoView({ block: "nearest" });
}
