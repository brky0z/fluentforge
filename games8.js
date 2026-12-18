const playNames = [
  "Gizli beşli",
  "Harf kurtarma",
  "Hafıza kartları",
  "Çapraz kelimeler",
  "Dakika yarışı",
  "Hatayı düzelt",
  "Eş ve zıt anlam",
  "Cümle çevirisi",
  "Resimden bul",
  "Kelime diktesi",
];
function arcade8() {
  return (
    '<h2>Oyun salonu</h2><div class="libraryGrid">' +
    playNames
      .map(
        (t, i) =>
          `<button class="libraryCard" onclick="play8(${i})"><span>${["A–Z", "_a_", "×2", "+", "60", "Aa", "⇄", "EN", "◈", "♪"][i]}</span><div><h3>${t}</h3><small>${["Beş harfi altı denemede bul", "Altı hata hakkın var", "Kelimelerle anlamlarını eşleştir", "İki ipucu, bir ortak harf", "60 saniyede doğru yaz", "Cümlenin doğru hâlini seç", "İlişkili kelimeyi bul", "Türkçeden İngilizceye yaz", "Çizimin adını seç", "Duyduğun kelimeyi yaz"][i]}</small></div></button>`,
      )
      .join("") +
    "</div>"
  );
}
const relations8 = rows(`
big|large|small
fast|quick|slow
happy|glad|sad
easy|simple|difficult
hot|warm|cold
begin|start|finish
silent|quiet|noisy
rich|wealthy|poor
clever|smart|foolish
ancient|old|modern
brave|courageous|cowardly
correct|right|wrong
empty|vacant|full
safe|secure|dangerous
buy|purchase|sell
accept|agree to|reject
strong|powerful|weak
tidy|neat|messy
expand|enlarge|shrink
harmful|damaging|beneficial
`);
// Özgün çizimler sabit SVG yollarından üretilir, kaydedilen içerik HTML olarak çalıştırılmaz.
const pics8 = {
  house: "M9 50L50 12 91 50M20 41V88H80V41M42 88V60H58V88",
  sun: "M50 27A23 23 0 1 1 49.9 27M50 5V16M50 84V95M5 50H16M84 50H95M18 18L26 26M74 74L82 82M18 82L26 74M74 26L82 18",
  fish: "M12 50Q40 8 75 44L94 28V72L75 56Q40 92 12 50M32 45H33M54 40Q45 50 54 60",
  chair:
    "M25 82V16Q25 10 32 10H59Q65 10 65 16V54M25 54H79V63H25M76 63V82M31 31H60",
  book: "M50 26Q30 15 10 22V80Q30 73 50 84Q70 73 90 80V22Q70 15 50 26V84M20 35L38 38M20 48L38 51M62 38L80 35",
  apple:
    "M50 33C2 6 12 96 44 86Q50 82 56 86C88 96 98 6 50 33M50 33L45 12M51 24Q51 4 75 10Q70 25 51 24",
  car: "M10 69V48L23 43 34 24H66L77 43 90 48V69H81M18 69H10M35 69H64M23 43H77M50 25V43M27 60A9 9 0 1 0 27.1 60M73 60A9 9 0 1 0 73.1 60",
  umbrella:
    "M8 53A42 37 0 0 1 92 53Q82 43 71 53Q60 43 50 53Q40 43 29 53Q18 43 8 53M50 8V16M50 53V80Q50 96 36 84",
  clock: "M50 10A40 40 0 1 1 49.9 10M50 25V50L67 60",
  tree: "M44 90V65H20L40 45H28L50 9 72 45H60L80 65H56V90Z",
  phone:
    "M30 9H70Q76 9 76 15V85Q76 91 70 91H30Q24 91 24 85V15Q24 9 30 9M26 73H74M45 18H55M49 82H51",
  key: "M43 53A23 23 0 1 1 53 43L90 80 80 90 70 80 63 87 54 78 61 71Z M25 25L26 26",
};
function draw8(w) {
  return Object.hasOwn(pics8, w)
    ? `<svg class="picture8" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"><path d="${pics8[w]}"/></svg>`
    : "";
}
function play8(i) {
  const title = playNames[i];
  if (i < 2) return puzzle8(i);
  if (i === 2) return memory8();
  if (i === 3) return cross8();
  if (i === 4) return sprint8();
  let cards;
  if (i === 5)
    cards = shuffle(lessons[l])
      .slice(0, 5)
      .map((q) => ({
        skill: "Gramer",
        prompt: "Hangisi doğru? " + q.tr,
        right: q.full,
        options: shuffle(q.options.map((x) => q.stem.replace("_", x))),
        why: q.note,
      }));
  if (i === 6)
    cards = shuffle(relations8)
      .slice(0, 5)
      .map(([w, a, b]) => {
        const syn = Math.random() < 0.5;
        return {
          skill: "Kelime",
          prompt: w + (syn ? " · Eş anlamlısı" : " · Zıt anlamlısı"),
          right: syn ? a : b,
          options: shuffle([
            a,
            b,
            ...shuffle(relations8.filter((r) => r[0] !== w))
              .slice(0, 2)
              .map((r) => r[0]),
          ]),
        };
      });
  if (i === 7) cards = pack8(4, 5);
  if (i === 8)
    cards = shuffle(Object.keys(pics8))
      .slice(0, 5)
      .map((w) => ({
        skill: "Kelime",
        prompt: "What is it?",
        image: w,
        right: w,
        options: shuffle([
          w,
          ...shuffle(Object.keys(pics8).filter((x) => x !== w)).slice(0, 3),
        ]),
      }));
  if (i === 9)
    cards = adaptive8(5).map(([e, t]) => ({
      skill: "Dinleme",
      prompt: "Duyduğun kelimeyi yaz.",
      sound: e,
      right: e,
      why: t,
    }));
  mini8(title, cards);
}
// Tekrarlanan harflerde önce doğru yerler, sonra kalan harf sayısı değerlendirilir.
function marks8(target, guess) {
  const pool = [...target],
    out = pool.map((c, i) => {
      if (c === guess[i]) {
        pool[i] = null;
        return "ok";
      }
      return "bad";
    });
  return out.map((x, i) => {
    if (x === "ok") return x;
    const j = pool.indexOf(guess[i]);
    if (j < 0) return x;
    pool[j] = null;
    return "near8";
  });
}
function gameScreen8(title, body) {
  stopAudio();
  page = 2;
  header();
  frame(title, '<div class="stack center">' + body + "</div>");
}
function puzzle8(mode, state) {
  const [w, tr] = shuffle(
    (mode ? words[l] : words.flat()).filter(([e]) => mode || e.length === 5),
  )[0];
  const r = state || { mode, w, tr, tries: [] },
    hist = r.tries;
  const misses = hist.filter((t) => !r.w.includes(t)).length;
  const mask = [...r.w].map((c) => (hist.includes(c) ? c : "_")).join(" ");
  const ok = mode ? !mask.includes("_") : hist.includes(r.w),
    end = ok || (mode ? misses : hist.length) >= 6;
  const grid = mode
    ? `<h1>${esc(mask)}</h1><div class="bank">${[..."abcdefghijklmnopqrstuvwxyz"].map((c) => `<button data-letter="${c}" class="light ${hist.includes(c) ? (r.w.includes(c) ? "ok" : "bad") : ""}" ${hist.includes(c) || end ? "disabled" : ""}>${c}</button>`).join("")}</div>`
    : hist
        .map(
          (t) =>
            '<div class="guess8">' +
            marks8(r.w, t)
              .map((s, i) => `<b class="${s}">${esc(t[i])}</b>`)
              .join("") +
            "</div>",
        )
        .join("") +
      "<small>Yeşil doğru konum, sarı farklı konum, kırmızı eşleşme yok.</small>";
  gameScreen8(
    playNames[mode],
    `<h3>${esc(r.tr)}</h3><p>Kalan hak · ${6 - (mode ? misses : hist.length)}</p>${grid}${end ? "<h2>" + esc(r.w) + " · " + (ok ? "+5 XP" : "Tekrar dene") + '</h2><button class="dark" onclick="play8(' + mode + ')">Yeni kelime</button>' : mode ? "" : '<form id="guess8" class="stack"><input aria-label="Tahmin" pattern="[a-zA-Z]{5}" required maxlength="5" placeholder="5 harf yaz" autocomplete="off"><button class="dark">Tahmin et</button></form>'}`,
  );
  if (end) {
    db.rounds++;
    record8("Yazma", ok, r.w);
    forget8("puzzle");
    if (ok) earn(5);
    return;
  }
  checkpoint("puzzle", playNames[mode], r);
  document.querySelectorAll("[data-letter]").forEach(
    (btn) =>
      (btn.onclick = () => {
        hist.push(btn.dataset.letter);
        puzzle8(mode, r);
      }),
  );
  if (!mode)
    $("#guess8").onsubmit = (e) => {
      e.preventDefault();
      hist.push($("#guess8 input").value.toLowerCase());
      puzzle8(mode, r);
    };
}
function memory8(state) {
  const r = state || {
    deck: shuffle(
      shuffle(words[l])
        .slice(0, 6)
        .flatMap(([a, b]) => [
          [a, a],
          [b, a],
        ]),
    ),
    found: [],
    moves: 0,
  };
  gameScreen8(
    playNames[2],
    `<b>${r.found.length} / 6 çift · ${r.moves} deneme</b><div class="memory8">${r.deck.map(([t, k], i) => `<button class="light" data-mem="${i}" ${r.found.includes(k) ? "disabled" : ""}>${r.found.includes(k) ? esc(t) : i + 1}</button>`).join("")}</div>`,
  );
  if (r.found.length === 6) {
    db.rounds++;
    forget8("memory");
    main
      .querySelector(".stack")
      .insertAdjacentHTML(
        "beforeend",
        '<button class="dark" onclick="memory8()">Tüm çiftler tamam · Yeniden oyna</button>',
      );
    return;
  }
  checkpoint("memory", playNames[2], r);
  let first = null,
    locked = false;
  const token = session;
  document.querySelectorAll("[data-mem]").forEach(
    (btn, i) =>
      (btn.onclick = () => {
        if (locked || i === first) return;
        btn.textContent = r.deck[i][0];
        btn.classList.add("picked");
        if (first === null) {
          first = i;
          return;
        }
        locked = true;
        r.moves++;
        const match = r.deck[first][1] === r.deck[i][1];
        record8("Kelime", match, r.deck[i][1]);
        if (match) {
          r.found.push(r.deck[i][1]);
          earn(5);
        }
        setTimeout(
          () => {
            if (session === token) memory8(r);
          },
          match ? 300 : 1000,
        );
      }),
  );
}
function cross8(state) {
  const pool = shuffle(words[l].filter(([e]) => e.length < 9));
  let r = state;
  if (!r) {
    const a = pool[0],
      b = pool.find((w) => w !== a && [...w[0]].some((c) => a[0].includes(c)));
    const x = [...a[0]].findIndex((c) => b[0].includes(c)),
      y = b[0].indexOf(a[0][x]);
    r = { a, b, x, y, values: {} };
  }
  const { a, b, x, y } = r;
  let grid = "";
  for (let j = 0; j < b[0].length; j++)
    for (let i = 0; i < a[0].length; i++) {
      const id = i + "-" + j;
      grid +=
        i === x || j === y
          ? `<input data-cell="${id}" aria-label="Satır ${j + 1} sütun ${i + 1}" maxlength="1" autocapitalize="none" value="${/[a-z]/.test(r.values[id]) && r.values[id]?.length === 1 ? r.values[id] : ""}">`
          : "<i></i>";
    }
  gameScreen8(
    playNames[3],
    `<b>Yatay · ${esc(a[1])}</b><b>Dikey · ${esc(b[1])}</b><div class="cross8" style="grid-template-columns:repeat(${a[0].length},1fr)">${grid}</div><button class="dark" id="check8">Kontrol et</button><p id="crossResult"></p>`,
  );
  checkpoint("cross", playNames[3], r);
  const cells = document.querySelectorAll("[data-cell]");
  cells.forEach(
    (el) =>
      (el.oninput = () => {
        r.values[el.dataset.cell] = el.value
          .toLowerCase()
          .replace(/[^a-z]/g, "");
        save();
      }),
  );
  $("#check8").onclick = () => {
    let ok = true;
    cells.forEach((el) => {
      const [i, j] = el.dataset.cell.split("-").map(Number),
        hit = el.value.toLowerCase() === (i === x ? b[0][j] : a[0][i]);
      el.classList.toggle("bad", !hit);
      ok = ok && hit;
    });
    $("#crossResult").textContent = ok
      ? "Doğru! +5 XP"
      : "Kırmızı kutuları yeniden kontrol et.";
    record8("Yazma", ok, a[0] + " / " + b[0]);
    save();
    if (ok) {
      db.rounds++;
      forget8("cross");
      earn(5);
      $("#check8").textContent = "Yeni bulmaca";
      $("#check8").onclick = () => cross8();
    }
  };
}
let sprintTimer8;
function sprint8() {
  gameScreen8(
    playNames[4],
    '<small id="time8"></small><h2 id="term8"></h2><form id="sprint8" class="stack"><input id="typed8" required autocomplete="off" placeholder="İngilizce karşılığı"><button class="dark">Gönder</button></form><button class="light" id="skipSprint">Geç</button><p id="prev8"></p>',
  );
  const list = shuffle(words[l]),
    until = Date.now() + 60000;
  let i = 0,
    score = 0;
  function tick() {
    const sec = Math.ceil((until - Date.now()) / 1000);
    if (sec <= 0 || i === list.length) {
      clearInterval(sprintTimer8);
      db.rounds++;
      db.sprint8 = Math.max(db.sprint8 || 0, score);
      save();
      gameScreen8(
        playNames[4],
        `<h1>${score} / ${i} doğru</h1><p>Rekorun · ${db.sprint8}</p><button class="dark" onclick="sprint8()">Tekrar oyna</button>`,
      );
      return false;
    }
    $("#time8").textContent = sec + " sn · " + score + " doğru";
    return true;
  }
  function submit(v) {
    if (!tick()) return;
    const [w, t] = list[i++],
      ok = standard8(v) === w;
    record8("Yazma", ok, w);
    if (ok) {
      score++;
      earn(5);
    } else save();
    if (!tick()) return;
    $("#prev8").textContent = (ok ? "Doğru · " : "Yanıt · ") + t + " → " + w;
    $("#term8").textContent = list[i][1];
    $("#typed8").value = "";
    $("#typed8").focus();
  }
  $("#term8").textContent = list[0][1];
  $("#skipSprint").onclick = () => submit("");
  $("#sprint8").onsubmit = (e) => {
    e.preventDefault();
    submit($("#typed8").value);
  };
  tick();
  sprintTimer8 = setInterval(tick, 250);
}
