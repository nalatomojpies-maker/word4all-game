"use strict";

/**
 * Simple sentences for the "sentence builder" exercise.
 * Key = id of the grammar lesson in lessons.js. Format: "english|polish" separated by ";".
 * Common alternative word orders are listed in SENTENCE_ALTERNATIVES.
 */
const SENTENCE_DATA = {
  tobe: "I am eleven years old.|Mam jedenaście lat.; She is my best friend.|Ona jest moją najlepszą przyjaciółką.; We are in class five.|Jesteśmy w piątej klasie.; They aren't at home.|Oni nie są w domu.; Is your brother a student?|Czy twój brat jest uczniem?; The book is on the table.|Książka jest na stole.; Are you hungry?|Czy jesteś głodny?; My name is Anna.|Mam na imię Anna.",
  havegot: "I have got a new bike.|Mam nowy rower.; She has got long hair.|Ona ma długie włosy.; We haven't got a dog.|Nie mamy psa.; Has he got a sister?|Czy on ma siostrę?; They have got a big house.|Oni mają duży dom.; Have you got a pencil?|Czy masz ołówek?; My cat has got green eyes.|Mój kot ma zielone oczy.; I haven't got any money.|Nie mam żadnych pieniędzy.",
  can: "I can swim very well.|Potrafię bardzo dobrze pływać.; She can't ride a horse.|Ona nie potrafi jeździć konno.; Can you help me?|Czy możesz mi pomóc?; Most birds can fly.|Większość ptaków potrafi latać.; My brother can play the guitar.|Mój brat potrafi grać na gitarze.; Can I open the window?|Czy mogę otworzyć okno?; We can't see the board.|Nie widzimy tablicy.; Dogs can run fast.|Psy potrafią szybko biegać.",
  thereis: "There is a lamp in my room.|W moim pokoju jest lampa.; There are two windows in the kitchen.|W kuchni są dwa okna.; There isn't any milk in the fridge.|W lodówce nie ma mleka.; Is there a park near your house?|Czy w pobliżu twojego domu jest park?; Are there any apples?|Czy są jakieś jabłka?; There are many books on the shelf.|Na półce jest dużo książek.; There is a cat under the table.|Pod stołem jest kot.; There aren't any chairs.|Nie ma żadnych krzeseł.",
  presimple: "I get up at seven o'clock.|Wstaję o siódmej.; She plays tennis on Saturdays.|Ona gra w tenisa w soboty.; He doesn't like fish.|On nie lubi ryb.; Do you walk to school?|Czy chodzisz do szkoły pieszo?; We have lunch at school.|Jemy obiad w szkole.; My dad works in a bank.|Mój tata pracuje w banku.; Does she speak English?|Czy ona mówi po angielsku?; They don't watch TV in the morning.|Oni nie oglądają telewizji rano.",
  precont: "I am reading a book now.|Teraz czytam książkę.; He is playing football.|On gra w piłkę nożną.; They aren't watching TV.|Oni nie oglądają telewizji.; What are you doing?|Co robisz?; She is listening to music.|Ona słucha muzyki.; Is it raining?|Czy pada deszcz?; We are having lunch at the moment.|W tej chwili jemy obiad.; The children are swimming in the lake.|Dzieci pływają w jeziorze.",
  simplevscont: "I play tennis every Sunday.|Gram w tenisa w każdą niedzielę.; I am playing tennis now.|Teraz gram w tenisa.; She walks to school every day.|Ona chodzi do szkoły codziennie.; Today she is taking the bus.|Dzisiaj jedzie autobusem.; My mum cooks dinner every day.|Moja mama gotuje obiad codziennie.; Be quiet! The baby is sleeping.|Cicho! Dziecko śpi.; Do you go to the cinema on Fridays?|Czy chodzisz do kina w piątki?; Are you doing your homework now?|Czy teraz odrabiasz pracę domową?",
  waswere: "I was at home yesterday.|Wczoraj byłem w domu.; They were in London last year.|Oni byli w Londynie w zeszłym roku.; She wasn't happy.|Ona nie była szczęśliwa.; Were you at school on Monday?|Czy byłeś w szkole w poniedziałek?; It was very cold last night.|Zeszłej nocy było bardzo zimno.; We weren't tired after the match.|Nie byliśmy zmęczeni po meczu.; Was the film interesting?|Czy film był ciekawy?; My parents were in the garden.|Moi rodzice byli w ogrodzie.",
  pastregular: "I played football yesterday.|Wczoraj grałem w piłkę nożną.; She watched a film last night.|Zeszłego wieczoru obejrzała film.; We visited our grandma on Sunday.|W niedzielę odwiedziliśmy babcię.; He didn't open the window.|On nie otworzył okna.; Did you help your mum?|Czy pomogłeś mamie?; They studied for the test.|Oni uczyli się do sprawdzianu.; I cleaned my room two days ago.|Dwa dni temu posprzątałem pokój.; We didn't like the soup.|Nie smakowała nam ta zupa.",
  pastirregular: "I went to the cinema yesterday.|Wczoraj poszedłem do kina.; She had pizza for dinner.|Na kolację zjadła pizzę.; We saw a lion at the zoo.|Widzieliśmy lwa w zoo.; He bought a new bike last week.|W zeszłym tygodniu kupił nowy rower.; They ate all the cake.|Zjedli całe ciasto.; I wrote an email to my friend.|Napisałem e-mail do przyjaciela.; Did you see the film?|Czy widziałeś ten film?; She didn't drink her milk.|Ona nie wypiła swojego mleka.",
  will: "It will rain tomorrow.|Jutro będzie padać.; I think she will win.|Myślę, że ona wygra.; We won't go to school on Sunday.|W niedzielę nie pójdziemy do szkoły.; Will you help me, please?|Czy pomożesz mi, proszę?; He will be twelve next month.|On skończy dwanaście lat w przyszłym miesiącu.; I will open the window.|Otworzę okno.; They will visit us next week.|Odwiedzą nas w przyszłym tygodniu.; I won't forget your birthday.|Nie zapomnę o twoich urodzinach.",
  goingto: "I am going to visit my grandma.|Zamierzam odwiedzić babcię.; She is going to buy a present.|Ona zamierza kupić prezent.; We are going to play football.|Zamierzamy zagrać w piłkę.; Are you going to watch TV tonight?|Czy zamierzasz dziś wieczorem oglądać telewizję?; They aren't going to go on holiday.|Oni nie zamierzają jechać na wakacje.; He is going to be a doctor.|On zamierza zostać lekarzem.; What are you going to do?|Co zamierzasz zrobić?; It is going to rain.|Zaraz będzie padać.",
  comparatives: "A cheetah is faster than a horse.|Gepard jest szybszy niż koń.; This is the happiest day of my life.|To najszczęśliwszy dzień w moim życiu.; My bag is heavier than yours.|Moja torba jest cięższa niż twoja.; English is more interesting than maths.|Angielski jest ciekawszy niż matematyka.; He is better than me at tennis.|On jest lepszy ode mnie w tenisie.; Summer is hotter than spring.|Lato jest cieplejsze niż wiosna.; This is the most beautiful flower in the garden.|To najpiękniejszy kwiat w ogrodzie.; Elephants are the biggest animals on land.|Słonie są największymi zwierzętami lądowymi.",
};

/** Irregular verbs for Past Simple. Format: "base|past|polish" separated by ";". */
const IRREGULAR_DATA =
  "go|went|iść; have|had|mieć; see|saw|widzieć; eat|ate|jeść; buy|bought|kupować; make|made|robić; get|got|dostawać; take|took|brać; come|came|przychodzić; give|gave|dawać; write|wrote|pisać; drink|drank|pić; sleep|slept|spać; run|ran|biegać; swim|swam|pływać; read|read|czytać; meet|met|spotykać; do|did|robić; say|said|mówić; know|knew|wiedzieć; think|thought|myśleć; sit|sat|siedzieć; find|found|znajdować; sing|sang|śpiewać; begin|began|zaczynać; win|won|wygrywać; forget|forgot|zapominać; bring|brought|przynosić; leave|left|wychodzić; lose|lost|gubić; tell|told|opowiadać; stand|stood|stać; fly|flew|latać; draw|drew|rysować; wear|wore|nosić; feel|felt|czuć";

const SENTENCE_ALTERNATIVES = [
["I went to the cinema yesterday", "Yesterday I went to the cinema"],
["I played football yesterday", "Yesterday I played football"],
["I was at home yesterday", "Yesterday I was at home"],
["He bought a new bike last week", "Last week he bought a new bike"],
["They were in London last year", "Last year they were in London"],
["We visited our grandma on Sunday", "On Sunday we visited our grandma"],
["She watched a film last night", "Last night she watched a film"],
["I cleaned my room two days ago", "Two days ago I cleaned my room"],
["I play tennis every Sunday", "Every Sunday I play tennis"],
["She walks to school every day", "Every day she walks to school"],
["Today she is taking the bus", "She is taking the bus today"],
["I am reading a book now", "Now I am reading a book"],
["It will rain tomorrow", "Tomorrow it will rain"],
["They will visit us next week", "Next week they will visit us"],
["She plays tennis on Saturdays", "On Saturdays she plays tennis"],
["They don't watch TV in the morning", "In the morning they don't watch TV"],
["I get up at seven o'clock", "At seven o'clock I get up"],
["We are having lunch at the moment", "At the moment we are having lunch"],
["My mum cooks dinner every day", "Every day my mum cooks dinner"],
["Do you go to the cinema on Fridays", "On Fridays do you go to the cinema"],
["It was very cold last night", "Last night it was very cold"],
["We weren't tired after the match", "After the match we weren't tired"],
["We won't go to school on Sunday", "On Sunday we won't go to school"],
["He will be twelve next month", "Next month he will be twelve"],
["There is a lamp in my room", "In my room there is a lamp"],
["There are two windows in the kitchen", "In the kitchen there are two windows"],
["There are many books on the shelf", "On the shelf there are many books"],
["There is a cat under the table", "Under the table there is a cat"],
["There isn't any milk in the fridge", "In the fridge there isn't any milk"],
["If it rains, we will stay at home", "We will stay at home if it rains"],
["In my opinion, it is a good idea", "It is a good idea in my opinion"],
["Excuse me, where is the bank?", "Where is the bank, excuse me?"],
["We have lunch at school", "At school we have lunch"]
];
function sentenceAlternativeCorrect(input, target) {
 return SENTENCE_ALTERNATIVES.some(group => group.some(x => normalize(x) === normalize(target)) && group.some(x => normalize(x) === normalize(input)));
}
