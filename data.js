const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
const words = [
  "water:su bread:ekmek apple:elma coffee:kahve milk:süt chair:sandalye table:masa friend:arkadaş window:pencere school:okul yellow:sarı happy:mutlu kitchen:mutfak book:kitap morning:sabah dog:köpek sister:kız_kardeş family:aile garden:bahçe city:şehir house:ev phone:telefon shoes:ayakkabılar door:kapı teacher:öğretmen lunch:öğle_yemeği dinner:akşam_yemeği breakfast:kahvaltı sky:gökyüzü street:sokak train:tren sun:güneş cat:kedi mother:anne father:baba brother:erkek_kardeş hot:sıcak cold:soğuk small:küçük big:büyük blue:mavi red:kırmızı green:yeşil clean:temiz bus:otobüs rice:pirinç egg:yumurta fish:balık juice:meyve_suyu car:araba",
  "ticket:bilet journey:yolculuk luggage:bagaj cheap:ucuz expensive:pahalı order:sipariş weather:hava_durumu hungry:aç arrive:varmak borrow:ödünç_almak invite:davet_etmek neighbour:komşu forget:unutmak usually:genellikle crowded:kalabalık choose:seçmek receipt:fiş almost:neredeyse ready:hazır enough:yeterli wallet:cüzdan bakery:fırın floor:zemin thirsty:susamış cloudy:bulutlu station:istasyon corner:köşe bridge:köprü message:mesaj decide:karar_vermek carry:taşımak return:geri_dönmek repair:tamir_etmek delicious:lezzetli across:karşıya polite:kibar careful:dikkatli early:erken late:geç suddenly:aniden heavy:ağır passenger:yolcu promise:söz_vermek vacation:tatil noisy:gürültülü suitcase:valiz museum:müze bill:hesap foreign:yabancı empty:boş",
  "avoid:kaçınmak improve:geliştirmek suggest:önermek reliable:güvenilir decision:karar experience:deneyim achieve:başarmak purpose:amaç instead:yerine opportunity:fırsat compare:karşılaştırmak delay:gecikme afford:parası_yetmek expect:ummak probably:muhtemelen support:destek challenge:zorluk request:talep grateful:minnettar explain:açıklamak arrange:düzenlemek protect:korumak consider:göz_önünde_bulundurmak manage:yönetmek realize:fark_etmek mention:bahsetmek apologize:özür_dilemek available:mevcut suitable:uygun common:yaygın courage:cesaret confidence:özgüven concern:endişe solution:çözüm appointment:randevu advantage:avantaj community:topluluk attitude:tutum average:ortalama destination:varış_noktası require:gerektirmek offer:teklif_etmek refuse:reddetmek remind:hatırlatmak attend:katılmak reduce:azaltmak depend:bağlı_olmak behaviour:davranış responsibility:sorumluluk despite:rağmen",
  "negotiate:müzakere_etmek maintain:sürdürmek evidence:kanıt approach:yaklaşım efficient:verimli consequence:sonuç accurate:doğru_ve_kesin reluctant:isteksiz justify:gerekçelendirmek aware:farkında estimate:tahmin_etmek prevent:önlemek persuade:ikna_etmek demand:talep dispute:anlaşmazlık impact:etki benefit:fayda priority:öncelik relevant:ilgili outcome:netice assess:değerlendirmek implement:uygulamak encounter:karşılaşmak resolve:çözmek ensure:sağlamak obtain:elde_etmek emphasize:vurgulamak demonstrate:göstermek distinguish:ayırt_etmek contribute:katkıda_bulunmak establish:kurmak investigate:araştırmak evaluate:değerlendirmeye_almak expand:genişletmek lack:eksiklik assumption:varsayım framework:çerçeve deadline:son_tarih revenue:gelir expense:gider capacity:kapasite shortage:kıtlık essential:zorunlu significant:önemli consistent:tutarlı temporary:geçici previous:önceki eventually:sonunda nevertheless:yine_de roughly:yaklaşık_olarak",
  "ambiguous:belirsiz compelling:ikna_edici scrutiny:ayrıntılı_inceleme feasible:uygulanabilir substantial:kayda_değer undermine:zayıflatmak inherent:doğasında_var_olan coherent:tutarlı allocate:tahsis_etmek inevitable:kaçınılmaz resilient:dayanıklı discrepancy:tutarsızlık advocate:savunmak constraint:kısıt subtle:ince_ve_belirsiz insight:içgörü implication:dolaylı_sonuç rigorous:titiz consensus:uzlaşma acknowledge:kabul_etmek anticipate:öngörmek reluctance:isteksizlik consolidate:pekiştirmek comply:uymak facilitate:kolaylaştırmak disregard:göz_ardı_etmek interpret:yorumlamak articulate:açıkça_ifade_etmek diminish:azalmak contradict:çelişmek defensible:savunulabilir vulnerability:savunmasızlık incentive:teşvik threshold:eşik accountability:hesap_verebilirlik integrity:bütünlük tendency:eğilim transparency:şeffaflık distinction:ayrım relevance:ilgililik plausible:akla_yatkın arbitrary:keyfî profound:derin explicit:açıkça_belirtilmiş prevailing:hâkim_olan marginal:çok_küçük preliminary:ön_hazırlık_niteliğinde notably:özellikle arguably:tartışmaya_açık_biçimde predominantly:ağırlıklı_olarak",
  "ubiquitous:her_yerde_bulunan conjecture:varsayım tacit:örtük ostensibly:görünüşte mitigate:hafifletmek equivocal:iki_anlamlı meticulous:çok_titiz juxtapose:yan_yana_koymak cogent:inandırıcı disparate:birbirinden_farklı elusive:kavranması_güç conundrum:çetrefilli_sorun exacerbate:kötüleştirmek impeccable:kusursuz prudent:ihtiyatlı succinct:özlü vindicate:haklılığını_kanıtlamak tenuous:zayıf_temelli pervasive:yaygın refute:çürütmek alleviate:hafifletmek scrutinize:ince_eleyip_sık_dokumak corroborate:kanıtla_desteklemek circumvent:etrafından_dolanmak delineate:sınırlarını_çizmek preclude:olanaksız_kılmak reconcile:uzlaştırmak disparage:küçümsemek epitomize:tipik_örneği_olmak relinquish:vazgeçmek substantiate:kanıtla_doğrulamak ambivalence:ikirciklilik fallacy:mantık_yanılgısı caveat:çekince hindsight:geriye_dönük_kavrayış predicament:çıkmaz intricacy:giriftlik nuance:ince_anlam_farkı volatility:oynaklık propensity:yatkınlık inadvertent:kasıtsız insidious:sinsi austere:gösterişsiz lucid:anlaşılır redundant:gereksiz_ve_fazladan transient:geçici unwarranted:yetersiz_gerekçeli vehement:şiddetli indisputably:tartışmasız unwittingly:farkında_olmadan",
].map((s) => s.split(" ").map((pair) => pair.replaceAll("_", " ").split(":")));
// Each turn includes a model answer and the key ideas the practice partner can recognize.
const scenarios = [
  [
    "Kafede sipariş",
    "İçeceğini seç, siparişini İngilizce tamamla.",
    [
      [
        "Hi! What would you like to drink?",
        "I'd like a coffee, please.",
        "coffee|tea|latte|milk|water|juice|espresso|mocha|cappuccino|chocolate|lemonade|americano|soda",
      ],
      [
        "What size would you like?",
        "A small one, please.",
        "small|medium|large|big|regular|tall",
      ],
      [
        "Would you like anything to eat?",
        "Yes, a sandwich, please.",
        "yes|no|nothing|sandwich|cake|cookie|bread|bagel|muffin|croissant",
      ],
      ["For here or to go?", "To go, please.", "here|go|takeaway|away|in"],
    ],
    "Great, your order will be ready in a minute!",
  ],
  [
    "Otelde giriş",
    "Rezervasyonunu doğrula ve oda seç.",
    [
      [
        "Welcome! Do you have a reservation?",
        "Yes, I booked a room.",
        "yes|no|book|reservation",
      ],
      [
        "How many nights would you like to stay?",
        "I'd like to stay for two nights.",
        "night|week|one|two|three|four|five|six|seven|[0-9]",
      ],
      [
        "Would you prefer a quiet room or a sea view?",
        "I'd prefer a quiet room.",
        "quiet|sea|view|either|both",
      ],
      [
        "When would you like breakfast?",
        "At eight in the morning.",
        "morning|eight|seven|nine|ten|breakfast|noon|[0-9]",
      ],
    ],
    "Here's your key. Enjoy your stay!",
  ],
  [
    "Uçuş gecikmesi",
    "Gecikmeyi anlat ve başka bir uçuş iste.",
    [
      [
        "Hello, what seems to be the problem with your flight?",
        "My flight has been delayed for two hours.",
        "delay|late|cancel|miss|flight",
      ],
      [
        "How has that affected your plans?",
        "I might miss my connecting flight.",
        "miss|meeting|late|connect|plans|hotel|work|train",
      ],
      [
        "Would you prefer a refund or another flight? Why?",
        "Another flight, because I need to get home.",
        "refund|flight|money|ticket|book|home",
      ],
      [
        "What time do you need to arrive by?",
        "I need to arrive before midnight.",
        "by |before|tomorrow|tonight|noon|morning|[0-9]|evening",
      ],
    ],
    "Thanks. I'll check which options are available.",
  ],
  [
    "İş görüşmesi",
    "Deneyimini anlat ve bir soruna çözüm öner.",
    [
      [
        "Tell me about a project you are proud of.",
        "I built a web app that helps people learn English.",
        "*",
      ],
      [
        "What was the toughest obstacle and why?",
        "We had a tight deadline and limited resources.",
        "*",
      ],
      [
        "How did you persuade your team to adopt your solution?",
        "I demonstrated a prototype and compared the results.",
        "*",
      ],
      [
        "What would you do differently next time?",
        "I would involve users earlier in the process.",
        "*",
      ],
    ],
    "Thank you for walking me through your experience.",
  ],
  [
    "Uzaktan çalışma",
    "Bir çalışma modeli savun ve itirazları yanıtla.",
    [
      [
        "What policy would you propose for a hybrid workplace?",
        "I would let teams decide when to meet in person.",
        "*",
      ],
      [
        "How would you reconcile flexibility with accountability?",
        "I would measure outcomes instead of time spent online.",
        "*",
      ],
      [
        "What if junior staff struggle to find mentors?",
        "We could allocate weekly time for one-on-one coaching.",
        "*",
      ],
      [
        "What evidence would make you reconsider your proposal?",
        "A sustained decline in retention would warrant a review.",
        "*",
      ],
    ],
    "That gives us a proposal we can test.",
  ],
  [
    "Kamu politikası ve etik",
    "Bir iddiayı savun, karşı görüşü değerlendir.",
    [
      [
        "To what extent should algorithms influence public policy?",
        "Their role should be advisory, subject to independent scrutiny.",
        "*",
      ],
      [
        "What assumption underpins your argument?",
        "I assume that democratic legitimacy requires meaningful human oversight.",
        "*",
      ],
      [
        "Could human oversight simply compound existing biases?",
        "It could, unless reviewers are empowered to challenge underlying assumptions.",
        "*",
      ],
      [
        "How would you qualify your original claim in light of that objection?",
        "I would distinguish between routine decisions and those affecting civil liberties.",
        "*",
      ],
    ],
    "Thank you. That distinction is worth exploring further.",
  ],
];
// A second route per level for further practice.
const extra = [
  [
    "Tanışma",
    "What is your name?|My name is Alex.",
    "Where are you from?|I am from Turkey.",
    "What is your favourite colour?|My favourite colour is blue.",
  ],
  [
    "Hafta sonu",
    "What did you do last weekend?|I visited my family.",
    "Who did you spend time with?|I spent time with my sister.",
    "What will you do next weekend?|I will go to the cinema.",
  ],
  [
    "Şehir turu",
    "What should I visit in your city?|You should visit the old town.",
    "How can I get there?|You can take the tram.",
    "Why do you recommend it?|It has beautiful buildings and great food.",
  ],
  [
    "Maaş görüşmesi",
    "What salary range are you looking for?|I am looking for a salary that reflects my experience.",
    "How would you justify that figure?|My last project significantly reduced our operating costs.",
    "Which benefits would you consider instead?|I would consider flexible hours and additional leave.",
  ],
  [
    "Sürdürülebilirlik",
    "How would you cut traffic in a major city?|I would prioritise investment in reliable public transport.",
    "Who might be disadvantaged by that policy?|Residents on the outskirts might see fewer immediate benefits.",
    "How would you measure success?|I would track average journey times across income groups.",
  ],
  [
    "Sanat ve özgünlük",
    "Can a derivative work ever be truly original?|Originality arguably lies in the reinterpretation of familiar material.",
    "What is the strongest objection to that view?|Critics may contend that reinterpretation merely disguises a lack of invention.",
    "How would you draw the line between influence and imitation?|I would examine whether the work transforms its source in a meaningful way.",
  ],
].map(([title, ...turns]) => [
  title,
  "Örneklerden yararlanarak İngilizce cevap ver.",
  turns.map((t) => [...t.split("|"), "*"]),
  "Thanks for the conversation!",
]);
// Offline conversation prompts grouped by topic and difficulty band.
const topics = [
  [
    /\b(job|work|office|project|developer|software|coding|code|programming|computer)\b/i,
    "work",
    [
      "What do you do every day?",
      "Which part of your job do you like best?",
      "What are you working on this week?",
    ],
    [
      "What problem did you solve recently?",
      "How did you learn the skills you use at work?",
      "What would you change about your workplace?",
    ],
    [
      "How would you defend your approach to a sceptical colleague?",
      "What trade-offs do you face in your work?",
      "Which tasks should remain in human hands, and why?",
    ],
  ],
  [
    /\b(food|eat|cook|dinner|lunch|coffee|pizza|tea|breakfast|pasta)\b/i,
    "food",
    [
      "What is your favourite dish?",
      "Who cooks at home?",
      "What do you drink with it?",
    ],
    [
      "How do you normally prepare it?",
      "Which local restaurant would you recommend and why?",
      "What meal reminds you of your childhood?",
    ],
    [
      "How does cuisine shape a sense of belonging?",
      "Should restaurants prioritise local produce over affordability?",
      "How might food traditions evolve as cities become more diverse?",
    ],
  ],
  [
    /\b(game|games|gaming|play|football|sport|sports|music|movie|movies|film|watch|read|hobby|hobbies)\b/i,
    "hobbies",
    [
      "What is your favourite one?",
      "Who do you enjoy it with?",
      "When do you have time for it?",
    ],
    [
      "How did you get into that hobby?",
      "What would you recommend to a beginner?",
      "How do you fit it into your schedule?",
    ],
    [
      "What makes this pastime more rewarding than other forms of entertainment?",
      "How has technology changed this experience?",
      "Which criticism of this pastime do you find most persuasive?",
    ],
  ],
  [
    /\b(travel|visit|city|trip|istanbul|turkey|london|holiday|live|from)\b/i,
    "places",
    [
      "What is your city like?",
      "Where do you like to go?",
      "Is it far from your home?",
    ],
    [
      "What should a visitor do there first?",
      "How has your city changed in recent years?",
      "Where would you live if you could move anywhere?",
    ],
    [
      "What tensions arise between tourism and local needs?",
      "How can cities preserve their character as they grow?",
      "What would convince you to relocate permanently?",
    ],
  ],
  [
    /\b(family|friends?|parents|girlfriend|brother|sister|mother|father)\b/i,
    "friends and family",
    [
      "What do you do together?",
      "How often do you meet?",
      "What makes you laugh?",
    ],
    [
      "Can you describe a happy memory together?",
      "Which qualities do you value in a friend?",
      "How do you stay in touch when you are busy?",
    ],
    [
      "How do shared experiences shape lasting friendships?",
      "When can honest advice damage a relationship?",
      "How do social expectations influence the way people spend time together?",
    ],
  ],
  [
    /./,
    "English",
    [
      "What do you like to do?",
      "What do you find hard in English?",
      "What did you do today?",
      "Where are you from?",
    ],
    [
      "What motivates you to learn English?",
      "When did you last use English in real life?",
      "What would you like to be able to do in six months?",
      "How do you spend your free time?",
    ],
    [
      "What would fluency allow you to achieve that you cannot do today?",
      "What makes an argument persuasive in a second language?",
      "How might translation tools affect language learning?",
      "What belief have you recently reconsidered, and why?",
    ],
  ],
];
