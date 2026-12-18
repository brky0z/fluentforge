// Kısa öyküler iki ayrı çalışmada kullanılır. Satırdaki nesne ve mekânlar
// aynı bağlam içinde kalır. Soruların kanıt numaraları dinleme metnine aittir.
const episodeRows = rows(`
A red kite|a kite|bir uçurtma|at the beach|sahilde|red|kırmızı
The little bell|a bell|bir zil|at school|okulda|silver|gümüş rengi
A gift for Ada|a scarf|bir atkı|at the market|pazarda|green|yeşil
The missing toy|a toy car|bir oyuncak araba|in the garden|bahçede|blue|mavi
The spare key|a key|bir anahtar|at the station|istasyonda|gold|altın rengi
A new game|a ball|bir top|in the park|parkta|orange|turuncu
A sweet surprise|a cake|bir pasta|at the bakery|fırında|pink|pembe
Under the desk|a pencil|bir kalem|in the classroom|sınıfta|yellow|sarı
A rainy walk|an umbrella|bir şemsiye|on the bus|otobüste|black|siyah
A winter morning|a hat|bir şapka|at home|evde|white|beyaz
The last flower|a rose|bir gül|at the flower shop|çiçekçide|purple|mor
The lost bottle|a bottle|bir şişe|in the kitchen|mutfakta|brown|kahverengi
By the pool|a towel|bir havlu|at the pool|havuzda|grey|gri
A lucky day|a coin|bir madeni para|on the street|sokakta|gold|altın rengi
After the film|a bag|bir çanta|at the cinema|sinemada|green|yeşil
One more song|a guitar|bir gitar|in the music room|müzik odasında|red|kırmızı
The wrong floor|the dentist|diş hekimi|on the third floor|üçüncü katta|the receptionist|resepsiyon görevlisi
A weekend match|the football coach|futbol antrenörü|beside the stadium|stadyumun yanında|a fan|bir taraftar
A camera lesson|the photographer|fotoğrafçı|near the fountain|çeşmenin yakınında|a tourist|bir turist
A fresh start|the new teacher|yeni öğretmen|in the library|kütüphanede|a student|bir öğrenci
A small repair|the mechanic|tamirci|behind the garage|garajın arkasında|a driver|bir sürücü
A summer concert|the violinist|kemancı|near the stage|sahnenin yakınında|a singer|bir şarkıcı
A city tour|the guide|rehber|outside the museum|müzenin dışında|a guard|bir güvenlik görevlisi
The morning shift|the baker|fırıncı|at the back door|arka kapıda|a customer|bir müşteri
First day at work|the manager|müdür|in the meeting room|toplantı odasında|a colleague|bir iş arkadaşı
The wrong gate|the pilot|pilot|at gate twelve|on ikinci kapıda|a passenger|bir yolcu
The busy harbour|the captain|kaptan|beside the ferry|vapurun yanında|a sailor|bir denizci
A quiet lunch|the chef|aşçı|on the terrace|terasta|a waiter|bir garson
A new haircut|the barber|berber|across the road|yolun karşısında|a neighbour|bir komşu
The wedding|the bride|gelin|under the trees|ağaçların altında|a guest|bir misafir
A school trip|the bus driver|otobüs şoförü|by the main entrance|ana girişte|a parent|bir veli
The animal clinic|the vet|veteriner|in the waiting room|bekleme odasında|a nurse|bir hemşire
A delayed flight|flight|uçuş|heavy fog|yoğun sis|a train|tren
The broken lift|lift|asansör|a power cut|elektrik kesintisi|the stairs|merdivenler
The city race|main road|ana yol|a marathon|maraton|a side street|bir yan sokak
A wet picnic|picnic area|piknik alanı|flooding|su baskını|a covered terrace|üstü kapalı bir teras
A difficult crossing|bridge|köprü|urgent repairs|acil onarım|a ferry|vapur
No signal|mobile network|mobil ağ|a storm|fırtına|a landline|sabit telefon
A packed office|meeting room|toplantı odası|a double booking|çifte rezervasyon|a nearby cafe|yakındaki bir kafe
A long walk|tram service|tramvay seferi|a strike|grev|a bicycle|bisiklet
A change of route|tunnel|tünel|an accident|kaza|the coastal road|sahil yolu
Lights out|cinema|sinema|an electrical fault|elektrik arızası|an outdoor screen|açık hava perdesi
No space left|car park|otopark|a festival|festival|a private garage|özel bir garaj
A cold night|heating system|ısıtma sistemi|a broken pipe|kırık boru|a portable heater|taşınabilir ısıtıcı
A storm at sea|ferry service|vapur seferi|strong winds|kuvvetli rüzgâr|the night bus|gece otobüsü
A lost connection|online store|çevrim içi mağaza|a server failure|sunucu arızası|a local shop|yerel bir dükkân
An empty stage|theatre|tiyatro|a fire alarm|yangın alarmı|the school hall|okul salonu
A busy afternoon|gym|spor salonu|a competition|yarışma|the park|park
A second invoice|two invoices|iki fatura|a repeated request|tekrarlanan istek|the request history|istek geçmişi
The lost message|an empty inbox|boş gelen kutusu|a hidden filter|gizli filtre|the mailbox settings|posta kutusu ayarları
A silent phone|missed calls|cevapsız aramalar|a scheduled mute|zamanlanmış sessiz mod|the phone settings|telefon ayarları
The wrong meeting|conflicting invitations|çelişen davetler|a time zone error|saat dilimi hatası|the calendar|takvim
A locked account|failed logins|başarısız girişler|an expired password|süresi dolmuş parola|the access log|erişim kaydı
A crowded train|overcrowding|aşırı kalabalık|a shorter train|daha kısa bir tren|the timetable|sefer çizelgesi
A noisy office|a constant hum|sürekli uğultu|a loose fan|gevşek fan|the maintenance report|bakım raporu
The wrong total|an unusual balance|olağan dışı bakiye|a missing refund|eksik iade|the bank statement|banka ekstresi
A slow report|long delays|uzun gecikmeler|an inefficient query|verimsiz sorgu|the execution plan|yürütme planı
A cold delivery|cold meals|soğuk yemekler|a routing mistake|rota hatası|the delivery map|teslimat haritası
Weekend orders|unexpected cancellations|beklenmedik iptaller|a stock error|stok hatası|the inventory list|envanter listesi
A blank page|empty pages|boş sayfalar|an empty cartridge|boş kartuş|the printer display|yazıcı ekranı
A distant voice|poor sound quality|düşük ses kalitesi|a damaged cable|hasarlı kablo|the technician's notes|teknisyenin notları
No room at the hotel|missing reservations|kayıp rezervasyonlar|a spelling mistake|yazım hatası|the guest list|misafir listesi
A failed upload|incomplete files|eksik dosyalar|a size limit|boyut sınırı|the error message|hata mesajı
An empty classroom|low attendance|düşük katılım|a room change|sınıf değişikliği|the notice board|duyuru panosu
Public transport|bus punctuality|otobüslerin dakikliği|cancelled journeys|iptal edilen seferler|passenger diaries|yolcu günlükleri
The digital clinic|consultation speed|muayene hızı|waiting times|bekleme süreleri|patient interviews|hasta görüşmeleri
At the library|book circulation|kitap dolaşımı|digital loans|dijital ödünç işlemleri|server logs|sunucu kayıtları
An urban forest|tree planting|ağaç dikimi|survival rates|hayatta kalma oranları|field visits|saha ziyaretleri
A language course|exam performance|sınav performansı|student withdrawals|öğrenci ayrılmaları|enrolment records|kayıt belgeleri
A safer junction|traffic safety|trafik güvenliği|near misses|kıl payı önlenen kazalar|camera footage|kamera görüntüleri
Hidden costs|energy efficiency|enerji verimliliği|installation costs|kurulum giderleri|supplier invoices|tedarikçi faturaları
The service desk|response speed|yanıt hızı|reopened cases|yeniden açılan talepler|support tickets|destek kayıtları
A new factory|productivity|üretkenlik|unpaid overtime|ücretsiz fazla mesai|staff interviews|çalışan görüşmeleri
A quieter town|noise reduction|gürültü azalması|night traffic|gece trafiği|sensor readings|sensör ölçümleri
A recycling trial|waste collection|atık toplama|contaminated loads|kirlenmiş yükler|inspection reports|denetim raporları
An online shop|customer loyalty|müşteri sadakati|returned goods|iade edilen ürünler|warehouse records|depo kayıtları
The night school|class attendance|derse katılım|late arrivals|geç gelenler|entry logs|giriş kayıtları
An open gallery|visitor numbers|ziyaretçi sayısı|repeat visits|tekrarlanan ziyaretler|ticket scans|bilet taramaları
A cleaner river|water quality|su kalitesi|seasonal changes|mevsimsel değişimler|historical samples|geçmiş örnekler
Saving a village|a housing scheme|bir konut projesi|displacement|yerinden edilme|tenants|kiracılar
Beyond the headline|a newspaper merger|bir gazete birleşmesi|editorial independence|editoryal bağımsızlık|journalists|gazeteciler
A changing coast|a harbour expansion|bir liman genişletmesi|coastal erosion|kıyı erozyonu|fishermen|balıkçılar
The new syllabus|a curriculum reform|bir müfredat reformu|teacher autonomy|öğretmen özerkliği|educators|eğitimciler
A silent archive|a digitisation project|bir dijitalleştirme projesi|access restrictions|erişim sınırlamaları|historians|tarihçiler
The empty platform|a railway closure|bir demiryolu kapanışı|rural isolation|kırsal yalnızlık|commuters|işe gidip gelenler
A fragile balance|a tourism campaign|bir turizm kampanyası|water scarcity|su kıtlığı|farmers|çiftçiler
The price of speed|a delivery contract|bir teslimat sözleşmesi|worker fatigue|çalışan yorgunluğu|couriers|kuryeler
A public promise|a pension proposal|bir emeklilik önerisi|inflation|enflasyon|retirees|emekliler
The long commute|a parking ban|bir park yasağı|accessibility|erişilebilirlik|residents|mahalle sakinleri
A shared garden|a redevelopment plan|bir dönüşüm planı|biodiversity|biyolojik çeşitlilik|ecologists|ekologlar
The theatre lease|a rent increase|bir kira artışı|cultural diversity|kültürel çeşitlilik|actors|oyuncular
A distant court|a judicial reform|bir yargı reformu|legal costs|hukuk giderleri|lawyers|avukatlar
An automated future|an automation scheme|bir otomasyon projesi|job security|iş güvencesi|technicians|teknisyenler
Invisible borders|a scholarship programme|bir burs programı|language barriers|dil engelleri|applicants|başvuru sahipleri
`);
function expandEpisodes() {
  const names =
    "Ada Leo Mia Eli Nina Jack Lara Sam Ella Tom Mina Alex May Noah Sara Ben".split(
      " ",
    );
  episodeRows.forEach(([title, x, X, y, Y, z, Z], i) => {
    const k = i < 64 ? Math.floor(i / 16) : i < 79 ? 4 : 5,
      n = names[i % 16];
    const [body, tr, q1, q2] = [
      [
        `${n} is ${y}.|There is ${x} on a bench.|It is ${z}.|A child comes back for it.`,
        `${n} ${Y}.|Bir bankın üzerinde ${X} var.|Rengi ${Z}.|Bir çocuk onu almak için geri geliyor.`,
        "Where is " + n + "?",
        "What colour is the object?",
      ],
      [
        `${n} wanted to meet ${x}.|The old address was wrong.|Luckily, ${z} offered to help.|They finally met ${y}.`,
        `${n} şu kişiyle görüşmek istedi — ${X}.|Eski adres yanlıştı.|Neyse ki ${Z} yardım teklif etti.|Sonunda ${Y} buluştular.`,
        "Where did they meet?",
        "Who helped?",
      ],
      [
        `${n} had planned the whole afternoon.|Unfortunately, the ${x} was unavailable because of ${y}.|A friend suggested an alternative.|In the end, ${n} decided to try ${z}.`,
        `${n} bütün öğleden sonrayı planlamıştı.|Ne yazık ki ${Y} nedeniyle ${X} kullanılamıyordu.|Bir arkadaş başka bir seçenek önerdi.|Sonunda ${n} şu seçeneği denemeye karar verdi — ${Z}.`,
        "What disrupted the plan?",
        "What was the alternative?",
      ],
      [
        `The first complaint concerned ${x}.|Before jumping to conclusions, ${n} examined ${z}.|The evidence pointed to ${y}.|Thanks to that discovery, the team avoided an expensive replacement.`,
        `İlk şikâyetin konusu ${X} idi.|Acele karar vermeyen ${n} şu kaynağı inceledi — ${Z}.|Kanıtların işaret ettiği neden ${Y} idi.|Ekip bu keşif sayesinde pahalı bir değişimden kurtuldu.`,
        "What caused the problem?",
        "What did " + n + " examine?",
      ],
      [
        `The committee welcomed an encouraging report on ${x}.|Yet ${n} suspected that the figures concealed a significant omission.|A closer look at ${z} confirmed that suspicion.|The original assessment had entirely overlooked ${y}.`,
        `Komite, ${X} hakkındaki umut verici raporu memnuniyetle karşıladı.|${n} ise rakamların önemli bir eksikliği gizlediğinden şüpheleniyordu.|${Z} daha yakından incelendiğinde bu şüphe doğrulandı.|İlk değerlendirmede tamamen gözden kaçan konu ${Y} idi.`,
        "What was overlooked?",
        "Which source confirmed the suspicion?",
      ],
      [
        `The debate over ${x} appeared to have run its course.|What consensus there was, however, hinged on a remarkably narrow definition of success.|It was only when ${z} intervened that the panel reconsidered its assumptions.|Their testimony brought the neglected issue of ${y} to the fore.`,
        `${X} üzerine tartışma sona ermiş görünüyordu.|Oysa mevcut uzlaşma, son derece dar bir başarı tanımına bağlıydı.|Ancak ${Z} müdahale edince kurul varsayımlarını yeniden gözden geçirdi.|İfadeleri, ihmal edilmiş bir konuyu öne çıkardı — ${Y}.`,
        "Which issue resurfaced?",
        "Who prompted the reassessment?",
      ],
    ][k];
    const lines = body.split("|").map((s, j) => [s, tr.split("|")[j]]);
    const start = [0, 16, 32, 48, 64, 79][k],
      count = k < 4 ? 16 : 15;
    const options = (col) =>
      [
        ...new Set(
          Array.from(
            { length: count },
            (_, j) => episodeRows[start + ((i - start + j * 3) % count)][col],
          ),
        ),
      ].slice(0, 4);
    const a = options(3),
      b = options(5),
      level = levels[k];
    stories.push([
      level,
      title,
      body.replaceAll("|", " "),
      tr.replaceAll("|", " "),
      q1,
      ...a,
    ]);
    if (i % 16 !== 0)
      audioLessons.push({
        level,
        title,
        lines,
        questions: [
          [q1, ...a.slice(0, 3), [1, 4, 2, 3, 4, 4][k]],
          [q2, ...b.slice(0, 3), [3, 3, 4, 2, 3, 3][k]],
        ],
      });
  });
}
expandEpisodes();
