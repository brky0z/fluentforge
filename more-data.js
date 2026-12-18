// Örnek ve boşluk sorusu aynı kalıba bağlıdır. Köşeli parantez doğru yanıtı belirtir.
const lessonPatterns = rows(`
Özne zamirleri|[She] is my sister.|O benim kız kardeşim.|Fiilden önce özne biçimi gelir.|Her/Hers/Herself
Nesne zamirleri|Please call [me] tonight.|Lütfen bu gece beni ara.|Fiilin nesnesi olarak me kullan.|I/my/mine
İyelik sıfatları|We love [our] school.|Okulumuzu seviyoruz.|İsimden önce our kullanılır.|ours/us/we
İyelik zamirleri|That coat belongs to me. It is [mine].|O palto bana ait. Benim.|Arkasından isim gelmiyorsa mine kullan.|my/me/I
Dönüşlü zamirler|He taught [himself] English.|Kendi kendine İngilizce öğrendi.|Özne ve nesne aynı kişiyse dönüşlü zamir kullan.|herself/itself/themselves
İşaret sözcükleri|[These] shoes here are new.|Buradaki ayakkabılar yeni.|Yakındaki çoğul nesneler için these kullan.|This/That/It
Kuralsız çoğullar|Three [children] are outside.|Üç çocuk dışarıda.|Child sözcüğünün çoğulu children olur.|child/childs/childes
There is ve are|There [are] two chairs here.|Burada iki sandalye var.|Birden fazla nesne için are seç.|is/am/be
Emir cümleleri|Please [open] the door.|Lütfen kapıyı aç.|Emir verirken yalın fiili kullan.|opens/opened/opening
Soru sözcükleri|[Where] do you live? In Ankara.|Nerede yaşıyorsun? Ankara’da.|Yer sorusu için where kullan.|Who/When/Why
Saat edatları|The train leaves [at] noon.|Tren öğlen kalkar.|At noon sabit bir zaman kalıbıdır.|in/on/by the
Gün edatları|We meet [on] Mondays.|Pazartesileri buluşuruz.|Gün isimlerinin önünde on kullan.|in/at/to
Ay edatları|My birthday is [in] May.|Doğum günüm mayısta.|Aylar için in kullan.|on/at/for
Sayılamayan isimler|How [much] milk is left?|Ne kadar süt kaldı?|Sayılamayan isimleri much ile sor.|many/few/several
Sayılabilen isimler|How [many] books did you buy?|Kaç kitap aldın?|Çoğul sayılabilir isimlerde many kullan.|much/little/any
Sıklık zarfları|He [never] eats meat.|Hiç et yemez.|Never temel fiilden önce olumsuz sıklık verir.|no/nothing/not
Kısa cevaplar|Do you play tennis? Yes, I [do].|Tenis oynar mısın? Evet.|Kısa cevapta sorudaki yardımcı fiil tekrarlanır.|play tennis do/am/does
Plan anlatma|I am going [to] visit Rome.|Roma’yı ziyaret edeceğim.|Be going to sonrasında yalın fiil gelir.|for/at/of
Geçmiş alışkanlık|We used [to] play here.|Eskiden burada oynardık.|Used to artık sürmeyen alışkanlığı anlatır.|for/at/in
Alışkın olmak|She is used to [working] late.|Geç saatlere kadar çalışmaya alışkın.|Be used to sonrasında fiile ing gelir.|work/worked/works
Öneri vermek|You should [rest] today.|Bugün dinlenmelisin.|Should ile yalın fiil kullan.|rested/rests/resting
Zorunluluk|He [has] to wear a uniform.|Üniforma giymek zorunda.|Üçüncü tekil şahısta have to yerine has to gelir.|have/having/haves
Yasaklar|You [must not] smoke here. It is forbidden.|Burada sigara içmemelisin. Yasak.|Must not kesin yasak anlatır.|need to/have to/ought to
Rica kalıpları|Would you mind [closing] the door?|Kapıyı kapatır mısın?|Mind ardından ing alır.|to close/close/closed
Yeterlilik|She is old [enough] to drive.|Araba kullanacak yaşta.|Enough sıfattan sonra gelir.|very/many/much
Aşırılık|It is [too] cold to swim.|Yüzmek için hava fazla soğuk.|Too ve sıfat bir engeli anlatabilir.|enough/many/much
Eşitlik|He is as tall [as] his brother.|Erkek kardeşi kadar uzun.|İki as arasında sıfatın yalın hâli gelir.|than/like/so
Üstünlük derecesi|This is the [best] book here.|Buradaki en iyi kitap bu.|Good sıfatı düzensiz olarak best olur.|better/gooder/more good
Durum zarfları|She speaks English [fluently].|İngilizceyi akıcı konuşur.|Eylemin nasıl yapıldığını zarf anlatır.|fluent/fluency/fluentness
Süre ve başlangıç|I have lived here [since] 2019.|2019’dan beri burada yaşıyorum.|Since başlangıç noktası verir.|for/during/while
Süre ölçüsü|I have known him [for] ten years.|Onu on yıldır tanıyorum.|For süre miktarını gösterir.|since/while/from
Henüz ve çoktan|Has the bus arrived [yet]?|Otobüs geldi mi?|Yet soru sonunda kullanılabilir.|ever since/still not/never once
Sıfırıncı koşul|If you heat ice, it [melts].|Buzu ısıtırsan erir.|Genel sonuçlarda iki taraf da geniş zamanda olabilir.|melting/melt/to melt
Zaman bağlaçları|I will call when I [arrive].|Varınca arayacağım.|Gelecek anlamlı when cümlesinde geniş zaman kullan.|will arrive/arriving/to arrive
Amaç bildirme|I left early in order [to] catch the bus.|Otobüse yetişmek için erken çıktım.|In order to amaç belirtir.|for/that/of
Neden bildirme|The game stopped because [of] the rain.|Oyun yağmur nedeniyle durdu.|İsim grubundan önce because of gelir.|from/for/with
Zıtlık bağlaçları|[Although] it was late, we stayed.|Geç olmasına rağmen kaldık.|Although tam bir yan cümle alır.|Despite/In spite of/Because of
Edatla zıtlık|Despite [being] tired, she worked.|Yorgun olmasına rağmen çalıştı.|Despite ardından isim veya ing gelir.|be/to be/was
İkili bağlaçlar|Either call me [or] send a text.|Ya beni ara ya mesaj gönder.|Either ve or iki alternatif sunar.|nor/but/so
Olumsuz ikililer|Neither Leo [nor] Ada agreed.|Ne Leo ne Ada kabul etti.|Neither ile nor birlikte kullanılır.|or/and/so
Soru ekleri|You are ready, [aren't you]?|Hazırsın, değil mi?|Olumlu cümleyi olumsuz soru eki izler.|are you/is he/do they
Dolaylı sorular|Do you know where [she lives]?|Nerede yaşadığını biliyor musun?|Dolaylı soruda düz cümle dizilimini koru.|does she live/she live/lives she
Sahiplik bildiren ilgi zamiri|I met a writer [whose] novel won a prize.|Romanı ödül kazanan bir yazarla tanıştım.|Whose iki isim arasında sahiplik kurar.|which/who/whom
Yer bildiren ilgi zarfı|This is the village [where] I grew up.|Büyüdüğüm köy burası.|Yer anlatan yan cümlede where kullan.|whose/who/what
Yaptırma yapısı|I had my phone [repaired].|Telefonumu tamir ettirdim.|Have ile nesneden sonra V3 başkasına yaptırmayı anlatır.|repair/repairs/to repair
İzin vermek|They let us [leave] early.|Erken ayrılmamıza izin verdiler.|Let ardından nesne ve yalın fiil kullan.|to leave/left/leaves
Zorlamak|The coach made us [run].|Antrenör bizi koşturdu.|Etken make yapısında fiil yalın kalır.|to run/ran/runs
Geçmişe dair çıkarım|She must have [forgotten] the date.|Tarihi unutmuş olmalı.|Must have ardından V3 gelir.|forget/forgot/forgetting
Geçmişte pişmanlık|I should [have] called you.|Seni aramalıydım.|Should have ve V3 geçmiş bir tercihi değerlendirir.|has/had/having
Keşke yapısı|I wish I [knew] the answer now.|Keşke şimdi cevabı bilsem.|Şimdiki gerçek dışı dilekte geçmiş biçim kullan.|know/will know/knowing
Geçmişte dilek|I wish I had [taken] the train.|Keşke trene binseydim.|Geçmişteki pişmanlık için had ve V3 kullan.|took/take/taking
Tercih bildirme|I would rather [stay] home.|Evde kalmayı tercih ederim.|Would rather ardından yalın fiil gelir.|staying/to stay/stayed
Karma koşul|If I had studied medicine, I [would be] a doctor now.|Tıp okumuş olsaydım şimdi doktor olurdum.|Geçmişteki şartın bugünkü sonucunu would ve yalın fiille anlat.|will have been/am being/had been
Vurgu cümleleri|It was Ada [who] solved the puzzle.|Bulmacayı çözen Ada’ydı.|Kişiye vurgu yaparken it was ve who kullanılabilir.|where/whose/what
Dilek kipi|They insist that he [be] present.|Orada bulunmasında ısrar ediyorlar.|Resmî talep cümlesinde özneye rağmen yalın fiil kullanılabilir.|being/to be/been
Koşulda devriklik|[Had] I known, I would have called.|Bilseydim arardım.|If kaldırıldığında had öznenin önüne geçebilir.|Have/Did/Was
`);
for (const [title, pattern, tr, note, wrong] of lessonPatterns) {
  const answer = pattern.match(/\[(.+?)\]/)[1];
  grammar.push([
    title,
    note,
    pattern.replace(/\[.+?\]/, "…"),
    pattern.replace(/[\[\]]/g, ""),
    tr,
    pattern.replace(/\[.+?\]/, "_"),
    answer,
    ...wrong.split("/"),
  ]);
}
