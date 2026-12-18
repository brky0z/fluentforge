const simulations = [
  [
    "Pasaport kontrolü",
    "What is the purpose of your visit?|Ziyaret amacınız nedir?|I am here on holiday.|Tatil için geldim.",
    "How long are you staying?|Ne kadar kalacaksınız?|I am staying for a week.|Bir hafta kalacağım.",
    "Where will you be staying?|Nerede kalacaksınız?|I have booked a hotel near the city centre.|Şehir merkezine yakın bir otel ayırttım.",
  ],
  [
    "Restoranda akşam yemeği",
    "Do you have a booking?|Rezervasyonunuz var mı?|Yes, a table for two.|Evet, iki kişilik bir masa.",
    "What would you like for your main course?|Ana yemek olarak ne istersiniz?|I would like grilled chicken with rice.|Pilavlı ızgara tavuk istiyorum.",
    "Would you like anything else?|Başka bir şey ister misiniz?|Just the bill, please.|Sadece hesap, lütfen.",
  ],
  [
    "Yeni biriyle tanışma",
    "Hello! What brings you here?|Merhaba! Seni buraya getiren nedir?|I am here to meet new people.|Yeni insanlarla tanışmak için geldim.",
    "What do you do for fun?|Eğlenmek için ne yaparsın?|I enjoy playing video games.|Video oyunu oynamayı seviyorum.",
    "How about meeting again next week?|Haftaya tekrar buluşmaya ne dersin?|Sure, I am free on Saturday.|Olur, cumartesi müsaitim.",
  ],
  [
    "Yazılım mülakatı",
    "Which programming language do you use most often?|En sık hangi programlama dilini kullanıyorsunuz?|I mostly use C sharp to build web applications.|Web uygulamaları oluşturmak için genelde C# kullanıyorum.",
    "How would you investigate a slow database query?|Yavaş bir veri tabanı sorgusunu nasıl incelersiniz?|I would start by examining the execution plan.|Önce yürütme planını incelerdim.",
    "How do you prevent a bug from coming back?|Bir hatanın tekrarlanmasını nasıl önlersiniz?|I add a regression test before releasing the fix.|Düzeltmeyi yayımlamadan önce bir regresyon testi eklerim.",
  ],
  [
    "Online takım oyunu",
    "Can you hear me on voice chat?|Sesli sohbette beni duyabiliyor musun?|Yes, I can hear you clearly.|Evet, seni net duyuyorum.",
    "What should our team do next?|Takımımız şimdi ne yapmalı?|Let us wait for everyone to be ready.|Herkesin hazır olmasını bekleyelim.",
    "Do you want to play another round?|Bir tur daha oynamak ister misin?|Sure, give me a minute to get some water.|Olur, su almak için bir dakika ver.",
  ],
  [
    "Otel rezervasyonu",
    "When would you like to check in?|Ne zaman giriş yapmak istersiniz?|I would like to arrive on Friday.|Cuma günü varmak istiyorum.",
    "How many guests will there be?|Kaç misafir olacak?|There will be two adults.|İki yetişkin olacağız.",
    "Would you like breakfast included?|Kahvaltı dahil olsun mu?|Yes, please include breakfast for both of us.|Evet, lütfen ikimiz için de kahvaltı ekleyin.",
  ],
  [
    "Bagaj teslimi",
    "Can I see your baggage tag?|Bagaj etiketinizi görebilir miyim?|Here is the tag for my suitcase.|İşte bavulumun etiketi.",
    "What does your suitcase look like?|Bavulunuz nasıl görünüyor?|It is black with a yellow ribbon.|Siyah ve sarı kurdelesi var.",
    "Where can we send it?|Nereye gönderelim?|Please send it to my hotel.|Lütfen otelime gönderin.",
  ],
  [
    "Araç kiralama",
    "How long do you need the car for?|Araca ne kadar süre ihtiyacınız var?|I need it for three days.|Üç gün ihtiyacım var.",
    "Would you prefer an automatic?|Otomatik vites ister misiniz?|Yes, does the price include insurance?|Evet, fiyata sigorta dahil mi?",
    "Where will you return it?|Nereye teslim edeceksiniz?|At the airport on Monday.|Pazartesi havaalanına.",
  ],
  [
    "SQL teknik destek",
    "When did the connection start failing?|Bağlantı ne zaman kesilmeye başladı?|It started after the server was restarted.|Sunucu yeniden başlatılınca başladı.",
    "Is everyone affected?|Herkes etkileniyor mu?|Only remote users are affected.|Yalnızca uzak kullanıcılar etkileniyor.",
    "What should we check first?|Önce neyi kontrol edelim?|Let us check the service status and the error logs.|Hizmet durumunu ve hata kayıtlarını kontrol edelim.",
  ],
  [
    "CS2 takım iletişimi",
    "Where did you hear footsteps?|Adım seslerini nerede duydun?|I heard two players near the stairs.|Merdivenlerin yakınında iki oyuncu duydum.",
    "Can you cover the entrance?|Girişi tutabilir misin?|Yes, I will watch the entrance.|Evet, girişi izleyeceğim.",
    "Should we save this round?|Bu tur ekonomi yapalım mı?|Yes, let us buy together next round.|Evet, sonraki tur birlikte alalım.",
  ],
].map(([name, ...rows]) => [
  name,
  "",
  rows.map((row) => {
    let [q, tr, a, atr] = row.split("|");
    trMap.set(q, tr);
    trMap.set(a, atr);
    return [q, a, "*"];
  }),
  extra[0][3],
]);
function studio() {
  return `<section class="panel stack"><div class="row wraptext"><h2>Konuşma stüdyosu</h2><button class="dark" onclick="pronounce()">${icon("mic")} Telaffuz çalış</button></div><p>Rolü seç, İngilizce cevap ver. Daha ileri seviyelerde cevabına bir gerekçe ve örnek ekle.</p><div class="simgrid">${simulations.map(([t], i) => `<button class="light" onclick="start(${i + 3})">${t}</button>`).join("")}</div>
<small>Ses tanıma, cihazına bağlı olarak tarayıcının çevrim içi servisini kullanabilir. Mikrofon iznini yalnızca çalışmak istediğinde ver.</small></section>`;
}
function tokens(t) {
  return (
    t
      .toLowerCase()
      .replace(/[’']/g, "")
      .match(/[\p{L}0-9]+/gu) || []
  );
}
// Word-level edit distance with a trace for substitutions, omissions and insertions.
function compareSpeech(reference, heard) {
  const a = tokens(reference),
    b = tokens(heard),
    d = Array.from({ length: a.length + 1 }, (_, i) =>
      Array.from({ length: b.length + 1 }, (_, j) => i + j),
    );
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + Number(a[i - 1] !== b[j - 1]),
      );
  let i = a.length,
    j = b.length,
    marks = [];
  while (i || j) {
    if (i && j && a[i - 1] === b[j - 1]) {
      marks.unshift([a[--i], true]);
      j--;
    } else if (i && j && d[i][j] === d[i - 1][j - 1] + 1) {
      marks.unshift([a[--i], false]);
      j--;
    } else if (i && d[i][j] === d[i - 1][j] + 1) marks.unshift([a[--i], false]);
    else j--;
  }
  return {
    marks,
    score: Math.max(
      0,
      Math.round(100 * (1 - d[a.length][b.length] / Math.max(1, a.length))),
    ),
  };
}
let currentLine;
function pronounce(index = 0) {
  stopAudio();
  page = 1;
  header();
  const sentences = [
    ...scenarios[l][2].map((t) => t[1]),
    ...lessons[l].map((t) => t.full),
  ];
  currentLine = sentences[index];
  frame(
    "Telaffuz çalışması",
    `<div class="stack center"><small>${index + 1} / ${sentences.length} · Dinle ve tekrarla</small><div class="prompt">${esc(currentLine)}</div>${translation(translateLine(currentLine) || lessons[l].find((t) => t.full === currentLine)?.tr)}<div class="bank"><button class="light" onclick="say(currentLine)">${icon("sound")} Dinle</button><button class="dark" id="speak" onclick="evaluateVoice()">${icon("mic")} Tekrarla</button></div><div id="voiceResult" role="status"></div><small>Puan, cihazın tanıdığı kelimeler ile metnin benzerliğini gösterir. Aksan veya tek tek seslerin doğruluğunu ölçmez.</small><button class="light" onclick="pronounce(${(index + 1) % sentences.length})">Sonraki cümle</button></div>`,
  );
}
function evaluateVoice() {
  const Voice = window.SpeechRecognition || window.webkitSpeechRecognition;
  const result = $("#voiceResult"),
    button = $("#speak"),
    id = session;
  if (!Voice) {
    result.textContent =
      "Bu tarayıcıda ses tanıma yok. Mikrofon destekli bir tarayıcıda tekrar dene.";
    return;
  }
  if (rec) {
    rec.stop();
    return;
  }
  cancelPlayback();
  const r = (rec = new Voice());
  r.lang = "en-US";
  r.onresult = (e) => {
    if (id !== session) return;
    let heard = e.results[0][0].transcript,
      { score, marks } = compareSpeech(currentLine, heard);
    let before = db.speech[currentLine] ?? 0;
    record8("Konuşma", score >= 90, currentLine);
    db.speech[currentLine] = Math.max(before, score);
    if (before < 90 && score >= 90) earn(5);
    else save();
    result.innerHTML = `<h2>%${score} kelime eşleşmesi</h2><p>Duyulan metin · ${esc(heard)}</p><div class="bank">${marks.map(([w, ok]) => `<span class="badge ${ok ? "ok" : "bad"}">${w}</span>`).join("")}</div><p>${score === 100 ? "Tüm kelimeler eşleşti." : marks.every((t) => t[1]) ? "Ek kelime duyuldu." : "İşaretli kelimeleri tekrar söyle."} ${before < 90 && score >= 90 ? "+5 XP" : ""}</p>`;
  };
  r.onerror = () => {
    result.textContent =
      "Ses alınamadı. Tarayıcı iznini ve mikrofonu kontrol et.";
  };
  r.onend = () => {
    if (r === rec) rec = null;
    button.textContent = "Tekrarla";
    if (result.textContent === "Dinliyorum…")
      result.textContent = "Bir kez daha dene.";
  };
  try {
    r.start();
    button.textContent = "Bitir";
    result.textContent = "Dinliyorum…";
  } catch {
    rec = null;
    result.textContent = "Mikrofon açılamadı.";
  }
}
function toggleHands() {
  chat.auto = !chat.auto;
  $("#hands").textContent = chat.auto ? "Sesli modu bitir" : "Eller serbest";
  if (chat.auto) {
    if (rec) {
      rec.abort();
      rec = null;
    }
    muted = false;
    $("#toggle").textContent = "Ses açık";
    listen();
  } else {
    rec?.abort();
    $("#tip").textContent = "Otomatik gönderim kapalı.";
  }
}
function handsOff() {
  if (chat?.auto) {
    chat.auto = false;
    const b = $("#hands");
    if (b) b.textContent = "Eller serbest";
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    handsOff();
    rec?.abort();
    cancelPlayback();
  }
});
