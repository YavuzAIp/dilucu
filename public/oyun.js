// Dilucu: konular ve oyun kuralları. Hem sunucu (Node) hem tarayıcı aynı dosyayı kullanır.
(function (g) {
'use strict';
// Yeni konu eklemek için: 'Konu başlığı': 'cevap, cevap, cevap|diğer yazılışı|başka adı'
const KONULAR = {
'Buzdolabında bulunan bir şey': 'süt, yumurta, peynir|beyaz peynir|kaşar, tereyağı|yağ, yoğurt, su, salça, zeytin, domates, salatalık, biber, limon, reçel, ketçap, mayonez, hardal, sucuk, salam, sosis, et|kıyma, tavuk, balık, marul, maydanoz, havuç, elma, kola, ayran, meyve suyu, soda|maden suyu, turşu, buz, dondurma, bal, çikolata, kaymak, yemek|tencere, pasta, soğan, mantar, brokoli, ıspanak, dereotu, nane, krema, sos, üzüm, portakal, lahana, pırasa',
'Türkiye\'de bir il': 'adana, adıyaman, afyonkarahisar|afyon, ağrı, aksaray, amasya, ankara, antalya, ardahan, artvin, aydın, balıkesir, bartın, batman, bayburt, bilecik, bingöl, bitlis, bolu, burdur, bursa, çanakkale, çankırı, çorum, denizli, diyarbakır, düzce, edirne, elazığ, erzincan, erzurum, eskişehir, gaziantep|antep, giresun, gümüşhane, hakkari, hatay, ığdır, ısparta, istanbul, izmir, kahramanmaraş|maraş, karabük, karaman, kars, kastamonu, kayseri, kırıkkale, kırklareli, kırşehir, kilis, kocaeli|izmit, konya, kütahya, malatya, manisa, mardin, mersin|içel, muğla, muş, nevşehir, niğde, ordu, osmaniye, rize, sakarya|adapazarı, samsun, siirt, sinop, sivas, şanlıurfa|urfa, şırnak, tekirdağ, tokat, trabzon, tunceli|dersim, uşak, van, yalova, yozgat, zonguldak',
'İstanbul\'un bir ilçesi': 'kadıköy, beşiktaş, üsküdar, şişli, fatih, beyoğlu, adalar, arnavutköy, ataşehir, avcılar, bağcılar, bahçelievler, bakırköy, başakşehir, bayrampaşa, beykoz, beylikdüzü, büyükçekmece, çatalca, çekmeköy, esenler, esenyurt, eyüpsultan|eyüp, gaziosmanpaşa, güngören, kağıthane, kartal, küçükçekmece, maltepe, pendik, sancaktepe, sarıyer, silivri, sultanbeyli, sultangazi, şile, tuzla, ümraniye, zeytinburnu',
'Bir Avrupa ülkesi': 'almanya, fransa, italya, ispanya, portekiz, ingiltere|birleşik krallık|büyük britanya|iskoçya|galler, irlanda, hollanda, belçika, lüksemburg, isviçre, avusturya, polonya, çekya|çek cumhuriyeti, slovakya, slovenya, macaristan, romanya, bulgaristan, yunanistan, türkiye, hırvatistan, sırbistan, bosna hersek|bosna, karadağ, kosova, arnavutluk, kuzey makedonya|makedonya, ukrayna, moldova, belarus|beyaz rusya, rusya, litvanya, letonya, estonya, finlandiya, isveç, norveç, danimarka, izlanda, malta, monako, andorra, san marino, vatikan, lihtenştayn, kıbrıs',
'Bir Asya ülkesi': 'çin, japonya, hindistan, güney kore|kore, kuzey kore, moğolistan, tayland, vietnam, laos, kamboçya, myanmar, malezya, singapur, endonezya, filipinler, brunei, doğu timor, bangladeş, nepal, butan, sri lanka, maldivler, pakistan, afganistan, iran, ırak, suriye, lübnan, ürdün, israil, filistin, suudi arabistan, yemen, umman, katar, bahreyn, kuveyt, birleşik arap emirlikleri|bae, türkiye, azerbaycan, gürcistan, ermenistan, kazakistan, özbekistan, türkmenistan, kırgızistan, tacikistan, rusya, tayvan',
'Dünyadan bir başkent': 'ankara, londra, paris, berlin, roma, madrid, lizbon, atina, sofya, bükreş, belgrad, budapeşte, viyana, prag, varşova, moskova, kiev|kyiv, minsk, oslo, stockholm, kopenhag, helsinki, tallinn, riga, vilnius, dublin, brüksel, amsterdam, bern, zagreb, saraybosna, üsküp, tiran, priştine, podgorica, bakü, tiflis, erivan, tahran, bağdat, şam, beyrut, amman, riyad, doha, abu dabi, kuveyt, maskat, kahire, tunus, cezayir, rabat, trablus, nairobi, addis ababa, tokyo, pekin, seul, yeni delhi|delhi, islamabad, kabil, taşkent, astana, bişkek, aşkabat, duşanbe, bangkok, hanoi, manila, cakarta, kuala lumpur, washington, ottawa, meksiko, havana, buenos aires, brasilia, santiago, lima, bogota, karakas, kanberra, wellington, lefkoşa, reykjavik, ulan batur',
'Bir meyve': 'elma, armut, muz, portakal, mandalina, limon, greyfurt, çilek, kiraz, vişne, erik, kayısı, şeftali, nektarin, üzüm, karpuz, kavun, incir, nar, ayva, kivi, ananas, mango, avokado, hurma, dut, böğürtlen, ahududu, yaban mersini, muşmula, yenidünya|malta eriği, kestane, papaya, hindistan cevizi, kızılcık, turunç, trabzon hurması|cennet hurması, iğde, alıç, pomelo, bergamot, ejder meyvesi, frenk üzümü, çarkıfelek',
'Bir sebze': 'domates, salatalık|hıyar, biber, patlıcan, kabak, havuç, patates, soğan, sarımsak, ıspanak, marul, lahana, karnabahar, brokoli, pırasa, kereviz, enginar, bamya, fasulye|taze fasulye, bezelye, bakla, turp, pancar, roka, maydanoz, dereotu, nane, semizotu, pazı, kuşkonmaz, mısır, şalgam, yer elması, brüksel lahanası, tere, göbek salata, mantar, bal kabağı',
'Bir evcil ya da çiftlik hayvanı': 'kedi, köpek, inek, öküz, boğa, koyun, koç, kuzu, keçi, oğlak, at, eşek, katır, manda, deve, tavuk, horoz, civciv, hindi, kaz, ördek, tavşan, balık, muhabbet kuşu, kanarya, papağan, hamster, kaplumbağa, güvercin, arı, buzağı|dana, tay, domuz, lama, alpaka, bıldırcın, devekuşu, iguana, ginepig, beç tavuğu',
'Vahşi doğada yaşayan bir hayvan': 'aslan, kaplan, leopar, çita, jaguar, puma, ayı, kutup ayısı, kurt, tilki, çakal, sırtlan, fil, zürafa, zebra, gergedan, su aygırı, timsah, yılan, geyik, ceylan, antilop, maymun, goril, şempanze, orangutan, panda, koala, kanguru, vaşak, porsuk, kirpi, sincap, domuz|yaban domuzu, bizon, kartal, şahin, baykuş, akbaba, gelincik, kunduz, rakun, kokarca, armadillo, tapir, lemur, karaca, bufalo, köstebek, bukalemun, akrep, penguen, fok',
'Bir kuş': 'serçe, güvercin, karga, martı, kartal, şahin, doğan, atmaca, baykuş, leylek, kırlangıç, bülbül, kanarya, papağan, muhabbet kuşu, saka, ispinoz, kumru, saksağan, turna, flamingo, pelikan, penguen, devekuşu, tavus kuşu, ördek, kaz, kuğu, tavuk, horoz, hindi, keklik, sülün, bıldırcın, ağaçkakan, guguk kuşu, ibibik|hüthüt, akbaba, karabatak, sığırcık, florya, tukan, kolibri|sinek kuşu, balıkçıl, angut, toygar, albatros, kuzgun, iskete, çulluk, ebabil, yalıçapkını, emu, kivi',
'Denizde yaşayan bir canlı': 'balık, hamsi, levrek, çipura, lüfer, palamut, istavrit, mezgit, barbun|barbunya, somon, ton balığı, uskumru, sardalya, kalkan, köpek balığı, balina, yunus, fok, ahtapot, kalamar, mürekkep balığı, karides, yengeç, ıstakoz, midye, istiridye, denizanası, deniz yıldızı, deniz kestanesi, denizatı, kaplumbağa|caretta caretta, vatoz, orkinos, kefal, orfoz, lagos, dil balığı, kılıç balığı, mercan, sünger, müren, kırlangıç, iskorpit, balon balığı, palyaço balığı, morina, deniz aslanı, deniz salyangozu, zargana, plankton, tekir, sinarit, minekop',
'Bir böcek ya da küçük canlı': 'karınca, arı, sinek, sivrisinek, kelebek, uğur böceği, hamam böceği, örümcek, çekirge, ağustos böceği, cırcır böceği, ateş böceği, yusufçuk, pire, bit, kene, güve, tırtıl, solucan, akrep, kırkayak, çıyan, termit, eşek arısı, bok böceği, peygamber devesi, salyangoz, kulağakaçan, tahtakurusu, geyik böceği, at sineği, yaprak biti, sülük, ipek böceği, tespih böceği, kurt',
'Bir spor dalı': 'futbol, basketbol, voleybol, hentbol, tenis, masa tenisi|pinpon, badminton, yüzme, atletizm|koşu, güreş, boks, kick boks, judo, karate, tekvando|taekwondo, eskrim, okçuluk, atıcılık, halter, jimnastik, bisiklet, kayak, snowboard, buz pateni, buz hokeyi, hokey|çim hokeyi, curling, kürek, yelken, sörf, rüzgar sörfü, dalış, su topu, golf, beyzbol, kriket, rugby|ragbi, amerikan futbolu, binicilik, cirit, motor sporları|formula 1|motokros, dağcılık, tırmanış, satranç, bowling, bilardo, dart, triatlon, maraton, muay thai, kano, paten, kaykay, squash, vücut geliştirme|fitness, padel, bocce, artistik yüzme, yürüyüş, kızak',
'Bir meslek': 'doktor, hemşire, öğretmen, mühendis, avukat, hakim, savcı, polis, asker, itfaiyeci, pilot, hostes, şoför, aşçı, garson, berber|kuaför, terzi, marangoz, tesisatçı, elektrikçi, kasap, manav, bakkal, fırıncı, çiftçi, çoban, balıkçı, madenci, mimar, ressam, müzisyen, şarkıcı, oyuncu|aktör, yönetmen, yazar, gazeteci, fotoğrafçı, veteriner, eczacı, diş hekimi|dişçi, psikolog, muhasebeci, bankacı, kasiyer, sekreter, yazılımcı|programcı, tasarımcı|grafiker, kaptan, denizci, postacı, kurye, temizlikçi, kapıcı, güvenlik, emlakçı, noter, imam, çevirmen|tercüman, tamirci, boyacı, inşaatçı, müteahhit, astronot, bilim insanı, akademisyen, kütüphaneci, sporcu, futbolcu, antrenör, hakem, kuyumcu, saatçi, ayakkabıcı, çiçekçi, dil ve konuşma terapisti|terapist, fizyoterapist, diyetisyen, dansçı, barista, politikacı',
'Bir müzik aleti': 'gitar, piyano, keman, bağlama|saz, davul, zurna, ney, kanun, ud, klarnet, flüt, saksafon, trompet, trombon, viyola, çello|viyolonsel, kontrbas, arp, akordeon, mızıka, darbuka, tef, zil, bateri, bas gitar, elektro gitar, org, klavye, kemençe, tulum, gayda, cura, tambur, kaval, sipsi, def, bendir, kudüm, melodika, blok flüt, obua, fagot, tuba, ksilofon, ukulele, banjo, mandolin, marakas, üçgen, kabak kemane, cümbüş, korno, didgeridoo, lir, synthesizer',
'Bir renk': 'kırmızı, mavi, sarı, yeşil, turuncu, mor, pembe, siyah, beyaz, gri, kahverengi, lacivert, bordo, turkuaz, bej, krem, eflatun, lila, altın|gold, gümüş, haki, mürdüm, vişne çürüğü, fuşya, somon, ekru, fildişi, mercan, indigo, gül kurusu, hardal, zeytin yeşili, kiremit, füme, bakır, magenta, cam göbeği, petrol mavisi, şampanya, leylak, antrasit, taba, nane yeşili, bronz',
'Vücudumuzun bir parçası': 'baş|kafa, saç, alın, kaş, göz, kirpik, burun, ağız, dudak, diş, dil, kulak, yanak, çene, boyun, omuz, kol, dirsek, bilek|el bileği, el, parmak, tırnak, göğüs, karın, göbek, sırt, bel, kalça, bacak, diz, baldır, ayak, topuk, ayak bileği, kalp, beyin, akciğer, karaciğer, böbrek, mide, bağırsak, dalak, pankreas, deri|cilt, kemik, kas, omurga, kaburga, avuç, ense, koltuk altı, şakak, boğaz, gırtlak, damar, kan, bademcik, yemek borusu, safra kesesi, küçük dil, damak, ses teli',
'Bir giysi ya da aksesuar': 'pantolon, gömlek, tişört, kazak, hırka, ceket, mont, palto, kaban, yelek, etek, elbise, şort, kot, eşofman, pijama, gecelik, çorap, iç çamaşırı|külot|boxer, sütyen, atlet, mayo, bikini, şapka, bere, eldiven, atkı, şal, kravat, papyon, kemer, takım elbise, smokin, gelinlik, bluz, tayt, sweatshirt, tulum, yağmurluk, bornoz, önlük, ayakkabı, bot, çizme, terlik, sandalet, panço, fular, kolye, küpe, yüzük, bileklik|bilezik, saat, gözlük, çanta, cüppe, kaftan, kep',
'Mutfakta kullanılan bir araç': 'bıçak, çatal, kaşık, tabak, bardak, tencere, tava, kepçe, süzgeç|kevgir, rende, kesme tahtası, çaydanlık, cezve, blender, mikser, fırın, ocak, buzdolabı, bulaşık makinesi, mikrodalga, tost makinesi, kettle|su ısıtıcısı, merdane|oklava, spatula, çırpıcı, konserve açacağı|açacak, tirbuşon, havan, terazi|tartı, fincan, sürahi, tepsi, kase, düdüklü tencere, airfryer|fritöz, huni, maşa, soyacak, peçete, sünger, tuzluk, folyo|streç film, saklama kabı, termos, kahve makinesi, ekmek kızartma makinesi, elek, davlumbaz, makas, sarımsak ezici, kürdan',
'Türk mutfağından bir yemek': 'mantı, kuru fasulye, pilav, karnıyarık, imam bayıldı, lahmacun, pide, iskender, döner, adana kebap|kebap|urfa kebap, köfte, dolma|yaprak sarma|sarma, menemen, mercimek çorbası, ezogelin, tarhana, yayla çorbası, işkembe, kelle paça, güveç, musakka, türlü, hünkar beğendi, tas kebabı, çiğ köfte, kısır, börek|su böreği, gözleme, kokoreç, kumpir, midye dolma, etli ekmek, cağ kebabı, beyti, içli köfte, taze fasulye, barbunya, nohut, ıspanak, pırasa, mücver, cacık, piyaz, keşkek, hamsi tava, muhlama|kuymak, çılbır, ali nazik, orman kebabı, kadınbudu köfte, izmir köfte, tantuni, arnavut ciğeri, etli nohut, perde pilavı, çökertme, kaburga dolması, testi kebabı, boyoz, simit, bamya',
'Bir tatlı': 'baklava, künefe, kadayıf, sütlaç, kazandibi, muhallebi, güllaç, aşure, revani, şekerpare, tulumba, lokma, lokum, helva|irmik helvası, profiterol, tiramisu, cheesecake, sufle, dondurma, pasta, kek, kurabiye, brownie, waffle, krep, puding, supangle, trileçe, ekler, magnolia, kabak tatlısı, ayva tatlısı, tavuk göğsü, keşkül, höşmerim, katmer, şöbiyet, hanım göbeği, vezir parmağı, dilber dudağı, ekmek kadayıfı, krem karamel, panna cotta, donut, makaron, pişmaniye, halka tatlı, çikolata, mozaik pasta, cezerye, pestil, zerde, ekmek tatlısı, islak kek, turta, fırın sütlaç',
'Kahvaltıda yenen bir şey': 'yumurta, peynir, zeytin, domates, salatalık, bal, kaymak, reçel, tereyağı, ekmek, simit, poğaça, börek, açma, menemen, sucuk, salam, sosis, pastırma, tahin pekmez|pekmez, omlet, krep, pişi, gözleme, tost, çikolata|fındık kreması, mısır gevreği, yulaf, biber, patates|patates kızartması, kaşar, muhlama|kuymak, boyoz, sigara böreği, avokado, yoğurt, süt, çay, muz, fıstık ezmesi, acuka, marul, roka, portakal suyu, ceviz, helva',
'Bir içecek': 'su, çay, kahve, türk kahvesi, süt, ayran, kola, gazoz, limonata, meyve suyu, portakal suyu, soda|maden suyu, şalgam, boza, salep, kefir, sıcak çikolata, ice tea|soğuk çay, enerji içeceği, latte, cappuccino, espresso, americano, mocha, filtre kahve, bitki çayı|ıhlamur|adaçayı|papatya çayı, yeşil çay, bira, şarap, rakı, votka, viski, cin, tekila, şampanya, milkshake, smoothie, şerbet, komposto|hoşaf, sirke, nar suyu, vişne suyu, elma suyu, tonik, kokteyl, turşu suyu, macchiato, sahlep',
'Bir çiçek': 'gül, papatya, lale, karanfil, menekşe, orkide, zambak, sümbül, nergis, kardelen, gelincik, ayçiçeği, yasemin, leylak, lavanta, begonya, begonvil, sardunya, krizantem|kasımpatı, açelya, kamelya, ortanca, petunya, şakayık, manolya, nilüfer, hanımeli, kaktüs, mimoza, glayöl, gardenya, zakkum, küpe çiçeği, sakız sardunyası, fesleğen, aslanağzı, fulya, süsen, akşam sefası, hercai menekşe, ıtır, siklamen, gerbera, antoryum, mor salkım, unutma beni, yıldız çiçeği, lilyum, kadife çiçeği, camgüzeli, hüsnüyusuf',
'Bir ağaç': 'çam, meşe, kavak, söğüt, çınar, ıhlamur, kestane, ceviz, elma, armut, kiraz, erik, zeytin, incir, dut, palmiye, köknar, ladin, sedir, ardıç, selvi|servi, akasya, kayın, gürgen, huş, akçaağaç, dişbudak, karaağaç, defne, okaliptüs, portakal, limon, mandalina, nar, ayva, şeftali, kayısı, vişne, badem, fındık, fıstık|antep fıstığı, manolya, erguvan, sığla, kızılağaç, sekoya, hurma, iğde, muz, baobab, mazı, porsuk, abanoz, kauçuk',
'Bir taşıt': 'araba|otomobil, otobüs, minibüs|dolmuş, kamyon, kamyonet, tır, motosiklet|motor, bisiklet, scooter, tren, metro, tramvay, metrobüs, uçak, helikopter, gemi, vapur, feribot, tekne, yat, kayık|sandal, kano, denizaltı, balon|sıcak hava balonu, teleferik, füniküler, traktör, ambulans, itfaiye aracı|itfaiye, polis arabası, taksi, at arabası|fayton, kızak, roket, uzay mekiği, jet ski, karavan, kepçe, iş makinesi, vinç, tank, planör, zeplin, forklift, atv, limuzin, jip, yelkenli, banliyö, kaykay, drone, gondol',
'Bir araba markası': 'fiat, renault, ford, volkswagen, toyota, honda, hyundai, kia, bmw, mercedes|mercedes benz, audi, opel, peugeot, citroen, skoda, seat, volvo, dacia, nissan, mazda, mitsubishi, suzuki, subaru, tesla, togg, porsche, ferrari, lamborghini, maserati, bugatti, bentley, rolls royce, jaguar, land rover|range rover, jeep, chevrolet, dodge, chrysler, cadillac, alfa romeo, mini|mini cooper, smart, lexus, infiniti, tofaş, chery, byd, mg, aston martin, mclaren, cupra, saab, lada, buick, gmc, ds, geely, ssangyong|kgm, daihatsu, isuzu',
'Çantada bulunan bir şey': 'cüzdan, telefon, anahtar, kalem, defter, kitap, şarj aleti|şarj, powerbank, kulaklık, mendil|peçete|ıslak mendil, su|matara, ruj, makyaj malzemesi|rimel, ayna, tarak, parfüm, para, kimlik, kredi kartı|kart, sakız, şeker, şemsiye, gözlük, güneş gözlüğü, dezenfektan|kolonya, el kremi|krem, maske, ilaç, toka, bilgisayar|laptop, tablet, çikolata|bisküvi, fatura|fiş, silgi, kalemlik, ped, yara bandı, çakmak, sigara, deodorant, dudak kremi, akbil|ulaşım kartı, pasaport, not kağıdı, usb|flaş bellek, eldiven, törpü',
'Okulda bulunan bir şey': 'sıra, tahta, kalem, silgi, defter, kitap, öğretmen, öğrenci, müdür, sınıf, kantin, bahçe, zil, tebeşir, çanta, projeksiyon|akıllı tahta, bilgisayar, laboratuvar, kütüphane, spor salonu, bayrak, sandalye, masa, dolap, harita, küre, cetvel, pergel, tuvalet, koridor, merdiven, kapı, pencere, saat, pota, top, servis, hademe|hizmetli, çöp kutusu, askı, atatürk portresi|atatürk büstü, istiklal marşı, öğretmenler odası, revir, karne, sınav, not, pano, kalemtıraş, forma|üniforma, rehberlik, mikroskop',
'Plaja götürülen bir şey': 'havlu, mayo, bikini, şort, güneş kremi, güneş gözlüğü|gözlük, şapka, terlik, şemsiye, şezlong, su, kitap, telefon, deniz yatağı, simit|can simidi, kolluk, deniz gözlüğü, palet, şnorkel, top, raket, kova, kürek, karpuz, sandviç|atıştırmalık, meyve, buzluk|termos, hoparlör, çanta, hasır, dergi, para, kulaklık, minder, pareo, tavla|iskambil, dondurma, çekirdek, tarak, güneş yağı, yedek kıyafet, çadır, içecek|kola|bira',
'Kampa giderken alınan bir şey': 'çadır, uyku tulumu, mat|şilte, fener|el feneri|kafa lambası, çakmak|kibrit, bıçak|çakı, su|matara, termos, ateş|odun|kömür, tencere, tava, çatal|kaşık, tabak, bardak, konserve, makarna, ekmek, ip|halat, balta, ilk yardım çantası|ilaç, battaniye, yastık, yağmurluk, bot, kamp sandalyesi|sandalye, masa, harita, pusula, sinek kovucu|sinek ilacı, güneş kremi, powerbank, telefon, ocak|kamp ocağı|tüp, çaydanlık, çay, kahve, sucuk, marshmallow, sırt çantası|çanta, olta, hamak, tuvalet kağıdı, ıslak mendil, çöp poşeti|poşet, gitar, dürbün, düdük, çorap, mont|polar, testere, mangal, hoparlör, sabun',
'Banyoda bulunan bir şey': 'havlu, sabun, şampuan, diş fırçası, diş macunu, tuvalet kağıdı, ayna, lavabo, klozet|tuvalet, duş|duşakabin, küvet, çamaşır makinesi, bornoz, saç kremi, duş jeli, lif, sünger, tıraş bıçağı|jilet, tıraş köpüğü, tarak, fön makinesi|saç kurutma makinesi, terlik, paspas, musluk, çöp kovası, kirli sepeti, diş ipi, pamuk, kulak çubuğu, deodorant, parfüm, maşrapa|tas, kova, deterjan, çamaşır suyu, su, tuvalet fırçası, kolonya, tartı|baskül, makyaj malzemesi, gargara|ağız bakım suyu, dolap, törpü, cımbız, peştamal, ponza taşı, sifon, şofben|kombi|termosifon, yumuşatıcı, krem, fayans, duş perdesi',
'Bir ev eşyası': 'koltuk, kanepe, masa, sandalye, yatak, dolap|gardırop, halı, perde, televizyon, lamba|avize, sehpa, buzdolabı, çamaşır makinesi, bulaşık makinesi, fırın, süpürge|elektrikli süpürge, ütü, ayna, komodin, şifonyer, kitaplık, yastık, yorgan, battaniye, nevresim|çarşaf, vazo, saat, tablo, klima, kombi|soba|petek, vestiyer|askı, çekyat, puf, vitrin, büfe, vantilatör, mikrodalga, çöp kovası, bilgisayar, modem, ranza, tabure, konsol, abajur, minder, kilim, tencere, ayakkabılık, berjer, beşik, şömine',
'Soğuk olan bir şey': 'buz, kar, dondurma, buzdolabı, buzluk|dondurucu|derin dondurucu, kış, kutup|antarktika|kuzey kutbu, rüzgar, su, deniz, buzul, dolu, klima, ayran, kola|gazoz, limonata, erzurum, sibirya, ocak|ocak ayı|şubat, hava, buz pateni pisti, mermer, demir|metal, espri|şaka, kalp, el|ayak, kardan adam, azot|sıvı azot, savaş, duş, cacık, iglo, bira, morg, burun, alaska, uludağ, grönland, plüton, karpuz, bakış',
'Kırılan bir şey': 'cam, bardak, tabak, vazo, ayna, yumurta, kalp, kemik|kol|bacak, dal, kalem, telefon|ekran, pencere, sandalye, gözlük, diş, tırnak, rekor, ceviz, fındık, buz, umut|hayal, gurur|onur, kapı, porselen, fay, testi|küp, dümen, oyuncak, şemsiye, seramik|fayans, ışık, taş, kadeh, şişe, saat, odun, lades kemiği, zincir, şifre, avize, inat, direnç, fıstık, topuk, potun|pot, fincan',
'Uçan bir şey': 'uçak, kuş, kelebek, arı, sinek, helikopter, balon, uçurtma, roket, drone, yarasa, sivrisinek, planör, zeplin, süpürge|cadı|cadı süpürgesi, peri, ejderha, süper kahraman, uçan halı|halı, yaprak, tüy, poşet, şapka, füze, toz|polen, kağıt|kağıt uçak, ufo|uçan daire, pegasus, uğur böceği, yusufçuk, melek, sabun köpüğü|baloncuk, frizbi, saç, para, paraşüt|yamaç paraşütü, akıl, zaman, bulut, kül, top, uzay mekiği, karahindiba, çatı',
'Yuvarlak bir şey': 'top, dünya, güneş, ay, tekerlek|lastik, para|madeni para, saat, düğme, tabak, pizza, portakal, elma, karpuz, bilye|misket, simit, yüzük, balon, göz, göz bebeği, cd|plak, tepsi, tencere|kapak, bozuk para, küre, boncuk, inci, lahmacun, bileklik|bilezik, küpe, direksiyon, donut, köfte, limon, üzüm, kiraz, nokta, sıfır, çember, dolunay, hap, rozet, hulahop, masa, ayna, bisküvi, logar kapağı, davul, gezegen, nazar boncuğu, somun, pul, kurabiye, gözleme',
'Bir takım oyununda ya da sokakta oynanan oyun': 'saklambaç, körebe, yakan top|yakar top, seksek, ip atlama, birdirbir, istop, futbol|maç, voleybol, basketbol, dokuz taş|yedi kiremit|dalya, misket|bilye, mendil kapmaca, çelik çomak, uzun eşek, halat çekme, sandalye kapmaca, ebelemece|yerden yüksek|kovalamaca, topaç, uçurtma, bom, yağ satarım bal satarım, ortada sıçan, aç kapıyı bezirgan başı|bezirgan başı, sessiz sinema, deve cüce, evcilik, kutu kutu pense, vampir köylü|vampir, isim şehir, çatlak patlak, tombala, lastik atlama|lastik, kulaktan kulağa',
'Güneş sisteminde bir gök cismi': 'güneş, merkür, venüs, dünya, mars, jüpiter, satürn, uranüs, neptün, plüton, ay, ceres, eris, haumea, makemake, titan, europa, ganymede|ganimet, io, callisto|kallisto, enceladus, triton, phobos, deimos, charon, halley|halley kuyruklu yıldızı, vesta, miranda, oberon, titania, rhea, dione, mimas, pallas, kuyruklu yıldız, asteroit|göktaşı|meteor',
'Bir kimyasal element': 'hidrojen, helyum, lityum, berilyum, bor, karbon, azot|nitrojen, oksijen, flor, neon, sodyum, magnezyum, alüminyum, silisyum|silikon, fosfor, kükürt|sülfür, klor, argon, potasyum, kalsiyum, skandiyum, titanyum, vanadyum, krom, manganez|mangan, demir, kobalt, nikel, bakır, çinko, galyum, germanyum, arsenik, selenyum, brom, kripton, rubidyum, stronsiyum, itriyum, zirkonyum, niyobyum, molibden, teknesyum, rutenyum, rodyum, paladyum, gümüş, kadmiyum, indiyum, kalay, antimon, tellür, iyot, ksenon, sezyum, baryum, lantan, seryum, neodimyum, tungsten|volfram, osmiyum, iridyum, platin, altın, cıva, talyum, kurşun, bizmut, polonyum, astatin, radon, fransiyum, radyum, aktinyum, toryum, uranyum, neptünyum, plütonyum, amerikyum, küriyum, hafniyum, tantal, renyum',
'Bir programlama dili': 'python, java, javascript|js, c, c++, c#, php, ruby, swift, kotlin, go|golang, rust, typescript|ts, r, matlab, sql, perl, scala, dart, haskell, pascal, delphi, fortran, cobol, basic|visual basic, lua, assembly, objective c, scratch, groovy, julia, prolog, lisp, erlang, elixir, bash, ada, clojure, abap, f#, html, css, zig, solidity, vhdl, verilog, plsql, powershell, ocaml, algol, smalltalk',
'Bir akrabalık adı': 'anne, baba, abla, abi|ağabey, kardeş|kız kardeş|erkek kardeş, teyze, hala, amca, dayı, dede|büyükbaba, nine|büyükanne|babaanne|anneanne, kuzen, yeğen, enişte, yenge, kayınvalide|kaynana, kayınpeder|kaynata, kayınbirader|kayınço, baldız, görümce, elti, bacanak, damat, gelin, torun, oğul|oğlan, kız, karı|eş, koca, dünür, üvey anne, üvey baba, evlat|çocuk, ikiz, bacı',
'Türkçede bir duygu': 'mutluluk|sevinç|neşe, üzüntü|hüzün|keder, öfke|kızgınlık|sinir, korku, heyecan, şaşkınlık, utanç, kıskançlık, özlem|hasret, aşk, sevgi, nefret, gurur, pişmanlık, merak, endişe|kaygı, huzur, umut, umutsuzluk, yalnızlık, hayal kırıklığı, tiksinti|iğrenme, minnet|şükran, güven, suçluluk, stres, panik, sıkıntı|can sıkıntısı, şefkat|merhamet, acı, coşku, hayranlık, haset, telaş, kin, empati, mahcubiyet, tedirginlik, şüphe, rahatlama',
'Marketten alınan bir temizlik ya da bakım ürünü': 'deterjan|çamaşır deterjanı|bulaşık deterjanı, sabun, şampuan, çamaşır suyu, yumuşatıcı, yüzey temizleyici, cam temizleyici|cam sil, tuvalet kağıdı, kağıt havlu, peçete, ıslak mendil, sünger, bez|temizlik bezi, çöp poşeti, diş macunu, diş fırçası, duş jeli, saç kremi, deodorant, kolonya, tıraş bıçağı|jilet, tıraş köpüğü, ped, bebek bezi, pamuk, kulak çubuğu, eldiven, paspas|mop, fırça, tuz ruhu, kireç çözücü, yağ çözücü, bulaşık tableti|tablet, parlatıcı, krem|el kremi|nemlendirici, güneş kremi, saç boyası, oda parfümü|oda spreyi, naftalin, faraş|süpürge, arap sabunu, sirke, karbonat, kova, leke çıkarıcı, diş ipi, parfüm'
};
const TR = { 'ı':'i','ş':'s','ç':'c','ğ':'g','ü':'u','ö':'o','â':'a','î':'i','û':'u' };
const sade = s => String(s).toLocaleLowerCase('tr').replace(/[ışçğüöâîû]/g, h => TR[h]).replace(/[^a-z0-9+#]/g, '');
function yakin(a, b) { // en fazla bir harf hatası var mı?
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
const HAZIR = {};
for (const [ad, liste] of Object.entries(KONULAR)) {
  const esler = new Map(), adlar = [];
  for (const kume of liste.split(',')) {
    const e = kume.split('|').map(x => x.trim()).filter(Boolean);
    if (!e.length || esler.has(sade(e[0]))) continue;
    adlar.push(e[0]);
    for (const x of e) if (!esler.has(sade(x))) esler.set(sade(x), e[0]);
  }
  HAZIR[ad] = { esler, adlar };
}
function bul(konu, metin) {
  const k = HAZIR[konu]; if (!k) return null;
  const s = sade(metin);
  if (k.esler.has(s)) return k.esler.get(s);
  if (s.length < 6) return null;
  const aday = new Set();
  for (const [e, ad] of k.esler) if (e.length >= 5 && yakin(s, e)) aday.add(ad);
  return aday.size === 1 ? [...aday][0] : null;
}
const karistir = d => { d = d.slice(); for (let i = d.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [d[i], d[j]] = [d[j], d[i]]; } return d; };
const BOT_HIZ = { kolay: 7500, orta: 4600, zor: 2700 };

class Oda {
  constructor(kod, degisti) {
    this.kod = kod; this.degisti = degisti || (() => {});
    this.oyuncular = []; this.evre = 'lobi'; this.tur = 0; this.sayac = 0;
    this.ayar = { tur: 5, sure: 45, ozel: [] }; this.gecmis = []; this.bitis = 0; this.saatler = new Set();
  }
  kur(fn, ms) { const s = setTimeout(() => { this.saatler.delete(s); fn(); }, ms); this.saatler.add(s); }
  temizle() { this.saatler.forEach(clearTimeout); this.saatler.clear(); }
  ekle(gizli, ad, bot) {
    if (this.oyuncular.length >= 8) return null;
    const no = this.sayac++;
    const renk = [0,1,2,3,4,5,6,7].find(r => !this.oyuncular.some(o => o.renk === r));
    const o = { no, gizli, ad: String(ad || '').trim().slice(0, 14) || 'Oyuncu ' + (no + 1), renk, bagli: true, bot: bot || null, puan: 0, hazir: !!bot, ipucu: 2, cevaplar: [] };
    this.oyuncular.push(o); this.degisti(); return o;
  }
  bulOyuncu(gizli) { return this.oyuncular.find(o => o.gizli === gizli); }
  get kurucu() { return this.oyuncular.find(o => o.bagli && !o.bot) || this.oyuncular[0]; }
  baglanti(o, v) { if (o.bagli === v) return; o.bagli = v; this.degisti(); if (!v) this.hepsiHazirMi(); }
  cikar(o) { this.oyuncular = this.oyuncular.filter(x => x !== o); this.degisti(); this.hepsiHazirMi(); }
  ayarla(o, a) {
    if (o !== this.kurucu || this.evre !== 'lobi') return;
    if ([3, 5, 7].includes(a.tur)) this.ayar.tur = a.tur;
    if ([30, 45, 60].includes(a.sure)) this.ayar.sure = a.sure;
    if (Array.isArray(a.ozel)) this.ayar.ozel = a.ozel.map(x => String(x).trim().slice(0, 60)).filter(Boolean).slice(0, 7);
    this.degisti();
  }
  basla(o) {
    if (o !== this.kurucu || this.evre !== 'lobi' || this.oyuncular.length < 2) return;
    this.oyuncular.forEach(p => { p.puan = 0; p.ipucu = 2; });
    const ozel = this.ayar.ozel.slice(0, this.ayar.tur);
    let havuz = Object.keys(KONULAR).filter(k => !this.gecmis.includes(k) && !ozel.includes(k));
    if (havuz.length < this.ayar.tur) { this.gecmis = []; havuz = Object.keys(KONULAR); }
    this.konular = karistir(ozel.concat(karistir(havuz).slice(0, this.ayar.tur - ozel.length)));
    this.gecmis.push(...this.konular); this.tur = 0; this.hazirla();
  }
  hazirla() {
    this.temizle(); this.evre = 'hazir'; this.konu = this.konular[this.tur];
    this.oyuncular.forEach(o => { o.cevaplar = []; o.hazir = !!o.bot; });
    this.bitis = Date.now() + 3500; this.kur(() => this.turBasla(), 3500); this.degisti();
  }
  turBasla() {
    this.evre = 'tur'; const ms = this.ayar.sure * 1000;
    this.bitis = Date.now() + ms; this.kur(() => this.turBitir(), ms);
    for (const b of this.oyuncular) if (b.bot) {
      const hiz = BOT_HIZ[b.bot] || 4600, liste = HAZIR[this.konu] ? karistir(HAZIR[this.konu].adlar) : [];
      let t = 1200;
      for (const ad of liste) { t += hiz * (0.5 + Math.random()); if (t > ms - 300) break; this.kur(() => this.cevap(b, ad), t); }
    }
    this.degisti();
  }
  cevap(o, metin) {
    if (this.evre !== 'tur') return 'gec';
    metin = String(metin || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    const s = sade(metin); if (!s) return 'bos';
    const ad = bul(this.konu, metin), anahtar = ad ? sade(ad) : s;
    if (o.cevaplar.some(c => c.anahtar === anahtar)) return 'tekrar';
    if (o.cevaplar.length >= 80) return 'gec';
    o.cevaplar.push({ metin: ad || metin.toLocaleLowerCase('tr'), anahtar, liste: !!ad, oy: null });
    this.degisti(); return ad ? 'dogru' : 'soru';
  }
  ipucu(o) {
    if (this.evre !== 'tur' || o.ipucu < 1 || !HAZIR[this.konu]) return null;
    const kalan = HAZIR[this.konu].adlar.slice(0, 40).filter(a => !o.cevaplar.some(c => c.anahtar === sade(a)));
    if (!kalan.length) return null;
    const a = kalan[Math.random() * kalan.length | 0]; o.ipucu--; this.degisti();
    return a.slice(0, 2) + a.slice(2).replace(/[^ ]/g, ' _');
  }
  turBitir() {
    this.temizle(); this.evre = 'sonuc'; this.oylar = {};
    this.bitis = Date.now() + 60000; this.kur(() => this.ilerle(), 60000); this.degisti();
  }
  kelimeler() {
    const m = new Map();
    for (const o of this.oyuncular) for (const c of o.cevaplar) {
      if (!m.has(c.anahtar)) m.set(c.anahtar, { anahtar: c.anahtar, metin: c.metin, liste: c.liste, sahip: [] });
      m.get(c.anahtar).sahip.push(o.no);
    }
    const insan = this.oyuncular.filter(o => o.bagli && !o.bot);
    for (const k of m.values()) {
      if (!k.liste) {
        k.juri = insan.filter(o => !k.sahip.includes(o.no)).map(o => o.no);
        if (!k.juri.length && k.sahip.length === 1) k.juri = k.sahip.slice(); // tek kişilik oyunda karar oyuncunun
        k.gerek = Math.ceil(k.juri.length / 2);
        k.oy = (this.oylar[k.anahtar] || []).filter(n => k.juri.includes(n));
      }
      k.gecerli = k.liste || k.oy.length >= k.gerek;
      k.puan = k.gecerli ? (k.sahip.length === 1 ? 2 : 1) : 0;
    }
    return [...m.values()];
  }
  oyla(o, anahtar) {
    if (this.evre !== 'sonuc') return;
    const k = this.kelimeler().find(x => x.anahtar === anahtar);
    if (!k || k.liste || !k.juri.includes(o.no)) return;
    const d = Object.hasOwn(this.oylar, anahtar) ? this.oylar[anahtar] : (this.oylar[anahtar] = []);
    const i = d.indexOf(o.no); i < 0 ? d.push(o.no) : d.splice(i, 1); this.degisti();
  }
  hazirOl(o) { if (this.evre !== 'sonuc') return; o.hazir = true; this.degisti(); this.hepsiHazirMi(); }
  hepsiHazirMi() {
    if (this.evre !== 'sonuc') return;
    const b = this.oyuncular.filter(o => o.bagli);
    if (b.some(o => !o.bot) && b.every(o => o.hazir)) this.ilerle();
  }
  turPuani(ks, no) { return ks.reduce((t, k) => t + (k.sahip.includes(no) ? k.puan : 0), 0); }
  ilerle() {
    const ks = this.kelimeler(); this.oyuncular.forEach(o => o.puan += this.turPuani(ks, o.no));
    if (++this.tur < this.ayar.tur) return this.hazirla();
    this.temizle(); this.evre = 'bitti'; this.degisti();
  }
  yeniden(o) { if (o !== this.kurucu || this.evre !== 'bitti') return; this.evre = 'lobi'; this.oyuncular.forEach(p => p.puan = 0); this.degisti(); }
  // Her oyuncu yalnızca görmesi gerekeni alır: tur sürerken rakiplerin kelimeleri gönderilmez.
  gorunum(gizli) {
    const ben = this.bulOyuncu(gizli); if (!ben) return null;
    const son = this.evre === 'sonuc', ks = son ? this.kelimeler() : [];
    return {
      kod: this.kod, evre: this.evre, tur: this.tur, ayar: this.ayar, konu: this.evre === 'lobi' ? '' : this.konu,
      ozel: this.evre !== 'lobi' && !HAZIR[this.konu], kalan: Math.max(0, this.bitis - Date.now()),
      ben: ben.no, kurucu: this.kurucu.no, ipucu: ben.ipucu,
      oyuncular: this.oyuncular.map(o => ({ no: o.no, ad: o.ad, renk: o.renk, bagli: o.bagli, bot: !!o.bot, hazir: o.hazir, sayi: o.cevaplar.length, turPuani: son ? this.turPuani(ks, o.no) : 0, puan: o.puan + (son ? this.turPuani(ks, o.no) : 0) })),
      cevaplarim: this.evre === 'tur' ? ben.cevaplar.map(c => ({ metin: c.metin, liste: c.liste })) : [],
      kelimeler: ks.map(k => ({ anahtar: k.anahtar, metin: k.metin, liste: k.liste, sahip: k.sahip, puan: k.puan, gecerli: k.gecerli, oy: k.oy ? k.oy.length : 0, gerek: k.gerek || 0, oyVer: !k.liste && k.juri.includes(ben.no), oyum: !k.liste && k.oy.includes(ben.no) })),
      kacan: son && HAZIR[this.konu] ? HAZIR[this.konu].adlar.filter(a => !ks.some(k => k.anahtar === sade(a))).slice(0, 8) : []
    };
  }
}
const disari = { Oda, KONULAR, HAZIR, bul, sade };
if (typeof module !== 'undefined' && module.exports) module.exports = disari; else g.Oyun = disari;
})(globalThis);
