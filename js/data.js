"use strict";

/**
 * Built-in vocabulary, grouped by topic and by school grade (0-8) in which a word is introduced.
 * Own curated lists following the Polish core curriculum (podstawa programowa) – not copied from textbooks.
 * Checked against Cambridge / Oxford Learner's dictionaries and Polish dictionaries (see ZMIANY-JEZYKOWE.md).
 * "words" format: "english|polish" pairs separated by ";". Alternative Polish meanings are separated by " / ",
 * notes in parentheses are hints (the answer is accepted without them). Phrases are written as full sentences.
 * Rule: one English word and one Polish phrase appear only once in the whole base (checked by tests),
 * so a quiz never offers two correct answers.
 * @type {ReadonlyArray<{id: string, name: string, icon: string, grades: Readonly<Record<number, string>>}>}
 */
const WORDOL_TOPICS = [
  { id: "colours", name: "Kolory", icon: "🎨", grades: {
    0: "red|czerwony; blue|niebieski; green|zielony; yellow|żółty",
    1: "black|czarny; white|biały; pink|różowy; brown|brązowy",
    2: "purple|fioletowy; grey|szary",
    3: "gold|złoty; silver|srebrny",
    4: "dark|ciemny; light blue|jasnoniebieski; dark green|ciemnozielony",
  } },
  { id: "numbers", name: "Liczby", icon: "🔢", grades: {
    0: "one|jeden; two|dwa; three|trzy; four|cztery; five|pięć",
    1: "six|sześć; seven|siedem; eight|osiem; nine|dziewięć; ten|dziesięć; zero|zero",
    2: "eleven|jedenaście; twelve|dwanaście; thirteen|trzynaście; fourteen|czternaście; fifteen|piętnaście; sixteen|szesnaście; seventeen|siedemnaście; eighteen|osiemnaście; nineteen|dziewiętnaście; twenty|dwadzieścia",
    3: "thirty|trzydzieści; forty|czterdzieści; fifty|pięćdziesiąt; sixty|sześćdziesiąt; seventy|siedemdziesiąt; eighty|osiemdziesiąt; ninety|dziewięćdziesiąt; one hundred|sto",
    4: "first|pierwszy; second|drugi; third|trzeci; one thousand|tysiąc",
    5: "fourth|czwarty; fifth|piąty; one million|milion; sixth|szósty; seventh|siódmy; eighth|ósmy; ninth|dziewiąty; tenth|dziesiąty",
  } },
  { id: "family", name: "Rodzina", icon: "👨‍👩‍👧", grades: {
    0: "mum|mama; dad|tata; baby|niemowlę / dzidziuś",
    1: "sister|siostra; brother|brat; grandma|babcia; grandpa|dziadek; family|rodzina; boy|chłopiec; girl|dziewczynka",
    2: "friend|przyjaciel / przyjaciółka",
    3: "parents|rodzice; son|syn; daughter|córka; aunt|ciocia / ciotka; uncle|wujek / stryj; cousin|kuzyn / kuzynka; grandparents|dziadkowie",
    4: "husband|mąż; wife|żona",
    5: "neighbour|sąsiad / sąsiadka; twin|bliźniak / bliźniaczka",
    6: "relatives|krewni; nephew|bratanek / siostrzeniec; niece|bratanica / siostrzenica",
    7: "stepfather|ojczym; stepmother|macocha; teenager|nastolatek / nastolatka; in-laws|rodzina współmałżonka / powinowaci",
    8: "generation|pokolenie; ancestor|przodek; relationship|związek / relacja",
  } },
  { id: "body", name: "Ciało", icon: "🖐️", grades: {
    0: "head|głowa; eye|oko; nose|nos; mouth|usta; ear|ucho; hand|dłoń",
    1: "face|twarz; hair|włosy; arm|ramię / ręka (kończyna górna bez dłoni); leg|noga; foot|stopa; finger|palec (u ręki)",
    2: "tooth|ząb; neck|szyja; back|plecy; tummy|brzuszek; toe|palec u nogi",
    3: "stomach|brzuch / żołądek; knee|kolano; shoulder|bark",
    4: "heart|serce; tongue|język (w ustach); elbow|łokieć",
    6: "brain|mózg; skin|skóra; bone|kość; lung|płuco",
    7: "muscle|mięsień; blood|krew; throat|gardło",
    8: "breathe|oddychać; digestion|trawienie",
  } },
  { id: "animals", name: "Zwierzęta", icon: "🐶", grades: {
    0: "cat|kot; dog|pies; bird|ptak; fish|ryba; rabbit|królik; duck|kaczka; cow|krowa; pig|świnia",
    1: "horse|koń; sheep|owca; hen|kura; mouse|mysz; frog|żaba; lion|lew; elephant|słoń; monkey|małpa",
    2: "tiger|tygrys; bear|niedźwiedź; giraffe|żyrafa; zebra|zebra; snake|wąż; spider|pająk; butterfly|motyl; pet|zwierzę domowe / pupil",
    3: "wolf|wilk; fox|lis; crocodile|krokodyl; parrot|papuga; camel|wielbłąd; kangaroo|kangur; goat|koza; donkey|osioł",
    4: "dolphin|delfin; whale|wieloryb; shark|rekin; penguin|pingwin; owl|sowa; bee|pszczoła; turtle|żółw; squirrel|wiewiórka",
    5: "deer|jeleń / zwierzę jeleniowate; eagle|orzeł; hedgehog|jeż; insect|owad",
    6: "bat|nietoperz; rat|szczur; seal|foka; goose|gęś; swan|łabędź; lizard|jaszczurka",
    7: "predator|drapieżnik; wildlife|dzika przyroda / dzikie zwierzęta; species|gatunek; endangered|zagrożony wyginięciem; extinct|wymarły",
    8: "mammal|ssak; reptile|gad; habitat|siedlisko; survive|przetrwać / przeżyć",
  } },
  { id: "toys", name: "Zabawki i święta", icon: "🧸", grades: {
    0: "ball|piłka; doll|lalka; teddy bear|miś (pluszowy); kite|latawiec",
    1: "balloon|balon / balonik; puzzle|układanka / puzzle; block|klocek; robot|robot",
    2: "present|prezent; birthday|urodziny; toy|zabawka",
    3: "Christmas|Boże Narodzenie; Easter|Wielkanoc; card|kartka (z życzeniami)",
    4: "fireworks|fajerwerki / sztuczne ognie; candle|świeca / świeczka; gift|prezent / upominek",
  } },
  { id: "school", name: "Szkoła", icon: "🏫", grades: {
    0: "book|książka; pen|długopis; pencil|ołówek",
    1: "ruler|linijka; rubber|gumka (do mazania); desk|ławka / biurko; crayon|kredka; paper|papier; teacher|nauczyciel / nauczycielka; pupil|uczeń / uczennica; pencil case|piórnik",
    2: "board|tablica; classroom|klasa (sala lekcyjna); notebook|zeszyt; scissors|nożyczki; glue|klej; school|szkoła; school bag|tornister / plecak szkolny; sharpener|temperówka",
    3: "lesson|lekcja; homework|praca domowa; break|przerwa",
    4: "subject|przedmiot (szkolny); test|sprawdzian / test; timetable|plan lekcji; library|biblioteka; playground|plac zabaw / teren zabaw szkolnych; maths|matematyka",
    5: "history|historia; geography|geografia; science|nauki przyrodnicze / nauka / przyroda (przedmiot szkolny); art|plastyka; PE|WF (wychowanie fizyczne); Polish|język polski",
    6: "exam|egzamin; mark|ocena (stopień); mistake|błąd; dictionary|słownik; canteen|stołówka; headteacher|dyrektor szkoły / dyrektorka szkoły",
    7: "project|projekt; presentation|prezentacja; chemistry|chemia; physics|fizyka; biology|biologia; IT|informatyka",
    8: "education|edukacja / wykształcenie; secondary school|szkoła średnia; university|uniwersytet; scholarship|stypendium; certificate|świadectwo / certyfikat",
  } },
  { id: "food", name: "Jedzenie i picie", icon: "🍞", grades: {
    0: "milk|mleko; bread|chleb; cake|ciasto / tort; ice cream|lody; egg|jajko",
    1: "water|woda; juice|sok; cheese|ser; chocolate|czekolada; pizza|pizza",
    2: "butter|masło; sandwich|kanapka; soup|zupa; chicken|kurczak; rice|ryż; salad|sałatka; tea|herbata",
    3: "meat|mięso; sugar|cukier; salt|sól; coffee|kawa; breakfast|śniadanie; lunch|lunch / posiłek w południe / obiad; dinner|kolacja / obiad (główny posiłek dnia); hamburger|hamburger; chips|frytki; crisps|chipsy; sweets|cukierki / słodycze",
    4: "lemonade|lemoniada; biscuit|herbatnik / ciastko; sausage|kiełbasa / kiełbaska; pasta|makaron; pancake|naleśnik; honey|miód; jam|dżem; cereal|płatki śniadaniowe",
    5: "toast|tost / grzanka; flour|mąka; oil|olej; yoghurt|jogurt",
    6: "vegetarian|wegetarianin / wegetarianka / wegetariański; recipe|przepis (kulinarny); ingredient|składnik; delicious|pyszny; fresh|świeży; spicy|ostry / pikantny; bake|piec (np. ciasto); boil|gotować (w wodzie); fry|smażyć",
    7: "sour|kwaśny; sweet|słodki; bitter|gorzki; slice|kromka / plasterek / kawałek; portion|porcja; snack|przekąska",
    8: "cuisine|kuchnia (np. włoska); fast food|jedzenie typu fast food; organic|ekologiczny; vegan|weganin / weganka / wegański; appetite|apetyt",
  } },
  { id: "fruit", name: "Owoce i warzywa", icon: "🍎", grades: {
    0: "apple|jabłko; banana|banan",
    1: "orange|pomarańcza / pomarańczowy; strawberry|truskawka; grapes|winogrona",
    2: "pear|gruszka; lemon|cytryna; cherry|wiśnia / czereśnia; potato|ziemniak; tomato|pomidor; carrot|marchewka",
    3: "watermelon|arbuz; onion|cebula; cucumber|ogórek; plum|śliwka; pineapple|ananas; peach|brzoskwinia; melon|melon; fruit|owoc / owoce; vegetable|warzywo",
    4: "cabbage|kapusta; pepper|papryka / pieprz; mushroom|grzyb; peas|groszek; lettuce|sałata",
    5: "garlic|czosnek; beans|fasola; corn|kukurydza; broccoli|brokuł; spinach|szpinak",
    6: "raspberry|malina; blueberry|borówka / jagoda; coconut|kokos; pumpkin|dynia; cauliflower|kalafior",
  } },
  { id: "home", name: "Dom", icon: "🏠", grades: {
    0: "house|dom; bed|łóżko; door|drzwi",
    1: "room|pokój; table|stół; chair|krzesło; window|okno",
    2: "kitchen|kuchnia; bathroom|łazienka; bedroom|sypialnia; sofa|kanapa / sofa; garden|ogród; lamp|lampa",
    3: "flat|mieszkanie; living room|salon / pokój dzienny; garage|garaż; stairs|schody; floor|podłoga / piętro; wall|ściana; roof|dach; shower|prysznic; bath|wanna / kąpiel",
    4: "wardrobe|szafa; carpet|dywan; fridge|lodówka; cooker|kuchenka; shelf|półka; mirror|lustro",
    5: "curtain|zasłona; cupboard|szafka / kredens; pillow|poduszka; blanket|koc; bin|kosz na śmieci; washing machine|pralka; microwave|kuchenka mikrofalowa; cellar|piwnica; attic|strych",
    6: "furniture|meble; balcony|balkon; chimney|komin; fence|płot; gate|brama / furtka; sink|zlew / umywalka",
    7: "block of flats|blok (mieszkalny); detached house|dom wolnostojący; rent|wynajmować; move house|przeprowadzać się; tidy up|sprzątać",
    8: "accommodation|zakwaterowanie / nocleg; suburb|przedmieście; housework|prace domowe; household|gospodarstwo domowe; furnished|umeblowany",
  } },
  { id: "clothes", name: "Ubrania", icon: "👕", grades: {
    0: "hat|kapelusz; shoes|buty; socks|skarpetki",
    1: "T-shirt|koszulka (T-shirt); dress|sukienka; trousers|spodnie; cap|czapka z daszkiem",
    2: "skirt|spódnica; coat|płaszcz; jeans|dżinsy; shirt|koszula; jumper|sweter",
    3: "boots|buty z cholewką / kozaki / wysokie buty; scarf|szalik; gloves|rękawiczki; shorts|szorty / krótkie spodenki; trainers|buty sportowe / trampki; pyjamas|piżama; jacket|kurtka; swimsuit|strój kąpielowy; sandals|sandały",
    4: "belt|pasek; wristwatch|zegarek (na rękę); glasses|okulary; bag|torba / torebka; umbrella|parasol; tie|krawat",
    5: "hoodie|bluza z kapturem; tracksuit|dres; uniform|mundurek / mundur; pocket|kieszeń; button|guzik",
    6: "fashion|moda; fashionable|modny; comfortable|wygodny; size|rozmiar; try on|przymierzać; fit|pasować (rozmiarem)",
    7: "casual|swobodny / codzienny (strój); formal|oficjalny / elegancki; second-hand|używany; designer|projektant / projektantka; costume|kostium / przebranie",
    8: "brand|marka; style|styl; clothing|odzież; outfit|strój",
  } },
  { id: "weather", name: "Pogoda i pory roku", icon: "⛅", grades: {
    0: "sun|słońce; rain|deszcz; snow|śnieg; cloud|chmura",
    1: "wind|wiatr; hot|gorący / gorąco; cold|zimny / zimno",
    2: "sunny|słoneczny; rainy|deszczowy; cloudy|pochmurny; windy|wietrzny; snowy|śnieżny; warm|ciepły",
    3: "foggy|mglisty; stormy|burzowy; storm|burza; ice|lód; cool|chłodny; weather|pogoda; spring|wiosna; summer|lato; autumn|jesień; winter|zima",
    4: "temperature|temperatura",
    5: "thunder|grzmot; lightning|błyskawica; fog|mgła; season|pora roku; degree|stopień (temperatury); freezing|mroźny / lodowaty",
    6: "forecast|prognoza (pogody); drizzle|mżawka; humid|wilgotny / parny; dry|suchy; wet|mokry; mild|łagodny",
    7: "flood|powódź; drought|susza; heatwave|fala upałów; hurricane|huragan; climate|klimat",
    8: "earthquake|trzęsienie ziemi; natural disaster|klęska żywiołowa; blizzard|zamieć śnieżna; tornado|tornado",
  } },
  { id: "time", name: "Dni, miesiące, czas", icon: "📅", grades: {
    1: "today|dzisiaj / dziś",
    2: "Monday|poniedziałek; Tuesday|wtorek; Wednesday|środa; Thursday|czwartek; Friday|piątek; Saturday|sobota; Sunday|niedziela; morning|rano / poranek; night|noc",
    3: "January|styczeń; February|luty; March|marzec; April|kwiecień; May|maj; June|czerwiec; July|lipiec; August|sierpień; September|wrzesień; October|październik; November|listopad; December|grudzień; tomorrow|jutro; yesterday|wczoraj; week|tydzień; weekend|weekend; evening|wieczór; afternoon|popołudnie",
    4: "month|miesiąc; year|rok; hour|godzina; minute|minuta",
    5: "calendar|kalendarz; early|wcześnie; late|późno; always|zawsze; usually|zwykle / zazwyczaj; often|często; sometimes|czasami / czasem; never|nigdy",
    6: "century|wiek / stulecie; decade|dekada / dziesięciolecie; past|przeszłość; future|przyszłość; already|już; yet|jeszcze (w przeczeniach) / już (w pytaniach); recently|ostatnio; ago|temu",
    7: "ever|kiedykolwiek; just|właśnie / dopiero co; during|podczas; while|podczas gdy / kiedy; until|aż do / do; meanwhile|tymczasem",
    8: "eventually|w końcu / ostatecznie; nowadays|obecnie / w dzisiejszych czasach; permanent|stały; temporary|tymczasowy; schedule|harmonogram / plan",
  } },
  { id: "sport", name: "Sport", icon: "⚽", grades: {
    1: "football|piłka nożna",
    2: "swimming|pływanie; running|bieganie; basketball|koszykówka",
    3: "volleyball|siatkówka; tennis|tenis; cycling|jazda na rowerze; skiing|jazda na nartach; skating|jazda na łyżwach; gymnastics|gimnastyka; hockey|hokej; dancing|taniec / tańczenie",
    4: "match|mecz; team|drużyna; player|zawodnik / gracz; goal|gol / bramka (w sporcie) / cel; race|wyścig; coach|trener / trenerka; stadium|stadion; medal|medal; champion|mistrz / mistrzyni; win|wygrywać; lose|przegrywać / gubić",
    5: "referee|sędzia (w sporcie); fan|kibic / fan; score|wynik (meczu); training|trening; rugby|rugby; golf|golf; boxing|boks; athletics|lekkoatletyka; sailing|żeglarstwo",
    6: "competition|zawody / konkurs; tournament|turniej; record|rekord; championship|mistrzostwa; opponent|przeciwnik; helmet|kask",
    7: "fitness|kondycja / sprawność fizyczna; exercise|ćwiczenie; gym|siłownia; skateboarding|jazda na deskorolce; climbing|wspinaczka; surfing|surfing",
    8: "professional|zawodowy / profesjonalny; amateur|amator / amatorka / amatorski; injury|kontuzja / uraz; athlete|sportowiec / sportsmenka / lekkoatleta / lekkoatletka; Olympic Games|igrzyska olimpijskie",
  } },
  { id: "hobby", name: "Czas wolny", icon: "🎸", grades: {
    2: "music|muzyka; guitar|gitara; piano|pianino; drums|perkusja / bębny; film|film; cinema|kino",
    3: "reading|czytanie; drawing|rysowanie; painting|malowanie; singing|śpiewanie; cooking|gotowanie; party|impreza / przyjęcie; hobby|hobby",
    4: "photography|fotografia; collecting|kolekcjonowanie; board game|gra planszowa; computer game|gra komputerowa; concert|koncert; magazine|czasopismo; chess|szachy; picnic|piknik; camping|biwakowanie / kemping",
    5: "knitting|robienie na drutach; gardening|ogrodnictwo / praca w ogrodzie; fishing|wędkowanie; hiking|wędrówki piesze; comic|komiks; cartoon|kreskówka; poster|plakat",
    6: "violin|skrzypce; trumpet|trąbka; band|zespół (muzyczny); musician|muzyk; exhibition|wystawa; festival|festiwal",
    7: "novel|powieść; poem|wiersz; author|autor / autorka; talent|talent; audience|publiczność",
    8: "entertainment|rozrywka; leisure|czas wolny / wypoczynek; interest|zainteresowanie; performance|występ / wykonanie",
  } },
  { id: "town", name: "Miasto", icon: "🏙️", grades: {
    1: "shop|sklep; park|park",
    2: "street|ulica; zoo|zoo; hospital|szpital",
    3: "town|miasto / miasteczko; supermarket|supermarket; bank|bank; bakery|piekarnia; post office|poczta; church|kościół; museum|muzeum; theatre|teatr; restaurant|restauracja; café|kawiarnia",
    4: "bridge|most; square|plac / rynek; market|targ / bazar; swimming pool|basen; corner|róg (ulicy); traffic lights|światła (sygnalizacja świetlna); police station|komisariat (policji); chemist's|apteka; turn left|skręcić w lewo; turn right|skręcić w prawo; go straight on|iść prosto / jechać prosto",
    5: "city|miasto (często duże); village|wieś / wioska; road|droga; pavement|chodnik; crossing|przejście / przejście dla pieszych (w ruchu drogowym); bus stop|przystanek autobusowy; factory|fabryka; castle|zamek; tower|wieża; statue|pomnik / posąg; fountain|fontanna",
    6: "building|budynek; skyscraper|wieżowiec / drapacz chmur; tourist attraction|atrakcja turystyczna; town hall|ratusz; car park|parking; motorway|autostrada",
    7: "district|dzielnica; centre|centrum; citizen|obywatel / obywatelka; crowded|zatłoczony; shopping centre|centrum handlowe; traffic|ruch uliczny; pedestrian|pieszy",
    8: "residential|mieszkalny; infrastructure|infrastruktura; public transport|transport publiczny / komunikacja miejska; landmark|charakterystyczny obiekt / zabytek; rural|wiejski; urban|miejski",
  } },
  { id: "travel", name: "Transport i podróże", icon: "🚌", grades: {
    1: "car|samochód; bus|autobus",
    2: "train|pociąg; plane|samolot; bike|rower; boat|łódź / łódka",
    3: "ship|statek; tram|tramwaj; taxi|taksówka; underground|metro; lorry|ciężarówka; motorbike|motocykl",
    4: "station|dworzec / stacja; airport|lotnisko; ticket|bilet; passport|paszport; luggage|bagaż; suitcase|walizka; hotel|hotel; map|mapa; holiday|wakacje / urlop; journey|podróż; tourist|turysta / turystka; beach|plaża; tent|namiot",
    5: "trip|wycieczka / podróż; travel|podróżować; flight|lot; platform|peron; guide|przewodnik / przewodniczka; sightseeing|zwiedzanie; souvenir|pamiątka; postcard|pocztówka; camp|obóz / obozowisko; seaside|wybrzeże / okolice nad morzem",
    6: "abroad|za granicą / za granicę; foreign|zagraniczny / obcy; customs|służba celna / odprawa celna / cło; border|granica; tour|wycieczka objazdowa; reception|recepcja / przyjęcie; single room|pokój jednoosobowy; double room|pokój dwuosobowy",
    7: "destination|cel podróży; delay|opóźnienie; departure|odjazd / odlot; arrival|przyjazd / przylot; check in|zameldować się / odprawić się; backpack|plecak; cruise|rejs",
    8: "itinerary|plan podróży; currency|waluta; visa|wiza; ferry|prom; expedition|wyprawa / ekspedycja; hitchhike|jechać autostopem",
  } },
  { id: "jobs", name: "Zawody", icon: "👩‍⚕️", grades: {
    2: "doctor|lekarz / lekarka; cook|kucharz / kucharka; driver|kierowca",
    3: "nurse|pielęgniarka / pielęgniarz; policeman|policjant; firefighter|strażak; farmer|rolnik; singer|piosenkarz / piosenkarka; actor|aktor / aktorka",
    4: "dentist|dentysta / dentystka; waiter|kelner; pilot|pilot; artist|artysta / artystka; engineer|inżynier; builder|budowlaniec; shop assistant|sprzedawca / sprzedawczyni; vet|weterynarz; journalist|dziennikarz / dziennikarka; hairdresser|fryzjer / fryzjerka; mechanic|mechanik; scientist|naukowiec; postman|listonosz; baker|piekarz",
    5: "dancer|tancerz / tancerka; writer|pisarz / pisarka; lawyer|prawnik / prawniczka; judge|sędzia (w sądzie); soldier|żołnierz; sailor|marynarz / żeglarz; cleaner|sprzątacz / sprzątaczka; secretary|sekretarz / sekretarka; photographer|fotograf; programmer|programista / programistka",
    6: "architect|architekt; accountant|księgowy / księgowa; electrician|elektryk; plumber|hydraulik; manager|kierownik / menedżer; employee|pracownik / pracownica; boss|szef / szefowa; job|praca (posada); career|kariera",
    7: "salary|pensja; interview|rozmowa kwalifikacyjna / wywiad; CV|CV (życiorys); apply|ubiegać się (o pracę) / składać podanie / stosować; unemployed|bezrobotny; part-time|na część etatu / w niepełnym wymiarze; qualifications|kwalifikacje",
    8: "profession|zawód; experience|doświadczenie; employer|pracodawca; colleague|kolega z pracy / współpracownik; retire|przejść na emeryturę; workplace|miejsce pracy",
  } },
  { id: "verbs", name: "Czasowniki", icon: "🏃", grades: {
    1: "jump|skakać; run|biegać / biec; sit|siedzieć / siadać; stand|stać; clap|klaskać; sing|śpiewać; dance|tańczyć",
    2: "eat|jeść; drink|pić; sleep|spać; walk|chodzić / spacerować; swim|pływać; play|grać / bawić się; draw|rysować; open|otwierać; close|zamykać; look|patrzeć; listen|słuchać",
    3: "read|czytać; write|pisać; speak|mówić; watch|oglądać; see|widzieć; like|lubić; love|kochać; help|pomagać; wash|myć; go|iść / jechać; come|przychodzić / przyjeżdżać; do|robić / wykonywać",
    4: "buy|kupować; sell|sprzedawać; work|pracować; study|uczyć się; ask|pytać / prosić; answer|odpowiadać; give|dawać; take|brać; make|robić / tworzyć; have|mieć; want|chcieć; know|wiedzieć / znać; think|myśleć; live|mieszkać / żyć; wait|czekać; get up|wstawać (z łóżka); wake up|budzić się; go to bed|iść spać; brush|szczotkować; need|potrzebować; find|znajdować; start|zaczynać; finish|kończyć; put|kłaść / umieszczać",
    5: "wear|nosić (ubranie); carry|nieść / nosić (w rękach); bring|przynosić; send|wysyłać; tell|mówić komuś / opowiadać; hear|słyszeć; feel|czuć; keep|trzymać / zachowywać; try|próbować; use|używać",
    6: "visit|odwiedzać / zwiedzać; invite|zapraszać; meet|spotykać / poznawać; borrow|pożyczać (od kogoś); lend|pożyczać (komuś); choose|wybierać; decide|decydować; remember|pamiętać; forget|zapominać; believe|wierzyć; enjoy|cieszyć się (czymś) / lubić (coś); dream|marzyć / śnić",
    7: "improve|poprawiać / ulepszać; explain|wyjaśniać; suggest|sugerować / proponować; recommend|polecać; complain|narzekać / skarżyć się; manage|dawać sobie radę / zarządzać; achieve|osiągać; earn|zarabiać; spend|wydawać (pieniądze) / spędzać (czas); save|oszczędzać / ratować / zapisywać",
    8: "persuade|przekonywać / namawiać; apologise|przepraszać (kogoś za coś); compare|porównywać; discuss|dyskutować / omawiać; predict|przewidywać; prevent|zapobiegać; protect|chronić; support|wspierać; afford|pozwolić sobie (na coś); admit|przyznawać się / przyznawać",
  } },
  { id: "adjectives", name: "Przymiotniki", icon: "😊", grades: {
    1: "big|duży; small|mały; happy|szczęśliwy / wesoły; sad|smutny",
    2: "long|długi; short|krótki / niski; tall|wysoki; fast|szybki; slow|powolny / wolny; old|stary; new|nowy; young|młody",
    3: "tired|zmęczony; hungry|głodny; thirsty|spragniony; angry|zdenerwowany / rozzłoszczony; funny|śmieszny / zabawny; easy|łatwy; difficult|trudny; beautiful|piękny; ugly|brzydki; clean|czysty; dirty|brudny; heavy|ciężki; light|lekki / jasny; good|dobry; bad|zły; kind|miły / życzliwy; clever|mądry / bystry; strong|silny",
    4: "friendly|przyjazny / przyjacielski; lazy|leniwy; shy|nieśmiały; brave|odważny; polite|uprzejmy / grzeczny; rich|bogaty; poor|biedny; quiet|cichy / spokojny; loud|głośny; busy|zajęty",
    5: "boring|nudny; exciting|ekscytujący / pasjonujący; interesting|ciekawy / interesujący; dangerous|niebezpieczny; safe|bezpieczny; famous|sławny / słynny; popular|popularny; expensive|drogi; cheap|tani; empty|pusty; full|pełny; wide|szeroki; narrow|wąski; deep|głęboki",
    6: "ancient|starożytny; modern|nowoczesny; terrible|okropny / straszny; wonderful|cudowny / wspaniały; amazing|niesamowity / zdumiewający; huge|ogromny; tiny|malutki / maleńki; helpful|pomocny; careful|ostrożny / uważny",
    7: "ambitious|ambitny; confident|pewny siebie; curious|ciekawy / ciekawski / dociekliwy; generous|hojny; honest|uczciwy / szczery; jealous|zazdrosny; patient|cierpliwy; reliable|niezawodny / godny zaufania; selfish|samolubny; stubborn|uparty",
    8: "efficient|wydajny / skuteczny; flexible|elastyczny; impossible|niemożliwy; necessary|konieczny / niezbędny; responsible|odpowiedzialny; significant|znaczący / istotny; suitable|odpowiedni; unusual|niezwykły / nietypowy; valuable|cenny / wartościowy; violent|brutalny / gwałtowny",
  } },
  { id: "nature", name: "Przyroda", icon: "🌳", grades: {
    1: "tree|drzewo; flower|kwiat",
    2: "grass|trawa; sea|morze; moon|księżyc; star|gwiazda; sky|niebo",
    3: "forest|las; mountain|góra; river|rzeka; lake|jezioro; island|wyspa; earth|Ziemia / ziemia; field|pole; hill|wzgórze / pagórek; desert|pustynia; rock|skała; leaf|liść; sand|piasek; waterfall|wodospad; air|powietrze; fire|ogień; rainbow|tęcza",
    5: "plant|roślina; seed|nasiono / ziarno; wood|drewno / las / lasek; valley|dolina; cave|jaskinia; coast|wybrzeże; jungle|dżungla; path|ścieżka; bush|krzak / krzew; stone|kamień",
    6: "volcano|wulkan; glacier|lodowiec; planet|planeta; universe|wszechświat; ocean|ocean; pond|staw; stream|strumień",
    7: "continent|kontynent; peninsula|półwysep; cliff|klif; bay|zatoka; wave|fala",
    8: "ecosystem|ekosystem; rainforest|las deszczowy; natural resources|zasoby naturalne; landscape|krajobraz",
  } },
  { id: "tech", name: "Technologia", icon: "💻", grades: {
    2: "computer|komputer; TV|telewizor / telewizja",
    3: "radio|radio; mobile phone|telefon komórkowy / komórka; game|gra",
    4: "laptop|laptop; tablet|tablet; keyboard|klawiatura; computer mouse|myszka komputerowa; screen|ekran; internet|internet; website|strona internetowa; email|e-mail; message|wiadomość; photo|zdjęcie; camera|aparat fotograficzny / kamera; headphones|słuchawki; password|hasło; video|wideo / film; battery|bateria; printer|drukarka",
    5: "app|aplikacja; file|plik; download|pobierać / ściągać; online|w internecie / online; chat|czat / rozmawiać; social media|media społecznościowe; selfie|selfie; blog|blog; search|szukać / wyszukiwać; click|klikać",
    6: "software|oprogramowanie; username|nazwa użytkownika; link|link / odnośnik; webcam|kamera internetowa; charger|ładowarka; speaker|głośnik; memory|pamięć",
    7: "technology|technologia; device|urządzenie; invention|wynalazek; artificial intelligence|sztuczna inteligencja; hacker|haker; virus|wirus; wireless|bezprzewodowy",
    8: "cyberbullying|cyberprzemoc; privacy|prywatność; data|dane; digital|cyfrowy; gadget|gadżet; upgrade|ulepszać / aktualizować",
  } },
  { id: "phrases", name: "Zwroty", icon: "💬", grades: {
    0: "Hello!|Cześć!; yes|tak; no|nie",
    1: "Goodbye!|Do widzenia!; please|proszę; Thank you!|Dziękuję!; Sorry!|Przepraszam!",
    2: "Good morning!|Dzień dobry! (rano); Good night!|Dobranoc!; How are you?|Jak się masz?; What's your name?|Jak masz na imię?; I'm fine, thank you.|Dobrze, dziękuję.; Good afternoon!|Dzień dobry! (po południu); Good evening!|Dobry wieczór!",
    3: "Welcome!|Witaj! / Witamy!; See you later!|Do zobaczenia!; I don't know.|Nie wiem.; Nice to meet you.|Miło cię poznać.; My name is Tom.|Mam na imię Tom.; I'm hungry.|Jestem głodny. / Jestem głodna.; You're welcome.|Nie ma za co.",
    4: "Can I help you?|Czy mogę ci pomóc? / W czym mogę pomóc?; How much is it?|Ile to kosztuje?; Congratulations!|Gratulacje!; Excuse me.|Przepraszam (gdy chcesz o coś zapytać).; What time is it?|Która jest godzina?; Where is the station?|Gdzie jest dworzec?",
    5: "I'd like a glass of water, please.|Poproszę szklankę wody.; How old are you?|Ile masz lat?; What's the matter?|Co się stało?; Good luck!|Powodzenia!; Happy birthday!|Wszystkiego najlepszego z okazji urodzin!",
    6: "Could you help me, please?|Czy mógłbyś mi pomóc? / Czy mogłabyś mi pomóc?; Would you like some juice?|Czy chciałbyś trochę soku? / Czy chciałabyś trochę soku?; Of course!|Oczywiście!; Never mind.|Nie szkodzi. / Nieważne.; I agree.|Zgadzam się.; I don't mind.|Nie mam nic przeciwko.",
    7: "in my opinion|moim zdaniem; I'm afraid I can't come.|Obawiam się, że nie mogę przyjść.; as far as I know|o ile wiem; It depends.|To zależy.; by the way|à propos / przy okazji; on the other hand|z drugiej strony",
    8: "to be honest|szczerze mówiąc; as a result|w rezultacie; in conclusion|podsumowując / na zakończenie; It's up to you.|Decyzja należy do ciebie. / Ty decydujesz.; What a pity!|Jaka szkoda!; No way!|Nie ma mowy!",
  } },
  { id: "health", name: "Zdrowie", icon: "🏥", grades: {
    3: "ill|chory",
    4: "headache|ból głowy; toothache|ból zęba; medicine|lekarstwo; have a cold|być przeziębionym",
    5: "fever|gorączka; cough|kaszel; sore throat|ból gardła; bandage|bandaż; plaster|plaster (opatrunek) / plaster opatrunkowy; pill|tabletka",
    6: "healthy|zdrowy; unhealthy|niezdrowy; pain|ból; accident|wypadek; ambulance|karetka; surgery|gabinet lekarski / przychodnia / operacja chirurgiczna; vitamin|witamina",
    7: "diet|dieta; stress|stres; allergy|alergia; symptom|objaw; recover|wyzdrowieć / dojść do siebie; illness|choroba",
    8: "nutrition|odżywianie; obesity|otyłość; addiction|uzależnienie; mental health|zdrowie psychiczne; vaccination|szczepienie; treatment|leczenie",
  } },
  { id: "shopping", name: "Zakupy i pieniądze", icon: "🛒", grades: {
    3: "money|pieniądze",
    4: "price|cena; pound|funt; euro|euro; coin|moneta",
    5: "basket|koszyk; trolley|wózek sklepowy; receipt|paragon / pokwitowanie; change|reszta (pieniądze); queue|kolejka; sale|wyprzedaż; shopping list|lista zakupów; customer|klient / klientka",
    6: "discount|zniżka / rabat; offer|oferta; wallet|portfel; purse|portmonetka / torebka (AmE); pocket money|kieszonkowe; bargain|okazja (tani zakup); credit card|karta kredytowa",
    7: "refund|zwrot pieniędzy; guarantee|gwarancja; advertisement|reklama / ogłoszenie; consumer|konsument / konsumentka",
    8: "budget|budżet; debt|dług; income|dochód; invest|inwestować; loan|pożyczka / kredyt; tax|podatek",
  } },
  { id: "countries", name: "Kraje i języki", icon: "🌍", grades: {
    3: "Poland|Polska; England|Anglia",
    4: "English|angielski / język angielski; the UK|Zjednoczone Królestwo / Wielka Brytania (potocznie); London|Londyn; Germany|Niemcy; France|Francja; Spain|Hiszpania; Italy|Włochy; the USA|USA / Stany Zjednoczone; Warsaw|Warszawa",
    5: "German|niemiecki / język niemiecki; French|francuski / język francuski; Spanish|hiszpański / język hiszpański; Italian|włoski / język włoski; Russian|rosyjski / język rosyjski; country|kraj; capital|stolica; flag|flaga; nationality|narodowość",
    6: "Scotland|Szkocja; Wales|Walia; Ireland|Irlandia; Australia|Australia; Canada|Kanada; China|Chiny; Japan|Japonia; Europe|Europa; Asia|Azja; Africa|Afryka",
    7: "North America|Ameryka Północna; South America|Ameryka Południowa; Antarctica|Antarktyda; population|ludność / populacja; language|język (mowa); tradition|tradycja; custom|zwyczaj",
    8: "culture|kultura; multicultural|wielokulturowy; immigrant|imigrant / imigrantka; minority|mniejszość; national|narodowy / państwowy; official language|język urzędowy",
  } },
  { id: "environment", name: "Środowisko", icon: "♻️", grades: {
    5: "rubbish|śmieci; recycle|poddawać recyklingowi / przetwarzać ponownie",
    6: "litter|śmieci (na ulicy) / zaśmiecać; plastic|plastik; glass|szkło; waste|odpady; energy|energia; save energy|oszczędzać energię",
    7: "pollution|zanieczyszczenie; environment|środowisko; damage|niszczyć / uszkadzać; fuel|paliwo; solar|słoneczny (o energii); renewable|odnawialny",
    8: "global warming|globalne ocieplenie; climate change|zmiana klimatu; deforestation|wycinka lasów; emission|emisja; sustainable|zrównoważony; conservation|ochrona przyrody; carbon footprint|ślad węglowy",
  } },
  { id: "science", name: "Nauka i kosmos", icon: "🔬", grades: {
    6: "experiment|eksperyment; laboratory|laboratorium; space|kosmos / przestrzeń kosmiczna; rocket|rakieta; astronaut|astronauta",
    7: "gravity|grawitacja; solar system|Układ Słoneczny; magnet|magnes; electricity|elektryczność / prąd; invent|wynaleźć / wynajdować; discover|odkrywać",
    8: "theory|teoria; research|badania (naukowe); evidence|dowód / dowody; analyse|analizować; laboratory equipment|sprzęt laboratoryjny; microscope|mikroskop",
  } },
  { id: "media", name: "Media", icon: "📺", grades: {
    5: "newspaper|gazeta; news|wiadomości (np. w telewizji); channel|kanał (telewizyjny); programme|program (telewizyjny)",
    6: "headline|nagłówek; reporter|reporter / reporterka; documentary|film dokumentalny; series|serial",
    7: "celebrity|celebryta / celebrytka; influencer|influencer; broadcast|nadawać (program); episode|odcinek",
    8: "media|media; advertising campaign|kampania reklamowa; fake news|fałszywe wiadomości (fake news); headline news|najważniejsze wiadomości; viewer|widz",
  } },
];

// Dodatkowe słownictwo – zachowuje identyfikatory istniejących pozycji.
{ const t = WORDOL_TOPICS.find(x => x.id === "family"); t.grades[7] = [t.grades[7], "parents-in-law|teściowie"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "animals"); t.grades[5] = [t.grades[5], "roe deer|sarna"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "environment"); t.grades[6] = [t.grades[6], "sort waste|segregować odpady"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[4] = [t.grades[4], "turn on|włączać"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[4] = [t.grades[4], "turn off|wyłączać"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[5] = [t.grades[5], "look for|szukać"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[6] = [t.grades[6], "look after|opiekować się"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[6] = [t.grades[6], "find out|dowiedzieć się"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[7] = [t.grades[7], "give up|rezygnować / poddawać się"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[7] = [t.grades[7], "take part in|brać udział w"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[8] = [t.grades[8], "deal with|radzić sobie z"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[8] = [t.grades[8], "apply for|ubiegać się o"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "health"); t.grades[5] = [t.grades[5], "runny nose|katar"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "health"); t.grades[6] = [t.grades[6], "appointment|umówiona wizyta"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "environment"); t.grades[7] = [t.grades[7], "renewable energy|energia odnawialna"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "media"); t.grades[8] = [t.grades[8], "reliable source|wiarygodne źródło"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[7] = [t.grades[7], "revise|powtarzać materiał"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "phrases"); t.grades[5] = [t.grades[5], "Could you repeat that?|Czy możesz to powtórzyć?"].filter(Boolean).join("; "); }
{ const t = WORDOL_TOPICS.find(x => x.id === "phrases"); t.grades[6] = [t.grades[6], "What do you think?|Co o tym myślisz?"].filter(Boolean).join("; "); }

// v46: practical school vocabulary
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[1] = [t.grades[1], "paintbrush|pędzel"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[2] = [t.grades[2], "folder|teczka na dokumenty"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[3] = [t.grades[3], "repeat|powtarzać"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[3] = [t.grades[3], "underline|podkreślać"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[4] = [t.grades[4], "fill in|uzupełniać (np. formularz)"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[5] = [t.grades[5], "exercise book|zeszyt ćwiczeń"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[6] = [t.grades[6], "pass an exam|zdać egzamin"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "school"); t.grades[7] = [t.grades[7], "fail an exam|nie zdać egzaminu"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[2] = [t.grades[2], "point|wskazywać"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[3] = [t.grades[3], "cut|ciąć / kroić"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[3] = [t.grades[3], "count|liczyć"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[4] = [t.grades[4], "leave|opuszczać / wychodzić / wyjeżdżać"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[5] = [t.grades[5], "happen|wydarzać się"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[5] = [t.grades[5], "arrive|przybywać / docierać"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[6] = [t.grades[6], "return|wracać / zwracać"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[6] = [t.grades[6], "pick up|podnosić / odbierać"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[7] = [t.grades[7], "take care of|opiekować się"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "verbs"); t.grades[8] = [t.grades[8], "avoid|unikać"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "travel"); t.grades[4] = [t.grades[4], "bus ticket|bilet autobusowy"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "travel"); t.grades[5] = [t.grades[5], "return ticket|bilet w obie strony"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "travel"); t.grades[5] = [t.grades[5], "single ticket|bilet w jedną stronę"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "travel"); t.grades[6] = [t.grades[6], "book a room|zarezerwować pokój"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "travel"); t.grades[7] = [t.grades[7], "miss a train|spóźnić się na pociąg"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "shopping"); t.grades[4] = [t.grades[4], "cash|gotówka"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "shopping"); t.grades[6] = [t.grades[6], "changing room|przymierzalnia"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "health"); t.grades[4] = [t.grades[4], "stomach ache|ból brzucha"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "health"); t.grades[5] = [t.grades[5], "feel dizzy|mieć zawroty głowy"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "health"); t.grades[6] = [t.grades[6], "make an appointment|umówić się na wizytę"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "health"); t.grades[7] = [t.grades[7], "first aid|pierwsza pomoc"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "phrases"); t.grades[3] = [t.grades[3], "I don't understand.|Nie rozumiem."].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "phrases"); t.grades[4] = [t.grades[4], "Can I come in?|Czy mogę wejść?"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "phrases"); t.grades[5] = [t.grades[5], "How do you spell it?|Jak to się literuje?"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "phrases"); t.grades[6] = [t.grades[6], "Could you speak more slowly?|Czy możesz mówić wolniej?"].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "phrases"); t.grades[7] = [t.grades[7], "I disagree.|Nie zgadzam się."].filter(Boolean).join('; '); }
{ const t = WORDOL_TOPICS.find(x => x.id === "phrases"); t.grades[8] = [t.grades[8], "What do you mean?|Co masz na myśli?"].filter(Boolean).join('; '); }
