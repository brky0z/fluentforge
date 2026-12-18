const moreGames = [
  "Çiftleri bul",
  "60 saniye",
  "Dikte",
  "Yazarak çevir",
  "Fiil çekimi",
  "Phrasal verbs",
  "Gramer testi",
  "Yazılım dili",
  "Eksik harfler",
  "Favorilerim",
  "Sözlük seti",
];
function bonusMenu() {
  return (
    '<h2>Ek pratikler</h2><div class="libraryGrid">' +
    moreGames
      .slice(0, 9)
      .map(
        (t, i) =>
          `<button class="libraryCard" onclick="bonus(${i + 6})"><span>${["↔", "60", "Aa", "Tr", "V3", "Up", "?", "&lt;/&gt;", "A_"][i]}</span><div><h3>${t}</h3><small>${["İngilizce ve Türkçeyi eşleştir", "Süre dolmadan doğru anlamı bul", "Dinlediğin cümleyi yaz", "İngilizce karşılığını yaz", "V2 veya V3 biçimini seç", "Kalıbın anlamını bul", "Boşluğu tamamla", "Teknik terimleri tanı", "İpuçlarıyla kelimeyi yaz"][i]}</small></div></button>`,
      )
      .join("") +
    "</div>"
  );
}
let roundExtra, clockExtra;
function cancelBonus() {
  if (clockExtra) clearInterval(clockExtra);
  clockExtra = null;
  roundExtra = null;
}
function bonus(mode) {
  stopAudio();
  page = 2;
  header();
  let source = words[l];
  if (mode === 8) source = lessons[l];
  if (mode >= 10 && mode <= 13)
    source = [verbs, phrases, grammar, technical][mode - 10];
  if (mode === 15) {
    const fav = new Set(db.favs);
    source = lexicon.filter(([e]) => fav.has(e));
  }
  if (mode === 16)
    source = lexicon.slice(db.lexPage * 20, db.lexPage * 20 + 20);
  if (!source.length) return dictionary();
  let list = shuffle(source);
  if (mode === 6) list = [...new Map(list.map((r) => [r[1], r])).values()];
  const r = (roundExtra = {
    mode,
    source,
    list: list.slice(0, mode === 7 ? source.length : mode === 16 ? 20 : 5),
    title: moreGames[mode - 6],
    index: 0,
    score: 0,
    errors: [],
    end: Date.now() + 60000,
  });
  if (mode === 6) return pairsGame(r);
  if (mode === 7)
    clockExtra = setInterval(() => {
      if (roundExtra !== r) return;
      const left = Math.ceil((r.end - Date.now()) / 1000);
      if (left <= 0) return finishExtra(r);
      $("#seconds").textContent = left + " sn · " + r.score + " doğru";
    }, 200);
  extraStep(r);
}
function pairsGame(r) {
  r.found8 ??= [];
  r.bad8 ??= [];
  saveBonus(r);
  const column = (idx) =>
    shuffle(r.list)
      .map(
        (w) =>
          `<button class="light" data-pair="${r.list.indexOf(w)}">${esc(w[idx])}</button>`,
      )
      .join("");
  frame(
    r.title,
    `<p>Soldan bir kelime seç, sağdan anlamını bul.</p><div class="pairGrid"><div id="leftCol">${column(0)}</div><div id="rightCol">${column(1)}</div></div><b role="status" id="pairInfo"></b>`,
  );
  let left,
    wrong = new Set(r.bad8);
  const buttons = document.querySelectorAll(".pairGrid button");
  buttons.forEach((btn) => {
    if (r.found8.includes(btn.dataset.pair)) {
      btn.disabled = true;
      btn.classList.add("ok");
    }
  });
  buttons.forEach(
    (btn) =>
      (btn.onclick = () => {
        if (r !== roundExtra || btn.disabled) return;
        buttons.forEach((btn) => {
          if (r.found8.includes(btn.dataset.pair)) {
            btn.disabled = true;
            btn.classList.add("ok");
          }
        });
        buttons.forEach((b) => b.classList.remove("bad", "picked"));
        if (btn.parentNode.id === "leftCol") {
          left = btn;
          btn.classList.add("picked");
          return;
        }
        if (!left) {
          $("#pairInfo").textContent = "Önce soldan seç.";
          return;
        }
        let id = left.dataset.pair;
        if (id !== btn.dataset.pair) {
          wrong.add(id);
          r.bad8 = [...wrong];
          saveBonus(r);
          left.classList.add("picked");
          btn.classList.add("bad");
          $("#pairInfo").textContent = "Tekrar dene.";
          return;
        }
        left.disabled = btn.disabled = true;
        btn.classList.add("ok");
        left.classList.add("ok");
        left = null;
        r.index++;
        r.found8.push(id);
        record8("Kelime", !wrong.has(id), r.list[id][0]);
        if (!wrong.has(id)) {
          r.score++;
          earn(5);
        } else r.errors.push(r.list[id].join(" · "));
        $("#pairInfo").textContent = r.index + " / " + r.list.length + " çift";
        saveBonus(r);
        if (r.index === r.list.length) finishExtra(r);
      }),
  );
}
function makeExtra(r) {
  const m = r.mode,
    w = r.list[r.index];
  if (m === 8)
    return { prompt: "Dinle ve yaz", right: w.full, why: w.tr, voice: w.full };
  let prompt = w[0],
    right = w[1],
    why = "",
    col = 1;
  if (m === 9 || m === 14)
    return {
      prompt: w[1] + (m === 14 ? " · " + w[0].replace(/[aeiou]/gi, "_") : ""),
      right: w[0],
      why: w[1],
      voice: w[0],
    };
  if (m === 10) {
    col = 1 + Math.floor(Math.random() * 2);
    prompt += " → V" + (col + 1);
    right = w[col];
    why = w.join(" · ");
  }
  if (m === 11 || m === 13) why = w[2];
  if (m === 12)
    return {
      prompt: w[5].replace("_", "_____"),
      right: w[6],
      why: w[1],
      choices: shuffle(w.slice(6)),
    };
  const pool = m >= 15 ? lexicon : r.source;
  const options = new Set([right]);
  for (const row of shuffle(pool)) {
    options.add(row[col]);
    if (options.size === 4) break;
  }
  return { prompt, right, why, choices: shuffle([...options]), voice: w[0] };
}
// Diktede büyük harf, kesme işareti ve noktalama farklarını yok say.
function cleanEnglish(s) {
  return s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
function extraStep(r) {
  if (r === roundExtra) cancelPlayback();
  if (r !== roundExtra) return;
  if (r.index === r.list.length) {
    if (r.mode !== 7) return finishExtra(r);
    r.list.push(...shuffle(r.source));
  }
  const item = r.current8 ?? makeExtra(r),
    timed = r.mode === 7;
  r.current8 = item;
  saveBonus(r);
  frame(
    r.title,
    `<div class="stack center"><small id="seconds">${timed ? Math.ceil((r.end - Date.now()) / 1000) + " sn" : r.index + 1 + " / " + r.list.length} · ${r.score} doğru</small><div class="prompt">${esc(item.prompt)}</div>
 ${r.mode === 8 ? '<button id="hear" class="light">' + icon("sound") + " Dinle</button>" : ""}
 ${item.choices ? item.choices.map((c) => '<button class="light extraChoice">' + esc(c) + "</button>").join("") : '<form id="typing" class="stack"><input aria-label="İngilizce yanıt" placeholder="İngilizce yaz" autocomplete="off" autocapitalize="off" spellcheck="false" required id="written"><button class="dark">Kontrol et</button></form><button class="muted" id="skipExtra">Cevabı göster</button>'}
 <div id="extraResult" role="status"></div></div>`,
  );
  let done = false;
  function answer(value) {
    if (done || r !== roundExtra) return;
    if (timed && Date.now() >= r.end) return finishExtra(r);
    done = true;
    const ok = item.choices
      ? value === item.right
      : cleanEnglish(value) === cleanEnglish(item.right);
    if (r.mode === 12) {
      const gi = grammar.indexOf(r.list[r.index]);
      const key =
        gi < 0 ? grammar.findIndex((x) => x[0] === r.list[r.index][0]) : gi;
      db.weakGrammar[key] = Math.max(
        0,
        (db.weakGrammar[key] || 0) + (ok ? -1 : 1),
      );
    }
    record8(
      r.mode === 8
        ? "Dinleme"
        : [9, 14].includes(r.mode)
          ? "Yazma"
          : r.mode === 12
            ? "Gramer"
            : "Kelime",
      ok,
      item.prompt + " → " + item.right,
    );
    delete r.current8;
    r.index++;
    if (ok) {
      r.score++;
      if ([7, 9, 14, 15, 16].includes(r.mode)) {
        const word = r.list[r.index - 1][0];
        if (!daily().words.includes("w:" + word))
          daily().words.push("w:" + word);
        if (!db.known.includes(word)) db.known.push(word);
      }
      if (r.mode === 8 || r.mode === 12) daily().sentences++;
      earn(5);
    } else r.errors.push(item.prompt + " → " + item.right);
    document
      .querySelectorAll(".extraChoice,#typing input,#typing button,#skipExtra")
      .forEach((b) => {
        b.disabled = true;
        if (b.textContent === item.right) b.classList.add("ok");
        else if (b.textContent === value) b.classList.add("bad");
      });
    if (r.index === r.list.length && r.mode === 16)
      db.sets[db.lexPage] = Math.max(
        db.sets[db.lexPage] || 0,
        Math.round((100 * r.score) / r.index),
      );
    saveBonus(r);
    $("#seconds").textContent =
      (timed
        ? Math.ceil((r.end - Date.now()) / 1000) + " sn"
        : r.index + " / " + r.list.length) +
      " · " +
      r.score +
      " doğru";
    $("#extraResult").innerHTML =
      `<div class="stack"><b>${ok ? "Doğru! +5 XP" : "Doğru cevap · " + esc(item.right)}</b><p>${esc(item.why)}</p><button class="dark" id="nextExtra">Devam et</button></div>`;
    $("#nextExtra").onclick = () => {
      if (r.index === step) extraStep(r);
    };
    const step = r.index;
    $("#nextExtra").focus();
  }
  if (r.mode === 8) $("#hear").onclick = () => say(item.voice);
  if (item.choices)
    document
      .querySelectorAll(".extraChoice")
      .forEach((b, i) => (b.onclick = () => answer(item.choices[i])));
  else {
    $("#typing").onsubmit = (e) => {
      e.preventDefault();
      answer($("#written").value);
    };
    $("#skipExtra").onclick = () => answer("");
  }
}
function finishExtra(r) {
  if (r !== roundExtra) return;
  cancelBonus();
  if (r.index) {
    db.rounds++;
    if (r.mode === 16)
      db.sets[db.lexPage] = Math.max(
        db.sets[db.lexPage] || 0,
        Math.round((100 * r.score) / r.index),
      );
    db.bonusStats[r.mode] = Math.max(db.bonusStats[r.mode] || 0, r.score);
    save();
  }
  frame(
    r.title,
    `<div class="stack center"><h1>${r.score} / ${r.index} doğru</h1><p>${r.score * 5} XP${r.mode === 6 ? " · İlk denemede bulunan çiftler" : r.mode === 7 ? " · Rekor " + (db.bonusStats[7] || 0) : r.mode === 16 ? " · Seti tamamlamak için %80 gerekli" : ""}</p>
 ${r.errors.length ? "<h3>Tekrar bak</h3>" + r.errors.map((e) => '<div class="line">' + esc(e) + "</div>").join("") : ""}
 <button class="dark" onclick="bonus(${r.mode})">Tekrar oyna</button>
 ${r.mode === 16 && db.lexPage < 1499 ? '<button class="light" onclick="db.lexPage++;save();dictionary()">Sonraki set</button>' : ""}
 <button class="light" onclick="${r.mode >= 15 ? "dictionary(" + (r.mode === 15) + ")" : "go(2)"}">Geri dön</button></div>`,
  );
}
