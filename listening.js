// Altyazılar isteğe bağlıdır. Öğrenci metni görmeden önce duyduğunu sınayabilir.
function listeningHub() {
  const order = audioLessons
    .map((a, i) => i)
    .sort(
      (a, b) =>
        Number(audioLessons[b].level === levels[l]) -
        Number(audioLessons[a].level === levels[l]),
    );
  openSection(
    "Dinleme atölyesi",
    "<p>Önce altyazısız dinle. Ardından cümleleri tekrar et ve iki soruyu yanıtla.</p>" +
      '<label>Seviye<select id="audioFilter"><option value="">Tümü</option>' +
      levels.map((t) => "<option>" + t + "</option>").join("") +
      "</select></label>" +
      order
        .map((i) => {
          const a = audioLessons[i],
            score = db.listening[i];
          return `<button class="pathStep" data-audiolevel="${a.level}" onclick="listenLesson(${i})"><span>${a.level}</span><div>${a.title}<small>${a.level === levels[l] ? "Senin seviyen · " : ""}${a.lines.length} cümle · ${score === undefined ? "2 soru" : "En iyi sonuç " + score + "/2"}</small></div></button>`;
        })
        .join(""),
  );
  $("#audioFilter").onchange = (e) =>
    document
      .querySelectorAll("[data-audiolevel]")
      .forEach(
        (b) =>
          (b.hidden =
            !!e.target.value && b.dataset.audiolevel !== e.target.value),
      );
}
let lessonPlayer = null;
function stopLesson() {
  if (!lessonPlayer) return;
  const old = lessonPlayer;
  lessonPlayer = null;
  old.pause();
  old.removeAttribute("src");
  old.load();
}
function listenLesson(id, resumed = null) {
  const a = audioLessons[id];
  openSection(
    a.title,
    `<div class="listenPanel"><div class="row"><b>${a.level} · Dinle ve anla</b><span id="position7"></span></div>
 <progress id="track7" max="${a.lines.length}" value="0"></progress>
 <audio id="voice7" controls preload="metadata" aria-label="İngilizce ses"></audio>
 <div class="bank"><button class="light" id="prev7">Önceki</button><button class="dark" id="play7">Tümünü dinle</button><button class="light" id="next7">Sonraki</button></div>
 <div class="bank"><label>Hız <select id="speed7">${[0.65, 0.8, 0.9, 1, 1.15, 1.25].map((v) => '<option value="' + v + '" ' + (v === (db.listenSpeed || 0.9) ? "selected" : "") + ">" + v + "×</option>").join("")}</select></label><button class="light" id="loop7" aria-pressed="false">Cümleyi tekrarla</button></div>
 <div class="bank"><button class="light" id="natural9">Cümleyi cihaz sesiyle dinle</button><button class="light" onclick="audioSettings()">İngilizce ses seç</button></div>
 <p role="status" id="status7"></p></div>
 <div class="bank"><button id="cc7" class="light">İngilizceyi göster</button><button id="tr7" class="light">Türkçeyi göster</button></div>
 <div class="stack" id="lines7"></div>
 <button class="dark" id="test7">Anladığımı test et</button>
 <div id="quiz7"></div><button class="light" onclick="listeningHub()">Tüm dinlemeler</button>`,
  );
  const audio = (lessonPlayer = $("#voice7"));
  let current = 0,
    cc = false,
    tr = false,
    loop = false,
    continuous = true;
  // Cihaz sesi tek cümlede çalışır. Yerel kayıtlar ve döngü ayrı kalır.
  $("#natural9").onclick = () => {
    audio.pause();
    const voice = currentVoice();
    if (!voice || !window.SpeechSynthesisUtterance) {
      $("#status7").textContent =
        "İngilizce cihaz sesi bulunamadı. Paket kaydını dinleyebilirsin.";
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(a.lines[current][0]);
    u.lang = voice.lang;
    u.voice = voice;
    u.rate = Number($("#speed7").value);
    $("#status7").textContent = voice.name + " · " + voice.lang;
    u.onerror = (e) => {
      if (
        audio === lessonPlayer &&
        !["interrupted", "canceled"].includes(e.error)
      )
        $("#status7").textContent = "Cihaz sesi açılamadı. Paket kaydını dene.";
    };
    speechSynthesis.speak(u);
  };
  audio.onplay = () => window.speechSynthesis?.cancel?.();
  // Aynı oynatıcıyı kullanarak cümleler arasında ses hızını ve kullanıcı seçimini koru.
  function display() {
    $("#position7").textContent = current + 1 + " / " + a.lines.length;
    $("#track7").value = current + 1;
    $("#prev7").disabled = current === 0;
    $("#next7").disabled = current === a.lines.length - 1;
    $("#lines7").innerHTML = a.lines
      .map(
        ([en, t], i) =>
          `<button class="line7" aria-current="${i === current}" data-sentence="${i}"><span>${i + 1}</span><div>${cc ? '<b lang="en">' + esc(en) + "</b>" : ""}${tr ? "<p>" + esc(t) + "</p>" : ""}${!cc && !tr ? "Cümleyi dinle" : ""}</div>${icon("sound")}</button>`,
      )
      .join("");
    document
      .querySelectorAll("[data-sentence]")
      .forEach(
        (b) =>
          (b.onclick = () => loadLine(Number(b.dataset.sentence), true, false)),
      );
  }
  function loadLine(i, play = true, all = true) {
    if (audio !== lessonPlayer || !a.lines[i]) return;
    window.speechSynthesis?.cancel?.();
    current = i;
    if (!$("#test7").hidden) checkpoint("listen", a.title, { id, current: i });
    continuous = all;
    audio.src = "data:audio/mpeg;base64," + listeningClips[a.lines[i][0]];
    audio.defaultPlaybackRate = audio.playbackRate = Number($("#speed7").value);
    $("#status7").textContent = "";
    display();
    if (play)
      audio.play().catch((e) => {
        if (e.name !== "AbortError" && audio === lessonPlayer)
          $("#status7").textContent =
            "Devam etmek için oynatıcıdaki üçgene dokun.";
      });
  }
  audio.onended = () => {
    if (audio !== lessonPlayer) return;
    if (loop) loadLine(current, true, continuous);
    else if (continuous && current + 1 < a.lines.length) loadLine(current + 1);
    else
      $("#status7").textContent = continuous
        ? "Dinleme tamamlandı. Soruları çözebilirsin."
        : "Cümle tamamlandı.";
  };
  $("#play7").onclick = () => {
    loop = false;
    paintLoop();
    loadLine(0);
  };
  $("#prev7").onclick = () => loadLine(current - 1, true, false);
  $("#next7").onclick = () => loadLine(current + 1, true, false);
  $("#speed7").onchange = (e) => {
    db.listenSpeed =
      audio.defaultPlaybackRate =
      audio.playbackRate =
        Number(e.target.value);
    save();
  };
  function paintLoop() {
    $("#loop7").textContent = loop ? "Tekrarı kapat" : "Cümleyi tekrarla";
    $("#loop7").setAttribute("aria-pressed", String(loop));
  }
  $("#loop7").onclick = () => {
    loop = !loop;
    paintLoop();
    if (loop && audio.paused) loadLine(current, true, false);
  };
  $("#cc7").onclick = (e) => {
    cc = !cc;
    e.currentTarget.textContent = cc
      ? "İngilizceyi gizle"
      : "İngilizceyi göster";
    display();
  };
  $("#tr7").onclick = (e) => {
    tr = !tr;
    e.currentTarget.textContent = tr ? "Türkçeyi gizle" : "Türkçeyi göster";
    display();
  };
  loadLine(resumed?.current || 0, false);
  let score = resumed?.score || 0;
  if (resumed?.question != null) {
    $("#test7").hidden = true;
    ask(resumed.question);
  }
  $("#test7").onclick = () => {
    audio.pause();
    loop = false;
    paintLoop();
    $("#test7").hidden = true;
    ask(0);
  };
  function ask(n) {
    const box = $("#quiz7");
    if (n === a.questions.length) {
      metrics8().done.audio = 1;
      forget8("listen");
      db.listening[id] = Math.max(score, db.listening[id] || 0);
      rememberExam(a.title, score, n);
      save();
      box.innerHTML = `<div class="stack"><h2>${score} / ${n} doğru</h2><button class="light" onclick="listenLesson(${id})">Yeniden çalış</button><button class="dark" onclick="listenLesson(${(id + 1) % audioLessons.length})">Sonraki metin</button></div>`;
    } else {
      checkpoint("listen", a.title, { id, current, score, question: n });
      const [q, right, b, c, evidence] = a.questions[n];
      const idx = Number(evidence) - 1;
      const [en, t] = a.lines[idx];
      box.innerHTML = `<div class="stack"><small>Soru ${n + 1} / 2</small><h3 lang="en">${esc(q)}</h3>${shuffle(
        [right, b, c],
      )
        .map(
          (s) => '<button class="light listenChoice">' + esc(s) + "</button>",
        )
        .join("")}<div id="explain7" role="status"></div></div>`;
      let locked = false;
      const choices = document.querySelectorAll(".listenChoice");
      choices.forEach(
        (btn) =>
          (btn.onclick = () => {
            if (locked) return;
            locked = true;
            const ok = btn.textContent === right;
            choices.forEach((el) => {
              el.disabled = true;
              if (el.textContent === right) el.classList.add("ok");
            });
            if (ok) {
              score++;
              daily().sentences++;
              earn(5);
            } else btn.classList.add("bad");
            record8("Dinleme", ok, a.title + " · " + q);
            checkpoint("listen", a.title, {
              id,
              current,
              score,
              question: n + 1,
            });
            $("#explain7").innerHTML =
              `<div class="stack"><b>${ok ? "Doğru! +5 XP" : "Doğru cevap · " + esc(right)}</b><small>Yanıtı veren cümle · ${idx + 1}</small><strong>${esc(en)}</strong><p>${esc(t)}</p><button class="light" id="replay7">Bu cümleyi dinle</button><button class="dark" id="continue7">${n === 0 ? "Sonraki soru" : "Sonucu gör"}</button></div>`;
            $("#replay7").onclick = () => loadLine(idx, true, false);
            $("#continue7").onclick = () => {
              audio.pause();
              ask(n + 1);
            };
            $("#explain7").scrollIntoView({ block: "nearest" });
          }),
      );
    }
    box.scrollIntoView({ block: "nearest" });
  }
}
