"use strict";
const WORD_EXAMPLES = {
  "red": [
    "The ball is red.",
    "Piłka jest czerwona."
  ],
  "blue": [
    "The sky is blue.",
    "Niebo jest niebieskie."
  ],
  "green": [
    "The grass is green.",
    "Trawa jest zielona."
  ],
  "yellow": [
    "The sun is yellow.",
    "Słońce jest żółte."
  ],
  "black": [
    "My cat is black.",
    "Mój kot jest czarny."
  ],
  "white": [
    "The snow is white.",
    "Śnieg jest biały."
  ],
  "pink": [
    "My bag is pink.",
    "Moja torba jest różowa."
  ],
  "brown": [
    "The bear is brown.",
    "Niedźwiedź jest brązowy."
  ],
  "purple": [
    "The flower is purple.",
    "Kwiat jest fioletowy."
  ],
  "grey": [
    "The sky is grey.",
    "Niebo jest szare."
  ],
  "gold": [
    "The star is gold.",
    "Gwiazda jest złota."
  ],
  "silver": [
    "My ring is silver.",
    "Mój pierścionek jest srebrny."
  ],
  "dark": [
    "It is dark outside.",
    "Na dworze jest ciemno."
  ],
  "light blue": [
    "The sky is light blue.",
    "Niebo jest jasnoniebieskie."
  ],
  "dark green": [
    "My bag is dark green.",
    "Moja torba jest ciemnozielona."
  ],
  "one": [
    "I have one ball.",
    "Mam jedną piłkę."
  ],
  "two": [
    "Count to two.",
    "Policz do dwóch."
  ],
  "three": [
    "Count to three.",
    "Policz do trzech."
  ],
  "four": [
    "Count to four.",
    "Policz do czterech."
  ],
  "five": [
    "Count to five.",
    "Policz do pięciu."
  ],
  "six": [
    "Count to six.",
    "Policz do sześciu."
  ],
  "seven": [
    "Count to seven.",
    "Policz do siedmiu."
  ],
  "eight": [
    "Count to eight.",
    "Policz do ośmiu."
  ],
  "nine": [
    "Count to nine.",
    "Policz do dziewięciu."
  ],
  "ten": [
    "Count to ten.",
    "Policz do dziesięciu."
  ],
  "zero": [
    "The score is zero.",
    "Wynik to zero."
  ],
  "eleven": [
    "Count to eleven.",
    "Policz do jedenastu."
  ],
  "twelve": [
    "Count to twelve.",
    "Policz do dwunastu."
  ],
  "thirteen": [
    "Count to thirteen.",
    "Policz do trzynastu."
  ],
  "fourteen": [
    "Count to fourteen.",
    "Policz do czternastu."
  ],
  "fifteen": [
    "Count to fifteen.",
    "Policz do piętnastu."
  ],
  "sixteen": [
    "Count to sixteen.",
    "Policz do szesnastu."
  ],
  "seventeen": [
    "Count to seventeen.",
    "Policz do siedemnastu."
  ],
  "eighteen": [
    "Count to eighteen.",
    "Policz do osiemnastu."
  ],
  "nineteen": [
    "Count to nineteen.",
    "Policz do dziewiętnastu."
  ],
  "twenty": [
    "Count to twenty.",
    "Policz do dwudziestu."
  ],
  "thirty": [
    "Count to thirty.",
    "Policz do trzydziestu."
  ],
  "forty": [
    "Count to forty.",
    "Policz do czterdziestu."
  ],
  "fifty": [
    "Count to fifty.",
    "Policz do pięćdziesięciu."
  ],
  "sixty": [
    "Count to sixty.",
    "Policz do sześćdziesięciu."
  ],
  "seventy": [
    "Count to seventy.",
    "Policz do siedemdziesięciu."
  ],
  "eighty": [
    "Count to eighty.",
    "Policz do osiemdziesięciu."
  ],
  "ninety": [
    "Count to ninety.",
    "Policz do dziewięćdziesięciu."
  ],
  "one hundred": [
    "Count to one hundred.",
    "Policz do stu."
  ],
  "first": [
    "I am first.",
    "Jestem pierwszy."
  ],
  "second": [
    "I am second.",
    "Jestem drugi."
  ],
  "third": [
    "I am third.",
    "Jestem trzeci."
  ],
  "one thousand": [
    "Count to one thousand.",
    "Policz do tysiąca."
  ],
  "fourth": [
    "I am fourth.",
    "Jestem czwarty."
  ],
  "fifth": [
    "I am fifth.",
    "Jestem piąty."
  ],
  "one million": [
    "Count to one million.",
    "Policz do miliona."
  ],
  "sixth": [
    "June is the sixth month.",
    "Czerwiec jest szóstym miesiącem."
  ],
  "seventh": [
    "July is the seventh month.",
    "Lipiec jest siódmym miesiącem."
  ],
  "eighth": [
    "August is the eighth month.",
    "Sierpień jest ósmym miesiącem."
  ],
  "ninth": [
    "September is the ninth month.",
    "Wrzesień jest dziewiątym miesiącem."
  ],
  "tenth": [
    "October is the tenth month.",
    "Październik jest dziesiątym miesiącem."
  ],
  "mum": [
    "This is my mum.",
    "To moja mama."
  ],
  "dad": [
    "This is my dad.",
    "To mój tata."
  ],
  "baby": [
    "The baby is sleeping.",
    "Niemowlę śpi."
  ],
  "sister": [
    "I have a sister.",
    "Mam siostrę."
  ],
  "brother": [
    "I have a brother.",
    "Mam brata."
  ],
  "grandma": [
    "I love my grandma.",
    "Kocham babcię."
  ],
  "grandpa": [
    "This is my grandpa.",
    "To mój dziadek."
  ],
  "family": [
    "This is my family.",
    "To moja rodzina."
  ],
  "boy": [
    "The boy is happy.",
    "Chłopiec jest szczęśliwy."
  ],
  "girl": [
    "The girl is here.",
    "Dziewczynka jest tutaj."
  ],
  "friend": [
    "Tom is my friend.",
    "Tom jest moim przyjacielem."
  ],
  "parents": [
    "My parents are at home.",
    "Moi rodzice są w domu."
  ],
  "son": [
    "He has a son.",
    "On ma syna."
  ],
  "daughter": [
    "She has a daughter.",
    "Ona ma córkę."
  ],
  "aunt": [
    "My aunt is nice.",
    "Moja ciocia jest miła."
  ],
  "uncle": [
    "My uncle lives in Poland.",
    "Mój wujek mieszka w Polsce."
  ],
  "cousin": [
    "My cousin lives here.",
    "Mój kuzyn tu mieszka."
  ],
  "grandparents": [
    "I visit my grandparents.",
    "Odwiedzam dziadków."
  ],
  "husband": [
    "Her husband is a doctor.",
    "Jej mąż jest lekarzem."
  ],
  "wife": [
    "His wife is a teacher.",
    "Jego żona jest nauczycielką."
  ],
  "neighbour": [
    "My neighbour is friendly.",
    "Mój sąsiad jest przyjazny."
  ],
  "twin": [
    "She has a twin sister.",
    "Ona ma siostrę bliźniaczkę."
  ],
  "relatives": [
    "We visited our relatives.",
    "Odwiedziliśmy krewnych."
  ],
  "nephew": [
    "My nephew is six.",
    "Mój siostrzeniec ma sześć lat."
  ],
  "niece": [
    "My niece likes music.",
    "Moja siostrzenica lubi muzykę."
  ],
  "stepfather": [
    "My stepfather cooks dinner.",
    "Mój ojczym gotuje obiad."
  ],
  "stepmother": [
    "My stepmother works here.",
    "Moja macocha tu pracuje."
  ],
  "teenager": [
    "He is a teenager.",
    "On jest nastolatkiem."
  ],
  "in-laws": [
    "My in-laws live near the sea.",
    "Rodzina mojego męża mieszka blisko morza."
  ],
  "parents-in-law": [
    "My parents-in-law live nearby.",
    "Moi teściowie mieszkają niedaleko."
  ],
  "generation": [
    "Each generation has new ideas.",
    "Każde pokolenie ma nowe pomysły."
  ],
  "ancestor": [
    "My ancestor lived in Poland.",
    "Mój przodek mieszkał w Polsce."
  ],
  "relationship": [
    "We have a good relationship.",
    "Mamy dobre relacje."
  ],
  "head": [
    "Touch your head.",
    "Dotknij głowy."
  ],
  "eye": [
    "Close one eye.",
    "Zamknij jedno oko."
  ],
  "nose": [
    "Touch your nose.",
    "Dotknij nosa."
  ],
  "mouth": [
    "Open your mouth.",
    "Otwórz usta."
  ],
  "ear": [
    "Touch your ear.",
    "Dotknij ucha."
  ],
  "hand": [
    "Show me your hand.",
    "Pokaż mi swoją dłoń."
  ],
  "face": [
    "Wash your face.",
    "Umyj twarz."
  ],
  "hair": [
    "My hair is brown.",
    "Mam brązowe włosy."
  ],
  "arm": [
    "Raise your arm.",
    "Unieś ramię."
  ],
  "leg": [
    "This is my leg.",
    "To moja noga."
  ],
  "foot": [
    "This is my foot.",
    "To moja stopa."
  ],
  "finger": [
    "Show me your finger.",
    "Pokaż mi palec."
  ],
  "tooth": [
    "I have a loose tooth.",
    "Rusza mi się ząb."
  ],
  "neck": [
    "My neck hurts.",
    "Boli mnie szyja."
  ],
  "back": [
    "My back hurts.",
    "Bolą mnie plecy."
  ],
  "tummy": [
    "My tummy hurts.",
    "Boli mnie brzuszek."
  ],
  "toe": [
    "I hurt my toe.",
    "Uderzyłem się w palec u nogi."
  ],
  "stomach": [
    "My stomach hurts.",
    "Boli mnie brzuch."
  ],
  "knee": [
    "Bend your knee.",
    "Zegnij kolano."
  ],
  "shoulder": [
    "My shoulder hurts.",
    "Boli mnie bark."
  ],
  "heart": [
    "My heart beats fast.",
    "Moje serce bije szybko."
  ],
  "tongue": [
    "Stick out your tongue.",
    "Pokaż język."
  ],
  "elbow": [
    "Bend your elbow.",
    "Zegnij łokieć."
  ],
  "brain": [
    "Your brain helps you think.",
    "Mózg pomaga ci myśleć."
  ],
  "skin": [
    "My skin is dry.",
    "Moja skóra jest sucha."
  ],
  "bone": [
    "He broke a bone.",
    "Złamał kość."
  ],
  "lung": [
    "Each lung helps us breathe.",
    "Każde płuco pomaga nam oddychać."
  ],
  "muscle": [
    "This muscle is strong.",
    "Ten mięsień jest silny."
  ],
  "blood": [
    "Blood carries oxygen.",
    "Krew przenosi tlen."
  ],
  "throat": [
    "My throat hurts.",
    "Boli mnie gardło."
  ],
  "breathe": [
    "Breathe slowly.",
    "Oddychaj powoli."
  ],
  "digestion": [
    "Digestion starts in the mouth.",
    "Trawienie zaczyna się w jamie ustnej."
  ],
  "cat": [
    "I can see a cat.",
    "Widzę kota."
  ],
  "dog": [
    "This is my dog.",
    "To mój pies."
  ],
  "bird": [
    "The bird can fly.",
    "Ptak potrafi latać."
  ],
  "fish": [
    "I can see a fish.",
    "Widzę rybę."
  ],
  "rabbit": [
    "The rabbit is white.",
    "Królik jest biały."
  ],
  "duck": [
    "The duck can swim.",
    "Kaczka potrafi pływać."
  ],
  "cow": [
    "The cow is big.",
    "Krowa jest duża."
  ],
  "pig": [
    "The pig is pink.",
    "Świnia jest różowa."
  ],
  "horse": [
    "I like horses.",
    "Lubię konie."
  ],
  "sheep": [
    "I can see two sheep.",
    "Widzę dwie owce."
  ],
  "hen": [
    "The hen lays eggs.",
    "Kura znosi jajka."
  ],
  "mouse": [
    "The mouse is small.",
    "Mysz jest mała."
  ],
  "frog": [
    "The frog can jump.",
    "Żaba potrafi skakać."
  ],
  "lion": [
    "The lion is big.",
    "Lew jest duży."
  ],
  "elephant": [
    "The elephant has big ears.",
    "Słoń ma duże uszy."
  ],
  "monkey": [
    "The monkey likes bananas.",
    "Małpa lubi banany."
  ],
  "tiger": [
    "The tiger has stripes.",
    "Tygrys ma paski."
  ],
  "bear": [
    "The bear is brown.",
    "Niedźwiedź jest brązowy."
  ],
  "giraffe": [
    "The giraffe has a long neck.",
    "Żyrafa ma długą szyję."
  ],
  "zebra": [
    "The zebra is black and white.",
    "Zebra jest czarno-biała."
  ],
  "snake": [
    "The snake is long.",
    "Wąż jest długi."
  ],
  "spider": [
    "The spider has eight legs.",
    "Pająk ma osiem nóg."
  ],
  "butterfly": [
    "The butterfly is blue.",
    "Motyl jest niebieski."
  ],
  "pet": [
    "I have a pet.",
    "Mam zwierzątko domowe."
  ],
  "wolf": [
    "The wolf lives in the forest.",
    "Wilk mieszka w lesie."
  ],
  "fox": [
    "The fox has a long tail.",
    "Lis ma długi ogon."
  ],
  "crocodile": [
    "The crocodile has big teeth.",
    "Krokodyl ma duże zęby."
  ],
  "parrot": [
    "The parrot can fly.",
    "Papuga potrafi latać."
  ],
  "camel": [
    "The camel lives in the desert.",
    "Wielbłąd żyje na pustyni."
  ],
  "kangaroo": [
    "The kangaroo can jump.",
    "Kangur potrafi skakać."
  ],
  "goat": [
    "The goat eats grass.",
    "Koza je trawę."
  ],
  "donkey": [
    "The donkey has long ears.",
    "Osioł ma długie uszy."
  ],
  "dolphin": [
    "A dolphin can swim fast.",
    "Delfin potrafi szybko pływać."
  ],
  "whale": [
    "A whale is a mammal.",
    "Wieloryb jest ssakiem."
  ],
  "shark": [
    "A shark has sharp teeth.",
    "Rekin ma ostre zęby."
  ],
  "penguin": [
    "A penguin cannot fly.",
    "Pingwin nie potrafi latać."
  ],
  "owl": [
    "An owl hunts at night.",
    "Sowa poluje nocą."
  ],
  "bee": [
    "A bee makes honey.",
    "Pszczoła produkuje miód."
  ],
  "turtle": [
    "A turtle has a shell.",
    "Żółw ma skorupę."
  ],
  "squirrel": [
    "A squirrel climbs trees.",
    "Wiewiórka wspina się na drzewa."
  ],
  "deer": [
    "We saw a deer in the forest.",
    "Widzieliśmy jelenia w lesie."
  ],
  "eagle": [
    "An eagle has excellent eyesight.",
    "Orzeł ma doskonały wzrok."
  ],
  "hedgehog": [
    "A hedgehog has spines.",
    "Jeż ma kolce."
  ],
  "insect": [
    "An ant is an insect.",
    "Mrówka jest owadem."
  ],
  "roe deer": [
    "We saw a roe deer in the forest.",
    "Widzieliśmy sarnę w lesie."
  ],
  "bat": [
    "A bat flies at night.",
    "Nietoperz lata nocą."
  ],
  "rat": [
    "A rat has a long tail.",
    "Szczur ma długi ogon."
  ],
  "seal": [
    "A seal swims in the sea.",
    "Foka pływa w morzu."
  ],
  "goose": [
    "A goose can be noisy.",
    "Gęś może być hałaśliwa."
  ],
  "swan": [
    "A swan has a long neck.",
    "Łabędź ma długą szyję."
  ],
  "lizard": [
    "A lizard likes warm places.",
    "Jaszczurka lubi ciepłe miejsca."
  ],
  "predator": [
    "A lion is a predator.",
    "Lew jest drapieżnikiem."
  ],
  "wildlife": [
    "We must protect wildlife.",
    "Musimy chronić dziką przyrodę."
  ],
  "species": [
    "This species lives in Africa.",
    "Ten gatunek żyje w Afryce."
  ],
  "endangered": [
    "Some turtles are endangered.",
    "Niektóre żółwie są zagrożone wyginięciem."
  ],
  "extinct": [
    "The dodo is an extinct bird.",
    "Dodo to wymarły gatunek ptaka."
  ],
  "mammal": [
    "A dolphin is a mammal.",
    "Delfin jest ssakiem."
  ],
  "reptile": [
    "A snake is a reptile.",
    "Wąż jest gadem."
  ],
  "habitat": [
    "Forests are a natural habitat for many animals.",
    "Lasy są naturalnym siedliskiem wielu zwierząt."
  ],
  "survive": [
    "Animals need water to survive.",
    "Zwierzęta potrzebują wody, aby przetrwać."
  ],
  "ball": [
    "I have a ball.",
    "Mam piłkę."
  ],
  "doll": [
    "This is my doll.",
    "To moja lalka."
  ],
  "teddy bear": [
    "I love my teddy bear.",
    "Kocham mojego misia."
  ],
  "kite": [
    "My kite is red.",
    "Mój latawiec jest czerwony."
  ],
  "balloon": [
    "The balloon is pink.",
    "Balon jest różowy."
  ],
  "puzzle": [
    "This puzzle is fun.",
    "Ta układanka jest fajna."
  ],
  "block": [
    "I have a blue block.",
    "Mam niebieski klocek."
  ],
  "robot": [
    "My robot can walk.",
    "Mój robot potrafi chodzić."
  ],
  "present": [
    "This present is for you.",
    "Ten prezent jest dla ciebie."
  ],
  "birthday": [
    "Today is my birthday.",
    "Dzisiaj są moje urodziny."
  ],
  "toy": [
    "This is my favourite toy.",
    "To moja ulubiona zabawka."
  ],
  "christmas": [
    "We sing songs at Christmas.",
    "Śpiewamy piosenki w Boże Narodzenie."
  ],
  "easter": [
    "We paint eggs at Easter.",
    "Malujemy jajka na Wielkanoc."
  ],
  "card": [
    "I made a birthday card.",
    "Zrobiłem kartkę urodzinową."
  ],
  "fireworks": [
    "We watched the fireworks.",
    "Oglądaliśmy fajerwerki."
  ],
  "candle": [
    "Light the candle.",
    "Zapal świeczkę."
  ],
  "gift": [
    "Thank you for the gift.",
    "Dziękuję za prezent."
  ],
  "book": [
    "Open your book.",
    "Otwórz książkę."
  ],
  "pen": [
    "This is my pen.",
    "To mój długopis."
  ],
  "pencil": [
    "I have a pencil.",
    "Mam ołówek."
  ],
  "ruler": [
    "My ruler is blue.",
    "Moja linijka jest niebieska."
  ],
  "rubber": [
    "Use a rubber to erase the pencil marks.",
    "Zetrzyj ślady ołówka gumką."
  ],
  "desk": [
    "This is my desk.",
    "To moje biurko."
  ],
  "crayon": [
    "Take a red crayon.",
    "Weź czerwoną kredkę."
  ],
  "paper": [
    "Draw on the paper.",
    "Rysuj na papierze."
  ],
  "teacher": [
    "My teacher is nice.",
    "Moja nauczycielka jest miła."
  ],
  "pupil": [
    "He is a pupil.",
    "On jest uczniem."
  ],
  "pencil case": [
    "Open your pencil case.",
    "Otwórz piórnik."
  ],
  "paintbrush": [
    "This is my paintbrush.",
    "To jest mój pędzel."
  ],
  "board": [
    "Look at the board.",
    "Spójrz na tablicę."
  ],
  "classroom": [
    "This is our classroom.",
    "To nasza sala lekcyjna."
  ],
  "notebook": [
    "Open your notebook.",
    "Otwórz zeszyt."
  ],
  "scissors": [
    "Use the scissors.",
    "Użyj nożyczek."
  ],
  "glue": [
    "I need some glue.",
    "Potrzebuję kleju."
  ],
  "school": [
    "I go to school.",
    "Chodzę do szkoły."
  ],
  "school bag": [
    "My school bag is heavy.",
    "Mój plecak szkolny jest ciężki."
  ],
  "sharpener": [
    "I need a sharpener.",
    "Potrzebuję temperówki."
  ],
  "folder": [
    "Put the paper in the folder.",
    "Włóż papier do teczki."
  ],
  "lesson": [
    "The lesson starts now.",
    "Lekcja zaczyna się teraz."
  ],
  "homework": [
    "I do my homework after school.",
    "Odrabiam pracę domową po szkole."
  ],
  "break": [
    "We have a break now.",
    "Mamy teraz przerwę."
  ],
  "repeat": [
    "Repeat the sentence, please.",
    "Powtórz zdanie, proszę."
  ],
  "underline": [
    "Underline the correct word.",
    "Podkreśl poprawne słowo."
  ],
  "subject": [
    "English is my favourite subject.",
    "Angielski jest moim ulubionym przedmiotem."
  ],
  "test": [
    "We have a test today.",
    "Mamy dzisiaj sprawdzian."
  ],
  "timetable": [
    "Check your timetable.",
    "Sprawdź swój plan lekcji."
  ],
  "library": [
    "I read books in the library.",
    "Czytam książki w bibliotece."
  ],
  "playground": [
    "We play in the playground.",
    "Bawimy się na placu zabaw."
  ],
  "maths": [
    "I like maths.",
    "Lubię matematykę."
  ],
  "fill in": [
    "Fill in the gaps.",
    "Uzupełnij luki."
  ],
  "history": [
    "We learn about the past in history.",
    "Na historii uczymy się o przeszłości."
  ],
  "geography": [
    "We study maps in geography.",
    "Na geografii uczymy się o mapach."
  ],
  "science": [
    "Science is interesting.",
    "Przyroda jest ciekawa."
  ],
  "art": [
    "We draw pictures in art.",
    "Na plastyce rysujemy obrazki."
  ],
  "pe": [
    "We play basketball in PE.",
    "Na WF-ie gramy w koszykówkę."
  ],
  "polish": [
    "We read poems in Polish.",
    "Na polskim czytamy wiersze."
  ],
  "exercise book": [
    "Open your exercise book.",
    "Otwórz zeszyt ćwiczeń."
  ],
  "exam": [
    "I have an exam tomorrow.",
    "Mam jutro egzamin."
  ],
  "mark": [
    "I got a good mark.",
    "Dostałem dobrą ocenę."
  ],
  "mistake": [
    "Everyone makes a mistake sometimes.",
    "Każdy czasem popełnia błąd."
  ],
  "dictionary": [
    "Look up the word in a dictionary.",
    "Sprawdź słowo w słowniku."
  ],
  "canteen": [
    "We eat lunch in the canteen.",
    "Jemy obiad w stołówce."
  ],
  "headteacher": [
    "The headteacher spoke to us.",
    "Dyrektor szkoły przemówił do nas."
  ],
  "pass an exam": [
    "I hope I pass the exam.",
    "Mam nadzieję, że zdam egzamin."
  ],
  "project": [
    "We are working on a project.",
    "Pracujemy nad projektem."
  ],
  "presentation": [
    "I gave a presentation about animals.",
    "Wygłosiłem prezentację o zwierzętach."
  ],
  "chemistry": [
    "We do experiments in chemistry.",
    "Na chemii robimy doświadczenia."
  ],
  "physics": [
    "We learn about forces in physics.",
    "Na fizyce uczymy się o siłach."
  ],
  "biology": [
    "We study living things in biology.",
    "Na biologii uczymy się o organizmach żywych."
  ],
  "it": [
    "We use computers in IT.",
    "Na informatyce używamy komputerów."
  ],
  "revise": [
    "I need to revise for the test.",
    "Muszę powtórzyć materiał do sprawdzianu."
  ],
  "fail an exam": [
    "He was afraid he might fail the exam.",
    "Bał się, że nie zda egzaminu."
  ],
  "education": [
    "Education is important.",
    "Edukacja jest ważna."
  ],
  "secondary school": [
    "She starts secondary school next year.",
    "W przyszłym roku zaczyna szkołę średnią."
  ],
  "university": [
    "He wants to study at university.",
    "On chce studiować na uniwersytecie."
  ],
  "scholarship": [
    "She received a scholarship.",
    "Otrzymała stypendium."
  ],
  "certificate": [
    "I received a certificate after the course.",
    "Otrzymałem certyfikat po kursie."
  ],
  "milk": [
    "I drink milk.",
    "Piję mleko."
  ],
  "bread": [
    "I eat bread.",
    "Jem chleb."
  ],
  "cake": [
    "I like cake.",
    "Lubię ciasto."
  ],
  "ice cream": [
    "I want ice cream.",
    "Chcę lody."
  ],
  "egg": [
    "I have an egg.",
    "Mam jajko."
  ],
  "water": [
    "I drink water.",
    "Piję wodę."
  ],
  "juice": [
    "I drink juice.",
    "Piję sok."
  ],
  "cheese": [
    "I like cheese.",
    "Lubię ser."
  ],
  "chocolate": [
    "I love chocolate.",
    "Uwielbiam czekoladę."
  ],
  "pizza": [
    "I like pizza.",
    "Lubię pizzę."
  ],
  "butter": [
    "Put butter on the bread.",
    "Posmaruj chleb masłem."
  ],
  "sandwich": [
    "I have a sandwich.",
    "Mam kanapkę."
  ],
  "soup": [
    "The soup is hot.",
    "Zupa jest gorąca."
  ],
  "chicken": [
    "We eat chicken for dinner.",
    "Jemy kurczaka na obiad."
  ],
  "rice": [
    "I like rice.",
    "Lubię ryż."
  ],
  "salad": [
    "This salad is fresh.",
    "Ta sałatka jest świeża."
  ],
  "tea": [
    "I drink tea.",
    "Piję herbatę."
  ],
  "meat": [
    "We eat meat.",
    "Jemy mięso."
  ],
  "sugar": [
    "Add some sugar.",
    "Dodaj trochę cukru."
  ],
  "salt": [
    "Add some salt.",
    "Dodaj trochę soli."
  ],
  "coffee": [
    "Dad drinks coffee.",
    "Tata pije kawę."
  ],
  "breakfast": [
    "I eat breakfast at seven.",
    "Jem śniadanie o siódmej."
  ],
  "lunch": [
    "We have lunch at school.",
    "Jemy obiad w szkole."
  ],
  "dinner": [
    "Dinner is ready.",
    "Kolacja jest gotowa."
  ],
  "hamburger": [
    "I want a hamburger.",
    "Chcę hamburgera."
  ],
  "chips": [
    "I like chips with ketchup.",
    "Lubię frytki z ketchupem."
  ],
  "crisps": [
    "This bag of crisps is small.",
    "Ta paczka chipsów jest mała."
  ],
  "sweets": [
    "Don't eat too many sweets.",
    "Nie jedz za dużo słodyczy."
  ],
  "lemonade": [
    "The lemonade is cold.",
    "Lemoniada jest zimna."
  ],
  "biscuit": [
    "Have a biscuit.",
    "Zjedz herbatnika."
  ],
  "sausage": [
    "I'd like a sausage, please.",
    "Poproszę kiełbaskę."
  ],
  "pasta": [
    "We cook pasta.",
    "Gotujemy makaron."
  ],
  "pancake": [
    "I made a pancake.",
    "Zrobiłem naleśnika."
  ],
  "honey": [
    "Bees make honey.",
    "Pszczoły produkują miód."
  ],
  "jam": [
    "I like strawberry jam.",
    "Lubię dżem truskawkowy."
  ],
  "cereal": [
    "I eat cereal with milk.",
    "Jem płatki z mlekiem."
  ],
  "toast": [
    "I have toast for breakfast.",
    "Jem tosty na śniadanie."
  ],
  "flour": [
    "We need flour to make bread.",
    "Potrzebujemy mąki, żeby upiec chleb."
  ],
  "oil": [
    "Heat the oil in a pan.",
    "Rozgrzej olej na patelni."
  ],
  "yoghurt": [
    "I eat yoghurt every day.",
    "Jem jogurt codziennie."
  ],
  "vegetarian": [
    "My sister is a vegetarian.",
    "Moja siostra jest wegetarianką."
  ],
  "recipe": [
    "This recipe is easy.",
    "Ten przepis jest łatwy."
  ],
  "ingredient": [
    "Salt is an ingredient in this soup.",
    "Sól jest składnikiem tej zupy."
  ],
  "delicious": [
    "The cake is delicious.",
    "Ciasto jest pyszne."
  ],
  "fresh": [
    "We buy fresh bread.",
    "Kupujemy świeży chleb."
  ],
  "spicy": [
    "This sauce is spicy.",
    "Ten sos jest pikantny."
  ],
  "bake": [
    "We bake bread.",
    "Pieczemy chleb."
  ],
  "boil": [
    "Boil the potatoes for twenty minutes.",
    "Gotuj ziemniaki przez dwadzieścia minut."
  ],
  "fry": [
    "Fry the onions.",
    "Usmaż cebulę."
  ],
  "sour": [
    "The lemon is sour.",
    "Cytryna jest kwaśna."
  ],
  "sweet": [
    "The cake is sweet.",
    "Ciasto jest słodkie."
  ],
  "bitter": [
    "This coffee is bitter.",
    "Ta kawa jest gorzka."
  ],
  "slice": [
    "I'd like a slice of bread.",
    "Chciałbym kromkę chleba."
  ],
  "portion": [
    "This portion is too big.",
    "Ta porcja jest za duża."
  ],
  "snack": [
    "I had an apple as a snack.",
    "Zjadłem jabłko na przekąskę."
  ],
  "cuisine": [
    "I enjoy Italian cuisine.",
    "Lubię włoską kuchnię."
  ],
  "fast food": [
    "We rarely eat fast food.",
    "Rzadko jemy fast food."
  ],
  "organic": [
    "They grow organic vegetables.",
    "Uprawiają warzywa ekologiczne."
  ],
  "vegan": [
    "This dish is vegan.",
    "To danie jest wegańskie."
  ],
  "appetite": [
    "Exercise can increase your appetite.",
    "Ćwiczenia mogą zwiększyć apetyt."
  ],
  "apple": [
    "I like apples.",
    "Lubię jabłka."
  ],
  "banana": [
    "I eat a banana.",
    "Jem banana."
  ],
  "orange": [
    "The orange is in my bag.",
    "Pomarańcza jest w mojej torbie."
  ],
  "strawberry": [
    "The strawberry is red.",
    "Truskawka jest czerwona."
  ],
  "grapes": [
    "I like grapes.",
    "Lubię winogrona."
  ],
  "pear": [
    "This pear is green.",
    "Ta gruszka jest zielona."
  ],
  "lemon": [
    "The lemon is yellow.",
    "Cytryna jest żółta."
  ],
  "cherry": [
    "I can see a cherry.",
    "Widzę wiśnię."
  ],
  "potato": [
    "This potato is big.",
    "Ten ziemniak jest duży."
  ],
  "tomato": [
    "The tomato is red.",
    "Pomidor jest czerwony."
  ],
  "carrot": [
    "The rabbit eats a carrot.",
    "Królik je marchewkę."
  ],
  "watermelon": [
    "I like watermelon.",
    "Lubię arbuza."
  ],
  "onion": [
    "Cut the onion.",
    "Pokrój cebulę."
  ],
  "cucumber": [
    "The cucumber is green.",
    "Ogórek jest zielony."
  ],
  "plum": [
    "I ate a plum.",
    "Zjadłem śliwkę."
  ],
  "pineapple": [
    "This pineapple is sweet.",
    "Ten ananas jest słodki."
  ],
  "peach": [
    "I like this peach.",
    "Lubię tę brzoskwinię."
  ],
  "melon": [
    "Cut the melon in half.",
    "Przekrój melona na pół."
  ],
  "fruit": [
    "An apple is a fruit.",
    "Jabłko jest owocem."
  ],
  "vegetable": [
    "A carrot is a vegetable.",
    "Marchew jest warzywem."
  ],
  "cabbage": [
    "We cook cabbage.",
    "Gotujemy kapustę."
  ],
  "pepper": [
    "Cut the red pepper.",
    "Pokrój czerwoną paprykę."
  ],
  "mushroom": [
    "I found a mushroom.",
    "Znalazłem grzyba."
  ],
  "peas": [
    "We eat peas with rice.",
    "Jemy groszek z ryżem."
  ],
  "lettuce": [
    "Put lettuce in the sandwich.",
    "Włóż sałatę do kanapki."
  ],
  "garlic": [
    "Add some garlic.",
    "Dodaj trochę czosnku."
  ],
  "beans": [
    "We cook beans for dinner.",
    "Gotujemy fasolę na obiad."
  ],
  "corn": [
    "Corn grows in fields.",
    "Kukurydza rośnie na polach."
  ],
  "broccoli": [
    "I like broccoli.",
    "Lubię brokuły."
  ],
  "spinach": [
    "Add spinach to the salad.",
    "Dodaj szpinak do sałatki."
  ],
  "raspberry": [
    "I picked a raspberry.",
    "Zerwałem malinę."
  ],
  "blueberry": [
    "This blueberry is sweet.",
    "Ta borówka jest słodka."
  ],
  "coconut": [
    "A coconut has a hard shell.",
    "Kokos ma twardą skorupę."
  ],
  "pumpkin": [
    "We made pumpkin soup.",
    "Zrobiliśmy zupę dyniową."
  ],
  "cauliflower": [
    "We roasted a cauliflower.",
    "Upiekliśmy kalafior."
  ],
  "house": [
    "This is my house.",
    "To mój dom."
  ],
  "bed": [
    "My bed is small.",
    "Moje łóżko jest małe."
  ],
  "door": [
    "Close the door.",
    "Zamknij drzwi."
  ],
  "room": [
    "This is my room.",
    "To mój pokój."
  ],
  "table": [
    "The book is on the table.",
    "Książka jest na stole."
  ],
  "chair": [
    "Sit on the chair.",
    "Usiądź na krześle."
  ],
  "window": [
    "Open the window.",
    "Otwórz okno."
  ],
  "kitchen": [
    "Mum is in the kitchen.",
    "Mama jest w kuchni."
  ],
  "bathroom": [
    "The bathroom is small.",
    "Łazienka jest mała."
  ],
  "bedroom": [
    "My bedroom is blue.",
    "Moja sypialnia jest niebieska."
  ],
  "sofa": [
    "Sit on the sofa.",
    "Usiądź na kanapie."
  ],
  "garden": [
    "I play in the garden.",
    "Bawię się w ogrodzie."
  ],
  "lamp": [
    "Turn on the lamp.",
    "Włącz lampę."
  ],
  "flat": [
    "Our flat has two bedrooms.",
    "Nasze mieszkanie ma dwie sypialnie."
  ],
  "living room": [
    "We watch TV in the living room.",
    "Oglądamy telewizję w salonie."
  ],
  "garage": [
    "The car is in the garage.",
    "Samochód jest w garażu."
  ],
  "stairs": [
    "Go up the stairs.",
    "Wejdź po schodach."
  ],
  "floor": [
    "The ball is on the floor.",
    "Piłka jest na podłodze."
  ],
  "wall": [
    "The picture is on the wall.",
    "Obraz jest na ścianie."
  ],
  "roof": [
    "The roof is red.",
    "Dach jest czerwony."
  ],
  "shower": [
    "I take a shower every morning.",
    "Codziennie rano biorę prysznic."
  ],
  "bath": [
    "I have a bath in the evening.",
    "Wieczorem biorę kąpiel."
  ],
  "wardrobe": [
    "My clothes are in the wardrobe.",
    "Moje ubrania są w szafie."
  ],
  "carpet": [
    "The carpet is soft.",
    "Dywan jest miękki."
  ],
  "fridge": [
    "The milk is in the fridge.",
    "Mleko jest w lodówce."
  ],
  "cooker": [
    "The cooker is in the kitchen.",
    "Kuchenka jest w kuchni."
  ],
  "shelf": [
    "The books are on the shelf.",
    "Książki są na półce."
  ],
  "mirror": [
    "Look in the mirror.",
    "Spójrz w lustro."
  ],
  "curtain": [
    "Close the curtain.",
    "Zasuń zasłonę."
  ],
  "cupboard": [
    "The cups are in the cupboard.",
    "Kubki są w szafce."
  ],
  "pillow": [
    "My pillow is soft.",
    "Moja poduszka jest miękka."
  ],
  "blanket": [
    "I need a warm blanket.",
    "Potrzebuję ciepłego koca."
  ],
  "bin": [
    "Put the paper in the bin.",
    "Wrzuć papier do kosza."
  ],
  "washing machine": [
    "The washing machine is new.",
    "Pralka jest nowa."
  ],
  "microwave": [
    "Heat the soup in the microwave.",
    "Podgrzej zupę w mikrofalówce."
  ],
  "cellar": [
    "We keep potatoes in the cellar.",
    "Trzymamy ziemniaki w piwnicy."
  ],
  "attic": [
    "There are old boxes in the attic.",
    "Na strychu są stare pudła."
  ],
  "furniture": [
    "We bought new furniture.",
    "Kupiliśmy nowe meble."
  ],
  "balcony": [
    "There are flowers on the balcony.",
    "Na balkonie są kwiaty."
  ],
  "chimney": [
    "Smoke comes out of the chimney.",
    "Dym wydobywa się z komina."
  ],
  "fence": [
    "There is a fence around the garden.",
    "Wokół ogrodu jest płot."
  ],
  "gate": [
    "Close the gate.",
    "Zamknij bramę."
  ],
  "sink": [
    "Wash the dishes in the sink.",
    "Umyj naczynia w zlewie."
  ],
  "block of flats": [
    "They live in a block of flats.",
    "Mieszkają w bloku."
  ],
  "detached house": [
    "We live in a detached house.",
    "Mieszkamy w domu wolnostojącym."
  ],
  "rent": [
    "They rent a flat.",
    "Wynajmują mieszkanie."
  ],
  "move house": [
    "We will move house next month.",
    "Przeprowadzimy się w przyszłym miesiącu."
  ],
  "tidy up": [
    "Please tidy up your room.",
    "Posprzątaj swój pokój."
  ],
  "accommodation": [
    "We need to find accommodation.",
    "Musimy znaleźć zakwaterowanie."
  ],
  "suburb": [
    "She lives in a quiet suburb.",
    "Mieszka na spokojnym przedmieściu."
  ],
  "housework": [
    "We share the housework.",
    "Dzielimy się obowiązkami domowymi."
  ],
  "household": [
    "Our household uses less water now.",
    "Nasze gospodarstwo domowe zużywa teraz mniej wody."
  ],
  "furnished": [
    "The flat is fully furnished.",
    "Mieszkanie jest w pełni umeblowane."
  ],
  "hat": [
    "My hat is red.",
    "Mój kapelusz jest czerwony."
  ],
  "shoes": [
    "Put on your shoes.",
    "Załóż buty."
  ],
  "socks": [
    "My socks are blue.",
    "Moje skarpetki są niebieskie."
  ],
  "t-shirt": [
    "I have a green T-shirt.",
    "Mam zieloną koszulkę."
  ],
  "dress": [
    "Her dress is pink.",
    "Jej sukienka jest różowa."
  ],
  "trousers": [
    "My trousers are black.",
    "Moje spodnie są czarne."
  ],
  "cap": [
    "He wears a cap.",
    "On nosi czapkę z daszkiem."
  ],
  "skirt": [
    "Her skirt is short.",
    "Jej spódnica jest krótka."
  ],
  "coat": [
    "Put on your coat.",
    "Załóż płaszcz."
  ],
  "jeans": [
    "I wear jeans.",
    "Noszę dżinsy."
  ],
  "shirt": [
    "His shirt is white.",
    "Jego koszula jest biała."
  ],
  "jumper": [
    "My jumper is warm.",
    "Mój sweter jest ciepły."
  ],
  "boots": [
    "These winter boots are brown.",
    "Te zimowe buty są brązowe."
  ],
  "scarf": [
    "Wear a scarf in winter.",
    "Noś szalik zimą."
  ],
  "gloves": [
    "My gloves are warm.",
    "Moje rękawiczki są ciepłe."
  ],
  "shorts": [
    "I wear shorts in summer.",
    "Latem noszę krótkie spodenki."
  ],
  "trainers": [
    "My trainers are new.",
    "Moje buty sportowe są nowe."
  ],
  "pyjamas": [
    "I wear pyjamas at night.",
    "W nocy noszę piżamę."
  ],
  "jacket": [
    "Take your jacket.",
    "Weź kurtkę."
  ],
  "swimsuit": [
    "I need a swimsuit.",
    "Potrzebuję kostiumu kąpielowego."
  ],
  "sandals": [
    "I wear sandals on the beach.",
    "Na plaży noszę sandały."
  ],
  "belt": [
    "He wears a belt.",
    "On nosi pasek."
  ],
  "wristwatch": [
    "My wristwatch is broken.",
    "Mój zegarek na rękę jest zepsuty."
  ],
  "glasses": [
    "She wears glasses.",
    "Ona nosi okulary."
  ],
  "bag": [
    "My bag is heavy.",
    "Moja torba jest ciężka."
  ],
  "umbrella": [
    "Take an umbrella.",
    "Weź parasol."
  ],
  "tie": [
    "Dad wears a tie to work.",
    "Tata nosi krawat do pracy."
  ],
  "hoodie": [
    "I like this hoodie.",
    "Podoba mi się ta bluza z kapturem."
  ],
  "tracksuit": [
    "I wear a tracksuit for training.",
    "Na trening noszę dres."
  ],
  "uniform": [
    "We wear school uniforms.",
    "Nosimy szkolne mundurki."
  ],
  "pocket": [
    "My keys are in my pocket.",
    "Moje klucze są w kieszeni."
  ],
  "button": [
    "A button fell off my shirt.",
    "Od koszuli odpadł mi guzik."
  ],
  "fashion": [
    "She is interested in fashion.",
    "Interesuje się modą."
  ],
  "fashionable": [
    "These shoes are fashionable.",
    "Te buty są modne."
  ],
  "comfortable": [
    "This chair is comfortable.",
    "To krzesło jest wygodne."
  ],
  "size": [
    "What size do you wear?",
    "Jaki rozmiar nosisz?"
  ],
  "try on": [
    "Can I try on this jacket?",
    "Czy mogę przymierzyć tę kurtkę?"
  ],
  "fit": [
    "These shoes fit me perfectly.",
    "Te buty idealnie na mnie pasują."
  ],
  "casual": [
    "I prefer casual clothes.",
    "Wolę ubrania codzienne."
  ],
  "formal": [
    "He wore a formal suit.",
    "Miał na sobie elegancki garnitur."
  ],
  "second-hand": [
    "I bought a second-hand coat.",
    "Kupiłem używany płaszcz."
  ],
  "designer": [
    "My aunt is a fashion designer.",
    "Moja ciocia jest projektantką mody."
  ],
  "costume": [
    "He wore a pirate costume.",
    "Miał na sobie strój pirata."
  ],
  "brand": [
    "This brand is popular.",
    "Ta marka jest popularna."
  ],
  "style": [
    "I like your style.",
    "Podoba mi się twój styl."
  ],
  "clothing": [
    "We need warm clothing.",
    "Potrzebujemy ciepłej odzieży."
  ],
  "outfit": [
    "She chose an outfit for the party.",
    "Wybrała strój na imprezę."
  ],
  "sun": [
    "The sun is yellow.",
    "Słońce jest żółte."
  ],
  "rain": [
    "I can hear the rain.",
    "Słyszę deszcz."
  ],
  "snow": [
    "The snow is white.",
    "Śnieg jest biały."
  ],
  "cloud": [
    "Look at the cloud.",
    "Spójrz na chmurę."
  ],
  "wind": [
    "The wind is strong.",
    "Wiatr jest silny."
  ],
  "hot": [
    "It is hot today.",
    "Dzisiaj jest gorąco."
  ],
  "cold": [
    "It is cold today.",
    "Dzisiaj jest zimno."
  ],
  "sunny": [
    "It is sunny today.",
    "Dzisiaj jest słonecznie."
  ],
  "rainy": [
    "It’s a rainy day.",
    "Dziś jest deszczowy dzień."
  ],
  "cloudy": [
    "It is cloudy today.",
    "Dzisiaj jest pochmurno."
  ],
  "windy": [
    "It is windy today.",
    "Dzisiaj jest wietrznie."
  ],
  "snowy": [
    "It was a snowy winter.",
    "To była śnieżna zima."
  ],
  "warm": [
    "It is warm outside.",
    "Na dworze jest ciepło."
  ],
  "foggy": [
    "It is foggy today.",
    "Dzisiaj jest mgliście."
  ],
  "stormy": [
    "It is stormy outside.",
    "Na dworze jest burzowo."
  ],
  "storm": [
    "There is a storm outside.",
    "Na dworze jest burza."
  ],
  "ice": [
    "The ice is cold.",
    "Lód jest zimny."
  ],
  "cool": [
    "It is cool outside.",
    "Na dworze jest chłodno."
  ],
  "weather": [
    "The weather is nice.",
    "Pogoda jest ładna."
  ],
  "spring": [
    "Flowers grow in spring.",
    "Wiosną rosną kwiaty."
  ],
  "summer": [
    "We swim in summer.",
    "Latem pływamy."
  ],
  "autumn": [
    "Leaves fall in autumn.",
    "Jesienią liście opadają."
  ],
  "winter": [
    "It snows in winter.",
    "Zimą pada śnieg."
  ],
  "temperature": [
    "The temperature is rising.",
    "Temperatura rośnie."
  ],
  "thunder": [
    "I heard thunder.",
    "Usłyszałem grzmot."
  ],
  "lightning": [
    "I saw lightning.",
    "Zobaczyłem błyskawicę."
  ],
  "fog": [
    "The fog was thick.",
    "Mgła była gęsta."
  ],
  "season": [
    "Spring is my favourite season.",
    "Wiosna jest moją ulubioną porą roku."
  ],
  "degree": [
    "The temperature rose by one degree.",
    "Temperatura wzrosła o jeden stopień."
  ],
  "freezing": [
    "It is freezing outside.",
    "Na dworze jest lodowato."
  ],
  "forecast": [
    "Check the weather forecast.",
    "Sprawdź prognozę pogody."
  ],
  "drizzle": [
    "A light drizzle fell all morning.",
    "Przez cały ranek padała lekka mżawka."
  ],
  "humid": [
    "The air is humid.",
    "Powietrze jest wilgotne."
  ],
  "dry": [
    "The ground is dry.",
    "Ziemia jest sucha."
  ],
  "wet": [
    "My shoes are wet.",
    "Moje buty są mokre."
  ],
  "mild": [
    "We had a mild winter.",
    "Mieliśmy łagodną zimę."
  ],
  "flood": [
    "The flood damaged many houses.",
    "Powódź uszkodziła wiele domów."
  ],
  "drought": [
    "The drought destroyed crops.",
    "Susza zniszczyła uprawy."
  ],
  "heatwave": [
    "The heatwave lasted a week.",
    "Fala upałów trwała tydzień."
  ],
  "hurricane": [
    "The hurricane damaged the coast.",
    "Huragan spowodował szkody na wybrzeżu."
  ],
  "climate": [
    "The climate is changing.",
    "Klimat się zmienia."
  ],
  "earthquake": [
    "The earthquake shook the city.",
    "Trzęsienie ziemi wstrząsnęło miastem."
  ],
  "natural disaster": [
    "A flood is a natural disaster.",
    "Powódź jest klęską żywiołową."
  ],
  "blizzard": [
    "The blizzard blocked the roads.",
    "Zamieć śnieżna zablokowała drogi."
  ],
  "tornado": [
    "A tornado damaged several buildings.",
    "Tornado uszkodziło kilka budynków."
  ],
  "today": [
    "Today is Monday.",
    "Dzisiaj jest poniedziałek."
  ],
  "monday": [
    "I go to school on Monday.",
    "W poniedziałek idę do szkoły."
  ],
  "tuesday": [
    "See you on Tuesday.",
    "Do zobaczenia we wtorek."
  ],
  "wednesday": [
    "We play on Wednesday.",
    "Gramy w środę."
  ],
  "thursday": [
    "Today is Thursday.",
    "Dzisiaj jest czwartek."
  ],
  "friday": [
    "Friday is my favourite day.",
    "Piątek to mój ulubiony dzień."
  ],
  "saturday": [
    "We play football every Saturday.",
    "W każdą sobotę gramy w piłkę nożną."
  ],
  "sunday": [
    "I visit Grandma on Sunday.",
    "W niedzielę odwiedzam babcię."
  ],
  "morning": [
    "I read in the morning.",
    "Czytam rano."
  ],
  "night": [
    "I can see stars at night.",
    "W nocy widzę gwiazdy."
  ],
  "january": [
    "It is cold in January.",
    "W styczniu jest zimno."
  ],
  "february": [
    "My birthday is in February.",
    "Moje urodziny są w lutym."
  ],
  "march": [
    "March comes after February.",
    "Marzec następuje po lutym."
  ],
  "april": [
    "It rains in April.",
    "W kwietniu pada deszcz."
  ],
  "may": [
    "Flowers grow in May.",
    "W maju rosną kwiaty."
  ],
  "june": [
    "School ends in June.",
    "Szkoła kończy się w czerwcu."
  ],
  "july": [
    "It is hot in July.",
    "W lipcu jest gorąco."
  ],
  "august": [
    "We swim in August.",
    "W sierpniu pływamy."
  ],
  "september": [
    "School starts in September.",
    "Szkoła zaczyna się we wrześniu."
  ],
  "october": [
    "My birthday is in October.",
    "Moje urodziny są w październiku."
  ],
  "november": [
    "It is cold in November.",
    "W listopadzie jest zimno."
  ],
  "december": [
    "Christmas is in December.",
    "Boże Narodzenie jest w grudniu."
  ],
  "tomorrow": [
    "See you tomorrow.",
    "Do zobaczenia jutro."
  ],
  "yesterday": [
    "I played outside yesterday.",
    "Wczoraj bawiłem się na dworze."
  ],
  "week": [
    "A week has seven days.",
    "Tydzień ma siedem dni."
  ],
  "weekend": [
    "I like the weekend.",
    "Lubię weekend."
  ],
  "evening": [
    "I read in the evening.",
    "Czytam wieczorem."
  ],
  "afternoon": [
    "We play in the afternoon.",
    "Bawimy się po południu."
  ],
  "month": [
    "June is a month.",
    "Czerwiec to miesiąc."
  ],
  "year": [
    "A year has twelve months.",
    "Rok ma dwanaście miesięcy."
  ],
  "hour": [
    "An hour has sixty minutes.",
    "Godzina ma sześćdziesiąt minut."
  ],
  "minute": [
    "Wait a minute.",
    "Poczekaj minutę."
  ],
  "calendar": [
    "Look at the calendar.",
    "Spójrz na kalendarz."
  ],
  "early": [
    "I get up early.",
    "Wstaję wcześnie."
  ],
  "late": [
    "We got home late.",
    "Wróciliśmy do domu późno."
  ],
  "always": [
    "I always eat breakfast.",
    "Zawsze jem śniadanie."
  ],
  "usually": [
    "I usually walk to school.",
    "Zazwyczaj chodzę pieszo do szkoły."
  ],
  "often": [
    "I often read books.",
    "Często czytam książki."
  ],
  "sometimes": [
    "I sometimes play chess.",
    "Czasami gram w szachy."
  ],
  "never": [
    "I never drink coffee.",
    "Nigdy nie piję kawy."
  ],
  "century": [
    "A century is a hundred years.",
    "Stulecie to sto lat."
  ],
  "decade": [
    "A decade is ten years.",
    "Dekada to dziesięć lat."
  ],
  "past": [
    "We learn about the past.",
    "Uczymy się o przeszłości."
  ],
  "future": [
    "Think about the future.",
    "Pomyśl o przyszłości."
  ],
  "already": [
    "I have already eaten.",
    "Już zjadłem."
  ],
  "yet": [
    "I haven't finished yet.",
    "Jeszcze nie skończyłem."
  ],
  "recently": [
    "I recently visited London.",
    "Niedawno odwiedziłem Londyn."
  ],
  "ago": [
    "I saw her two days ago.",
    "Widziałem ją dwa dni temu."
  ],
  "ever": [
    "Have you ever been to Spain?",
    "Czy kiedykolwiek byłeś w Hiszpanii?"
  ],
  "just": [
    "I have just arrived.",
    "Właśnie przyjechałem."
  ],
  "during": [
    "Be quiet during the lesson.",
    "Zachowaj ciszę podczas lekcji."
  ],
  "while": [
    "I read while she cooks.",
    "Czytam, podczas gdy ona gotuje."
  ],
  "until": [
    "Wait until Monday.",
    "Poczekaj do poniedziałku."
  ],
  "meanwhile": [
    "I cooked dinner. Meanwhile, Tom set the table.",
    "Gotowałem obiad. Tymczasem Tom nakrywał do stołu."
  ],
  "eventually": [
    "We eventually found the house.",
    "W końcu znaleźliśmy dom."
  ],
  "nowadays": [
    "Nowadays, many people work online.",
    "Obecnie wiele osób pracuje przez internet."
  ],
  "permanent": [
    "She has a permanent job.",
    "Ona ma stałą pracę."
  ],
  "temporary": [
    "This is a temporary problem.",
    "To tymczasowy problem."
  ],
  "schedule": [
    "Check your schedule.",
    "Sprawdź swój harmonogram."
  ],
  "football": [
    "I play football.",
    "Gram w piłkę nożną."
  ],
  "swimming": [
    "I like swimming.",
    "Lubię pływanie."
  ],
  "running": [
    "Running is fun.",
    "Bieganie jest fajne."
  ],
  "basketball": [
    "We play basketball.",
    "Gramy w koszykówkę."
  ],
  "volleyball": [
    "She plays volleyball.",
    "Ona gra w siatkówkę."
  ],
  "tennis": [
    "I play tennis with Dad.",
    "Gram w tenisa z tatą."
  ],
  "cycling": [
    "I enjoy cycling.",
    "Lubię jazdę na rowerze."
  ],
  "skiing": [
    "We go skiing in winter.",
    "Zimą jeździmy na nartach."
  ],
  "skating": [
    "Skating is fun.",
    "Jazda na łyżwach jest fajna."
  ],
  "gymnastics": [
    "She does gymnastics.",
    "Ona ćwiczy gimnastykę."
  ],
  "hockey": [
    "He plays hockey.",
    "On gra w hokeja."
  ],
  "dancing": [
    "I love dancing.",
    "Uwielbiam tańczyć."
  ],
  "match": [
    "We won the match.",
    "Wygraliśmy mecz."
  ],
  "team": [
    "Our team is strong.",
    "Nasza drużyna jest silna."
  ],
  "player": [
    "He is a good player.",
    "On jest dobrym zawodnikiem."
  ],
  "goal": [
    "She scored a goal.",
    "Ona strzeliła gola."
  ],
  "race": [
    "I won the race.",
    "Wygrałem wyścig."
  ],
  "coach": [
    "Our coach is friendly.",
    "Nasz trener jest przyjazny."
  ],
  "stadium": [
    "The stadium is full.",
    "Stadion jest pełny."
  ],
  "medal": [
    "She won a medal.",
    "Ona zdobyła medal."
  ],
  "champion": [
    "He is a tennis champion.",
    "On jest mistrzem tenisa."
  ],
  "win": [
    "We want to win.",
    "Chcemy wygrać."
  ],
  "lose": [
    "Nobody likes to lose.",
    "Nikt nie lubi przegrywać."
  ],
  "referee": [
    "The referee stopped the game.",
    "Sędzia przerwał grę."
  ],
  "fan": [
    "I am a football fan.",
    "Jestem kibicem piłki nożnej."
  ],
  "score": [
    "What is the score?",
    "Jaki jest wynik?"
  ],
  "training": [
    "We have training today.",
    "Mamy dzisiaj trening."
  ],
  "rugby": [
    "They play rugby.",
    "Oni grają w rugby."
  ],
  "golf": [
    "My uncle plays golf.",
    "Mój wujek gra w golfa."
  ],
  "boxing": [
    "He enjoys boxing.",
    "On lubi boks."
  ],
  "athletics": [
    "She enjoys athletics.",
    "Ona lubi lekkoatletykę."
  ],
  "sailing": [
    "We go sailing in summer.",
    "Latem żeglujemy."
  ],
  "competition": [
    "I entered a swimming competition.",
    "Wziąłem udział w zawodach pływackich."
  ],
  "tournament": [
    "Our team won the tournament.",
    "Nasza drużyna wygrała turniej."
  ],
  "record": [
    "She broke the school record.",
    "Pobiła rekord szkoły."
  ],
  "championship": [
    "They won the championship.",
    "Wygrali mistrzostwa."
  ],
  "opponent": [
    "My opponent played well.",
    "Mój przeciwnik dobrze grał."
  ],
  "helmet": [
    "Wear a helmet when cycling.",
    "Noś kask podczas jazdy na rowerze."
  ],
  "fitness": [
    "Walking improves fitness.",
    "Spacery poprawiają kondycję."
  ],
  "exercise": [
    "This exercise is easy.",
    "To ćwiczenie jest łatwe."
  ],
  "gym": [
    "I go to the gym twice a week.",
    "Chodzę na siłownię dwa razy w tygodniu."
  ],
  "skateboarding": [
    "He likes skateboarding.",
    "On lubi jazdę na deskorolce."
  ],
  "climbing": [
    "Climbing can be difficult.",
    "Wspinaczka może być trudna."
  ],
  "surfing": [
    "She tried surfing last summer.",
    "Spróbowała surfingu zeszłego lata."
  ],
  "professional": [
    "He is a professional athlete.",
    "On jest zawodowym sportowcem."
  ],
  "amateur": [
    "She is an amateur runner.",
    "Ona jest biegaczką amatorką."
  ],
  "injury": [
    "He missed the match because of an injury.",
    "Z powodu kontuzji nie zagrał w meczu."
  ],
  "athlete": [
    "An athlete needs regular training.",
    "Sportowiec potrzebuje regularnego treningu."
  ],
  "olympic games": [
    "We watched the Olympic Games.",
    "Oglądaliśmy igrzyska olimpijskie."
  ],
  "music": [
    "I like music.",
    "Lubię muzykę."
  ],
  "guitar": [
    "I play the guitar.",
    "Gram na gitarze."
  ],
  "piano": [
    "She plays the piano.",
    "Ona gra na pianinie."
  ],
  "drums": [
    "He plays the drums.",
    "On gra na perkusji."
  ],
  "film": [
    "Let's watch a film.",
    "Obejrzyjmy film."
  ],
  "cinema": [
    "We go to the cinema.",
    "Chodzimy do kina."
  ],
  "reading": [
    "I like reading.",
    "Lubię czytać."
  ],
  "drawing": [
    "Drawing is fun.",
    "Rysowanie jest fajne."
  ],
  "painting": [
    "She likes painting.",
    "Ona lubi malować."
  ],
  "singing": [
    "I love singing.",
    "Uwielbiam śpiewać."
  ],
  "cooking": [
    "Dad likes cooking.",
    "Tata lubi gotować."
  ],
  "party": [
    "Come to my party.",
    "Przyjdź na moje przyjęcie."
  ],
  "hobby": [
    "My hobby is reading.",
    "Moim hobby jest czytanie."
  ],
  "photography": [
    "She is interested in photography.",
    "Ona interesuje się fotografią."
  ],
  "collecting": [
    "I enjoy collecting stamps.",
    "Lubię kolekcjonować znaczki."
  ],
  "board game": [
    "Let's play a board game.",
    "Zagrajmy w grę planszową."
  ],
  "computer game": [
    "This computer game is fun.",
    "Ta gra komputerowa jest fajna."
  ],
  "concert": [
    "We went to a concert.",
    "Poszliśmy na koncert."
  ],
  "magazine": [
    "I bought a magazine.",
    "Kupiłem czasopismo."
  ],
  "chess": [
    "Can you play chess?",
    "Czy umiesz grać w szachy?"
  ],
  "picnic": [
    "We had a picnic in the park.",
    "Zrobiliśmy piknik w parku."
  ],
  "camping": [
    "We go camping in summer.",
    "Latem jeździmy pod namiot."
  ],
  "knitting": [
    "Grandma enjoys knitting.",
    "Babcia lubi robić na drutach."
  ],
  "gardening": [
    "My dad likes gardening.",
    "Mój tata lubi pracować w ogrodzie."
  ],
  "fishing": [
    "We went fishing yesterday.",
    "Wczoraj poszliśmy na ryby."
  ],
  "hiking": [
    "We enjoy hiking in the mountains.",
    "Lubimy wędrować po górach."
  ],
  "comic": [
    "I read a comic.",
    "Czytam komiks."
  ],
  "cartoon": [
    "The cartoon is funny.",
    "Kreskówka jest zabawna."
  ],
  "poster": [
    "There is a poster on the wall.",
    "Na ścianie jest plakat."
  ],
  "violin": [
    "She plays the violin.",
    "Ona gra na skrzypcach."
  ],
  "trumpet": [
    "He plays the trumpet.",
    "On gra na trąbce."
  ],
  "band": [
    "My brother plays in a band.",
    "Mój brat gra w zespole."
  ],
  "musician": [
    "She wants to be a musician.",
    "Ona chce zostać muzykiem."
  ],
  "exhibition": [
    "We visited an art exhibition.",
    "Odwiedziliśmy wystawę sztuki."
  ],
  "festival": [
    "The music festival starts tomorrow.",
    "Festiwal muzyczny zaczyna się jutro."
  ],
  "novel": [
    "I am reading a novel.",
    "Czytam powieść."
  ],
  "poem": [
    "She wrote a poem.",
    "Napisała wiersz."
  ],
  "author": [
    "Who is the author of this book?",
    "Kto jest autorem tej książki?"
  ],
  "talent": [
    "He has a talent for music.",
    "On ma talent muzyczny."
  ],
  "audience": [
    "The audience clapped.",
    "Publiczność klaskała."
  ],
  "entertainment": [
    "The hotel offers evening entertainment.",
    "Hotel oferuje wieczorną rozrywkę."
  ],
  "leisure": [
    "I read in my leisure time.",
    "Czytam w wolnym czasie."
  ],
  "interest": [
    "We share an interest in science.",
    "Łączy nas zainteresowanie nauką."
  ],
  "performance": [
    "The performance lasted an hour.",
    "Występ trwał godzinę."
  ],
  "shop": [
    "I go to the shop.",
    "Idę do sklepu."
  ],
  "park": [
    "We play in the park.",
    "Bawimy się w parku."
  ],
  "street": [
    "This is my street.",
    "To moja ulica."
  ],
  "zoo": [
    "We are at the zoo.",
    "Jesteśmy w zoo."
  ],
  "hospital": [
    "She works in a hospital.",
    "Ona pracuje w szpitalu."
  ],
  "town": [
    "I live in a small town.",
    "Mieszkam w małym mieście."
  ],
  "supermarket": [
    "We buy food at the supermarket.",
    "Kupujemy jedzenie w supermarkecie."
  ],
  "bank": [
    "My dad is at the bank.",
    "Mój tata jest w banku."
  ],
  "bakery": [
    "I buy bread at the bakery.",
    "Kupuję chleb w piekarni."
  ],
  "post office": [
    "The post office is open.",
    "Poczta jest otwarta."
  ],
  "church": [
    "There is a church near my house.",
    "Niedaleko mojego domu jest kościół."
  ],
  "museum": [
    "We visit the museum.",
    "Odwiedzamy muzeum."
  ],
  "theatre": [
    "We go to the theatre.",
    "Chodzimy do teatru."
  ],
  "restaurant": [
    "We eat at a restaurant.",
    "Jemy w restauracji."
  ],
  "café": [
    "Let's meet at the café.",
    "Spotkajmy się w kawiarni."
  ],
  "bridge": [
    "We walk across the bridge.",
    "Przechodzimy przez most."
  ],
  "square": [
    "There is a fountain in the square.",
    "Na placu jest fontanna."
  ],
  "market": [
    "They sell fruit at the market.",
    "Sprzedają owoce na targu."
  ],
  "swimming pool": [
    "I swim in the swimming pool.",
    "Pływam na basenie."
  ],
  "corner": [
    "Turn left at the corner.",
    "Skręć w lewo na rogu ulicy."
  ],
  "traffic lights": [
    "Stop at the traffic lights.",
    "Zatrzymaj się na światłach."
  ],
  "police station": [
    "The police station is next to the bank.",
    "Komisariat jest obok banku."
  ],
  "chemist's": [
    "I need to go to the chemist's.",
    "Muszę iść do apteki."
  ],
  "turn left": [
    "Turn left at the bank.",
    "Skręć w lewo przy banku."
  ],
  "turn right": [
    "Turn right at the bridge.",
    "Skręć w prawo przy moście."
  ],
  "go straight on": [
    "Go straight on to the park.",
    "Idź prosto do parku."
  ],
  "city": [
    "Warsaw is a city.",
    "Warszawa jest miastem."
  ],
  "village": [
    "My grandma lives in a village.",
    "Moja babcia mieszka na wsi."
  ],
  "road": [
    "This road leads to the town.",
    "Ta droga prowadzi do miasta."
  ],
  "pavement": [
    "Walk on the pavement.",
    "Idź chodnikiem."
  ],
  "crossing": [
    "Use the pedestrian crossing.",
    "Skorzystaj z przejścia dla pieszych."
  ],
  "bus stop": [
    "We wait at the bus stop.",
    "Czekamy na przystanku autobusowym."
  ],
  "factory": [
    "My uncle works in a factory.",
    "Mój wujek pracuje w fabryce."
  ],
  "castle": [
    "We visited an old castle.",
    "Zwiedziliśmy stary zamek."
  ],
  "tower": [
    "You can see the tower from here.",
    "Stąd widać wieżę."
  ],
  "statue": [
    "There is a statue in the park.",
    "W parku stoi pomnik."
  ],
  "fountain": [
    "The fountain is in front of the museum.",
    "Fontanna znajduje się przed muzeum."
  ],
  "building": [
    "That building is very old.",
    "Tamten budynek jest bardzo stary."
  ],
  "skyscraper": [
    "A skyscraper has many floors.",
    "Wieżowiec ma wiele pięter."
  ],
  "tourist attraction": [
    "The castle is a popular tourist attraction.",
    "Zamek jest popularną atrakcją turystyczną."
  ],
  "town hall": [
    "The town hall is in the main square.",
    "Ratusz znajduje się na głównym placu."
  ],
  "car park": [
    "There is a car park behind the hotel.",
    "Za hotelem jest parking."
  ],
  "motorway": [
    "We drove along the motorway.",
    "Jechaliśmy autostradą."
  ],
  "district": [
    "She lives in a quiet district.",
    "Ona mieszka w spokojnej dzielnicy."
  ],
  "centre": [
    "The hotel is in the city centre.",
    "Hotel znajduje się w centrum miasta."
  ],
  "citizen": [
    "Every citizen has rights.",
    "Każdy obywatel ma prawa."
  ],
  "crowded": [
    "The bus was crowded.",
    "Autobus był zatłoczony."
  ],
  "shopping centre": [
    "We met at the shopping centre.",
    "Spotkaliśmy się w centrum handlowym."
  ],
  "traffic": [
    "There is a lot of traffic today.",
    "Dzisiaj jest duży ruch uliczny."
  ],
  "pedestrian": [
    "Drivers must watch out for pedestrians.",
    "Kierowcy muszą uważać na pieszych."
  ],
  "residential": [
    "This is a residential area.",
    "To dzielnica mieszkaniowa."
  ],
  "infrastructure": [
    "The city needs better transport infrastructure.",
    "Miasto potrzebuje lepszej infrastruktury transportowej."
  ],
  "public transport": [
    "I use public transport every day.",
    "Codziennie korzystam z transportu publicznego."
  ],
  "landmark": [
    "The Eiffel Tower is a famous landmark in Paris.",
    "Wieża Eiffla to jeden z najbardziej znanych obiektów w Paryżu."
  ],
  "rural": [
    "They live in a rural area.",
    "Mieszkają na obszarze wiejskim."
  ],
  "urban": [
    "Urban areas often have more traffic.",
    "Na obszarach miejskich często jest większy ruch uliczny."
  ],
  "car": [
    "The car is red.",
    "Samochód jest czerwony."
  ],
  "bus": [
    "I go by bus.",
    "Jadę autobusem."
  ],
  "train": [
    "The train is long.",
    "Pociąg jest długi."
  ],
  "plane": [
    "Look at the plane!",
    "Spójrz na samolot!"
  ],
  "bike": [
    "This is my bike.",
    "To mój rower."
  ],
  "boat": [
    "We are on a boat.",
    "Jesteśmy na łódce."
  ],
  "ship": [
    "The ship is big.",
    "Statek jest duży."
  ],
  "tram": [
    "We go by tram.",
    "Jedziemy tramwajem."
  ],
  "taxi": [
    "Let's take a taxi.",
    "Weźmy taksówkę."
  ],
  "underground": [
    "We travel by underground.",
    "Podróżujemy metrem."
  ],
  "lorry": [
    "The lorry is carrying boxes.",
    "Ciężarówka przewozi pudełka."
  ],
  "motorbike": [
    "He rides a motorbike.",
    "On jeździ motocyklem."
  ],
  "station": [
    "Meet me at the station.",
    "Spotkaj się ze mną na dworcu."
  ],
  "airport": [
    "We are going to the airport.",
    "Jedziemy na lotnisko."
  ],
  "ticket": [
    "I need a ticket.",
    "Potrzebuję biletu."
  ],
  "passport": [
    "Here is my passport.",
    "Oto mój paszport."
  ],
  "luggage": [
    "Where is our luggage?",
    "Gdzie jest nasz bagaż?"
  ],
  "suitcase": [
    "My suitcase is heavy.",
    "Moja walizka jest ciężka."
  ],
  "hotel": [
    "We are staying at a hotel.",
    "Zatrzymaliśmy się w hotelu."
  ],
  "map": [
    "Look at the map.",
    "Spójrz na mapę."
  ],
  "holiday": [
    "We are on holiday.",
    "Jesteśmy na wakacjach."
  ],
  "journey": [
    "The journey took two hours.",
    "Podróż trwała dwie godziny."
  ],
  "tourist": [
    "A tourist asked me for directions.",
    "Turysta zapytał mnie o drogę."
  ],
  "beach": [
    "We play on the beach.",
    "Bawimy się na plaży."
  ],
  "tent": [
    "We sleep in a tent.",
    "Śpimy w namiocie."
  ],
  "bus ticket": [
    "I need a bus ticket.",
    "Potrzebuję biletu autobusowego."
  ],
  "trip": [
    "We went on a school trip.",
    "Pojechaliśmy na wycieczkę szkolną."
  ],
  "travel": [
    "I like to travel.",
    "Lubię podróżować."
  ],
  "flight": [
    "Our flight leaves at six.",
    "Nasz samolot odlatuje o szóstej."
  ],
  "platform": [
    "The train leaves from platform two.",
    "Pociąg odjeżdża z peronu drugiego."
  ],
  "guide": [
    "Our guide showed us the castle.",
    "Nasz przewodnik pokazał nam zamek."
  ],
  "sightseeing": [
    "We went sightseeing in Rome.",
    "Zwiedzaliśmy Rzym."
  ],
  "souvenir": [
    "I bought a souvenir for Mum.",
    "Kupiłem pamiątkę dla mamy."
  ],
  "postcard": [
    "She sent me a postcard.",
    "Wysłała mi pocztówkę."
  ],
  "camp": [
    "We went to a summer camp.",
    "Pojechaliśmy na obóz letni."
  ],
  "seaside": [
    "We spent a week at the seaside.",
    "Spędziliśmy tydzień nad morzem."
  ],
  "return ticket": [
    "I'd like a return ticket.",
    "Poproszę bilet w obie strony."
  ],
  "single ticket": [
    "Can I buy a single ticket?",
    "Czy mogę kupić bilet w jedną stronę?"
  ],
  "abroad": [
    "Have you ever been abroad?",
    "Czy byłeś kiedyś za granicą?"
  ],
  "foreign": [
    "I enjoy learning foreign languages.",
    "Lubię uczyć się języków obcych."
  ],
  "customs": [
    "We went through customs at the airport.",
    "Przeszliśmy odprawę celną na lotnisku."
  ],
  "border": [
    "We crossed the border by train.",
    "Przekroczyliśmy granicę pociągiem."
  ],
  "tour": [
    "We went on a tour of Italy.",
    "Wybraliśmy się na wycieczkę po Włoszech."
  ],
  "reception": [
    "Ask for the key at reception.",
    "Poproś o klucz w recepcji."
  ],
  "single room": [
    "I'd like a single room, please.",
    "Poproszę pokój jednoosobowy."
  ],
  "double room": [
    "We booked a double room.",
    "Zarezerwowaliśmy pokój dwuosobowy."
  ],
  "book a room": [
    "We want to book a room.",
    "Chcemy zarezerwować pokój."
  ],
  "destination": [
    "Paris is our final destination.",
    "Paryż jest naszym ostatecznym celem podróży."
  ],
  "delay": [
    "There is a delay of ten minutes.",
    "Opóźnienie wynosi dziesięć minut."
  ],
  "departure": [
    "Check the departure time.",
    "Sprawdź godzinę odjazdu."
  ],
  "arrival": [
    "The arrival time is ten o'clock.",
    "Godzina przyjazdu to dziesiąta."
  ],
  "check in": [
    "We need to check in at the hotel.",
    "Musimy zameldować się w hotelu."
  ],
  "backpack": [
    "I packed my backpack.",
    "Spakowałem plecak."
  ],
  "cruise": [
    "They went on a cruise.",
    "Wybrali się w rejs."
  ],
  "miss a train": [
    "Hurry up or you'll miss the train.",
    "Pospiesz się, bo spóźnisz się na pociąg."
  ],
  "itinerary": [
    "Our itinerary includes three cities.",
    "Nasz plan podróży obejmuje trzy miasta."
  ],
  "currency": [
    "What currency do they use in Japan?",
    "Jakiej waluty używa się w Japonii?"
  ],
  "visa": [
    "Do I need a visa to visit this country?",
    "Czy potrzebuję wizy, aby odwiedzić ten kraj?"
  ],
  "ferry": [
    "We took a ferry to the island.",
    "Popłynęliśmy promem na wyspę."
  ],
  "expedition": [
    "The team went on an expedition to the Arctic.",
    "Zespół wyruszył na wyprawę do Arktyki."
  ],
  "hitchhike": [
    "They decided to hitchhike across Europe.",
    "Postanowili podróżować autostopem po Europie."
  ],
  "doctor": [
    "The doctor helps sick people.",
    "Lekarz pomaga chorym ludziom."
  ],
  "cook": [
    "The cook makes soup.",
    "Kucharz robi zupę."
  ],
  "driver": [
    "The driver stops the bus.",
    "Kierowca zatrzymuje autobus."
  ],
  "nurse": [
    "The nurse helps the doctor.",
    "Pielęgniarka pomaga lekarzowi."
  ],
  "policeman": [
    "The policeman helps us.",
    "Policjant nam pomaga."
  ],
  "firefighter": [
    "The firefighter puts out fires.",
    "Strażak gasi pożary."
  ],
  "farmer": [
    "The farmer has cows.",
    "Rolnik ma krowy."
  ],
  "singer": [
    "The singer has a beautiful voice.",
    "Piosenkarka ma piękny głos."
  ],
  "actor": [
    "He is an actor.",
    "On jest aktorem."
  ],
  "dentist": [
    "The dentist checks my teeth.",
    "Dentysta sprawdza moje zęby."
  ],
  "waiter": [
    "The waiter brings our food.",
    "Kelner przynosi nam jedzenie."
  ],
  "pilot": [
    "The pilot landed the plane safely.",
    "Pilot bezpiecznie wylądował samolotem."
  ],
  "artist": [
    "The artist paints pictures.",
    "Artysta maluje obrazy."
  ],
  "engineer": [
    "The engineer designs bridges.",
    "Inżynier projektuje mosty."
  ],
  "builder": [
    "The builder is working on the roof.",
    "Budowlaniec pracuje na dachu."
  ],
  "shop assistant": [
    "Ask the shop assistant for help.",
    "Poproś sprzedawcę o pomoc."
  ],
  "vet": [
    "The vet checks my dog.",
    "Weterynarz bada mojego psa."
  ],
  "journalist": [
    "The journalist writes articles.",
    "Dziennikarz pisze artykuły."
  ],
  "hairdresser": [
    "The hairdresser cuts my hair.",
    "Fryzjer obcina mi włosy."
  ],
  "mechanic": [
    "The mechanic repairs cars.",
    "Mechanik naprawia samochody."
  ],
  "scientist": [
    "The scientist studies plants.",
    "Naukowiec bada rośliny."
  ],
  "postman": [
    "The postman brings letters.",
    "Listonosz przynosi listy."
  ],
  "baker": [
    "The baker makes bread.",
    "Piekarz piecze chleb."
  ],
  "dancer": [
    "She is a talented dancer.",
    "Ona jest utalentowaną tancerką."
  ],
  "writer": [
    "The writer is working on a new book.",
    "Pisarz pracuje nad nową książką."
  ],
  "lawyer": [
    "The lawyer gave us advice.",
    "Prawnik udzielił nam porady."
  ],
  "judge": [
    "The judge listened to both sides.",
    "Sędzia wysłuchał obu stron."
  ],
  "soldier": [
    "My uncle is a soldier.",
    "Mój wujek jest żołnierzem."
  ],
  "sailor": [
    "The sailor works on a ship.",
    "Marynarz pracuje na statku."
  ],
  "cleaner": [
    "The cleaner emptied the bins.",
    "Osoba sprzątająca opróżniła kosze."
  ],
  "secretary": [
    "The secretary answers phone calls.",
    "Sekretarka odbiera telefony."
  ],
  "photographer": [
    "The photographer took our picture.",
    "Fotograf zrobił nam zdjęcie."
  ],
  "programmer": [
    "A programmer writes computer code.",
    "Programista pisze kod komputerowy."
  ],
  "architect": [
    "The architect designed our house.",
    "Architekt zaprojektował nasz dom."
  ],
  "accountant": [
    "The accountant checks the company's finances.",
    "Księgowy sprawdza finanse firmy."
  ],
  "electrician": [
    "We called an electrician to fix the lights.",
    "Wezwaliśmy elektryka, żeby naprawił oświetlenie."
  ],
  "plumber": [
    "The plumber fixed the leaking pipe.",
    "Hydraulik naprawił przeciekającą rurę."
  ],
  "manager": [
    "The manager leads a team.",
    "Kierownik zarządza zespołem."
  ],
  "employee": [
    "Every employee has an ID card.",
    "Każdy pracownik ma identyfikator."
  ],
  "boss": [
    "My boss is friendly.",
    "Mój szef jest przyjazny."
  ],
  "job": [
    "She is looking for a new job.",
    "Ona szuka nowej pracy."
  ],
  "career": [
    "He wants a career in medicine.",
    "Chce rozwijać karierę w medycynie."
  ],
  "salary": [
    "She receives her salary every month.",
    "Otrzymuje pensję co miesiąc."
  ],
  "interview": [
    "I have a job interview tomorrow.",
    "Jutro mam rozmowę kwalifikacyjną."
  ],
  "cv": [
    "Send your CV with your application.",
    "Wyślij CV razem z podaniem."
  ],
  "apply": [
    "I want to apply for this job.",
    "Chcę ubiegać się o tę pracę."
  ],
  "unemployed": [
    "He was unemployed for three months.",
    "Był bezrobotny przez trzy miesiące."
  ],
  "part-time": [
    "She works part-time at a cafe.",
    "Pracuje na część etatu w kawiarni."
  ],
  "qualifications": [
    "This job requires special qualifications.",
    "Ta praca wymaga specjalnych kwalifikacji."
  ],
  "profession": [
    "My mum is a teacher by profession.",
    "Moja mama jest z zawodu nauczycielką."
  ],
  "experience": [
    "She has experience in working with children.",
    "Ma doświadczenie w pracy z dziećmi."
  ],
  "employer": [
    "My employer offers training.",
    "Mój pracodawca oferuje szkolenia."
  ],
  "colleague": [
    "I asked my colleague for help.",
    "Poprosiłem współpracownika o pomoc."
  ],
  "retire": [
    "My grandfather plans to retire next year.",
    "Mój dziadek planuje przejść na emeryturę w przyszłym roku."
  ],
  "workplace": [
    "Everyone deserves a safe workplace.",
    "Każdy zasługuje na bezpieczne miejsce pracy."
  ],
  "jump": [
    "I can jump.",
    "Potrafię skakać."
  ],
  "run": [
    "I can run.",
    "Potrafię biegać."
  ],
  "sit": [
    "Sit down, please.",
    "Usiądź, proszę."
  ],
  "stand": [
    "Please stand here.",
    "Stań tutaj, proszę."
  ],
  "clap": [
    "Clap your hands.",
    "Klaśnij w dłonie."
  ],
  "sing": [
    "I can sing.",
    "Potrafię śpiewać."
  ],
  "dance": [
    "I like to dance.",
    "Lubię tańczyć."
  ],
  "eat": [
    "I eat an apple.",
    "Jem jabłko."
  ],
  "drink": [
    "I drink water.",
    "Piję wodę."
  ],
  "sleep": [
    "I sleep at night.",
    "Śpię w nocy."
  ],
  "walk": [
    "I walk to school.",
    "Chodzę do szkoły pieszo."
  ],
  "swim": [
    "I can swim.",
    "Potrafię pływać."
  ],
  "play": [
    "I play with my dog.",
    "Bawię się z psem."
  ],
  "draw": [
    "I draw a cat.",
    "Rysuję kota."
  ],
  "open": [
    "Open the door.",
    "Otwórz drzwi."
  ],
  "close": [
    "Close the book.",
    "Zamknij książkę."
  ],
  "look": [
    "Look at the bird.",
    "Spójrz na ptaka."
  ],
  "listen": [
    "Listen to me.",
    "Posłuchaj mnie."
  ],
  "point": [
    "Point to the door.",
    "Wskaż drzwi."
  ],
  "read": [
    "I read books.",
    "Czytam książki."
  ],
  "write": [
    "I write my name.",
    "Piszę swoje imię."
  ],
  "speak": [
    "I speak English.",
    "Mówię po angielsku."
  ],
  "watch": [
    "I watch TV.",
    "Oglądam telewizję."
  ],
  "see": [
    "I can see a bird.",
    "Widzę ptaka."
  ],
  "like": [
    "I like pizza.",
    "Lubię pizzę."
  ],
  "love": [
    "I love my family.",
    "Kocham swoją rodzinę."
  ],
  "help": [
    "I help my mum.",
    "Pomagam mamie."
  ],
  "wash": [
    "I wash my hands.",
    "Myję ręce."
  ],
  "go": [
    "I go to school.",
    "Chodzę do szkoły."
  ],
  "come": [
    "Come here, please.",
    "Podejdź tutaj, proszę."
  ],
  "do": [
    "I do my homework after school.",
    "Odrabiam pracę domową po szkole."
  ],
  "cut": [
    "Cut the apple in half.",
    "Przekrój jabłko na pół."
  ],
  "count": [
    "Count the stars.",
    "Policz gwiazdy."
  ],
  "buy": [
    "I want to buy a book.",
    "Chcę kupić książkę."
  ],
  "sell": [
    "They sell fruit.",
    "Sprzedają owoce."
  ],
  "work": [
    "My mum works in a shop.",
    "Moja mama pracuje w sklepie."
  ],
  "study": [
    "I study English every day.",
    "Uczę się angielskiego codziennie."
  ],
  "ask": [
    "Can I ask a question?",
    "Czy mogę zadać pytanie?"
  ],
  "answer": [
    "Please answer my question.",
    "Proszę, odpowiedz na moje pytanie."
  ],
  "give": [
    "Give me a pencil, please.",
    "Daj mi ołówek, proszę."
  ],
  "take": [
    "Take your bag.",
    "Weź swoją torbę."
  ],
  "make": [
    "Let's make a cake.",
    "Zróbmy ciasto."
  ],
  "have": [
    "I have a dog.",
    "Mam psa."
  ],
  "want": [
    "I want some water.",
    "Chcę trochę wody."
  ],
  "know": [
    "I know the answer.",
    "Znam odpowiedź."
  ],
  "think": [
    "I think you are right.",
    "Myślę, że masz rację."
  ],
  "live": [
    "I live in Poland.",
    "Mieszkam w Polsce."
  ],
  "wait": [
    "Wait for me, please.",
    "Poczekaj na mnie, proszę."
  ],
  "get up": [
    "I get up at seven.",
    "Wstaję o siódmej."
  ],
  "wake up": [
    "I wake up early.",
    "Budzę się wcześnie."
  ],
  "go to bed": [
    "I go to bed at nine.",
    "Idę spać o dziewiątej."
  ],
  "brush": [
    "I brush my teeth every morning.",
    "Szczotkuję zęby każdego ranka."
  ],
  "need": [
    "I need a pencil.",
    "Potrzebuję ołówka."
  ],
  "find": [
    "I can't find my keys.",
    "Nie mogę znaleźć kluczy."
  ],
  "start": [
    "We start school at eight.",
    "Zaczynamy lekcje o ósmej."
  ],
  "finish": [
    "I finish my homework at five.",
    "Kończę pracę domową o piątej."
  ],
  "put": [
    "Put the book on the desk.",
    "Połóż książkę na biurku."
  ],
  "turn on": [
    "Please turn on the light.",
    "Włącz światło, proszę."
  ],
  "turn off": [
    "Turn off the TV, please.",
    "Wyłącz telewizor, proszę."
  ],
  "leave": [
    "We leave home at eight.",
    "Wychodzimy z domu o ósmej."
  ],
  "wear": [
    "I wear a blue shirt.",
    "Noszę niebieską koszulę."
  ],
  "carry": [
    "Can you carry this box upstairs?",
    "Czy możesz zanieść to pudełko na górę?"
  ],
  "bring": [
    "Please bring your notebook.",
    "Przynieś swój zeszyt, proszę."
  ],
  "send": [
    "I will send you a message.",
    "Wyślę ci wiadomość."
  ],
  "tell": [
    "Tell me a story.",
    "Opowiedz mi historię."
  ],
  "hear": [
    "I can hear music.",
    "Słyszę muzykę."
  ],
  "feel": [
    "I feel better today.",
    "Dzisiaj czuję się lepiej."
  ],
  "keep": [
    "Keep your ticket.",
    "Zachowaj swój bilet."
  ],
  "try": [
    "Try again, please.",
    "Spróbuj jeszcze raz, proszę."
  ],
  "use": [
    "Can I use your pen?",
    "Czy mogę użyć twojego długopisu?"
  ],
  "look for": [
    "I am looking for my keys.",
    "Szukam kluczy."
  ],
  "happen": [
    "What happened yesterday?",
    "Co się wczoraj wydarzyło?"
  ],
  "arrive": [
    "We arrive at school at nine.",
    "Docieramy do szkoły o dziewiątej."
  ],
  "visit": [
    "We visit Grandma on Sundays.",
    "Odwiedzamy babcię w niedziele."
  ],
  "invite": [
    "I want to invite Tom to my party.",
    "Chcę zaprosić Toma na moje przyjęcie."
  ],
  "meet": [
    "Let's meet after school.",
    "Spotkajmy się po szkole."
  ],
  "borrow": [
    "Can I borrow your pen?",
    "Czy mogę pożyczyć od ciebie długopis?"
  ],
  "lend": [
    "Can you lend me your pen?",
    "Czy możesz pożyczyć mi swój długopis?"
  ],
  "choose": [
    "Choose your favourite colour.",
    "Wybierz swój ulubiony kolor."
  ],
  "decide": [
    "We need to decide where to go.",
    "Musimy zdecydować, dokąd pójść."
  ],
  "remember": [
    "I remember your name.",
    "Pamiętam twoje imię."
  ],
  "forget": [
    "Don't forget your keys.",
    "Nie zapomnij kluczy."
  ],
  "believe": [
    "I believe you.",
    "Wierzę ci."
  ],
  "enjoy": [
    "I enjoy playing chess.",
    "Lubię grać w szachy."
  ],
  "dream": [
    "I dream of travelling around the world.",
    "Marzę o podróżowaniu po świecie."
  ],
  "look after": [
    "I look after my little brother.",
    "Opiekuję się młodszym bratem."
  ],
  "find out": [
    "Let's find out what happened.",
    "Dowiedzmy się, co się stało."
  ],
  "return": [
    "Please return the book tomorrow.",
    "Zwróć książkę jutro, proszę."
  ],
  "pick up": [
    "Pick up your bag.",
    "Podnieś swoją torbę."
  ],
  "improve": [
    "I want to improve my English.",
    "Chcę poprawić swój angielski."
  ],
  "explain": [
    "Can you explain this rule?",
    "Czy możesz wyjaśnić tę zasadę?"
  ],
  "suggest": [
    "I suggest taking the bus.",
    "Proponuję pojechać autobusem."
  ],
  "recommend": [
    "Can you recommend a good book?",
    "Czy możesz polecić dobrą książkę?"
  ],
  "complain": [
    "They often complain about the weather.",
    "Często narzekają na pogodę."
  ],
  "manage": [
    "Who will manage the team?",
    "Kto będzie zarządzać zespołem?"
  ],
  "achieve": [
    "You can achieve your goals.",
    "Możesz osiągnąć swoje cele."
  ],
  "earn": [
    "She earns money by walking dogs.",
    "Zarabia pieniądze, wyprowadzając psy."
  ],
  "spend": [
    "I spend my weekends with friends.",
    "Spędzam weekendy z przyjaciółmi."
  ],
  "save": [
    "I'm saving money for a bike.",
    "Oszczędzam pieniądze na rower."
  ],
  "give up": [
    "Don't give up.",
    "Nie poddawaj się."
  ],
  "take part in": [
    "I want to take part in the competition.",
    "Chcę wziąć udział w konkursie."
  ],
  "take care of": [
    "I take care of my dog.",
    "Opiekuję się moim psem."
  ],
  "persuade": [
    "She persuaded me to join the club.",
    "Przekonała mnie, żebym dołączył do klubu."
  ],
  "apologise": [
    "I need to apologise for being late.",
    "Muszę przeprosić za spóźnienie."
  ],
  "compare": [
    "Compare the prices before you buy anything.",
    "Porównaj ceny, zanim coś kupisz."
  ],
  "discuss": [
    "Let's discuss our plans.",
    "Omówmy nasze plany."
  ],
  "predict": [
    "It's difficult to predict the weather.",
    "Trudno przewidzieć pogodę."
  ],
  "prevent": [
    "Regular checks can prevent problems.",
    "Regularne kontrole mogą zapobiegać problemom."
  ],
  "protect": [
    "We should protect wild animals.",
    "Powinniśmy chronić dzikie zwierzęta."
  ],
  "support": [
    "My friends support me.",
    "Moi przyjaciele mnie wspierają."
  ],
  "afford": [
    "We can't afford a new car.",
    "Nie stać nas na nowy samochód."
  ],
  "admit": [
    "He admitted that he was wrong.",
    "Przyznał, że się mylił."
  ],
  "deal with": [
    "We need to deal with this problem.",
    "Musimy poradzić sobie z tym problemem."
  ],
  "apply for": [
    "She wants to apply for a job.",
    "Ona chce ubiegać się o pracę."
  ],
  "avoid": [
    "Try to avoid mistakes.",
    "Staraj się unikać błędów."
  ],
  "big": [
    "The dog is big.",
    "Pies jest duży."
  ],
  "small": [
    "The cat is small.",
    "Kot jest mały."
  ],
  "happy": [
    "I am happy.",
    "Jestem szczęśliwy."
  ],
  "sad": [
    "I am sad.",
    "Jest mi smutno."
  ],
  "long": [
    "My hair is long.",
    "Mam długie włosy."
  ],
  "short": [
    "My pencil is short.",
    "Mój ołówek jest krótki."
  ],
  "tall": [
    "My dad is tall.",
    "Mój tata jest wysoki."
  ],
  "fast": [
    "The car is fast.",
    "Samochód jest szybki."
  ],
  "slow": [
    "The turtle is slow.",
    "Żółw jest powolny."
  ],
  "old": [
    "This book is old.",
    "Ta książka jest stara."
  ],
  "new": [
    "I have a new bag.",
    "Mam nową torbę."
  ],
  "young": [
    "The dog is young.",
    "Pies jest młody."
  ],
  "tired": [
    "I am tired.",
    "Jestem zmęczony."
  ],
  "hungry": [
    "I am hungry.",
    "Jestem głodny."
  ],
  "thirsty": [
    "I am thirsty.",
    "Chce mi się pić."
  ],
  "angry": [
    "Dad is angry.",
    "Tata jest zły."
  ],
  "funny": [
    "This film is funny.",
    "Ten film jest zabawny."
  ],
  "easy": [
    "This game is easy.",
    "Ta gra jest łatwa."
  ],
  "difficult": [
    "This question is difficult.",
    "To pytanie jest trudne."
  ],
  "beautiful": [
    "The flower is beautiful.",
    "Ten kwiat jest piękny."
  ],
  "ugly": [
    "The monster is ugly.",
    "Potwór jest brzydki."
  ],
  "clean": [
    "My hands are clean.",
    "Moje ręce są czyste."
  ],
  "dirty": [
    "My shoes are dirty.",
    "Moje buty są brudne."
  ],
  "heavy": [
    "My bag is heavy.",
    "Moja torba jest ciężka."
  ],
  "light": [
    "This box is light.",
    "To pudełko jest lekkie."
  ],
  "good": [
    "This is a good book.",
    "To dobra książka."
  ],
  "bad": [
    "This is a bad idea.",
    "To zły pomysł."
  ],
  "kind": [
    "She is kind to animals.",
    "Ona jest życzliwa dla zwierząt."
  ],
  "clever": [
    "My dog is clever.",
    "Mój pies jest bystry."
  ],
  "strong": [
    "My brother is strong.",
    "Mój brat jest silny."
  ],
  "friendly": [
    "Our new teacher is friendly.",
    "Nasz nowy nauczyciel jest przyjazny."
  ],
  "lazy": [
    "The lazy cat sleeps all day.",
    "Leniwy kot śpi cały dzień."
  ],
  "shy": [
    "Tom is shy.",
    "Tom jest nieśmiały."
  ],
  "brave": [
    "The brave girl helps her friend.",
    "Odważna dziewczynka pomaga przyjacielowi."
  ],
  "polite": [
    "Please be polite.",
    "Proszę, bądź uprzejmy."
  ],
  "rich": [
    "He is a rich man.",
    "On jest bogatym człowiekiem."
  ],
  "poor": [
    "They help poor families.",
    "Oni pomagają biednym rodzinom."
  ],
  "quiet": [
    "The room is quiet.",
    "W pokoju jest cicho."
  ],
  "loud": [
    "The music is loud.",
    "Muzyka jest głośna."
  ],
  "busy": [
    "Mum is busy today.",
    "Mama jest dziś zajęta."
  ],
  "boring": [
    "The film was boring.",
    "Film był nudny."
  ],
  "exciting": [
    "The match was exciting.",
    "Mecz był ekscytujący."
  ],
  "interesting": [
    "This book is interesting.",
    "Ta książka jest ciekawa."
  ],
  "dangerous": [
    "Swimming here is dangerous.",
    "Pływanie tutaj jest niebezpieczne."
  ],
  "safe": [
    "This place is safe.",
    "To miejsce jest bezpieczne."
  ],
  "famous": [
    "She is a famous singer.",
    "Ona jest sławną piosenkarką."
  ],
  "popular": [
    "Football is popular here.",
    "Piłka nożna jest tu popularna."
  ],
  "expensive": [
    "This jacket is expensive.",
    "Ta kurtka jest droga."
  ],
  "cheap": [
    "These shoes are cheap.",
    "Te buty są tanie."
  ],
  "empty": [
    "The bottle is empty.",
    "Butelka jest pusta."
  ],
  "full": [
    "The glass is full.",
    "Szklanka jest pełna."
  ],
  "wide": [
    "The river is wide.",
    "Rzeka jest szeroka."
  ],
  "narrow": [
    "The street is narrow.",
    "Ulica jest wąska."
  ],
  "deep": [
    "The lake is deep.",
    "Jezioro jest głębokie."
  ],
  "ancient": [
    "We learned about ancient Egypt.",
    "Uczyliśmy się o starożytnym Egipcie."
  ],
  "modern": [
    "They live in a modern house.",
    "Mieszkają w nowoczesnym domu."
  ],
  "terrible": [
    "The weather was terrible.",
    "Pogoda była okropna."
  ],
  "wonderful": [
    "We had a wonderful holiday.",
    "Mieliśmy wspaniałe wakacje."
  ],
  "amazing": [
    "The view was amazing.",
    "Widok był niesamowity."
  ],
  "huge": [
    "We saw a huge whale.",
    "Zobaczyliśmy ogromnego wieloryba."
  ],
  "tiny": [
    "A tiny bird sat on the branch.",
    "Malutki ptak siedział na gałęzi."
  ],
  "helpful": [
    "Your advice was helpful.",
    "Twoja rada była pomocna."
  ],
  "careful": [
    "Be careful on the stairs.",
    "Uważaj na schodach."
  ],
  "ambitious": [
    "She is an ambitious student.",
    "Ona jest ambitną uczennicą."
  ],
  "confident": [
    "He feels confident before the exam.",
    "On czuje się pewnie przed egzaminem."
  ],
  "curious": [
    "I am curious about space.",
    "Ciekawi mnie kosmos."
  ],
  "generous": [
    "My uncle is very generous.",
    "Mój wujek jest bardzo hojny."
  ],
  "honest": [
    "Be honest with your friends.",
    "Bądź szczery wobec przyjaciół."
  ],
  "jealous": [
    "He was jealous of his brother.",
    "Był zazdrosny o brata."
  ],
  "patient": [
    "Please be patient with younger children.",
    "Proszę, bądź cierpliwy wobec młodszych dzieci."
  ],
  "reliable": [
    "She is a reliable friend.",
    "Ona jest przyjaciółką godną zaufania."
  ],
  "selfish": [
    "It is selfish to keep everything for yourself.",
    "Zatrzymywanie wszystkiego dla siebie jest samolubne."
  ],
  "stubborn": [
    "He is too stubborn to change his mind.",
    "Jest zbyt uparty, żeby zmienić zdanie."
  ],
  "efficient": [
    "The new machine is more efficient.",
    "Nowa maszyna jest wydajniejsza."
  ],
  "flexible": [
    "We need a flexible timetable.",
    "Potrzebujemy elastycznego planu zajęć."
  ],
  "impossible": [
    "It is impossible to finish in one minute.",
    "Nie da się skończyć w minutę."
  ],
  "necessary": [
    "A ticket is necessary to enter.",
    "Bilet jest niezbędny, aby wejść."
  ],
  "responsible": [
    "She is responsible for feeding the dog.",
    "Ona odpowiada za karmienie psa."
  ],
  "significant": [
    "There was a significant improvement.",
    "Nastąpiła znacząca poprawa."
  ],
  "suitable": [
    "These shoes are suitable for hiking.",
    "Te buty nadają się do pieszych wędrówek."
  ],
  "unusual": [
    "We heard an unusual sound.",
    "Usłyszeliśmy nietypowy dźwięk."
  ],
  "valuable": [
    "Your advice is valuable.",
    "Twoja rada jest cenna."
  ],
  "violent": [
    "The film contains violent scenes.",
    "Film zawiera brutalne sceny."
  ],
  "tree": [
    "This is a tree.",
    "To jest drzewo."
  ],
  "flower": [
    "The flower is red.",
    "Kwiat jest czerwony."
  ],
  "grass": [
    "The grass is green.",
    "Trawa jest zielona."
  ],
  "sea": [
    "I can see the sea.",
    "Widzę morze."
  ],
  "moon": [
    "Look at the moon.",
    "Spójrz na księżyc."
  ],
  "star": [
    "I can see a star.",
    "Widzę gwiazdę."
  ],
  "sky": [
    "The sky is blue.",
    "Niebo jest niebieskie."
  ],
  "forest": [
    "We walk in the forest.",
    "Spacerujemy po lesie."
  ],
  "mountain": [
    "That mountain is high.",
    "Tamta góra jest wysoka."
  ],
  "river": [
    "The river is long.",
    "Rzeka jest długa."
  ],
  "lake": [
    "We swim in the lake.",
    "Pływamy w jeziorze."
  ],
  "island": [
    "They live on an island.",
    "Mieszkają na wyspie."
  ],
  "earth": [
    "We live on Earth.",
    "Żyjemy na Ziemi."
  ],
  "field": [
    "The cows are in the field.",
    "Krowy są na polu."
  ],
  "hill": [
    "We run up the hill.",
    "Biegniemy na wzgórze."
  ],
  "desert": [
    "It is hot in the desert.",
    "Na pustyni jest gorąco."
  ],
  "rock": [
    "The bird sits on a rock.",
    "Ptak siedzi na skale."
  ],
  "leaf": [
    "This leaf is yellow.",
    "Ten liść jest żółty."
  ],
  "sand": [
    "We play in the sand.",
    "Bawimy się w piasku."
  ],
  "waterfall": [
    "Look at the waterfall.",
    "Spójrz na wodospad."
  ],
  "air": [
    "We need clean air.",
    "Potrzebujemy czystego powietrza."
  ],
  "fire": [
    "The fire is hot.",
    "Ogień jest gorący."
  ],
  "rainbow": [
    "I can see a rainbow.",
    "Widzę tęczę."
  ],
  "plant": [
    "This plant needs water.",
    "Ta roślina potrzebuje wody."
  ],
  "seed": [
    "A plant grows from a seed.",
    "Roślina wyrasta z nasiona."
  ],
  "wood": [
    "The table is made of wood.",
    "Stół jest zrobiony z drewna."
  ],
  "valley": [
    "The village is in a valley.",
    "Wieś leży w dolinie."
  ],
  "cave": [
    "We found a small cave.",
    "Znaleźliśmy małą jaskinię."
  ],
  "coast": [
    "They live near the coast.",
    "Mieszkają blisko wybrzeża."
  ],
  "jungle": [
    "Tigers live in the jungle.",
    "Tygrysy żyją w dżungli."
  ],
  "path": [
    "Follow this path.",
    "Idź tą ścieżką."
  ],
  "bush": [
    "A bird is hiding in the bush.",
    "Ptak chowa się w krzaku."
  ],
  "stone": [
    "I found a smooth stone.",
    "Znalazłem gładki kamień."
  ],
  "volcano": [
    "The volcano erupted last year.",
    "Wulkan wybuchł w zeszłym roku."
  ],
  "glacier": [
    "A glacier is a large mass of ice.",
    "Lodowiec to wielka masa lodu."
  ],
  "planet": [
    "Mars is a planet.",
    "Mars jest planetą."
  ],
  "universe": [
    "The universe contains billions of stars.",
    "We wszechświecie są miliardy gwiazd."
  ],
  "ocean": [
    "Whales live in the ocean.",
    "Wieloryby żyją w oceanie."
  ],
  "pond": [
    "There are frogs in the pond.",
    "W stawie są żaby."
  ],
  "stream": [
    "A stream flows through the forest.",
    "Strumień płynie przez las."
  ],
  "continent": [
    "Africa is a continent.",
    "Afryka jest kontynentem."
  ],
  "peninsula": [
    "Italy lies on a peninsula.",
    "Włochy leżą na półwyspie."
  ],
  "cliff": [
    "The cliff is very steep.",
    "Klif jest bardzo stromy."
  ],
  "bay": [
    "The boats are in the bay.",
    "Łodzie są w zatoce."
  ],
  "wave": [
    "A big wave hit the boat.",
    "Duża fala uderzyła w łódź."
  ],
  "ecosystem": [
    "Every species has a role in the ecosystem.",
    "Każdy gatunek odgrywa rolę w ekosystemie."
  ],
  "rainforest": [
    "Many animals live in the rainforest.",
    "Wiele zwierząt żyje w lesie deszczowym."
  ],
  "natural resources": [
    "Water and forests are natural resources.",
    "Woda i lasy to zasoby naturalne."
  ],
  "landscape": [
    "The landscape changed after the storm.",
    "Krajobraz zmienił się po burzy."
  ],
  "computer": [
    "This is my computer.",
    "To mój komputer."
  ],
  "tv": [
    "I watch TV.",
    "Oglądam telewizję."
  ],
  "radio": [
    "I listen to the radio.",
    "Słucham radia."
  ],
  "mobile phone": [
    "This is my mobile phone.",
    "To mój telefon komórkowy."
  ],
  "game": [
    "Let's play a game.",
    "Zagrajmy w grę."
  ],
  "laptop": [
    "I use a laptop at school.",
    "Używam laptopa w szkole."
  ],
  "tablet": [
    "She has a new tablet.",
    "Ona ma nowy tablet."
  ],
  "keyboard": [
    "My keyboard is black.",
    "Moja klawiatura jest czarna."
  ],
  "computer mouse": [
    "I need a computer mouse.",
    "Potrzebuję myszki komputerowej."
  ],
  "screen": [
    "The screen is very bright.",
    "Ekran jest bardzo jasny."
  ],
  "internet": [
    "I use the internet at home.",
    "Korzystam z internetu w domu."
  ],
  "website": [
    "This is our school website.",
    "To strona internetowa naszej szkoły."
  ],
  "email": [
    "I sent an email to my teacher.",
    "Wysłałem e-mail do nauczyciela."
  ],
  "message": [
    "I have a new message.",
    "Mam nową wiadomość."
  ],
  "photo": [
    "Look at this photo.",
    "Spójrz na to zdjęcie."
  ],
  "camera": [
    "My camera is small.",
    "Mój aparat jest mały."
  ],
  "headphones": [
    "I listen to music with headphones.",
    "Słucham muzyki przez słuchawki."
  ],
  "password": [
    "Never share your password.",
    "Nigdy nie udostępniaj swojego hasła."
  ],
  "video": [
    "We watched a funny video.",
    "Obejrzeliśmy zabawny film."
  ],
  "battery": [
    "The battery is dead.",
    "Bateria jest rozładowana."
  ],
  "printer": [
    "The printer needs paper.",
    "Drukarka potrzebuje papieru."
  ],
  "app": [
    "This app helps me learn English.",
    "Ta aplikacja pomaga mi uczyć się angielskiego."
  ],
  "file": [
    "Open the file, please.",
    "Otwórz plik, proszę."
  ],
  "download": [
    "You can download the picture.",
    "Możesz pobrać obrazek."
  ],
  "online": [
    "We play chess online.",
    "Gramy w szachy przez internet."
  ],
  "chat": [
    "I chat with my friends.",
    "Rozmawiam z przyjaciółmi na czacie."
  ],
  "social media": [
    "Be careful on social media.",
    "Zachowaj ostrożność w mediach społecznościowych."
  ],
  "selfie": [
    "We took a selfie.",
    "Zrobiliśmy sobie selfie."
  ],
  "blog": [
    "She writes a blog about animals.",
    "Prowadzi blog o zwierzętach."
  ],
  "search": [
    "Search for the answer online.",
    "Poszukaj odpowiedzi w internecie."
  ],
  "click": [
    "Click on the picture.",
    "Kliknij obrazek."
  ],
  "software": [
    "This software is free.",
    "To oprogramowanie jest bezpłatne."
  ],
  "username": [
    "Enter your username.",
    "Wpisz swoją nazwę użytkownika."
  ],
  "link": [
    "I sent you a link.",
    "Wysłałem ci link."
  ],
  "webcam": [
    "We use a webcam for video calls.",
    "Używamy kamery internetowej do rozmów wideo."
  ],
  "charger": [
    "I forgot my charger.",
    "Zapomniałem ładowarki."
  ],
  "speaker": [
    "The speaker is too loud.",
    "Głośnik gra za głośno."
  ],
  "memory": [
    "The computer needs more memory.",
    "Komputer potrzebuje więcej pamięci."
  ],
  "technology": [
    "Technology helps us communicate.",
    "Technologia pomaga nam się komunikować."
  ],
  "device": [
    "Turn off your device.",
    "Wyłącz swoje urządzenie."
  ],
  "invention": [
    "The telephone was an important invention.",
    "Telefon był ważnym wynalazkiem."
  ],
  "artificial intelligence": [
    "Artificial intelligence can recognise images.",
    "Sztuczna inteligencja potrafi rozpoznawać obrazy."
  ],
  "hacker": [
    "A hacker tried to access the system.",
    "Haker próbował uzyskać dostęp do systemu."
  ],
  "virus": [
    "A virus can damage your files.",
    "Wirus może uszkodzić twoje pliki."
  ],
  "wireless": [
    "I use wireless headphones.",
    "Używam słuchawek bezprzewodowych."
  ],
  "cyberbullying": [
    "Tell an adult if you experience cyberbullying.",
    "Powiedz dorosłemu, jeśli doświadczasz cyberprzemocy."
  ],
  "privacy": [
    "Online privacy is important.",
    "Prywatność w internecie jest ważna."
  ],
  "data": [
    "Keep your personal data safe.",
    "Chroń swoje dane osobowe."
  ],
  "digital": [
    "We use a digital map.",
    "Korzystamy z cyfrowej mapy."
  ],
  "gadget": [
    "This gadget counts your steps.",
    "Ten gadżet liczy twoje kroki."
  ],
  "upgrade": [
    "We need to upgrade the software.",
    "Musimy zaktualizować oprogramowanie."
  ],
  "hello!": [
    "Hello!",
    "Cześć!"
  ],
  "yes": [
    "Yes, I can.",
    "Tak, potrafię."
  ],
  "no": [
    "No, thank you.",
    "Nie, dziękuję."
  ],
  "goodbye!": [
    "Goodbye!",
    "Do widzenia!"
  ],
  "please": [
    "Water, please.",
    "Poproszę wodę."
  ],
  "thank you!": [
    "Thank you!",
    "Dziękuję!"
  ],
  "sorry!": [
    "Sorry!",
    "Przepraszam!"
  ],
  "good morning!": [
    "Good morning!",
    "Dzień dobry! (rano)"
  ],
  "good night!": [
    "Good night!",
    "Dobranoc!"
  ],
  "how are you?": [
    "How are you?",
    "Jak się masz?"
  ],
  "what's your name?": [
    "What's your name?",
    "Jak masz na imię?"
  ],
  "i'm fine, thank you.": [
    "I'm fine, thank you.",
    "Dobrze, dziękuję."
  ],
  "good afternoon!": [
    "Good afternoon, Mrs Smith!",
    "Dzień dobry, pani Smith!"
  ],
  "good evening!": [
    "Good evening, everyone!",
    "Dobry wieczór wszystkim!"
  ],
  "welcome!": [
    "Welcome!",
    "Witaj!"
  ],
  "see you later!": [
    "See you later!",
    "Do zobaczenia!"
  ],
  "i don't know.": [
    "I don't know.",
    "Nie wiem."
  ],
  "nice to meet you.": [
    "Nice to meet you.",
    "Miło cię poznać."
  ],
  "my name is tom.": [
    "My name is Tom.",
    "Mam na imię Tom."
  ],
  "i'm hungry.": [
    "I'm hungry.",
    "Jestem głodny."
  ],
  "you're welcome.": [
    "You're welcome, Tom.",
    "Nie ma za co, Tom."
  ],
  "i don't understand.": [
    "Sorry, I don't understand.",
    "Przepraszam, nie rozumiem."
  ],
  "can i help you?": [
    "Can I help you?",
    "Czy mogę ci pomóc?"
  ],
  "how much is it?": [
    "How much is it?",
    "Ile to kosztuje?"
  ],
  "congratulations!": [
    "Congratulations!",
    "Gratulacje!"
  ],
  "excuse me.": [
    "Excuse me, is this seat free?",
    "Przepraszam, czy to miejsce jest wolne?"
  ],
  "what time is it?": [
    "What time is it?",
    "Która jest godzina?"
  ],
  "where is the station?": [
    "Where is the station?",
    "Gdzie jest dworzec?"
  ],
  "can i come in?": [
    "Can I come in?",
    "Czy mogę wejść?"
  ],
  "i'd like a glass of water, please.": [
    "I'd like a glass of water, please.",
    "Poproszę szklankę wody."
  ],
  "how old are you?": [
    "How old are you?",
    "Ile masz lat?"
  ],
  "what's the matter?": [
    "What's the matter?",
    "Co się stało?"
  ],
  "good luck!": [
    "Good luck!",
    "Powodzenia!"
  ],
  "happy birthday!": [
    "Happy birthday!",
    "Wszystkiego najlepszego z okazji urodzin!"
  ],
  "could you repeat that?": [
    "Could you repeat that?",
    "Czy możesz to powtórzyć?"
  ],
  "how do you spell it?": [
    "How do you spell it in English?",
    "Jak to się literuje po angielsku?"
  ],
  "could you help me, please?": [
    "Could you help me, please?",
    "Czy mógłbyś mi pomóc?"
  ],
  "would you like some juice?": [
    "Would you like some juice?",
    "Czy chciałbyś trochę soku?"
  ],
  "of course!": [
    "Of course!",
    "Oczywiście!"
  ],
  "never mind.": [
    "Never mind.",
    "Nie szkodzi."
  ],
  "i agree.": [
    "I agree.",
    "Zgadzam się."
  ],
  "i don't mind.": [
    "I don't mind.",
    "Nie mam nic przeciwko."
  ],
  "what do you think?": [
    "What do you think?",
    "Co o tym myślisz?"
  ],
  "could you speak more slowly?": [
    "Could you speak more slowly?",
    "Czy możesz mówić wolniej?"
  ],
  "in my opinion": [
    "In my opinion, this is a good idea.",
    "Moim zdaniem to dobry pomysł."
  ],
  "i'm afraid i can't come.": [
    "I'm afraid I can't come.",
    "Obawiam się, że nie mogę przyjść."
  ],
  "as far as i know": [
    "As far as I know, the shop is open.",
    "O ile wiem, sklep jest otwarty."
  ],
  "it depends.": [
    "It depends.",
    "To zależy."
  ],
  "by the way": [
    "By the way, how is your sister?",
    "A tak przy okazji, co u twojej siostry?"
  ],
  "on the other hand": [
    "On the other hand, it costs a lot.",
    "Z drugiej strony to dużo kosztuje."
  ],
  "i disagree.": [
    "I disagree with that idea.",
    "Nie zgadzam się z tym pomysłem."
  ],
  "to be honest": [
    "To be honest, I did not enjoy the film.",
    "Szczerze mówiąc, film mi się nie podobał."
  ],
  "as a result": [
    "It rained all day. As a result, we stayed home.",
    "Padało cały dzień. W rezultacie zostaliśmy w domu."
  ],
  "in conclusion": [
    "In conclusion, exercise is good for our health.",
    "Podsumowując, możemy powiedzieć, że ruch służy zdrowiu."
  ],
  "it's up to you.": [
    "It's up to you.",
    "Decyzja należy do ciebie."
  ],
  "what a pity!": [
    "What a pity!",
    "Jaka szkoda!"
  ],
  "no way!": [
    "No way!",
    "Nie ma mowy!"
  ],
  "what do you mean?": [
    "Sorry, what do you mean?",
    "Przepraszam, co masz na myśli?"
  ],
  "ill": [
    "I am ill today.",
    "Jestem dziś chory."
  ],
  "headache": [
    "I have a headache.",
    "Boli mnie głowa."
  ],
  "toothache": [
    "I have a toothache.",
    "Boli mnie ząb."
  ],
  "medicine": [
    "The doctor gave me some medicine.",
    "Lekarz dał mi lekarstwo."
  ],
  "have a cold": [
    "I have a cold.",
    "Jestem przeziębiony."
  ],
  "stomach ache": [
    "I've got a stomach ache.",
    "Boli mnie brzuch."
  ],
  "fever": [
    "She has a fever.",
    "Ona ma gorączkę."
  ],
  "cough": [
    "He has a bad cough.",
    "On ma silny kaszel."
  ],
  "sore throat": [
    "I have a sore throat.",
    "Boli mnie gardło."
  ],
  "bandage": [
    "The nurse put a bandage on my arm.",
    "Pielęgniarka założyła mi bandaż na rękę."
  ],
  "plaster": [
    "I need a plaster for my finger.",
    "Potrzebuję plastra na palec."
  ],
  "pill": [
    "The doctor gave him a pill.",
    "Lekarz dał mu tabletkę."
  ],
  "runny nose": [
    "I have a runny nose.",
    "Mam katar."
  ],
  "feel dizzy": [
    "I feel dizzy.",
    "Kręci mi się w głowie."
  ],
  "healthy": [
    "Fruit is part of a healthy diet.",
    "Owoce są częścią zdrowej diety."
  ],
  "unhealthy": [
    "Smoking is unhealthy.",
    "Palenie jest niezdrowe."
  ],
  "pain": [
    "I feel pain in my leg.",
    "Czuję ból w nodze."
  ],
  "accident": [
    "There was an accident on the road.",
    "Na drodze wydarzył się wypadek."
  ],
  "ambulance": [
    "Someone called an ambulance.",
    "Ktoś wezwał karetkę."
  ],
  "surgery": [
    "The doctor works at a local surgery.",
    "Lekarz pracuje w miejscowej przychodni."
  ],
  "vitamin": [
    "Oranges contain vitamin C.",
    "Pomarańcze zawierają witaminę C."
  ],
  "appointment": [
    "I have a doctor's appointment tomorrow.",
    "Jutro mam wizytę u lekarza."
  ],
  "make an appointment": [
    "I need to make an appointment.",
    "Muszę umówić się na wizytę."
  ],
  "diet": [
    "A balanced diet is important.",
    "Zrównoważona dieta jest ważna."
  ],
  "stress": [
    "Exams can cause stress.",
    "Egzaminy mogą powodować stres."
  ],
  "allergy": [
    "She has a peanut allergy.",
    "Ona ma alergię na orzeszki ziemne."
  ],
  "symptom": [
    "A cough can be a symptom of an infection.",
    "Kaszel może być objawem infekcji."
  ],
  "recover": [
    "He needs time to recover.",
    "Potrzebuje czasu, żeby wrócić do zdrowia."
  ],
  "illness": [
    "He missed school because of an illness.",
    "Opuścił zajęcia z powodu choroby."
  ],
  "first aid": [
    "We learn first aid at school.",
    "Uczymy się pierwszej pomocy w szkole."
  ],
  "nutrition": [
    "Good nutrition helps children grow.",
    "Prawidłowe odżywianie pomaga dzieciom rosnąć."
  ],
  "obesity": [
    "Obesity can affect health.",
    "Otyłość może wpływać na zdrowie."
  ],
  "addiction": [
    "Addiction can be difficult to overcome.",
    "Uzależnienie może być trudne do pokonania."
  ],
  "mental health": [
    "Talking about feelings can support mental health.",
    "Rozmowa o uczuciach może wspierać zdrowie psychiczne."
  ],
  "vaccination": [
    "Vaccination helps protect against some diseases.",
    "Szczepienie pomaga chronić przed niektórymi chorobami."
  ],
  "treatment": [
    "The doctor explained the treatment.",
    "Lekarz wyjaśnił sposób leczenia."
  ],
  "money": [
    "I have some money.",
    "Mam trochę pieniędzy."
  ],
  "price": [
    "What is the price?",
    "Jaka jest cena?"
  ],
  "pound": [
    "This pen costs one pound.",
    "Ten długopis kosztuje jednego funta."
  ],
  "euro": [
    "The ticket costs one euro.",
    "Bilet kosztuje jedno euro."
  ],
  "coin": [
    "I found a coin.",
    "Znalazłem monetę."
  ],
  "cash": [
    "I pay in cash.",
    "Płacę gotówką."
  ],
  "basket": [
    "Put the apples in the basket.",
    "Włóż jabłka do koszyka."
  ],
  "trolley": [
    "We need a shopping trolley.",
    "Potrzebujemy wózka sklepowego."
  ],
  "receipt": [
    "Can I have a receipt, please?",
    "Czy mogę prosić o paragon?"
  ],
  "change": [
    "Here is your change.",
    "Oto twoja reszta."
  ],
  "queue": [
    "We waited in a queue.",
    "Czekaliśmy w kolejce."
  ],
  "sale": [
    "The shoes are on sale.",
    "Buty są na wyprzedaży."
  ],
  "shopping list": [
    "Milk is on the shopping list.",
    "Mleko jest na liście zakupów."
  ],
  "customer": [
    "The customer paid for the bread.",
    "Klient zapłacił za chleb."
  ],
  "discount": [
    "Students get a discount.",
    "Uczniowie otrzymują zniżkę."
  ],
  "offer": [
    "This is a special offer.",
    "To oferta specjalna."
  ],
  "wallet": [
    "My wallet is in my bag.",
    "Mój portfel jest w torbie."
  ],
  "purse": [
    "She keeps coins in her purse.",
    "Ona trzyma monety w portmonetce."
  ],
  "pocket money": [
    "I save my pocket money.",
    "Oszczędzam kieszonkowe."
  ],
  "bargain": [
    "This jacket was a bargain.",
    "Ta kurtka to była prawdziwa okazja."
  ],
  "credit card": [
    "Can I pay by credit card?",
    "Czy mogę zapłacić kartą kredytową?"
  ],
  "changing room": [
    "Where is the changing room?",
    "Gdzie jest przymierzalnia?"
  ],
  "refund": [
    "I would like a refund.",
    "Chciałbym otrzymać zwrot pieniędzy."
  ],
  "guarantee": [
    "The phone comes with a two-year guarantee.",
    "Telefon ma dwuletnią gwarancję."
  ],
  "advertisement": [
    "I saw an advertisement for a bike.",
    "Widziałem reklamę roweru."
  ],
  "consumer": [
    "A consumer has the right to clear information.",
    "Konsument ma prawo do jasnych informacji."
  ],
  "budget": [
    "We planned our holiday budget.",
    "Zaplanowaliśmy budżet wakacyjny."
  ],
  "debt": [
    "He paid off his debt.",
    "Spłacił swój dług."
  ],
  "income": [
    "Her income comes from her job.",
    "Jej dochód pochodzi z pracy."
  ],
  "invest": [
    "Some people invest in companies.",
    "Niektórzy inwestują w firmy."
  ],
  "loan": [
    "The bank offered them a loan.",
    "Bank zaoferował im pożyczkę."
  ],
  "tax": [
    "People pay tax on their income.",
    "Ludzie płacą podatek od dochodu."
  ],
  "poland": [
    "I live in Poland.",
    "Mieszkam w Polsce."
  ],
  "england": [
    "My friend lives in England.",
    "Mój przyjaciel mieszka w Anglii."
  ],
  "english": [
    "I speak English.",
    "Mówię po angielsku."
  ],
  "the uk": [
    "London is in the UK.",
    "Londyn leży w Zjednoczonym Królestwie."
  ],
  "london": [
    "London is a big city.",
    "Londyn to duże miasto."
  ],
  "germany": [
    "Berlin is in Germany.",
    "Berlin leży w Niemczech."
  ],
  "france": [
    "Paris is in France.",
    "Paryż leży we Francji."
  ],
  "spain": [
    "Madrid is in Spain.",
    "Madryt leży w Hiszpanii."
  ],
  "italy": [
    "Rome is in Italy.",
    "Rzym leży we Włoszech."
  ],
  "the usa": [
    "New York is in the USA.",
    "Nowy Jork leży w USA."
  ],
  "warsaw": [
    "Warsaw is the capital of Poland.",
    "Warszawa jest stolicą Polski."
  ],
  "german": [
    "My sister is learning German.",
    "Moja siostra uczy się niemieckiego."
  ],
  "french": [
    "Can you speak French?",
    "Czy umiesz mówić po francusku?"
  ],
  "spanish": [
    "We learn Spanish at school.",
    "Uczymy się hiszpańskiego w szkole."
  ],
  "italian": [
    "He speaks Italian.",
    "On mówi po włosku."
  ],
  "russian": [
    "She is learning Russian.",
    "Ona uczy się rosyjskiego."
  ],
  "country": [
    "Poland is my country.",
    "Polska to mój kraj."
  ],
  "capital": [
    "What is the capital of Spain?",
    "Jaka jest stolica Hiszpanii?"
  ],
  "flag": [
    "The Polish flag is white and red.",
    "Polska flaga jest biało-czerwona."
  ],
  "nationality": [
    "What is your nationality?",
    "Jakiej jesteś narodowości?"
  ],
  "scotland": [
    "Edinburgh is in Scotland.",
    "Edynburg leży w Szkocji."
  ],
  "wales": [
    "Cardiff is the capital of Wales.",
    "Cardiff jest stolicą Walii."
  ],
  "ireland": [
    "Dublin is in Ireland.",
    "Dublin leży w Irlandii."
  ],
  "australia": [
    "Kangaroos live in Australia.",
    "Kangury żyją w Australii."
  ],
  "canada": [
    "Ottawa is the capital of Canada.",
    "Ottawa jest stolicą Kanady."
  ],
  "china": [
    "Beijing is the capital of China.",
    "Pekin jest stolicą Chin."
  ],
  "japan": [
    "Tokyo is in Japan.",
    "Tokio leży w Japonii."
  ],
  "europe": [
    "Poland is in Europe.",
    "Polska leży w Europie."
  ],
  "asia": [
    "Japan is in Asia.",
    "Japonia leży w Azji."
  ],
  "africa": [
    "Kenya is in Africa.",
    "Kenia leży w Afryce."
  ],
  "north america": [
    "Canada is in North America.",
    "Kanada leży w Ameryce Północnej."
  ],
  "south america": [
    "Brazil is in South America.",
    "Brazylia leży w Ameryce Południowej."
  ],
  "antarctica": [
    "Antarctica is very cold.",
    "Antarktyda jest bardzo zimna."
  ],
  "population": [
    "The population of the town is growing.",
    "Liczba mieszkańców miasta rośnie."
  ],
  "language": [
    "English is an international language.",
    "Angielski jest językiem międzynarodowym."
  ],
  "tradition": [
    "This is a family tradition.",
    "To tradycja rodzinna."
  ],
  "custom": [
    "Taking off your shoes is a common custom in Japan.",
    "Zdejmowanie butów jest powszechnym zwyczajem w Japonii."
  ],
  "culture": [
    "We learned about Japanese culture.",
    "Uczyliśmy się o japońskiej kulturze."
  ],
  "multicultural": [
    "London is a multicultural city.",
    "Londyn jest miastem wielokulturowym."
  ],
  "immigrant": [
    "An immigrant moves to another country to live there.",
    "Imigrant przeprowadza się do innego kraju, aby tam mieszkać."
  ],
  "minority": [
    "A minority of students chose this option.",
    "Mniejszość uczniów wybrała tę opcję."
  ],
  "national": [
    "We visited a national park.",
    "Odwiedziliśmy park narodowy."
  ],
  "official language": [
    "Polish is the official language of Poland.",
    "Językiem urzędowym w Polsce jest polski."
  ],
  "rubbish": [
    "Put the rubbish in the bin.",
    "Wrzuć śmieci do kosza."
  ],
  "recycle": [
    "We recycle paper.",
    "Poddajemy papier recyklingowi."
  ],
  "litter": [
    "Do not drop litter in the park.",
    "Nie zostawiaj śmieci w parku."
  ],
  "plastic": [
    "This bottle is made of plastic.",
    "Ta butelka jest z plastiku."
  ],
  "glass": [
    "Glass can be recycled.",
    "Szkło można poddać recyklingowi."
  ],
  "waste": [
    "We should sort our waste.",
    "Powinniśmy segregować odpady."
  ],
  "energy": [
    "The sun gives us energy.",
    "Słońce dostarcza nam energii."
  ],
  "save energy": [
    "Turn off the lights to save energy.",
    "Wyłącz światła, aby oszczędzać energię."
  ],
  "sort waste": [
    "We sort waste at home.",
    "Segregujemy odpady w domu."
  ],
  "pollution": [
    "Air pollution is a serious problem.",
    "Zanieczyszczenie powietrza jest poważnym problemem."
  ],
  "environment": [
    "We should protect the environment.",
    "Powinniśmy chronić środowisko."
  ],
  "damage": [
    "Plastic waste can damage the environment.",
    "Odpady plastikowe mogą szkodzić środowisku."
  ],
  "fuel": [
    "This car uses less fuel.",
    "Ten samochód zużywa mniej paliwa."
  ],
  "solar": [
    "Our school uses solar energy.",
    "Nasza szkoła korzysta z energii słonecznej."
  ],
  "renewable": [
    "Wind energy is renewable.",
    "Energia wiatru jest odnawialna."
  ],
  "renewable energy": [
    "Solar power is a form of renewable energy.",
    "Energia słoneczna jest formą energii odnawialnej."
  ],
  "global warming": [
    "Global warming affects the climate.",
    "Globalne ocieplenie wpływa na klimat."
  ],
  "climate change": [
    "Climate change affects many animals.",
    "Zmiana klimatu wpływa na wiele zwierząt."
  ],
  "deforestation": [
    "Deforestation destroys animal habitats.",
    "Wycinka lasów niszczy siedliska zwierząt."
  ],
  "emission": [
    "The emission of carbon dioxide contributes to global warming.",
    "Emisja dwutlenku węgla przyczynia się do globalnego ocieplenia."
  ],
  "sustainable": [
    "We need more sustainable transport.",
    "Potrzebujemy bardziej zrównoważonego transportu."
  ],
  "conservation": [
    "The park supports nature conservation.",
    "Park wspiera ochronę przyrody."
  ],
  "carbon footprint": [
    "Cycling can reduce your carbon footprint.",
    "Jazda na rowerze może zmniejszyć twój ślad węglowy."
  ],
  "experiment": [
    "We did an experiment in class.",
    "Przeprowadziliśmy eksperyment na lekcji."
  ],
  "laboratory": [
    "Scientists work in a laboratory.",
    "Naukowcy pracują w laboratorium."
  ],
  "space": [
    "Astronauts travel into space.",
    "Astronauci podróżują w kosmos."
  ],
  "rocket": [
    "The rocket flew into space.",
    "Rakieta poleciała w kosmos."
  ],
  "astronaut": [
    "She wants to be an astronaut.",
    "Ona chce zostać astronautką."
  ],
  "gravity": [
    "Gravity pulls objects towards Earth.",
    "Grawitacja przyciąga przedmioty w stronę Ziemi."
  ],
  "solar system": [
    "Earth is part of the solar system.",
    "Ziemia jest częścią Układu Słonecznego."
  ],
  "magnet": [
    "A magnet attracts iron.",
    "Magnes przyciąga żelazo."
  ],
  "electricity": [
    "The lamp needs electricity.",
    "Lampa potrzebuje prądu."
  ],
  "invent": [
    "I want to invent something useful.",
    "Chcę wynaleźć coś pożytecznego."
  ],
  "discover": [
    "Scientists discover new species.",
    "Naukowcy odkrywają nowe gatunki."
  ],
  "theory": [
    "We discussed a scientific theory.",
    "Omówiliśmy teorię naukową."
  ],
  "research": [
    "They are doing research on plants.",
    "Prowadzą badania nad roślinami."
  ],
  "evidence": [
    "Scientists need evidence to support their ideas.",
    "Naukowcy potrzebują dowodów na poparcie swoich pomysłów."
  ],
  "analyse": [
    "We need to analyse the results.",
    "Musimy przeanalizować wyniki."
  ],
  "laboratory equipment": [
    "Use laboratory equipment carefully.",
    "Ostrożnie obchodź się ze sprzętem laboratoryjnym."
  ],
  "microscope": [
    "We looked at cells through a microscope.",
    "Oglądaliśmy komórki przez mikroskop."
  ],
  "newspaper": [
    "Dad reads a newspaper.",
    "Tata czyta gazetę."
  ],
  "news": [
    "We watched the news.",
    "Oglądaliśmy wiadomości."
  ],
  "channel": [
    "Change the channel, please.",
    "Zmień kanał, proszę."
  ],
  "programme": [
    "This is my favourite TV programme.",
    "To mój ulubiony program telewizyjny."
  ],
  "headline": [
    "I read the headline first.",
    "Najpierw przeczytałem nagłówek."
  ],
  "reporter": [
    "The reporter asked a question.",
    "Reporter zadał pytanie."
  ],
  "documentary": [
    "We watched a documentary about whales.",
    "Obejrzeliśmy film dokumentalny o wielorybach."
  ],
  "series": [
    "This series has ten episodes.",
    "Ten serial ma dziesięć odcinków."
  ],
  "celebrity": [
    "A celebrity visited our town.",
    "Celebryta odwiedził nasze miasto."
  ],
  "influencer": [
    "An influencer shared a video.",
    "Influencer udostępnił film."
  ],
  "broadcast": [
    "They broadcast every match live.",
    "Transmitują każdy mecz na żywo."
  ],
  "episode": [
    "I watched the last episode.",
    "Obejrzałem ostatni odcinek."
  ],
  "media": [
    "The media report on important events.",
    "Media informują o ważnych wydarzeniach."
  ],
  "advertising campaign": [
    "The company launched an advertising campaign.",
    "Firma rozpoczęła kampanię reklamową."
  ],
  "fake news": [
    "Fake news can spread quickly.",
    "Fałszywe wiadomości mogą szybko się rozprzestrzeniać."
  ],
  "headline news": [
    "The election results were headline news.",
    "Wyniki wyborów trafiły na pierwsze strony gazet."
  ],
  "viewer": [
    "Each viewer can vote for their favourite singer.",
    "Każdy widz może zagłosować na swojego ulubionego piosenkarza."
  ],
  "reliable source": [
    "Check whether it is a reliable source.",
    "Sprawdź, czy to wiarygodne źródło."
  ]
};
function wordExampleHtml(word) {
 const ex = WORD_EXAMPLES[word.en.toLowerCase()];
 return ex ? `<div class="word-example"><b>${esc(ex[0])}</b> ${speakButton(ex[0])}<div>${esc(ex[1])}</div></div>` : "";
}
