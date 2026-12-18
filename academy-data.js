const rows = (text) =>
  text
    .trim()
    .split("\n")
    .map((line) => line.split("|"));
const grammar = rows(`
Simple Present|Rutinleri ve genel doğruları anlat. He, she, it ile olumlu fiile -s ekle.|Özne + V1 / V1-s|She checks her email every morning.|Her sabah e-postasını kontrol eder.|She _ to work every day.|walks|walked|walking|walk
Present Continuous|Şu an devam eden bir eylem için am, is veya are seç.|am / is / are + V-ing|We are fixing a bug right now.|Şu anda bir hata düzeltiyoruz.|They are _ dinner right now.|cooking|cook|cooked|cooks
Simple Past|Belirli bir geçmiş zamanda biten olaylar. Did kullanılan soruda fiil yalın kalır.|Özne + V2|I took the tram yesterday.|Dün tramvaya bindim.|Did you _ the test yesterday?|pass|passed|passes|passing
Past Continuous|Geçmişte bir anda devam etmekte olan eylemi anlat.|was / were + V-ing|I was reading when you called.|Aradığında kitap okuyordum.|We _ waiting when the bus arrived.|were|was|are|be
Present Perfect|Geçmişteki bir deneyimi veya bugünle bağlantısı süren sonucu anlat. Kesin bitmiş zaman verme.|have / has + V3|I have lost my keys.|Anahtarlarımı kaybettim.|She has just _ the file.|sent|send|sending|sends
Present Perfect Continuous|Geçmişte başlayıp hâlâ süren bir etkinliğin süresini vurgula.|have / has been + V-ing|It has been raining for hours.|Saatlerdir yağmur yağıyor.|We have been _ since noon.|working|work|worked|works
Past Perfect|Geçmişteki iki olaydan daha önce tamamlananı vurgula.|had + V3|The film had started before we arrived.|Biz varmadan film başlamıştı.|They had _ before I arrived.|left|leave|leaving|leaves
Past Perfect Continuous|Geçmişte bir noktaya kadar süren faaliyeti ve süresini vurgula.|had been + V-ing|He had been driving for hours when he stopped.|Durduğunda saatlerdir araba kullanıyordu.|I had been _ for an hour when she called.|studying|study|studied|studies
Simple Future|Anlık karar, tahmin veya söz verirken will kullan.|will + V1|I will call you after lunch.|Öğle yemeğinden sonra seni arayacağım.|I will _ the documents tomorrow.|bring|brought|bringing|brings
Future Continuous|Gelecekte belirli bir anda devam ediyor olacak eylemi anlat.|will be + V-ing|This time tomorrow I will be flying to Rome.|Yarın bu saatte Roma’ya uçuyor olacağım.|At noon I will be _ the team.|meeting|meet|met|meets
Future Perfect|Gelecekte bir son tarihe kadar tamamlanacak işi anlat.|will have + V3|We will have finished by Friday.|Cumaya kadar bitirmiş olacağız.|By then she will have _ the book.|written|write|wrote|writing
Future Perfect Continuous|Gelecekte bir noktaya gelindiğinde bir etkinliğin ne kadar süredir devam ediyor olacağını anlat.|will have been + V-ing|By June I will have been working here for a year.|Haziranda burada bir yıldır çalışıyor olacağım.|By May he will have been _ here for a year.|living|live|lived|lives
A, an, the|İlk kez sayılabilir tekil bir nesneden söz ederken a veya an kullan. Sesli sesle başlayan sözcük an alır. Bilinen nesnede the kullan.|a book · an hour · the book|I saw a cat. The cat was hungry.|Bir kedi gördüm. Kedi açtı.|It took _ hour.|an|a|many|two
Some ve any|Genelde olumlu cümlede some, olumsuz cümlede any kullan. Tekliflerde some doğal olabilir.|some water · any water|We do not have any milk.|Hiç sütümüz yok.|There are not _ seats left.|any|a|much|an
Kipler|Can yetenek veya izin, must zorunluluk, should tavsiye bildirir. Arkalarına yalın fiil gelir.|can / should / must + V1|You should save your changes.|Değişikliklerini kaydetmelisin.|Can she _ a car?|drive|drives|driving|drove
Karşılaştırmalar|Kısa sıfatlarda genellikle -er, uzun sıfatlarda more kullan. İkinci öğeyi than ile ekle.|faster than · more useful than|This route is shorter than that one.|Bu rota öbüründen daha kısa.|This car is _ than mine.|faster|fastest|fast|most fast
Birinci koşul|Gerçekleşmesi mümkün bir gelecek koşulunda if kısmı geniş zaman alır.|If + V1, will + V1|If the build passes, we will deploy.|Derleme başarılı olursa yayımlayacağız.|If he _ now, he will catch the bus.|leaves|leaving|will leaves|leave
İkinci koşul|Bugün veya gelecekte varsayımsal bir durum kur.|If + V2, would + V1|If I had time, I would travel.|Vaktim olsa seyahat ederdim.|If I knew the answer, I _ tell you.|would|have|did|am
Üçüncü koşul|Geçmişte gerçekleşmemiş bir durumun olası sonucunu anlat.|If + had + V3, would have + V3|If I had left earlier, I would have arrived on time.|Daha erken çıksaydım zamanında varırdım.|If we had tried, we would have _ .|won|win|winning|wins
Edilgen yapı|İşi yapan kişiden çok eyleme odaklan. Be fiilini zamana ve özneye göre çek.|be + V3|The issue was resolved yesterday.|Sorun dün giderildi.|The files were _ yesterday.|deleted|deleting|delete|deletes
İlgi cümleleri|İnsanlar için who, nesneler için which, sahiplik için whose kullan.|who · which · whose|The developer who helped me is here.|Bana yardım eden geliştirici burada.|I met a writer _ book won a prize.|whose|who|where|which
Dolaylı anlatım|Geçmişteki bir konuşmayı aktarırken zaman ve zamirleri bağlama göre değiştir.|said that + cümle|She said she was tired.|Yorgun olduğunu söyledi.|He told _ he was ready.|me|I|my|mine
Gerund ve infinitive|Enjoy fiilinden sonra -ing, plan fiilinden sonra to ve yalın fiil kullan.|enjoy doing · plan to do|I enjoy learning new languages.|Yeni diller öğrenmekten zevk alıyorum.|They plan _ next month.|to move|moving|moved|moves
Devrik yapı|Olumsuz anlam taşıyan never veya rarely cümlenin başına gelince yardımcı fiil özneden önce gelir.|Never + yardımcı fiil + özne|Never have I seen such a view.|Böyle bir manzara hiç görmedim.|Rarely _ we see such talent.|do|are|have been|does
`);
const verbs = `be/was, were/been/olmak
become/became/become/dönüşmek
begin/began/begun/başlamak
break/broke/broken/kırmak
bring/brought/brought/getirmek
build/built/built/inşa etmek
buy/bought/bought/satın almak
catch/caught/caught/yakalamak
choose/chose/chosen/seçmek
come/came/come/gelmek
cost/cost/cost/mal olmak
cut/cut/cut/kesmek
do/did/done/yapmak
draw/drew/drawn/çizmek
drink/drank/drunk/içmek
drive/drove/driven/araç sürmek
eat/ate/eaten/yemek
fall/fell/fallen/düşmek
feel/felt/felt/hissetmek
find/found/found/bulmak
fly/flew/flown/uçmak
forget/forgot/forgotten/unutmak
forgive/forgave/forgiven/affetmek
give/gave/given/vermek
go/went/gone/gitmek
grow/grew/grown/büyümek
have/had/had/sahip olmak
hear/heard/heard/duymak
hide/hid/hidden/saklamak
hold/held/held/tutmak
keep/kept/kept/korumak
know/knew/known/bilmek
leave/left/left/ayrılmak
lend/lent/lent/ödünç vermek
let/let/let/izin vermek
lose/lost/lost/kaybetmek
make/made/made/üretmek
mean/meant/meant/anlamına gelmek
meet/met/met/buluşmak
pay/paid/paid/ödemek
put/put/put/koymak
read/read/read/okumak
ride/rode/ridden/binmek
ring/rang/rung/çalmak
run/ran/run/koşmak
say/said/said/söylemek
see/saw/seen/görmek
sell/sold/sold/satmak
send/sent/sent/göndermek
set/set/set/ayarlamak
shake/shook/shaken/sallamak
show/showed/shown/göstermek
shut/shut/shut/kapatmak
sing/sang/sung/şarkı söylemek
sit/sat/sat/oturmak
sleep/slept/slept/uyumak
speak/spoke/spoken/konuşmak
spend/spent/spent/harcamak
stand/stood/stood/ayakta durmak
steal/stole/stolen/çalmak, hırsızlık yapmak
swim/swam/swum/yüzmek
take/took/taken/almak
teach/taught/taught/öğretmek
tell/told/told/anlatmak
think/thought/thought/düşünmek
throw/threw/thrown/fırlatmak
understand/understood/understood/anlamak
wake/woke/woken/uyanmak
wear/wore/worn/giymek
win/won/won/kazanmak
write/wrote/written/yazmak`
  .split("\n")
  .map((s) => s.split("/"));
const phrases = rows(`
wake up|uyanmak|I wake up at seven.
get up|yataktan kalkmak|I get up after the alarm rings.
put on|giymek|Put on your coat.
take off|havalanmak|The plane will take off soon.
turn on|açmak|Please turn on the light.
turn off|kapatmak|Turn off the TV before bed.
sit down|oturmak|Please sit down here.
stand up|ayağa kalkmak|Please stand up for the photo.
look for|aramak|Can you help me look for my keys?
look after|ilgilenmek|I look after my nephew on Fridays.
look up|sözlükten bakmak|Look up the word in a dictionary.
find out|öğrenmek|We need to find out what happened.
give up|vazgeçmek|Do not give up after one mistake.
pick up|gidip almak|Can you pick up the parcel?
drop off|bir yere bırakmak|I can drop you off at the station.
run out of|tüketmek|We might run out of milk.
come across|tesadüfen rastlamak|You may come across an old photo.
get along with|iyi geçinmek|I get along with my colleagues.
put off|ertelemek|Do not put off the meeting.
call off|iptal etmek|They had to call off the match.
work out|çözmek|Let us work out the answer.
figure out|anlamaya çalışıp çözmek|I cannot figure out this error.
bring up|konuyu açmak|Please bring up the budget at lunch.
carry on|devam etmek|We can carry on after the break.
set up|kurmak|Set up the test environment.
log in|oturum açmak|Log in with your email.
log out|oturumu kapatmak|Log out before leaving.
back up|yedeklemek|Back up the database first.
roll back|önceki sürüme dönmek|We may need to roll back the update.
look into|incelemek|I will look into the issue.
break down|arızalanmak|Old cars can break down.
catch up|aradaki farkı kapatmak|I need time to catch up.
cut down on|azaltmak|I want to cut down on sugar.
fill in|doldurmak|Please fill in this form.
check in|giriş işlemi yapmak|We can check in at noon.
check out|çıkış işlemi yapmak|Guests must check out by eleven.
get over|atlatmak|It took a week to get over the flu.
take over|devralmak|Can you take over this task?
hand in|teslim etmek|Hand in your report today.
point out|dikkat çekmek|Let me point out one detail.
`);
const technical = rows(`
query|sorgu|This query takes thirty seconds to run.
index|dizin|The table needs an index on the date column.
backup|yedek|We verified the backup before the update.
restore|geri yüklemek|Can we restore the latest backup?
transaction|işlem|The transaction was rolled back.
deadlock|karşılıklı kilitlenme|We found a deadlock in the log.
constraint|kısıt|The insert violates a unique constraint.
primary key|birincil anahtar|Each row has a unique primary key.
foreign key|yabancı anahtar|A foreign key links the two tables.
stored procedure|saklı yordam|The stored procedure returns a single row.
execution plan|yürütme planı|Check the execution plan for expensive operations.
database instance|veritabanı örneği|Which database instance is the app using?
timeout|zaman aşımı|A timeout occurred during the import.
connection string|bağlantı dizesi|The connection string refers to the wrong server.
remote desktop|uzak masaüstü|Please close your remote desktop session.
permission|izin|You need permission to edit this file.
deployment|dağıtım|The deployment finished without errors.
release|sürüm|This release includes a fix for the login screen.
branch|dal|Create a new branch for the feature.
merge|birleştirmek|Please merge your changes after review.
commit|değişiklik kaydı|The last commit fixes a typo.
pull request|birleştirme isteği|I left a comment on your pull request.
dependency|bağımlılık|The project has a missing dependency.
build|derleme|The build failed on the test server.
exception|istisna|The method throws an exception.
bug|yazılım hatası|We fixed a bug in the report.
breakpoint|kesme noktası|Set a breakpoint before this call.
debugging|hata ayıklama|Debugging is easier with clear logs.
unit test|birim testi|Add a unit test for empty input.
regression|önceden çalışan işlevin bozulması|The update introduced a regression.
endpoint|uç nokta|This endpoint returns a list of invoices.
request|istek|The client sends a request.
response|yanıt|The response contains a status code.
payload|ileti içeriği|The payload is too large.
cache|önbellek|The dashboard loads data from the cache.
latency|gecikme süresi|High latency affects the user experience.
throughput|birim zamanda işlenen veri miktarı|Throughput increased after the change.
outage|hizmet kesintisi|The outage lasted ten minutes.
workaround|geçici çözüm|We have a workaround for this issue.
reproduce|yeniden oluşturmak|Can you reproduce the issue on another machine?
ticket|destek kaydı|We will update the ticket after testing.
invoice|fatura|The invoice is ready to print.
inventory|stok|The inventory report shows current quantities.
warehouse|depo|The order is ready at the warehouse.
reconciliation|mutabakat|We completed the bank reconciliation.
migration|veri taşıma|The migration is scheduled for Sunday.
`);
const stories = rows(`
A1|The Blue Cup|Ada has two cups. One is blue and one is white. Every morning she drinks tea from the blue cup. Today her friend Tom is here. She gives him the white cup and makes coffee for him.|Ada’nın iki fincanı var. Biri mavi, diğeri beyaz. Her sabah mavi fincandan çay içer. Bugün arkadaşı Tom burada. Ona beyaz fincanı verip kahve hazırlıyor.|What does Tom drink?|Coffee|Tea|Water|Milk
A2|The Wrong Stop|On Saturday, Ben took a bus to the market. He was reading a message and missed his stop. He got off near a park. While he was walking back, he saw a small bakery and bought warm bread for breakfast.|Cumartesi günü Ben pazara gitmek için otobüse bindi. Mesaj okurken durağını kaçırdı. Bir parkın yakınında indi. Geri yürürken küçük bir fırın gördü ve kahvaltı için sıcak ekmek aldı.|Why did Ben miss his stop?|He was reading a message.|He was asleep.|He was buying bread.|The bus was late.
B1|An Unexpected Guest|When the rain started, Ela heard a strange sound at the door. A wet dog was sitting outside. She gave it a towel, then noticed a phone number on its collar. Within twenty minutes, a relieved neighbour arrived. He had been looking for the dog since sunrise.|Yağmur başladığında Ela kapıda tuhaf bir ses duydu. Dışarıda ıslak bir köpek oturuyordu. Ona havlu verdi, ardından tasmasındaki telefon numarasını fark etti. Yirmi dakika geçmeden rahatlamış bir komşu geldi. Güneş doğduğundan beri köpeği arıyordu.|How did Ela find the owner?|She used the number on the collar.|She posted a photo.|She visited the vet.|She followed the dog.
B2|The Friday Release|Just before the team was due to release an update, a customer reported that some invoices appeared twice. The developers could not reproduce the problem until they tested a slow connection. The client was sending the same request again. Rather than risk duplicate payments, the team postponed the release.|Ekip güncellemeyi yayımlamak üzereyken bir müşteri bazı faturaların iki kez göründüğünü bildirdi. Geliştiriciler yavaş bir bağlantıyı deneyene kadar hatayı yeniden oluşturamadı. İstemci aynı isteği tekrar gönderiyordu. Ekip çift ödeme riskini almamak için sürümü erteledi.|What exposed the problem?|Testing a slow connection|Changing the invoice date|Installing an update|Restarting a printer
C1|An Empty Square|The council had expected the renovated square to attract crowds. Yet by noon the benches were invariably empty. A student observing the site pointed out that the new trees cast almost no shade. Once temporary canopies were installed, people began lingering over lunch. The design had accounted for movement but overlooked comfort.|Belediye yenilenen meydanın kalabalıkları çekeceğini düşünmüştü. Oysa öğlenleri banklar hep boştu. Alanı gözlemleyen bir öğrenci yeni ağaçların neredeyse hiç gölge sağlamadığını belirtti. Geçici tenteler kurulunca insanlar öğle yemeklerinde daha uzun kalmaya başladı. Tasarım hareketi hesaba katmış ama konforu gözden kaçırmıştı.|What had the planners underestimated?|The importance of shade|The cost of benches|The size of the crowd|The distance to work
C2|The Missing Footnote|The editor had praised the essay for its apparent certainty. Only when the author restored a footnote, inadvertently omitted during revision, did the argument regain its original nuance. What had seemed a sweeping indictment of public spending was, in fact, a narrowly framed objection to a single procurement rule. The omission had made the prose more decisive at the expense of precision.|Editör yazıyı görünürdeki kesinliği nedeniyle övmüştü. Yazar düzenleme sırasında yanlışlıkla çıkarılan bir dipnotu geri koyunca sav ilk inceliğine yeniden kavuştu. Kamu harcamalarına yöneltilmiş kapsamlı bir suçlama gibi görünen şey, aslında tek bir satın alma kuralına yönelik dar kapsamlı bir itirazdı. Eksiklik, kesinlik pahasına metni daha iddialı kılmıştı.|What did the footnote clarify?|The limited scope of the criticism|The editor’s background|The cost of publication|The date of the revision
`);
