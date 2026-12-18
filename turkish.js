// Each row mirrors one dialogue. Question and example answer alternate.
const bilingual = [
  "Merhaba! Ne içmek istersiniz?|Bir kahve alabilir miyim, lütfen?|Hangi boy olsun?|Küçük boy olsun, lütfen.|Yiyecek bir şey ister misiniz?|Evet, bir sandviç lütfen.|Burada mı, paket mi?|Paket olsun, lütfen.|Harika, siparişiniz bir dakika içinde hazır olacak!",
  "Hoş geldiniz! Rezervasyonunuz var mı?|Evet, bir oda ayırttım.|Kaç gece kalmak istersiniz?|İki gece kalmak istiyorum.|Sessiz bir oda mı, deniz manzarası mı tercih edersiniz?|Sessiz bir oda tercih ederim.|Kahvaltıyı ne zaman istersiniz?|Sabah sekizde.|Anahtarınız burada. İyi konaklamalar!",
  "Merhaba, uçuşunuzla ilgili nasıl bir sorun var?|Uçuşum iki saat gecikti.|Bu durum planlarınızı nasıl etkiledi?|Aktarma uçuşumu kaçırabilirim.|Para iadesi mi, başka bir uçuş mu tercih edersiniz? Neden?|Eve dönmem gerektiği için başka bir uçuşu tercih ederim.|En geç saat kaçta varmanız gerekiyor?|Gece yarısından önce varmam gerekiyor.|Teşekkürler. Hangi seçeneklerin mevcut olduğuna bakacağım.",
  "Gurur duyduğunuz bir projeden bahsedin.|İnsanların İngilizce öğrenmesine yardımcı olan bir web uygulaması geliştirdim.|En zor engel neydi ve neden?|Süremiz dardı ve kaynaklarımız sınırlıydı.|Ekibinizi çözümünüzü benimsemeye nasıl ikna ettiniz?|Bir prototip gösterip sonuçları karşılaştırdım.|Bir dahaki sefere neyi farklı yapardınız?|Kullanıcıları sürece daha erken dahil ederdim.|Deneyiminizi ayrıntılarıyla anlattığınız için teşekkürler.",
  "Hibrit bir iş yeri için nasıl bir politika önerirdiniz?|Yüz yüze ne zaman buluşacaklarına ekiplerin karar vermesine izin verirdim.|Esneklik ile hesap verebilirliği nasıl bağdaştırırdınız?|Çevrim içi geçirilen süre yerine sonuçları ölçerdim.|Yeni çalışanlar mentor bulmakta zorlanırsa ne olur?|Bire bir rehberlik için her hafta zaman ayırabiliriz.|Hangi bulgular önerinizi yeniden değerlendirmenizi sağlardı?|Çalışanları elde tutma oranında süregelen bir düşüş, yeniden değerlendirmeyi gerektirirdi.|Bu sayede deneyebileceğimiz bir önerimiz oldu.",
  "Algoritmalar kamu politikalarını ne ölçüde etkilemeli?|Bağımsız denetime tabi olmak koşuluyla danışmanlık rolü üstlenmeliler.|Savınız hangi varsayıma dayanıyor?|Demokratik meşruiyetin gerçek bir insan denetimi gerektirdiğini varsayıyorum.|İnsan denetimi mevcut önyargıları daha da derinleştiremez mi?|Denetçilere temel varsayımları sorgulama yetkisi verilmezse derinleştirebilir.|Bu itiraz ışığında ilk iddianıza nasıl bir sınırlama getirirdiniz?|Rutin kararlar ile kişisel özgürlükleri etkileyen kararları birbirinden ayırırdım.|Teşekkürler. Bu ayrım üzerinde daha fazla durmaya değer.",
  "Adın ne?|Benim adım Alex.|Nerelisin?|Türkiye’denim.|En sevdiğin renk ne?|En sevdiğim renk mavi.",
  "Geçen hafta sonu ne yaptın?|Ailemi ziyaret ettim.|Kiminle vakit geçirdin?|Kız kardeşimle vakit geçirdim.|Gelecek hafta sonu ne yapacaksın?|Sinemaya gideceğim.",
  "Şehrinde nereyi gezmeliyim?|Tarihi şehir merkezini gezmelisin.|Oraya nasıl gidebilirim?|Tramvaya binebilirsin.|Neden orayı öneriyorsun?|Güzel binaları ve harika yemekleri var.",
  "Nasıl bir maaş aralığı düşünüyorsunuz?|Deneyimimi yansıtan bir maaş arıyorum.|Bu rakamı nasıl gerekçelendirirsiniz?|Son projem işletme maliyetlerimizi önemli ölçüde azalttı.|Bunun yerine hangi yan hakları değerlendirirsiniz?|Esnek saatleri ve ek izni değerlendirebilirim.",
  "Büyük bir şehirde trafiği nasıl azaltırdınız?|Güvenilir toplu taşımaya yatırımı önceliklendirirdim.|Bu politika kimleri dezavantajlı duruma düşürebilir?|Şehir dışında yaşayanlar kısa vadede daha az fayda görebilir.|Başarıyı nasıl ölçerdiniz?|Gelir gruplarına göre ortalama yolculuk sürelerini izlerdim.",
  "Başka bir eserden türetilen bir çalışma gerçekten özgün olabilir mi?|Özgünlüğün tanıdık malzemeyi yeniden yorumlamakta yattığı söylenebilir.|Bu görüşe yönelik en güçlü itiraz nedir?|Eleştirmenler yeniden yorumlamanın yalnızca yaratıcılık eksikliğini gizlediğini savunabilir.|Etkilenme ile taklit arasındaki sınırı nasıl çizerdiniz?|Çalışmanın kaynağını anlamlı biçimde dönüştürüp dönüştürmediğini incelerdim.",
];
const trMap = new Map();
[...scenarios, ...extra].forEach((s, i) => {
  const tr = bilingual[i].split("|");
  s[2].forEach(([q, a], j) => {
    trMap.set(q, tr[j * 2]);
    trMap.set(a, tr[j * 2 + 1]);
  });
  trMap.set(s[3], tr[8] || "Sohbet için teşekkürler!");
});
const topicTr = [
  "Her gün ne yapıyorsun?|İşinin en çok hangi kısmını seviyorsun?|Bu hafta ne üzerinde çalışıyorsun?|Yakın zamanda hangi sorunu çözdün?|İşinde kullandığın becerileri nasıl öğrendin?|İş yerinde neyi değiştirirdin?|Yaklaşımını şüpheci bir iş arkadaşına nasıl savunurdun?|İşinde hangi konularda ödün vermek zorunda kalıyorsun?|Hangi görevler insanlarda kalmalı ve neden?",
  "En sevdiğin yemek ne?|Evde yemeği kim yapıyor?|Yanında ne içiyorsun?|Genelde nasıl hazırlıyorsun?|Hangi yerel restoranı önerirsin ve neden?|Hangi yemek sana çocukluğunu hatırlatıyor?|Mutfak kültürü aidiyet duygusunu nasıl şekillendiriyor?|Restoranlar uygun fiyat yerine yerel ürünlere öncelik vermeli mi?|Şehirlerin çeşitliliği arttıkça yemek gelenekleri nasıl değişebilir?",
  "En sevdiğin hangisi?|Bunu kiminle yapmaktan keyif alıyorsun?|Buna ne zaman vakit ayırabiliyorsun?|Bu hobiye nasıl başladın?|Yeni başlayan birine ne önerirdin?|Programında buna nasıl yer açıyorsun?|Bu uğraşı diğer eğlencelerden daha tatmin edici kılan ne?|Teknoloji bu deneyimi nasıl değiştirdi?|Bu uğraşa yönelik hangi eleştiriyi en ikna edici buluyorsun?",
  "Şehrin nasıl bir yer?|Nereye gitmeyi seversin?|Evinizden uzak mı?|Bir ziyaretçi orada ilk olarak ne yapmalı?|Şehrin son yıllarda nasıl değişti?|İstediğin yere taşınabilsen nerede yaşardın?|Turizm ile yerel ihtiyaçlar arasında hangi gerilimler ortaya çıkıyor?|Şehirler büyürken kimliklerini nasıl koruyabilir?|Seni kalıcı olarak taşınmaya ne ikna ederdi?",
  "Birlikte ne yaparsınız?|Ne sıklıkla görüşürsünüz?|Seni ne güldürür?|Birlikte yaşadığınız mutlu bir anıyı anlatabilir misin?|Bir arkadaşta hangi özelliklere değer verirsin?|Yoğunken nasıl iletişimde kalırsınız?|Ortak deneyimler kalıcı dostlukları nasıl şekillendirir?|Dürüst bir tavsiye ne zaman bir ilişkiye zarar verebilir?|Toplumsal beklentiler insanların birlikte zaman geçirme biçimini nasıl etkiliyor?",
  "Ne yapmayı seviyorsun?|İngilizcede neyi zor buluyorsun?|Bugün ne yaptın?|Nerelisin?|Seni İngilizce öğrenmeye ne motive ediyor?|Günlük hayatta en son ne zaman İngilizce kullandın?|Altı ay sonra ne yapabiliyor olmak isterdin?|Boş zamanını nasıl geçirirsin?|Akıcı konuşabilmek bugün yapamadığın neyi başarmanı sağlardı?|Bir savı ikinci bir dilde ikna edici kılan ne?|Çeviri araçları dil öğrenimini nasıl etkileyebilir?|Yakın zamanda hangi inancını yeniden gözden geçirdin ve neden?",
];
topics.forEach((t, i) => {
  let a = topicTr[i].split("|");
  t.slice(2)
    .flat()
    .forEach((q, j) => trMap.set(q, a[j]));
});
const openings = [
  "Hi! What is your name?",
  "What do you enjoy doing after work?",
  "What would you like to practise today?",
  "What skill would you most like to develop and why?",
  "How might technology reshape your profession?",
  "Which widely accepted assumption would you challenge, and why?",
];
[
  ...openings,
  "I'm Finn. What should I call you?",
  "I'm doing well, thanks! How was your day?",
  "See you soon! Keep practising.",
  "Let’s practise again soon!",
].forEach((s, i) =>
  trMap.set(
    s,
    [
      "Merhaba! Adın ne?",
      "İşten sonra ne yapmaktan hoşlanırsın?",
      "Bugün ne çalışmak istersin?",
      "En çok hangi becerini geliştirmek istersin ve neden?",
      "Teknoloji mesleğini nasıl yeniden şekillendirebilir?",
      "Yaygın kabul gören hangi varsayımı sorgulardın ve neden?",
      "Ben Finn. Sana nasıl hitap edeyim?",
      "İyiyim, teşekkürler! Günün nasıl geçti?",
      "Yakında görüşürüz! Pratiğe devam et.",
      "Yakında tekrar pratik yapalım!",
    ][i],
  ),
);
function translateLine(text) {
  let prefix = "";
  text = text.replace(/^Nice to meet you, (.+?)! /, (_, name) => {
    prefix = "Tanıştığıma memnun oldum, " + name + "! ";
    return "";
  });
  text = text.replace(/^Let's talk about (.+?)\. /, (_, topic) => {
    prefix =
      ["İş", "Yemek", "Hobiler", "Yerler", "Arkadaşlar ve aile", "İngilizce"][
        topics.findIndex((t) => t[1] === topic)
      ] + " hakkında konuşalım. ";
    return "";
  });
  return trMap.has(text) ? prefix + trMap.get(text) : "";
}
