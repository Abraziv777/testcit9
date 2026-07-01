/* =====================================================================
   2025_CIVICS_TEST_128_QUESTIONS_AND_ANSWERS.js
   ---------------------------------------------------------------------
   Источник: 2025 Civics Test (128 questions) — USCIS naturalization test.

   ВАЖНО ПРО ИМЯ:
   Идентификатор JS не может начинаться с цифры, поэтому константа объявлена
   как CIVICS_TEST_2025_128_QUESTIONS_AND_ANSWERS, а в конце файла она же
   повешена на глобальный объект ПОД ТОЧНЫМ ИМЕНЕМ:
       window['2025_CIVICS_TEST_128_QUESTIONS_AND_ANSWERS']
       globalThis['2025_CIVICS_TEST_128_QUESTIONS_AND_ANSWERS']

   СТРУКТУРА КАЖДОГО ВОПРОСА:
   {
     id:       "ID_001",            // формат ID_001 ... ID_128
     number:   1,                   // номер вопроса в официальном списке
     section:  "...",               // тематический раздел
     isStar:   false,               // true = вопрос со * (льгота 65/20)
     question: "...",               // текст вопроса (англ.)
     correct:  <ARRAY | OBJECT>,    // см. ниже
     wrong:    ["...", "..."],      // набор неправильных вариантов (дистракторы)
     hint:     "...",               // подсказка (рус.)
     comment:  "..."                // объяснение правильного ответа (рус.)
   }

   ПОЛЕ correct БЫВАЕТ ДВУХ ВИДОВ:
   1) МАССИВ  — вопрос с ОДНИМ ответом, но несколькими допустимыми
      формулировками. Достаточно назвать ЛЮБУЮ одну из строк массива.
         correct: ["Republic", "Representative democracy"]

   2) ОБЪЕКТ  — вопрос, где нужно назвать НЕСКОЛЬКО вариантов из списка
      ("Name two ...", "two parts", "three rights", "Name five ...").
      Поле count = сколько вариантов нужно выбрать; options = весь список
      допустимых вариантов.
         correct: { multiple: true, count: 2, options: ["Equality", "Liberty", ...] }

   Вопросы с множественным выбором (объект) в этом файле:
      10 (2), 19 (2), 48 (2), 65 (3), 67 (2), 69 (2), 81 (5), 126 (3).
   Вопросы 28 и 115 оставлены МАССИВОМ: по официальному тесту там достаточно
   назвать ОДИН ответ (несколько строк = просто допустимые формулировки).
   ===================================================================== */

const CIVICS_TEST_2025_128_QUESTIONS_AND_ANSWERS = [

  /* ===================================================================
     AMERICAN GOVERNMENT — A: Principles of American Government (1–15)
     =================================================================== */

  {
    id: "ID_001",
    number: 1,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `What is the form of government of the United States?`,
    correct: [`Republic`, `Constitution-based federal republic`, `Representative democracy`],
    wrong: [`Monarchy`, `Direct democracy`, `Dictatorship`, `Theocracy`],
    hint: `Власть принадлежит народу, а во главе государства нет короля. Народ выбирает представителей, которые правят по конституции.`,
    comment: `США — это конституционная федеративная республика (constitution-based federal republic). «Республика» значит, что главу государства не наследуют, как трон короля, а народ выбирает представителей. «Федеративная» — потому что власть поделена между общенациональным (федеральным) правительством и штатами. «Представительная демократия» — народ правит не напрямую, а через избранных представителей. Ответы «монархия» или «диктатура» неверны, потому что там власть не у народа.`
  },
  {
    id: "ID_002",
    number: 2,
    section: "American Government — A: Principles of American Government",
    isStar: true,
    question: `What is the supreme law of the land?`,
    correct: [`(U.S.) Constitution`],
    wrong: [`The Declaration of Independence`, `The Bill of Rights`, `Federal statutes passed by Congress`, `The Articles of Confederation`],
    hint: `Главный, высший закон страны, которому подчиняются все остальные законы.`,
    comment: `Высший закон страны — это Конституция США (the U.S. Constitution). Любой другой закон, будь то федеральный или закон штата, не может противоречить Конституции; если противоречит — он недействителен. Декларация независимости важна исторически, но это не закон. Билль о правах — это первые 10 поправок, то есть часть самой Конституции, а не отдельный высший закон.`
  },
  {
    id: "ID_003",
    number: 3,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `Name one thing the U.S. Constitution does.`,
    correct: [`Forms the government`, `Defines powers of government`, `Defines the parts of government`, `Protects the rights of the people`],
    wrong: [`Declares independence from Britain`, `Lists all 50 states by name`, `Sets the price of goods`, `Names the first president`],
    hint: `Документ, который создаёт правительство, делит его на части и защищает права людей.`,
    comment: `Конституция создаёт правительство, описывает его части и их полномочия, а также защищает права людей. Достаточно назвать одно из этих действий. Обрати внимание: Конституция НЕ объявляла независимость (это сделала Декларация независимости 1776 года) и не перечисляет цены или конкретные имена — она задаёт устройство и правила власти.`
  },
  {
    id: "ID_004",
    number: 4,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `The U.S. Constitution starts with the words "We the People." What does "We the People" mean?`,
    correct: [`Self-government`, `Popular sovereignty`, `Consent of the governed`, `People should govern themselves`, `(Example of) social contract`],
    wrong: [`The king rules the people`, `Only landowners may vote`, `The military controls the government`, `The states are independent countries`],
    hint: `Слова о том, что власть исходит от самого народа, а не от короля.`,
    comment: `«We the People» («Мы, народ») означает, что источник власти — сам народ. Это идея народного суверенитета (popular sovereignty): правительство правит только с согласия управляемых (consent of the governed) и народ управляет собой сам (self-government). Это пример «общественного договора». Поэтому варианты про короля или военных в корне противоречат смыслу этих слов.`
  },
  {
    id: "ID_005",
    number: 5,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `How are changes made to the U.S. Constitution?`,
    correct: [`Amendments`, `The amendment process`],
    wrong: [`A presidential order`, `A vote of the Supreme Court`, `A royal decree`, `A national referendum every year`],
    hint: `Изменения вносят через специальные дополнения к Конституции.`,
    comment: `Изменения в Конституцию вносятся через поправки (amendments) и установленную процедуру их принятия (the amendment process). Это сложный процесс: поправку должны предложить (обычно 2/3 обеих палат Конгресса) и затем ратифицировать 3/4 штатов. Президент не может изменить Конституцию своим указом, и Верховный суд тоже её не меняет — он только толкует.`
  },
  {
    id: "ID_006",
    number: 6,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `What does the Bill of Rights protect?`,
    correct: [`(The basic) rights of Americans`, `(The basic) rights of people living in the United States`],
    wrong: [`The powers of the president`, `The borders of the states`, `The federal budget`, `The rights of foreign governments`],
    hint: `Первые 10 поправок защищают основные права людей.`,
    comment: `Билль о правах (Bill of Rights) — это первые 10 поправок к Конституции, и они защищают основные права людей, живущих в США (свобода слова, религии, право на справедливый суд и т. д.). Речь именно о правах людей, а не о полномочиях президента или границах штатов.`
  },
  {
    id: "ID_007",
    number: 7,
    section: "American Government — A: Principles of American Government",
    isStar: true,
    question: `How many amendments does the U.S. Constitution have?`,
    correct: [`Twenty-seven (27)`],
    wrong: [`Ten (10)`, `Thirteen (13)`, `Fifty (50)`, `Twenty-five (25)`],
    hint: `Число чуть больше двадцати пяти.`,
    comment: `У Конституции США 27 поправок (twenty-seven). Не путай с числом 10 — это только Билль о правах (первые 10 поправок). Число 50 — это количество штатов, а не поправок.`
  },
  {
    id: "ID_008",
    number: 8,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `Why is the Declaration of Independence important?`,
    correct: [`It says America is free from British control.`, `It says all people are created equal.`, `It identifies inherent rights.`, `It identifies individual freedoms.`],
    wrong: [`It creates the three branches of government.`, `It establishes the Supreme Court.`, `It sets the rules for elections.`, `It freed the slaves.`],
    hint: `Документ 1776 года, который объявил свободу от Британии и провозгласил равенство людей.`,
    comment: `Декларация независимости важна, потому что она заявила, что Америка свободна от британской власти, провозгласила, что все люди созданы равными, и назвала прирождённые права и личные свободы. Достаточно назвать одну из этих причин. Создание ветвей власти и Верховного суда — это уже Конституция, а не Декларация.`
  },
  {
    id: "ID_009",
    number: 9,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `What founding document said the American colonies were free from Britain?`,
    correct: [`Declaration of Independence`],
    wrong: [`The U.S. Constitution`, `The Bill of Rights`, `The Articles of Confederation`, `The Federalist Papers`],
    hint: `Документ 1776 года, который провозгласил независимость колоний.`,
    comment: `Документ, объявивший колонии свободными от Британии, — это Декларация независимости (Declaration of Independence), принятая 4 июля 1776 года. Конституция была написана позже (1787) и устанавливает устройство власти, а не объявляет независимость.`
  },
  {
    id: "ID_010",
    number: 10,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `Name two important ideas from the Declaration of Independence and the U.S. Constitution.`,
    correct: {
      multiple: true,
      count: 2,
      options: [`Equality`, `Liberty`, `Social contract`, `Natural rights`, `Limited government`, `Self-government`]
    },
    wrong: [`Monarchy`, `Mercantilism`, `Divine right of kings`, `Manifest Destiny`, `Slavery`],
    hint: `Нужно назвать ДВЕ идеи: например равенство и свобода.`,
    comment: `Здесь нужно назвать ДВЕ важные идеи из Декларации независимости и Конституции. Подходят: равенство (equality), свобода (liberty), общественный договор (social contract), естественные права (natural rights), ограниченное правительство (limited government), самоуправление (self-government). Достаточно любых двух. Варианты вроде «монархия» или «божественное право королей» — наоборот, идеи, против которых выступали основатели США.`
  },
  {
    id: "ID_011",
    number: 11,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `The words "Life, Liberty, and the pursuit of Happiness" are in what founding document?`,
    correct: [`Declaration of Independence`],
    wrong: [`The U.S. Constitution`, `The Bill of Rights`, `The Gettysburg Address`, `The Mayflower Compact`],
    hint: `«Жизнь, свобода и стремление к счастью» — знаменитая фраза из документа 1776 года.`,
    comment: `Слова «Life, Liberty, and the pursuit of Happiness» («жизнь, свобода и стремление к счастью») содержатся в Декларации независимости. Это её самая известная фраза о неотъемлемых правах. В Конституции этих слов нет.`
  },
  {
    id: "ID_012",
    number: 12,
    section: "American Government — A: Principles of American Government",
    isStar: true,
    question: `What is the economic system of the United States?`,
    correct: [`Capitalism`, `Free market economy`],
    wrong: [`Socialism`, `Communism`, `Command economy`, `Feudalism`],
    hint: `Экономика, основанная на частной собственности и свободном рынке.`,
    comment: `Экономическая система США — это капитализм (capitalism), или экономика свободного рынка (free market economy). Это значит, что бизнес и собственность в основном находятся в частных руках, а цены определяются спросом и предложением. Социализм и коммунизм, где собственность контролирует государство, — это противоположные системы.`
  },
  {
    id: "ID_013",
    number: 13,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `What is the rule of law?`,
    correct: [`Everyone must follow the law.`, `Leaders must obey the law.`, `Government must obey the law.`, `No one is above the law.`],
    wrong: [`The president can ignore the law.`, `Only citizens must follow the law.`, `The richest people make the laws.`, `Laws change every day.`],
    hint: `Принцип: закон обязателен для всех — и для простых людей, и для руководителей.`,
    comment: `Верховенство права (rule of law) означает, что закон обязателен для всех: каждый человек, все руководители и само правительство должны подчиняться закону, и никто не стоит выше закона. Достаточно назвать любую из этих формулировок. Идея в том, что даже президент не может действовать вне закона.`
  },
  {
    id: "ID_014",
    number: 14,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `Many documents influenced the U.S. Constitution. Name one.`,
    correct: [`Declaration of Independence`, `Articles of Confederation`, `Federalist Papers`, `Anti-Federalist Papers`, `Virginia Declaration of Rights`, `Fundamental Orders of Connecticut`, `Mayflower Compact`, `Iroquois Great Law of Peace`],
    wrong: [`The Treaty of Versailles`, `The Magna Carta of 1955`, `The Monroe Doctrine`, `The Emancipation Proclamation`],
    hint: `Любой из ранних американских документов, например Статьи Конфедерации или Декларация независимости.`,
    comment: `На Конституцию повлияли многие документы. Достаточно назвать один: Декларация независимости, Статьи Конфедерации (Articles of Confederation — первая конституция США), Федералист (Federalist Papers), Антифедералистские статьи, Виргинская декларация прав, Основные законы Коннектикута, Мейфлауэрское соглашение или Великий закон мира ирокезов. Прокламация об освобождении рабов (1863) была написана намного позже и на Конституцию не влияла.`
  },
  {
    id: "ID_015",
    number: 15,
    section: "American Government — A: Principles of American Government",
    isStar: false,
    question: `There are three branches of government. Why?`,
    correct: [`So one part does not become too powerful`, `Checks and balances`, `Separation of powers`],
    wrong: [`To make government faster`, `So the president has more power`, `To save money`, `Because there are three states`],
    hint: `Чтобы ни одна часть власти не стала слишком сильной — система сдержек и противовесов.`,
    comment: `Три ветви власти существуют для того, чтобы ни одна часть правительства не стала слишком могущественной. Это достигается через систему сдержек и противовесов (checks and balances) и разделение властей (separation of powers): законодательная, исполнительная и судебная ветви контролируют друг друга. Цель — не скорость и не экономия, а ограничение власти.`
  },

  /* ===================================================================
     AMERICAN GOVERNMENT — B: System of Government (16–62)
     =================================================================== */

  {
    id: "ID_016",
    number: 16,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Name the three branches of government.`,
    correct: [`Legislative, executive, and judicial`, `Congress, president, and the courts`],
    wrong: [`Federal, state, and local`, `House, Senate, and president`, `Army, navy, and air force`, `Police, courts, and prisons`],
    hint: `Законодательная, исполнительная и судебная.`,
    comment: `Три ветви власти: законодательная (legislative — Конгресс), исполнительная (executive — президент) и судебная (judicial — суды). Не путай с уровнями власти (федеральная, штатов, местная) — это другое деление. Палата и Сенат — это две части одной только законодательной ветви.`
  },
  {
    id: "ID_017",
    number: 17,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `The President of the United States is in charge of which branch of government?`,
    correct: [`Executive branch`],
    wrong: [`Legislative branch`, `Judicial branch`, `Congress`, `The Supreme Court`],
    hint: `Президент возглавляет ветвь, которая исполняет законы.`,
    comment: `Президент возглавляет исполнительную ветвь (executive branch) — ту, что исполняет и приводит в действие законы. Законодательная ветвь — это Конгресс, а судебная — суды; ими президент не руководит.`
  },
  {
    id: "ID_018",
    number: 18,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What part of the federal government writes laws?`,
    correct: [`(U.S.) Congress`, `(U.S. or national) legislature`, `Legislative branch`],
    wrong: [`The President`, `The Supreme Court`, `The Cabinet`, `The Department of Justice`],
    hint: `Законы пишет законодательная ветвь власти.`,
    comment: `Законы пишет Конгресс США (Congress) — он же законодательная ветвь (legislative branch). Президент может подписать или отклонить закон, но не пишет его, а Верховный суд только толкует законы.`
  },
  {
    id: "ID_019",
    number: 19,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What are the two parts of the U.S. Congress?`,
    correct: {
      multiple: true,
      count: 2,
      options: [`Senate`, `House (of Representatives)`]
    },
    wrong: [`The President`, `The Supreme Court`, `The Cabinet`, `The Electoral College`, `The states`],
    hint: `Конгресс состоит из ДВУХ палат: одна — Сенат, вторая — Палата...`,
    comment: `Конгресс состоит из ДВУХ частей (палат): Сенат (Senate) и Палата представителей (House of Representatives). Нужно назвать обе. Вместе они образуют двухпалатный законодательный орган. Президент, Верховный суд и Кабинет к Конгрессу не относятся.`
  },
  {
    id: "ID_020",
    number: 20,
    section: "American Government — B: System of Government",
    isStar: true,
    question: `Name one power of the U.S. Congress.`,
    correct: [`Writes laws`, `Declares war`, `Makes the federal budget`],
    wrong: [`Vetoes laws`, `Appoints federal judges`, `Commands the military`, `Interprets the Constitution`],
    hint: `Конгресс пишет законы, объявляет войну и составляет бюджет.`,
    comment: `Полномочия Конгресса: писать законы, объявлять войну и составлять федеральный бюджет. Достаточно назвать одно. А вот накладывать вето на законы и назначать федеральных судей — это полномочия президента, а толковать Конституцию — суда; Конгресс этого не делает.`
  },
  {
    id: "ID_021",
    number: 21,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `How many U.S. senators are there?`,
    correct: [`One hundred (100)`],
    wrong: [`Fifty (50)`, `Four hundred thirty-five (435)`, `Two (2)`, `Five hundred thirty-five (535)`],
    hint: `По 2 сенатора от каждого из 50 штатов.`,
    comment: `Всего 100 сенаторов: по 2 от каждого из 50 штатов (2 × 50 = 100). Не путай с 435 — это число членов Палаты представителей, а 535 — это все члены Конгресса вместе (100 + 435).`
  },
  {
    id: "ID_022",
    number: 22,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `How long is a term for a U.S. senator?`,
    correct: [`Six (6) years`],
    wrong: [`Two (2) years`, `Four (4) years`, `Eight (8) years`, `Life`],
    hint: `Срок сенатора длиннее, чем у президента и членов Палаты.`,
    comment: `Срок полномочий сенатора — 6 лет. Это дольше, чем у президента (4 года) и у членов Палаты представителей (2 года). Более длинный срок задуман, чтобы Сенат был более стабильным.`
  },
  {
    id: "ID_023",
    number: 23,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who is one of your state's U.S. senators now?`,
    correct: [`Jon Ossoff`, `Raphael Warnock`],
    wrong: [`Brian Kemp`, `Mike Johnson`, `Rich McCormick`, `Lucy McBath`],
    hint: `Ответ зависит от штата. Для Джорджии (Georgia) — двое действующих сенаторов.`,
    comment: `Этот ответ зависит от вашего штата. Для Джорджии (Georgia) действующие сенаторы США — Jon Ossoff и Raphael Warnock. Назвать нужно одного из своих сенаторов. Brian Kemp — это губернатор штата (исполнительная власть штата), а не сенатор США. Уточняйте текущих сенаторов на день экзамена — состав может меняться после выборов.`
  },
  {
    id: "ID_024",
    number: 24,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `How many voting members are in the House of Representatives?`,
    correct: [`Four hundred thirty-five (435)`],
    wrong: [`One hundred (100)`, `Fifty (50)`, `Five hundred thirty-five (535)`, `Two hundred (200)`],
    hint: `Это число распределено между штатами по их населению.`,
    comment: `В Палате представителей 435 голосующих членов. Места распределяются между штатами в зависимости от их населения, поэтому у крупных штатов представителей больше. 100 — это число сенаторов, а не членов Палаты.`
  },
  {
    id: "ID_025",
    number: 25,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `How long is a term for a member of the House of Representatives?`,
    correct: [`Two (2) years`],
    wrong: [`Four (4) years`, `Six (6) years`, `Eight (8) years`, `Life`],
    hint: `Самый короткий срок в Конгрессе.`,
    comment: `Член Палаты представителей избирается на 2 года. Это самый короткий срок, чтобы представители быстрее реагировали на мнение народа. У сенаторов срок 6 лет, у президента — 4 года.`
  },
  {
    id: "ID_026",
    number: 26,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Why do U.S. representatives serve shorter terms than U.S. senators?`,
    correct: [`To more closely follow public opinion`],
    wrong: [`Because they are paid less`, `Because there are fewer of them`, `To save the government money`, `Because the Constitution does not mention them`],
    hint: `Короткий срок — чтобы быстрее отражать мнение народа.`,
    comment: `Представители служат более короткий срок (2 года), чтобы теснее следовать за мнением народа. Частые выборы заставляют их внимательнее прислушиваться к избирателям. Сенаторы с их 6-летним сроком задуманы как более устойчивая «верхняя» палата.`
  },
  {
    id: "ID_027",
    number: 27,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `How many senators does each state have?`,
    correct: [`Two (2)`],
    wrong: [`One (1)`, `Three (3)`, `Ten (10)`, `Depends on population`],
    hint: `У каждого штата одинаковое число сенаторов, независимо от размера.`,
    comment: `У каждого штата ровно 2 сенатора — независимо от размера или населения штата. Именно поэтому всего 100 сенаторов (2 × 50). В отличие от Палаты, где число мест зависит от населения, в Сенате все штаты представлены поровну.`
  },
  {
    id: "ID_028",
    number: 28,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Why does each state have two senators?`,
    correct: [`Equal representation (for small states)`, `The Great Compromise (Connecticut Compromise)`],
    wrong: [`Because each state has two governors`, `Because of the population of the state`, `Because of the 22nd Amendment`, `To match the number of branches of government`],
    hint: `Равное представительство штатов — результат «Великого компромисса».`,
    comment: `Каждый штат имеет двух сенаторов ради равного представительства (equal representation), особенно для защиты малых штатов. Это итог «Великого компромисса» (Great Compromise, он же Коннектикутский компромисс): малые штаты хотели равенства, крупные — представительства по населению; в итоге Сенат сделали равным, а Палату — пропорциональной населению. Достаточно назвать ОДИН из двух ответов.`
  },
  {
    id: "ID_029",
    number: 29,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Name your U.S. representative.`,
    correct: [`Rich McCormick`, `Lucy McBath`],
    wrong: [`Jon Ossoff`, `Raphael Warnock`, `Brian Kemp`, `Mike Johnson`],
    hint: `Ответ зависит от вашего избирательного округа в штате.`,
    comment: `Этот ответ зависит от вашего конкретного избирательного округа (congressional district). Для соответствующих округов в Джорджии примеры — Rich McCormick или Lucy McBath. Узнайте своего представителя по адресу проживания. Обратите внимание: Ossoff и Warnock — это сенаторы США, а не члены Палаты представителей.`
  },
  {
    id: "ID_030",
    number: 30,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What is the name of the Speaker of the House of Representatives now?`,
    correct: [`Mike Johnson`, `Johnson`, `James Michael Johnson`],
    wrong: [`Nancy Pelosi`, `Kevin McCarthy`, `JD Vance`, `Chuck Schumer`],
    hint: `Глава Палаты представителей на данный момент — Джонсон.`,
    comment: `Спикер Палаты представителей — лидер этой палаты. На текущий момент это Mike Johnson (полное имя James Michael Johnson). Это должность, которая может меняться, поэтому всегда проверяйте актуального спикера на день экзамена. Вице-президент (JD Vance) — это другая должность; он председательствует в Сенате, а не в Палате.`
  },
  {
    id: "ID_031",
    number: 31,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who does a U.S. senator represent?`,
    correct: [`Citizens of their state`, `People of their state`],
    wrong: [`Citizens of their district`, `Only people who voted for them`, `The president`, `Foreign countries`],
    hint: `Сенатор представляет весь свой штат.`,
    comment: `Сенатор представляет всех жителей своего штата (citizens/people of their state) — то есть штат целиком, а не отдельный округ. Этим он отличается от члена Палаты представителей, который представляет лишь свой избирательный округ внутри штата.`
  },
  {
    id: "ID_032",
    number: 32,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who elects U.S. senators?`,
    correct: [`Citizens from their state`],
    wrong: [`The president`, `The state governor`, `The House of Representatives`, `The Supreme Court`],
    hint: `Сенаторов напрямую выбирают граждане их штата.`,
    comment: `Сенаторов выбирают граждане их штата путём прямого голосования (после 17-й поправки 1913 года). Раньше их назначали законодательные собрания штатов, но теперь — напрямую избиратели. Президент или губернатор сенаторов не выбирают.`
  },
  {
    id: "ID_033",
    number: 33,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who does a member of the House of Representatives represent?`,
    correct: [`Citizens in their (congressional) district`, `Citizens in their district`, `People from their (congressional) district`, `People in their district`],
    wrong: [`All citizens of the state`, `The whole country`, `The president`, `Only their political party`],
    hint: `Член Палаты представляет людей своего избирательного округа.`,
    comment: `Член Палаты представителей представляет жителей своего избирательного округа (congressional district) — части штата. В отличие от сенатора, который представляет весь штат, представитель отвечает только за свой округ. Поэтому крупные штаты делятся на много округов.`
  },
  {
    id: "ID_034",
    number: 34,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who elects members of the House of Representatives?`,
    correct: [`Citizens from their (congressional) district`],
    wrong: [`The president`, `The governor`, `The Senate`, `The Electoral College`],
    hint: `Их выбирают граждане соответствующего округа.`,
    comment: `Членов Палаты представителей выбирают граждане их избирательного округа прямым голосованием. Каждый округ выбирает своего представителя. Президент и губернатор в этом не участвуют.`
  },
  {
    id: "ID_035",
    number: 35,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Some states have more representatives than other states. Why?`,
    correct: [`(Because of) the state's population`, `(Because) they have more people`, `(Because) some states have more people`],
    wrong: [`Because they are bigger in area`, `Because they are older states`, `Because they pay more taxes`, `Because they have more senators`],
    hint: `Число представителей зависит от численности населения штата.`,
    comment: `У одних штатов больше представителей, потому что у них больше населения. Места в Палате распределяются пропорционально числу жителей штата, поэтому, например, у Калифорнии представителей намного больше, чем у малого штата. При этом сенаторов у всех штатов поровну — по 2.`
  },
  {
    id: "ID_036",
    number: 36,
    section: "American Government — B: System of Government",
    isStar: true,
    question: `The President of the United States is elected for how many years?`,
    correct: [`Four (4) years`],
    wrong: [`Two (2) years`, `Six (6) years`, `Eight (8) years`, `Life`],
    hint: `Срок президента — между сроком члена Палаты (2) и сенатора (6).`,
    comment: `Президент избирается на 4 года. По 22-й поправке один человек может занимать пост президента не более двух сроков, то есть максимум 8 лет.`
  },
  {
    id: "ID_037",
    number: 37,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `The President of the United States can serve only two terms. Why?`,
    correct: [`(Because of) the 22nd Amendment`, `To keep the president from becoming too powerful`],
    wrong: [`Because of the 1st Amendment`, `Because the president gets too old`, `Because Congress votes every 8 years`, `Because of the Great Compromise`],
    hint: `Это ограничение задано 22-й поправкой, чтобы власть президента не стала чрезмерной.`,
    comment: `Президент может занимать пост только два срока из-за 22-й поправки (22nd Amendment), принятой в 1951 году. Цель — не дать президенту стать слишком могущественным и удерживать власть слишком долго. До этой поправки формального ограничения не было (хотя традиция двух сроков существовала со времён Вашингтона).`
  },
  {
    id: "ID_038",
    number: 38,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What is the name of the President of the United States now?`,
    correct: [`Donald J. Trump`, `Donald Trump`, `Trump`],
    wrong: [`Joe Biden`, `JD Vance`, `Barack Obama`, `Mike Johnson`],
    hint: `Действующий президент на текущий момент.`,
    comment: `Действующий президент США на данный момент — Donald J. Trump. Это должность, которая меняется по итогам выборов, поэтому всегда проверяйте актуального президента на день экзамена. JD Vance — это вице-президент, а не президент.`
  },
  {
    id: "ID_039",
    number: 39,
    section: "American Government — B: System of Government",
    isStar: true,
    question: `What is the name of the Vice President of the United States now?`,
    correct: [`JD Vance`, `Vance`],
    wrong: [`Donald Trump`, `Kamala Harris`, `Mike Pence`, `Mike Johnson`],
    hint: `Действующий вице-президент на текущий момент.`,
    comment: `Действующий вице-президент США — JD Vance. Эта должность тоже меняется по итогам выборов, проверяйте актуальные данные на день экзамена. Вице-президент становится президентом, если действующий президент не может продолжать исполнять обязанности.`
  },
  {
    id: "ID_040",
    number: 40,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `If the president can no longer serve, who becomes president?`,
    correct: [`The Vice President (of the United States)`],
    wrong: [`The Speaker of the House`, `The Secretary of State`, `The Chief Justice`, `A new election is held immediately`],
    hint: `Первым в очереди преемственности стоит вице-президент.`,
    comment: `Если президент больше не может исполнять обязанности, президентом становится вице-президент. Он первый в линии преемственности. Только если и вице-президент не может, следующим идёт спикер Палаты представителей, и так далее по установленному порядку.`
  },
  {
    id: "ID_041",
    number: 41,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Name one power of the president.`,
    correct: [`Signs bills into law`, `Vetoes bills`, `Enforces laws`, `Commander in Chief (of the military)`, `Chief diplomat`, `Appoints federal judges`],
    wrong: [`Writes laws`, `Declares war`, `Interprets the Constitution`, `Sets the federal budget`],
    hint: `Президент подписывает или отклоняет законы, командует армией, назначает судей.`,
    comment: `Полномочия президента: подписывать законопроекты в законы, накладывать вето, обеспечивать исполнение законов, быть главнокомандующим, главным дипломатом и назначать федеральных судей. Достаточно назвать одно. Но писать законы и объявлять войну — это полномочия Конгресса, а не президента.`
  },
  {
    id: "ID_042",
    number: 42,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who is Commander in Chief of the U.S. military?`,
    correct: [`The President (of the United States)`],
    wrong: [`The Secretary of War (Defense)`, `A five-star general`, `The Vice President`, `The Speaker of the House`],
    hint: `Гражданский глава вооружённых сил — это президент.`,
    comment: `Главнокомандующий вооружёнными силами США — президент. В Конституции специально заложено, что армией руководит гражданское лицо (президент), а не военный, — это принцип гражданского контроля над армией.`
  },
  {
    id: "ID_043",
    number: 43,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who signs bills to become laws?`,
    correct: [`The President (of the United States)`],
    wrong: [`The Speaker of the House`, `The Chief Justice`, `The Vice President`, `Congress`],
    hint: `Законопроект становится законом после подписи президента.`,
    comment: `Законопроекты (bills) подписывает президент, после чего они становятся законами. Конгресс принимает законопроект, но именно подпись президента завершает процесс. Если президент откажется подписать (вето), Конгресс может преодолеть его 2/3 голосов.`
  },
  {
    id: "ID_044",
    number: 44,
    section: "American Government — B: System of Government",
    isStar: true,
    question: `Who vetoes bills?`,
    correct: [`The President (of the United States)`],
    wrong: [`The Supreme Court`, `The Senate`, `The Vice President`, `The Speaker of the House`],
    hint: `Право отклонить законопроект (вето) есть у президента.`,
    comment: `Вето на законопроекты накладывает президент — то есть отклоняет их, не давая стать законом. Это часть системы сдержек и противовесов: так исполнительная власть ограничивает законодательную. Конгресс, в свою очередь, может преодолеть вето большинством в 2/3 голосов.`
  },
  {
    id: "ID_045",
    number: 45,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who appoints federal judges?`,
    correct: [`The President (of the United States)`],
    wrong: [`Congress`, `The Supreme Court`, `The voters`, `The state governors`],
    hint: `Федеральных судей назначает президент (а Сенат утверждает).`,
    comment: `Федеральных судей назначает президент. При этом Сенат должен их утвердить — ещё один пример сдержек и противовесов. Народ федеральных судей не выбирает; они получают пожизненное назначение, чтобы быть независимыми от политики.`
  },
  {
    id: "ID_046",
    number: 46,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `The executive branch has many parts. Name one.`,
    correct: [`President (of the United States)`, `Cabinet`, `Federal departments and agencies`],
    wrong: [`Congress`, `The Supreme Court`, `The House of Representatives`, `State legislatures`],
    hint: `Президент, Кабинет, федеральные ведомства — части исполнительной власти.`,
    comment: `Части исполнительной ветви: президент, Кабинет (Cabinet — советники президента) и федеральные департаменты и агентства. Достаточно назвать одно. Конгресс и Верховный суд — это совсем другие ветви (законодательная и судебная).`
  },
  {
    id: "ID_047",
    number: 47,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What does the President's Cabinet do?`,
    correct: [`Advises the President (of the United States)`],
    wrong: [`Writes the laws`, `Decides court cases`, `Elects the president`, `Commands the military`],
    hint: `Кабинет — это советники президента.`,
    comment: `Кабинет (Cabinet) советует президента. Он состоит из глав федеральных департаментов (секретарей) и других ключевых чиновников, которые помогают президенту принимать решения в своих областях. Кабинет не пишет законы и не судит — он именно консультирует.`
  },
  {
    id: "ID_048",
    number: 48,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What are two Cabinet-level positions?`,
    correct: {
      multiple: true,
      count: 2,
      options: [
        `Attorney General`, `Secretary of Agriculture`, `Secretary of Commerce`, `Secretary of Education`,
        `Secretary of Energy`, `Secretary of Health and Human Services`, `Secretary of Homeland Security`,
        `Secretary of Housing and Urban Development`, `Secretary of the Interior`, `Secretary of Labor`,
        `Secretary of State`, `Secretary of Transportation`, `Secretary of the Treasury`,
        `Secretary of Veterans Affairs`, `Secretary of War (Defense)`, `Vice-President`,
        `Administrator of the Environmental Protection Agency`, `Administrator of the Small Business Administration`,
        `Director of the Central Intelligence Agency`, `Director of the Office of Management and Budget`,
        `Director of National Intelligence`, `United States Trade Representative`
      ]
    },
    wrong: [`Speaker of the House`, `Chief Justice`, `Senate Majority Leader`, `Governor of a state`, `Mayor`],
    hint: `Нужно назвать ДВЕ должности уровня Кабинета, например Secretary of State и Attorney General.`,
    comment: `Здесь нужно назвать ДВЕ должности уровня Кабинета. Подходят, например: Генеральный прокурор (Attorney General), госсекретарь (Secretary of State), министр финансов (Secretary of the Treasury), министр обороны (Secretary of War / Defense) и многие другие секретари и директора из официального списка. Достаточно любых двух. Спикер Палаты и главный судья НЕ входят в Кабинет — это другие ветви власти.`
  },
  {
    id: "ID_049",
    number: 49,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Why is the Electoral College important?`,
    correct: [`It decides who is elected president.`, `It provides a compromise between the popular election of the president and congressional selection.`],
    wrong: [`It writes the laws of the country.`, `It chooses the Supreme Court justices.`, `It counts the population every 10 years.`, `It collects federal taxes.`],
    hint: `Коллегия выборщиков решает, кто становится президентом.`,
    comment: `Коллегия выборщиков (Electoral College) важна, потому что именно она решает, кто избран президентом, и представляет собой компромисс между прямым голосованием народа и выбором президента Конгрессом. Граждане голосуют, но формально президента избирают выборщики от штатов. Достаточно назвать одну из этих причин.`
  },
  {
    id: "ID_050",
    number: 50,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What is one part of the judicial branch?`,
    correct: [`Supreme Court`, `Federal Courts`],
    wrong: [`Congress`, `The President`, `The Cabinet`, `State governors`],
    hint: `Верховный суд и федеральные суды — части судебной ветви.`,
    comment: `Части судебной ветви: Верховный суд (Supreme Court) и федеральные суды (Federal Courts). Достаточно назвать одну. Судебная ветвь толкует законы и решает споры. Конгресс и президент относятся к другим ветвям власти.`
  },
  {
    id: "ID_051",
    number: 51,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What does the judicial branch do?`,
    correct: [`Reviews laws`, `Explains laws`, `Resolves disputes (disagreements) about the law`, `Decides if a law goes against the (U.S.) Constitution`],
    wrong: [`Writes new laws`, `Vetoes laws`, `Commands the military`, `Collects taxes`],
    hint: `Судебная ветвь толкует законы и решает споры.`,
    comment: `Судебная ветвь проверяет и толкует законы, разрешает споры о праве и решает, не противоречит ли закон Конституции (право судебного контроля). Достаточно назвать одно из этих действий. Писать законы (Конгресс) и накладывать вето (президент) суд не может.`
  },
  {
    id: "ID_052",
    number: 52,
    section: "American Government — B: System of Government",
    isStar: true,
    question: `What is the highest court in the United States?`,
    correct: [`Supreme Court`],
    wrong: [`The Court of Appeals`, `The District Court`, `The Federal Court`, `The State Supreme Court`],
    hint: `Самый высокий суд страны.`,
    comment: `Высший суд в США — Верховный суд (Supreme Court). Его решения окончательны и обязательны для всех нижестоящих судов. Апелляционные и окружные суды стоят ниже него.`
  },
  {
    id: "ID_053",
    number: 53,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `How many seats are on the Supreme Court?`,
    correct: [`Nine (9)`],
    wrong: [`Seven (7)`, `Twelve (12)`, `Five (5)`, `Thirteen (13)`],
    hint: `Нечётное число, чуть меньше десяти.`,
    comment: `В Верховном суде 9 мест: один главный судья (Chief Justice) и восемь ассоциированных судей. Это число установлено законом, а не самой Конституцией. Нечётное число помогает избегать ничьих при голосовании.`
  },
  {
    id: "ID_054",
    number: 54,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `How many Supreme Court justices are usually needed to decide a case?`,
    correct: [`Five (5)`],
    wrong: [`Nine (9)`, `Three (3)`, `Seven (7)`, `Two (2)`],
    hint: `Нужно простое большинство из девяти.`,
    comment: `Чтобы решить дело, обычно нужно большинство — 5 из 9 судей. Простого большинства достаточно для вынесения решения. Поэтому состав суда сделали нечётным (9), чтобы большинство всегда формировалось.`
  },
  {
    id: "ID_055",
    number: 55,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `How long do Supreme Court justices serve?`,
    correct: [`(For) life`, `Lifetime appointment`, `(Until) retirement`],
    wrong: [`Four (4) years`, `Six (6) years`, `Ten (10) years`, `Until the next election`],
    hint: `Судьи Верховного суда назначаются пожизненно.`,
    comment: `Судьи Верховного суда служат пожизненно (или до выхода в отставку либо смерти). Их не переизбирают. Пожизненное назначение задумано, чтобы судьи были независимы от политики и не зависели от выборов.`
  },
  {
    id: "ID_056",
    number: 56,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Supreme Court justices serve for life. Why?`,
    correct: [`To be independent (of politics)`, `To limit outside (political) influence`],
    wrong: [`Because they cannot be replaced`, `To save money on elections`, `Because the Constitution forgot to set a term`, `Because they are very old when appointed`],
    hint: `Пожизненный срок защищает судей от политического давления.`,
    comment: `Судьи служат пожизненно, чтобы быть независимыми от политики и ограничить внешнее политическое давление. Поскольку им не нужно беспокоиться о переизбрании, они могут принимать решения по закону и Конституции, а не ради популярности.`
  },
  {
    id: "ID_057",
    number: 57,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Who is the Chief Justice of the United States now?`,
    correct: [`John Roberts`, `John G. Roberts, Jr.`, `Roberts`],
    wrong: [`Clarence Thomas`, `Brett Kavanaugh`, `Merrick Garland`, `John Marshall`],
    hint: `Главный судья Верховного суда на текущий момент — Робертс.`,
    comment: `Главный судья США (Chief Justice) на данный момент — John G. Roberts, Jr. Он возглавляет Верховный суд. Это должность пожизненная, но проверяйте актуальные данные на день экзамена.`
  },
  {
    id: "ID_058",
    number: 58,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Name one power that is only for the federal government.`,
    correct: [`Print paper money`, `Mint coins`, `Declare war`, `Create an army`, `Make treaties`, `Set foreign policy`],
    wrong: [`Issue driver's licenses`, `Provide local schooling`, `Approve zoning`, `Run fire departments`],
    hint: `Только федеральная власть печатает деньги, объявляет войну и заключает договоры.`,
    comment: `Полномочия только федерального правительства: печатать бумажные деньги, чеканить монеты, объявлять войну, создавать армию, заключать международные договоры и определять внешнюю политику. Достаточно назвать одно. Выдача водительских прав и местные школы — это уже полномочия штатов.`
  },
  {
    id: "ID_059",
    number: 59,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `Name one power that is only for the states.`,
    correct: [`Provide schooling and education`, `Provide protection (police)`, `Provide safety (fire departments)`, `Give a driver's license`, `Approve zoning and land use`],
    wrong: [`Print money`, `Declare war`, `Make treaties with other countries`, `Create an army`],
    hint: `Школы, полиция, водительские права — это полномочия штатов.`,
    comment: `Полномочия только штатов: образование и школы, полиция, пожарная охрана, выдача водительских прав, зонирование и землепользование. Достаточно назвать одно. А вот печатать деньги, объявлять войну и заключать международные договоры штаты не могут — это только у федеральной власти.`
  },
  {
    id: "ID_060",
    number: 60,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What is the purpose of the 10th Amendment?`,
    correct: [`(It states that the) powers not given to the federal government belong to the states or to the people.`],
    wrong: [`It guarantees freedom of speech.`, `It abolishes slavery.`, `It gives women the right to vote.`, `It sets the president's term limit.`],
    hint: `10-я поправка отдаёт штатам и народу всё, что прямо не дано федеральной власти.`,
    comment: `Цель 10-й поправки в том, что полномочия, не переданные федеральному правительству Конституцией, остаются за штатами или за народом. Это основа федерализма — баланса власти между центром и штатами. Свобода слова — это уже 1-я поправка, а отмена рабства — 13-я.`
  },
  {
    id: "ID_061",
    number: 61,
    section: "American Government — B: System of Government",
    isStar: true,
    question: `Who is the governor of your state now?`,
    correct: [`Brian Kemp`],
    wrong: [`Jon Ossoff`, `Raphael Warnock`, `Donald Trump`, `Mike Johnson`],
    hint: `Ответ зависит от штата. Для Джорджии — действующий губернатор.`,
    comment: `Ответ зависит от вашего штата. Для Джорджии (Georgia) действующий губернатор — Brian Kemp. Губернатор возглавляет исполнительную власть штата. Это выборная должность, проверяйте актуального губернатора своего штата. Если живёте на территории без губернатора (например, в округе Колумбия), ответ будет иным.`
  },
  {
    id: "ID_062",
    number: 62,
    section: "American Government — B: System of Government",
    isStar: false,
    question: `What is the capital of your state?`,
    correct: [`Atlanta`],
    wrong: [`Savannah`, `Augusta`, `Washington, D.C.`, `Columbus`],
    hint: `Ответ зависит от штата. Столица Джорджии.`,
    comment: `Ответ зависит от вашего штата. Столица Джорджии (Georgia) — Atlanta. Не путайте столицу штата со столицей страны (Washington, D.C.). Узнайте столицу именно своего штата.`
  },

  /* ===================================================================
     AMERICAN GOVERNMENT — C: Rights and Responsibilities (63–72)
     =================================================================== */

  {
    id: "ID_063",
    number: 63,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `There are four amendments to the U.S. Constitution about who can vote. Describe one of them.`,
    correct: [`Citizens eighteen (18) and older (can vote).`, `You don't have to pay (a poll tax) to vote.`, `Any citizen can vote. (Women and men can vote.)`, `A male citizen of any race (can vote).`],
    wrong: [`Only landowners can vote.`, `You must pass a test to vote.`, `Only people born in the U.S. can vote.`, `Only one person per family can vote.`],
    hint: `Поправки расширяли право голоса: по возрасту 18+, без налога, для женщин, для любой расы.`,
    comment: `Четыре поправки касаются того, кто может голосовать. Можно описать любую: граждане с 18 лет (26-я поправка); не нужно платить налог за голосование/poll tax (24-я поправка); голосовать может любой гражданин — и женщины, и мужчины (19-я поправка); гражданин-мужчина любой расы (15-я поправка). Достаточно описать одну. Все эти поправки РАСШИРЯЛИ право голоса, а не ограничивали его.`
  },
  {
    id: "ID_064",
    number: 64,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `Who can vote in federal elections, run for federal office, and serve on a jury in the United States?`,
    correct: [`Citizens`, `Citizens of the United States`, `U.S. citizens`],
    wrong: [`Permanent residents (green card holders)`, `Anyone living in the U.S.`, `People with a work visa`, `Tourists`],
    hint: `Эти права есть только у граждан США.`,
    comment: `Голосовать на федеральных выборах, баллотироваться на федеральные должности и быть присяжным могут только граждане США (U.S. citizens). Обладатели грин-карты (постоянные жители) и обладатели виз этих прав не имеют — это привилегии именно гражданства. Поэтому многие и проходят натурализацию.`
  },
  {
    id: "ID_065",
    number: 65,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `What are three rights of everyone living in the United States?`,
    correct: {
      multiple: true,
      count: 3,
      options: [`Freedom of expression`, `Freedom of speech`, `Freedom of assembly`, `Freedom to petition the government`, `Freedom of religion`, `The right to bear arms`]
    },
    wrong: [`The right to vote in federal elections`, `The right to run for president`, `The right to a free house`, `The right to serve on a jury`, `The right to a government job`],
    hint: `Нужно назвать ТРИ права: например свобода слова, религии и собраний.`,
    comment: `Здесь нужно назвать ТРИ права каждого, кто живёт в США (а не только граждан): свобода выражения, свобода слова, свобода собраний, право обращаться к правительству с петициями, свобода религии и право носить оружие. Достаточно любых трёх. А вот голосовать на федеральных выборах и баллотироваться в президенты могут только граждане — это не право «каждого».`
  },
  {
    id: "ID_066",
    number: 66,
    section: "American Government — C: Rights and Responsibilities",
    isStar: true,
    question: `What do we show loyalty to when we say the Pledge of Allegiance?`,
    correct: [`The United States`, `The flag`],
    wrong: [`The president`, `The army`, `The state`, `The Constitution only`],
    hint: `Клятва верности произносится флагу и стране.`,
    comment: `Произнося Клятву верности (Pledge of Allegiance), мы выражаем верность США и флагу. Клятва направлена к флагу и к стране, которую он символизирует, а не к конкретному человеку (например, президенту).`
  },
  {
    id: "ID_067",
    number: 67,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `Name two promises that new citizens make in the Oath of Allegiance.`,
    correct: {
      multiple: true,
      count: 2,
      options: [`Give up loyalty to other countries`, `Defend the (U.S.) Constitution`, `Obey the laws of the United States`, `Serve in the military (if needed)`, `Serve (help, do important work for) the nation (if needed)`, `Be loyal to the United States`]
    },
    wrong: [`Pay extra taxes for life`, `Learn three languages`, `Give up all property abroad`, `Vote in every election`, `Move to Washington, D.C.`],
    hint: `Нужно назвать ДВА обещания: например защищать Конституцию и соблюдать законы США.`,
    comment: `В Присяге верности (Oath of Allegiance) новые граждане дают несколько обещаний — нужно назвать ДВА: отказаться от верности другим странам, защищать Конституцию, соблюдать законы США, при необходимости служить в армии, при необходимости выполнять важную работу для страны и быть верным США. Достаточно любых двух.`
  },
  {
    id: "ID_068",
    number: 68,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `How can people become United States citizens?`,
    correct: [`Be born in the United States, under the conditions set by the 14th Amendment`, `Naturalize`, `Derive citizenship (under conditions set by Congress)`],
    wrong: [`By buying a passport`, `By living here for one year`, `By marrying any U.S. resident`, `By paying a special fee only`],
    hint: `Через рождение в США, натурализацию или производное гражданство.`,
    comment: `Стать гражданином США можно: родившись в США (на условиях 14-й поправки), пройдя натурализацию (naturalize) или получив производное гражданство (derive citizenship — на условиях, установленных Конгрессом, например через родителей). Достаточно назвать один способ. Гражданство нельзя просто купить.`
  },
  {
    id: "ID_069",
    number: 69,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `What are two examples of civic participation in the United States?`,
    correct: {
      multiple: true,
      count: 2,
      options: [`Vote`, `Run for office`, `Join a political party`, `Help with a campaign`, `Join a civic group`, `Join a community group`, `Give an elected official your opinion (on an issue)`, `Contact elected officials`, `Support or oppose an issue or policy`, `Write to a newspaper`]
    },
    wrong: [`Pay a bribe`, `Ignore the news`, `Avoid all elections`, `Leave the country`, `Refuse to follow laws`],
    hint: `Нужно назвать ДВА примера: например голосовать и связываться с выборными чиновниками.`,
    comment: `Здесь нужно назвать ДВА примера гражданского участия: голосовать, баллотироваться, вступить в партию, помогать в кампании, вступить в гражданскую или общественную группу, высказывать мнение выборному лицу, связываться с чиновниками, поддерживать или оспаривать политику, писать в газету. Достаточно любых двух. Это активные, законные формы участия в жизни общества.`
  },
  {
    id: "ID_070",
    number: 70,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `What is one way Americans can serve their country?`,
    correct: [`Vote`, `Pay taxes`, `Obey the law`, `Serve in the military`, `Run for office`, `Work for local, state, or federal government`],
    wrong: [`Avoid paying taxes`, `Break the law`, `Never vote`, `Ignore the government`],
    hint: `Голосовать, платить налоги, соблюдать законы, служить в армии.`,
    comment: `Способы служить своей стране: голосовать, платить налоги, соблюдать закон, служить в армии, баллотироваться, работать в местном, штатном или федеральном правительстве. Достаточно назвать один. Это формы вклада гражданина в жизнь страны.`
  },
  {
    id: "ID_071",
    number: 71,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `Why is it important to pay federal taxes?`,
    correct: [`Required by law`, `All people pay to fund the federal government`, `Required by the (U.S.) Constitution (16th Amendment)`, `Civic duty`],
    wrong: [`To buy gifts for the president`, `It is optional`, `Only the rich pay them`, `To fund foreign governments`],
    hint: `Налоги обязательны по закону и финансируют федеральное правительство.`,
    comment: `Платить федеральные налоги важно, потому что это требуется по закону и по Конституции (16-я поправка), все люди платят, чтобы финансировать федеральное правительство, и это гражданский долг. Достаточно назвать одну причину. Налоги идут на дороги, оборону, школы и другие общественные нужды — это не добровольно.`
  },
  {
    id: "ID_072",
    number: 72,
    section: "American Government — C: Rights and Responsibilities",
    isStar: false,
    question: `It is important for all men age 18 through 25 to register for the Selective Service. Name one reason why.`,
    correct: [`Required by law`, `Civic duty`, `Makes the draft fair, if needed`],
    wrong: [`To get a driver's license`, `To vote in elections`, `To receive a passport`, `It is only for citizens`],
    hint: `Регистрация в Selective Service обязательна по закону и делает призыв справедливым.`,
    comment: `Мужчины в возрасте 18–25 лет должны зарегистрироваться в Selective Service (системе воинского учёта), потому что это требуется по закону, это гражданский долг и это делает призыв справедливым, если он понадобится. Достаточно назвать одну причину. Регистрация не означает призыв — призыва сейчас нет, но учёт ведётся на всякий случай.`
  },

  /* ===================================================================
     AMERICAN HISTORY — A: Colonial Period and Independence (73–89)
     =================================================================== */

  {
    id: "ID_073",
    number: 73,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `The colonists came to America for many reasons. Name one.`,
    correct: [`Freedom`, `Political liberty`, `Religious freedom`, `Economic opportunity`, `Escape persecution`],
    wrong: [`To pay higher taxes`, `To join the British army`, `Because America was already a country`, `To build the Constitution`],
    hint: `Свобода, религиозная свобода, экономические возможности, бегство от преследований.`,
    comment: `Колонисты приезжали в Америку ради свободы, политической свободы, свободы вероисповедания, экономических возможностей или чтобы избежать преследований. Достаточно назвать одну причину. Многие бежали от религиозных гонений в Европе и искали лучшую жизнь.`
  },
  {
    id: "ID_074",
    number: 74,
    section: "American History — A: Colonial Period and Independence",
    isStar: true,
    question: `Who lived in America before the Europeans arrived?`,
    correct: [`American Indians`, `Native Americans`],
    wrong: [`The British`, `The Spanish`, `The Vikings only`, `No one lived there`],
    hint: `Коренные жители Америки, жившие там до прихода европейцев.`,
    comment: `До прихода европейцев в Америке жили коренные американцы — американские индейцы (American Indians / Native Americans). Они населяли континент тысячи лет до прибытия европейских колонистов, образуя множество разных племён и народов.`
  },
  {
    id: "ID_075",
    number: 75,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `What group of people was taken and sold as slaves?`,
    correct: [`Africans`, `People from Africa`],
    wrong: [`Europeans`, `American Indians only`, `The British`, `The Spanish`],
    hint: `Людей привозили и продавали в рабство из Африки.`,
    comment: `В рабство привозили и продавали людей из Африки (Africans). Их насильно вывозили через Атлантику и заставляли работать, особенно на плантациях Юга. Рабство было отменено только после Гражданской войны (13-я поправка).`
  },
  {
    id: "ID_076",
    number: 76,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `What war did the Americans fight to win independence from Britain?`,
    correct: [`American Revolution`, `The (American) Revolutionary War`, `War for (American) Independence`],
    wrong: [`The Civil War`, `World War I`, `The War of 1812`, `The Mexican-American War`],
    hint: `Война за независимость от Британии.`,
    comment: `Чтобы добиться независимости от Британии, американцы вели Войну за независимость — Американскую революцию (American Revolution / Revolutionary War). Не путайте с Гражданской войной (это война между Севером и Югом США) и Войной 1812 года.`
  },
  {
    id: "ID_077",
    number: 77,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `Name one reason why the Americans declared independence from Britain.`,
    correct: [`High taxes`, `Taxation without representation`, `British soldiers stayed in Americans' houses (boarding, quartering)`, `They did not have self-government`, `Boston Massacre`, `Boston Tea Party (Tea Act)`, `Stamp Act`, `Sugar Act`, `Townshend Acts`, `Intolerable (Coercive) Acts`],
    wrong: [`Britain gave them too much freedom`, `They wanted a king of their own`, `Britain refused to collect taxes`, `They wanted to join France`],
    hint: `Высокие налоги, налоги без представительства, отсутствие самоуправления.`,
    comment: `Причины объявления независимости: высокие налоги, налоги без представительства в парламенте (taxation without representation), британские солдаты, размещённые в домах американцев, отсутствие самоуправления, а также конкретные события вроде Бостонской бойни, Бостонского чаепития и законов (Stamp Act, Sugar Act, Townshend Acts, Intolerable Acts). Достаточно назвать одну причину.`
  },
  {
    id: "ID_078",
    number: 78,
    section: "American History — A: Colonial Period and Independence",
    isStar: true,
    question: `Who wrote the Declaration of Independence?`,
    correct: [`(Thomas) Jefferson`],
    wrong: [`George Washington`, `Benjamin Franklin`, `John Adams`, `James Madison`],
    hint: `Главный автор — будущий третий президент.`,
    comment: `Декларацию независимости написал Томас Джефферсон (Thomas Jefferson) — он был главным её автором. Позже он стал третьим президентом США. Хотя другие основатели (Франклин, Адамс) участвовали в правках, текст составил именно Джефферсон.`
  },
  {
    id: "ID_079",
    number: 79,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `When was the Declaration of Independence adopted?`,
    correct: [`July 4, 1776`],
    wrong: [`July 4, 1789`, `December 7, 1941`, `September 17, 1787`, `January 1, 1863`],
    hint: `Эта дата теперь празднуется как День независимости.`,
    comment: `Декларация независимости была принята 4 июля 1776 года. Эта дата отмечается как День независимости (Independence Day) — главный национальный праздник США. Не путайте с 1787 годом — тогда была написана Конституция.`
  },
  {
    id: "ID_080",
    number: 80,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `The American Revolution had many important events. Name one.`,
    correct: [`(Battle of) Bunker Hill`, `Declaration of Independence`, `Washington Crossing the Delaware (Battle of Trenton)`, `(Battle of) Saratoga`, `Valley Forge (Encampment)`, `(Battle of) Yorktown (British surrender at Yorktown)`],
    wrong: [`Battle of Gettysburg`, `Pearl Harbor`, `The Louisiana Purchase`, `The Stock Market Crash`],
    hint: `Битвы при Банкер-Хилле, Саратоге, Йорктауне; зимовка в Вэлли-Фордж.`,
    comment: `Важные события Американской революции: битва при Банкер-Хилле, принятие Декларации независимости, переход Вашингтона через Делавэр (битва при Трентоне), битва при Саратоге, зимовка в Вэлли-Фордж и битва при Йорктауне (капитуляция британцев). Достаточно назвать одно. Геттисберг и Пёрл-Харбор относятся к другим войнам.`
  },
  {
    id: "ID_081",
    number: 81,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `There were 13 original states. Name five.`,
    correct: {
      multiple: true,
      count: 5,
      options: [`New Hampshire`, `Massachusetts`, `Rhode Island`, `Connecticut`, `New York`, `New Jersey`, `Pennsylvania`, `Delaware`, `Maryland`, `Virginia`, `North Carolina`, `South Carolina`, `Georgia`]
    },
    wrong: [`California`, `Texas`, `Florida`, `Ohio`, `Illinois`, `Michigan`, `Louisiana`],
    hint: `Нужно назвать ПЯТЬ из 13 первых штатов: например Вирджиния, Нью-Йорк, Джорджия...`,
    comment: `Нужно назвать ПЯТЬ из тринадцати первых штатов. Это были (вдоль Восточного побережья): Нью-Гэмпшир, Массачусетс, Род-Айленд, Коннектикут, Нью-Йорк, Нью-Джерси, Пенсильвания, Делавэр, Мэриленд, Вирджиния, Северная Каролина, Южная Каролина и Джорджия. Достаточно любых пяти. Калифорния, Техас и Флорида присоединились намного позже и в число первых 13 не входили.`
  },
  {
    id: "ID_082",
    number: 82,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `What founding document was written in 1787?`,
    correct: [`(U.S.) Constitution`],
    wrong: [`The Declaration of Independence`, `The Bill of Rights`, `The Articles of Confederation`, `The Emancipation Proclamation`],
    hint: `Главный закон страны, написанный в 1787 году (не Декларация 1776 года).`,
    comment: `В 1787 году была написана Конституция США. Не путайте с Декларацией независимости (1776). Конституция была составлена на Конституционном конвенте в Филадельфии и заменила прежние Статьи Конфедерации.`
  },
  {
    id: "ID_083",
    number: 83,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.`,
    correct: [`(James) Madison`, `(Alexander) Hamilton`, `(John) Jay`, `Publius`],
    wrong: [`Thomas Jefferson`, `George Washington`, `Benjamin Franklin`, `Patrick Henry`],
    hint: `Авторы: Мэдисон, Гамильтон, Джей (под псевдонимом «Публий»).`,
    comment: `Авторами «Федералиста» (Federalist Papers) были Джеймс Мэдисон, Александр Гамильтон и Джон Джей; они писали под общим псевдонимом «Публий» (Publius). Достаточно назвать одного. Эти статьи убеждали народ принять Конституцию. Джефферсон, кстати, среди авторов не был.`
  },
  {
    id: "ID_084",
    number: 84,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `Why were the Federalist Papers important?`,
    correct: [`They helped people understand the (U.S.) Constitution.`, `They supported passing the (U.S.) Constitution.`],
    wrong: [`They declared war on Britain.`, `They freed the slaves.`, `They created the Supreme Court directly.`, `They listed the original 13 states.`],
    hint: `Они помогали людям понять Конституцию и убеждали её принять.`,
    comment: `«Федералист» был важен, потому что эти статьи помогали людям понять Конституцию и поддерживали её принятие (ратификацию). Они объясняли, почему новая система власти нужна и как она будет работать, и убеждали штаты проголосовать за Конституцию.`
  },
  {
    id: "ID_085",
    number: 85,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `Benjamin Franklin is famous for many things. Name one.`,
    correct: [`Founded the first free public libraries`, `First Postmaster General of the United States`, `Helped write the Declaration of Independence`, `Inventor`, `U.S. diplomat`],
    wrong: [`First president of the United States`, `Wrote the Declaration of Independence alone`, `Led the army in the Civil War`, `Was the Chief Justice`],
    hint: `Изобретатель, дипломат, первый генеральный почтмейстер, основатель публичных библиотек.`,
    comment: `Бенджамин Франклин известен многим: основал первые бесплатные публичные библиотеки, был первым генеральным почтмейстером США, помогал писать Декларацию независимости, был изобретателем и дипломатом. Достаточно назвать одно. Президентом он, однако, никогда не был.`
  },
  {
    id: "ID_086",
    number: 86,
    section: "American History — A: Colonial Period and Independence",
    isStar: true,
    question: `George Washington is famous for many things. Name one.`,
    correct: [`"Father of Our Country"`, `First president of the United States`, `General of the Continental Army`, `President of the Constitutional Convention`],
    wrong: [`Wrote the Declaration of Independence`, `Freed the slaves`, `Invented the light bulb`, `Was the third president`],
    hint: `«Отец нации», первый президент, генерал Континентальной армии.`,
    comment: `Джордж Вашингтон известен как «Отец нации» (Father of Our Country), первый президент США, генерал Континентальной армии и председатель Конституционного конвента. Достаточно назвать одно. А вот Декларацию независимости писал Джефферсон, а не Вашингтон.`
  },
  {
    id: "ID_087",
    number: 87,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `Thomas Jefferson is famous for many things. Name one.`,
    correct: [`Writer of the Declaration of Independence`, `Third president of the United States`, `Doubled the size of the United States (Louisiana Purchase)`, `First Secretary of State`, `Founded the University of Virginia`, `Writer of the Virginia Statute on Religious Freedom`],
    wrong: [`First president of the United States`, `Wrote the U.S. Constitution`, `Led the Union in the Civil War`, `Was Commander during World War II`],
    hint: `Автор Декларации независимости, третий президент, Луизианская покупка.`,
    comment: `Томас Джефферсон известен как автор Декларации независимости, третий президент США, человек, удвоивший территорию страны (Луизианская покупка), первый госсекретарь и основатель Виргинского университета. Достаточно назвать одно. Первым президентом был Вашингтон, а не Джефферсон.`
  },
  {
    id: "ID_088",
    number: 88,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `James Madison is famous for many things. Name one.`,
    correct: [`"Father of the Constitution"`, `Fourth president of the United States`, `President during the War of 1812`, `One of the writers of the Federalist Papers`],
    wrong: [`First president of the United States`, `Wrote the Declaration of Independence`, `Was a Civil War general`, `Was the first Secretary of the Treasury`],
    hint: `«Отец Конституции», четвёртый президент, один из авторов «Федералиста».`,
    comment: `Джеймс Мэдисон известен как «Отец Конституции» (Father of the Constitution), четвёртый президент США, президент во время Войны 1812 года и один из авторов «Федералиста». Достаточно назвать одно. Первым министром финансов был Гамильтон, а не Мэдисон.`
  },
  {
    id: "ID_089",
    number: 89,
    section: "American History — A: Colonial Period and Independence",
    isStar: false,
    question: `Alexander Hamilton is famous for many things. Name one.`,
    correct: [`First Secretary of the Treasury`, `One of the writers of the Federalist Papers`, `Helped establish the First Bank of the United States`, `Aide to General George Washington`, `Member of the Continental Congress`],
    wrong: [`First president of the United States`, `Wrote the Declaration of Independence`, `Was the fourth president`, `Led the South in the Civil War`],
    hint: `Первый министр финансов, один из авторов «Федералиста», помощник Вашингтона.`,
    comment: `Александр Гамильтон известен как первый министр финансов США, один из авторов «Федералиста», человек, помогавший создать Первый банк США, адъютант генерала Вашингтона и член Континентального конгресса. Достаточно назвать одно. Президентом он не был.`
  },

  /* ===================================================================
     AMERICAN HISTORY — B: 1800s (90–99)
     =================================================================== */

  {
    id: "ID_090",
    number: 90,
    section: "American History — B: 1800s",
    isStar: false,
    question: `What territory did the United States buy from France in 1803?`,
    correct: [`Louisiana Territory`, `Louisiana`],
    wrong: [`Alaska`, `Florida`, `Texas`, `California`],
    hint: `Огромная территория, купленная у Франции в 1803 году (Луизианская покупка).`,
    comment: `В 1803 году США купили у Франции Луизианскую территорию (Louisiana Territory) — это знаменитая «Луизианская покупка», которая удвоила размер страны. Не путайте с Аляской: её купили у России в 1867 году.`
  },
  {
    id: "ID_091",
    number: 91,
    section: "American History — B: 1800s",
    isStar: false,
    question: `Name one war fought by the United States in the 1800s.`,
    correct: [`War of 1812`, `Mexican-American War`, `Civil War`, `Spanish-American War`],
    wrong: [`World War I`, `World War II`, `Vietnam War`, `Korean War`, `The Revolutionary War`],
    hint: `Войны 1800-х: Война 1812 года, Мексикано-американская, Гражданская, Испано-американская.`,
    comment: `Войны США в 1800-х годах (XIX век): Война 1812 года, Мексикано-американская война, Гражданская война и Испано-американская война. Достаточно назвать одну. Мировые войны и Вьетнамская война относятся к 1900-м годам, а Война за независимость — к 1700-м.`
  },
  {
    id: "ID_092",
    number: 92,
    section: "American History — B: 1800s",
    isStar: false,
    question: `Name the U.S. war between the North and the South.`,
    correct: [`The Civil War`],
    wrong: [`The Revolutionary War`, `The War of 1812`, `World War I`, `The Mexican-American War`],
    hint: `Война между Севером и Югом самих США.`,
    comment: `Война между Севером и Югом США — это Гражданская война (Civil War, 1861–1865). Она велась внутри страны, в основном из-за рабства и сохранения единства государства. Север (Союз) победил, и рабство было отменено.`
  },
  {
    id: "ID_093",
    number: 93,
    section: "American History — B: 1800s",
    isStar: false,
    question: `The Civil War had many important events. Name one.`,
    correct: [`(Battle of) Fort Sumter`, `Emancipation Proclamation`, `(Battle of) Vicksburg`, `(Battle of) Gettysburg`, `Sherman's March`, `(Surrender at) Appomattox`, `(Battle of) Antietam/Sharpsburg`, `Lincoln was assassinated.`],
    wrong: [`Pearl Harbor`, `Battle of Yorktown`, `D-Day`, `The Louisiana Purchase`],
    hint: `Геттисберг, Форт-Самтер, Прокламация об освобождении, капитуляция при Аппоматтоксе.`,
    comment: `Важные события Гражданской войны: битва при Форт-Самтере (начало войны), Прокламация об освобождении рабов, битвы при Виксберге, Геттисберге и Антиетаме, «Марш Шермана», капитуляция при Аппоматтоксе и убийство Линкольна. Достаточно назвать одно. Пёрл-Харбор и Высадка в Нормандии (D-Day) относятся ко Второй мировой войне.`
  },
  {
    id: "ID_094",
    number: 94,
    section: "American History — B: 1800s",
    isStar: true,
    question: `Abraham Lincoln is famous for many things. Name one.`,
    correct: [`Freed the slaves (Emancipation Proclamation)`, `Saved (or preserved) the Union`, `Led the United States during the Civil War`, `16th president of the United States`, `Delivered the Gettysburg Address`],
    wrong: [`First president of the United States`, `Wrote the Declaration of Independence`, `Was president during World War II`, `Made the Louisiana Purchase`],
    hint: `16-й президент, освободил рабов, сохранил Союз, произнёс Геттисбергскую речь.`,
    comment: `Авраам Линкольн известен тем, что освободил рабов (Прокламация об освобождении), сохранил Союз, руководил страной во время Гражданской войны, был 16-м президентом США и произнёс Геттисбергскую речь. Достаточно назвать одно. Первым президентом был Вашингтон, а не Линкольн.`
  },
  {
    id: "ID_095",
    number: 95,
    section: "American History — B: 1800s",
    isStar: false,
    question: `What did the Emancipation Proclamation do?`,
    correct: [`Freed the slaves`, `Freed slaves in the Confederacy`, `Freed slaves in the Confederate states`, `Freed slaves in most Southern states`],
    wrong: [`Gave women the right to vote`, `Ended World War I`, `Created the Bill of Rights`, `Started the Civil War`],
    hint: `Этот документ освободил рабов (в южных штатах Конфедерации).`,
    comment: `Прокламация об освобождении (Emancipation Proclamation), изданная Линкольном в 1863 году, освободила рабов — прежде всего в штатах Конфедерации (мятежного Юга). Полностью рабство по всей стране отменила позже 13-я поправка. Право голоса для женщин — это уже 19-я поправка, совсем другое событие.`
  },
  {
    id: "ID_096",
    number: 96,
    section: "American History — B: 1800s",
    isStar: false,
    question: `What U.S. war ended slavery?`,
    correct: [`The Civil War`],
    wrong: [`The Revolutionary War`, `World War I`, `The War of 1812`, `The Spanish-American War`],
    hint: `Война между Севером и Югом, после которой рабство было отменено.`,
    comment: `Рабство в США закончилось после Гражданской войны (Civil War). Победа Севера привела к отмене рабства, которая была закреплена 13-й поправкой к Конституции в 1865 году.`
  },
  {
    id: "ID_097",
    number: 97,
    section: "American History — B: 1800s",
    isStar: false,
    question: `What amendment says all persons born or naturalized in the United States, and subject to the jurisdiction thereof, are U.S. citizens?`,
    correct: [`14th Amendment`],
    wrong: [`13th Amendment`, `15th Amendment`, `19th Amendment`, `1st Amendment`],
    hint: `Поправка о гражданстве по рождению, принятая после Гражданской войны.`,
    comment: `Это 14-я поправка (14th Amendment): все, кто родился или натурализовался в США и подчинён их юрисдикции, являются гражданами США. Она была принята после Гражданской войны и закрепила гражданство, в том числе для бывших рабов. 13-я поправка отменила рабство, а 15-я дала право голоса независимо от расы.`
  },
  {
    id: "ID_098",
    number: 98,
    section: "American History — B: 1800s",
    isStar: false,
    question: `When did all men get the right to vote?`,
    correct: [`After the Civil War`, `During Reconstruction`, `(With the) 15th Amendment`, `1870`],
    wrong: [`After World War I`, `In 1776`, `With the 19th Amendment`, `In 1920`],
    hint: `Право голоса для мужчин любой расы появилось с 15-й поправкой (1870) после Гражданской войны.`,
    comment: `Все мужчины (любой расы) получили право голоса после Гражданской войны, в период Реконструкции, с принятием 15-й поправки в 1870 году. Достаточно назвать один из этих ответов. Право голоса для женщин появилось позже — в 1920 году (19-я поправка).`
  },
  {
    id: "ID_099",
    number: 99,
    section: "American History — B: 1800s",
    isStar: false,
    question: `Name one leader of the women's rights movement in the 1800s.`,
    correct: [`Susan B. Anthony`, `Elizabeth Cady Stanton`, `Sojourner Truth`, `Harriet Tubman`, `Lucretia Mott`, `Lucy Stone`],
    wrong: [`Martin Luther King, Jr.`, `Abraham Lincoln`, `Rosa Parks`, `Eleanor Roosevelt`],
    hint: `Сьюзен Б. Энтони, Элизабет Кэди Стэнтон, Соджорнер Трут, Гарриет Табмен.`,
    comment: `Лидеры движения за права женщин в 1800-х: Сьюзен Б. Энтони, Элизабет Кэди Стэнтон, Соджорнер Трут, Гарриет Табмен, Лукреция Мотт, Люси Стоун. Достаточно назвать одну. Они боролись за избирательное и другие права женщин в XIX веке. Роза Паркс жила позже и связана с движением за гражданские права 1950–60-х.`
  },

  /* ===================================================================
     AMERICAN HISTORY — C: Recent American History and Other Important
     Historical Information (100–118)
     =================================================================== */

  {
    id: "ID_100",
    number: 100,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Name one war fought by the United States in the 1900s.`,
    correct: [`World War I`, `World War II`, `Korean War`, `Vietnam War`, `(Persian) Gulf War`],
    wrong: [`The Civil War`, `The Revolutionary War`, `The War of 1812`, `The Mexican-American War`],
    hint: `Войны 1900-х: Первая и Вторая мировые, Корейская, Вьетнамская, война в Заливе.`,
    comment: `Войны США в 1900-х годах (XX век): Первая мировая, Вторая мировая, Корейская, Вьетнамская и война в Персидском заливе. Достаточно назвать одну. Гражданская война и Война 1812 года относятся к 1800-м, а Война за независимость — к 1700-м.`
  },
  {
    id: "ID_101",
    number: 101,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Why did the United States enter World War I?`,
    correct: [`Because Germany attacked U.S. (civilian) ships`, `To support the Allied Powers (England, France, Italy, and Russia)`, `To oppose the Central Powers (Germany, Austria-Hungary, the Ottoman Empire, and Bulgaria)`],
    wrong: [`Because Japan attacked Pearl Harbor`, `To stop the spread of communism`, `To free the slaves`, `To force Iraq out of Kuwait`],
    hint: `Германия атаковала американские корабли; США поддержали союзников.`,
    comment: `США вступили в Первую мировую войну, потому что Германия атаковала американские (гражданские) корабли, чтобы поддержать державы Антанты (Англию, Францию, Италию, Россию) и выступить против Центральных держав (Германия, Австро-Венгрия, Османская империя, Болгария). Достаточно назвать одну причину. Пёрл-Харбор — это повод вступления во Вторую мировую, а не в Первую.`
  },
  {
    id: "ID_102",
    number: 102,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `When did all women get the right to vote?`,
    correct: [`1920`, `After World War I`, `(With the) 19th Amendment`],
    wrong: [`1870`, `With the 15th Amendment`, `After the Civil War`, `1776`],
    hint: `Право голоса для женщин — 1920 год, 19-я поправка.`,
    comment: `Все женщины получили право голоса в 1920 году, после Первой мировой войны, с принятием 19-й поправки. Достаточно назвать один ответ. Не путайте с 15-й поправкой (1870), которая дала право голоса мужчинам любой расы.`
  },
  {
    id: "ID_103",
    number: 103,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `What was the Great Depression?`,
    correct: [`Longest economic recession in modern history`],
    wrong: [`A major war in Europe`, `A famous Supreme Court case`, `A civil rights protest`, `A presidential election`],
    hint: `Самый долгий экономический спад в современной истории.`,
    comment: `Великая депрессия (Great Depression) — это самый долгий экономический спад (рецессия) в современной истории. Она началась в 1929 году, привела к массовой безработице и бедности и продолжалась почти всё десятилетие 1930-х годов.`
  },
  {
    id: "ID_104",
    number: 104,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `When did the Great Depression start?`,
    correct: [`The Great Crash (1929)`, `Stock market crash of 1929`],
    wrong: [`1941`, `1776`, `1865`, `1920`],
    hint: `Началась с краха фондового рынка в 1929 году.`,
    comment: `Великая депрессия началась с краха фондового рынка в 1929 году (the Great Crash / Stock Market Crash of 1929). Обвал биржи запустил годы экономических трудностей по всей стране.`
  },
  {
    id: "ID_105",
    number: 105,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Who was president during the Great Depression and World War II?`,
    correct: [`(Franklin) Roosevelt`],
    wrong: [`Theodore Roosevelt`, `Dwight Eisenhower`, `Harry Truman`, `Woodrow Wilson`],
    hint: `Президент по фамилии Рузвельт — но Франклин, а не Теодор.`,
    comment: `Во время Великой депрессии и Второй мировой войны президентом был Франклин Рузвельт (Franklin D. Roosevelt, FDR). Он провёл программу «Новый курс» (New Deal) и руководил страной большую часть войны. Не путайте с Теодором Рузвельтом — это другой, более ранний президент.`
  },
  {
    id: "ID_106",
    number: 106,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Why did the United States enter World War II?`,
    correct: [`(Bombing of) Pearl Harbor`, `Japanese attacked Pearl Harbor`, `To support the Allied Powers (England, France, and Russia)`, `To oppose the Axis Powers (Germany, Italy, and Japan)`],
    wrong: [`Germany attacked U.S. ships`, `To stop the spread of communism`, `To force Iraq out of Kuwait`, `To free the slaves`],
    hint: `Япония атаковала Пёрл-Харбор; США выступили против стран «Оси».`,
    comment: `США вступили во Вторую мировую войну из-за нападения Японии на Пёрл-Харбор (1941), чтобы поддержать союзников (Англию, Францию, Россию) и выступить против держав «Оси» (Германия, Италия, Япония). Достаточно назвать одну причину. Атака на корабли Германией — это повод вступления в Первую мировую, а не во Вторую.`
  },
  {
    id: "ID_107",
    number: 107,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Dwight Eisenhower is famous for many things. Name one.`,
    correct: [`General during World War II`, `President at the end of (during) the Korean War`, `34th president of the United States`, `Signed the Federal-Aid Highway Act of 1956 (Created the Interstate System)`],
    wrong: [`First president of the United States`, `Led the Union in the Civil War`, `Wrote the Declaration of Independence`, `President during World War I`],
    hint: `Генерал Второй мировой, 34-й президент, создатель системы хайвеев.`,
    comment: `Дуайт Эйзенхауэр известен как генерал во время Второй мировой войны, президент в конце Корейской войны, 34-й президент США и человек, подписавший Закон о шоссе 1956 года (создание системы межштатных автомагистралей — Interstate System). Достаточно назвать одно.`
  },
  {
    id: "ID_108",
    number: 108,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Who was the United States' main rival during the Cold War?`,
    correct: [`Soviet Union`, `USSR`, `Russia`],
    wrong: [`Germany`, `Japan`, `China`, `Great Britain`],
    hint: `Главный соперник США в Холодной войне — СССР.`,
    comment: `Главным соперником США во время Холодной войны был Советский Союз (Soviet Union / USSR / Россия). Это было длительное противостояние двух сверхдержав без прямой большой войны между ними, но с гонкой вооружений и идеологической борьбой.`
  },
  {
    id: "ID_109",
    number: 109,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `During the Cold War, what was one main concern of the United States?`,
    correct: [`Communism`, `Nuclear war`],
    wrong: [`Slavery`, `The Great Depression`, `Independence from Britain`, `Religious freedom`],
    hint: `Главные опасения: распространение коммунизма и ядерная война.`,
    comment: `Во время Холодной войны США больше всего опасались распространения коммунизма и угрозы ядерной войны. Достаточно назвать одно. Эти страхи определяли внешнюю политику США в тот период (например, вступление в Корейскую и Вьетнамскую войны).`
  },
  {
    id: "ID_110",
    number: 110,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Why did the United States enter the Korean War?`,
    correct: [`To stop the spread of communism`],
    wrong: [`To free the slaves`, `Because of Pearl Harbor`, `To force Iraq out of Kuwait`, `Because Germany attacked U.S. ships`],
    hint: `Цель — остановить распространение коммунизма.`,
    comment: `США вступили в Корейскую войну, чтобы остановить распространение коммунизма. Это была часть общей политики Холодной войны — «сдерживания» коммунизма по всему миру. По той же причине США позже вступили во Вьетнамскую войну.`
  },
  {
    id: "ID_111",
    number: 111,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Why did the United States enter the Vietnam War?`,
    correct: [`To stop the spread of communism`],
    wrong: [`Because of Pearl Harbor`, `To free the slaves`, `To force Iraq out of Kuwait`, `Because Germany attacked U.S. ships`],
    hint: `Та же причина, что и в Корейской войне — остановить коммунизм.`,
    comment: `США вступили во Вьетнамскую войну по той же причине, что и в Корейскую, — чтобы остановить распространение коммунизма. Это снова было частью политики сдерживания во время Холодной войны.`
  },
  {
    id: "ID_112",
    number: 112,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `What did the civil rights movement do?`,
    correct: [`Fought to end racial discrimination`],
    wrong: [`Fought to start World War II`, `Gave women the right to vote in 1920`, `Ended the Cold War`, `Created the Bill of Rights`],
    hint: `Движение боролось за прекращение расовой дискриминации.`,
    comment: `Движение за гражданские права (civil rights movement) боролось за прекращение расовой дискриминации. Особенно активным оно было в 1950–60-х годах и добивалось равных прав для афроамериканцев и других групп. Право голоса для женщин (1920) — это отдельное, более раннее движение.`
  },
  {
    id: "ID_113",
    number: 113,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: true,
    question: `Martin Luther King, Jr. is famous for many things. Name one.`,
    correct: [`Fought for civil rights`, `Worked for equality for all Americans`, `Worked to ensure that people would "not be judged by the color of their skin, but by the content of their character"`],
    wrong: [`Was the first president of the United States`, `Wrote the Declaration of Independence`, `Was a general in World War II`, `Was a Supreme Court justice`],
    hint: `Лидер движения за гражданские права, боролся за равенство.`,
    comment: `Мартин Лютер Кинг-младший известен тем, что боролся за гражданские права, добивался равенства для всех американцев и мечтал, чтобы людей судили «не по цвету кожи, а по содержанию их характера». Достаточно назвать одно. Он был выдающимся лидером движения за гражданские права 1950–60-х годов.`
  },
  {
    id: "ID_114",
    number: 114,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Why did the United States enter the Persian Gulf War?`,
    correct: [`To force the Iraqi military from Kuwait`],
    wrong: [`To stop the spread of communism`, `Because of Pearl Harbor`, `Because Germany attacked U.S. ships`, `To end slavery`],
    hint: `Чтобы выбить иракскую армию из Кувейта.`,
    comment: `США вступили в войну в Персидском заливе, чтобы выбить иракскую армию из Кувейта. Ирак вторгся в Кувейт, и международная коалиция во главе с США освободила его. Это уже не была война про коммунизм — это другая, более поздняя причина (начало 1990-х).`
  },
  {
    id: "ID_115",
    number: 115,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: true,
    question: `What major event happened on September 11, 2001 in the United States?`,
    correct: [`Terrorists attacked the United States`, `Terrorists took over two planes and crashed them into the World Trade Center in New York City`, `Terrorists took over a plane and crashed into the Pentagon in Arlington, Virginia`, `Terrorists took over a plane originally aimed at Washington, D.C., and crashed in a field in Pennsylvania`],
    wrong: [`The United States entered World War II`, `The stock market crashed`, `The Civil War began`, `Pearl Harbor was attacked`],
    hint: `Террористическая атака 11 сентября 2001 года.`,
    comment: `11 сентября 2001 года террористы атаковали США. Они захватили самолёты и направили их во Всемирный торговый центр в Нью-Йорке и в Пентагон в Арлингтоне (штат Вирджиния); ещё один самолёт, направленный на Вашингтон, рухнул в поле в Пенсильвании. Достаточно назвать любую из этих формулировок (нужен ОДИН ответ). Не путайте с Пёрл-Харбором — это атака 1941 года.`
  },
  {
    id: "ID_116",
    number: 116,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Name one U.S. military conflict after the September 11, 2001 attacks.`,
    correct: [`(Global) War on Terror`, `War in Afghanistan`, `War in Iraq`],
    wrong: [`World War II`, `The Vietnam War`, `The Korean War`, `The Civil War`],
    hint: `Война с террором, война в Афганистане, война в Ираке.`,
    comment: `Военные конфликты США после атак 11 сентября 2001 года: «глобальная война с террором» (War on Terror), война в Афганистане и война в Ираке. Достаточно назвать один. Вьетнамская и Корейская войны были задолго до 2001 года.`
  },
  {
    id: "ID_117",
    number: 117,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Name one American Indian tribe in the United States.`,
    correct: [`Apache`, `Blackfeet`, `Cayuga`, `Cherokee`, `Cheyenne`, `Chippewa`, `Choctaw`, `Creek`, `Crow`, `Hopi`, `Huron`, `Inupiat`, `Lakota`, `Mohawk`, `Mohegan`, `Navajo`, `Oneida`, `Onondaga`, `Pueblo`, `Seminole`, `Seneca`, `Shawnee`, `Sioux`, `Teton`, `Tuscarora`],
    wrong: [`Aztec`, `Maya`, `Inca`, `Zulu`, `Maori`],
    hint: `Любое племя коренных американцев: Cherokee, Navajo, Sioux, Apache, Hopi...`,
    comment: `Можно назвать любое племя коренных американцев из официального списка: Apache, Cherokee, Cheyenne, Choctaw, Creek, Hopi, Navajo, Pueblo, Seminole, Sioux и многие другие. Достаточно назвать одно. Полный список племён есть на bia.gov. Ацтеки, майя и инки — это народы Центральной и Южной Америки, а не племена на территории США.`
  },
  {
    id: "ID_118",
    number: 118,
    section: "American History — C: Recent American History and Other Important Historical Information",
    isStar: false,
    question: `Name one example of an American innovation.`,
    correct: [`Light bulb`, `Automobile (cars, internal combustion engine)`, `Skyscrapers`, `Airplane`, `Assembly line`, `Landing on the moon`, `Integrated circuit (IC)`],
    wrong: [`Gunpowder`, `The printing press`, `Paper`, `The wheel`],
    hint: `Лампочка, самолёт, конвейер, высадка на Луну, микросхема.`,
    comment: `Примеры американских инноваций: лампа накаливания, автомобиль (двигатель внутреннего сгорания), небоскрёбы, самолёт, сборочный конвейер, высадка на Луну и интегральная микросхема. Достаточно назвать один. Порох, бумага и печатный станок были изобретены в других странах задолго до этого.`
  },

  /* ===================================================================
     SYMBOLS AND HOLIDAYS — A: Symbols (119–124)
     =================================================================== */

  {
    id: "ID_119",
    number: 119,
    section: "Symbols and Holidays — A: Symbols",
    isStar: false,
    question: `What is the capital of the United States?`,
    correct: [`Washington, D.C.`],
    wrong: [`New York City`, `Philadelphia`, `Los Angeles`, `Atlanta`],
    hint: `Столица страны (не путать со столицей штата).`,
    comment: `Столица США — Вашингтон, округ Колумбия (Washington, D.C.). Это не штат, а федеральный округ. Не путайте со столицей вашего штата (например, Атланта для Джорджии) или с Нью-Йорком — крупнейшим городом, но не столицей.`
  },
  {
    id: "ID_120",
    number: 120,
    section: "Symbols and Holidays — A: Symbols",
    isStar: false,
    question: `Where is the Statue of Liberty?`,
    correct: [`New York (Harbor)`, `Liberty Island`, `New Jersey`, `near New York City`, `on the Hudson (River)`],
    wrong: [`Washington, D.C.`, `Boston Harbor`, `San Francisco Bay`, `Philadelphia`],
    hint: `Стоит в гавани Нью-Йорка, на острове Либерти.`,
    comment: `Статуя Свободы (Statue of Liberty) находится в Нью-Йоркской гавани, на острове Либерти (Liberty Island). Также принимаются ответы: Нью-Джерси, рядом с Нью-Йорком, на реке Гудзон. Статую подарила Франция, и она стала символом свободы и приёма иммигрантов.`
  },
  {
    id: "ID_121",
    number: 121,
    section: "Symbols and Holidays — A: Symbols",
    isStar: true,
    question: `Why does the flag have 13 stripes?`,
    correct: [`(Because there were) 13 original colonies`, `(Because the stripes) represent the original colonies`],
    wrong: [`Because there are 13 branches of government`, `One stripe for each president`, `Because of 13 wars`, `One stripe for each amendment`],
    hint: `13 полос — по числу первых колоний.`,
    comment: `На флаге 13 полос, потому что у США было 13 первоначальных колоний; полосы символизируют эти колонии. Не путайте полосы со звёздами: звёзд 50 — по числу нынешних штатов, а полос 13 — по числу первых колоний.`
  },
  {
    id: "ID_122",
    number: 122,
    section: "Symbols and Holidays — A: Symbols",
    isStar: false,
    question: `Why does the flag have 50 stars?`,
    correct: [`(Because there is) one star for each state`, `(Because) each star represents a state`, `(Because there are) 50 states`],
    wrong: [`One star for each colony`, `One star for each president`, `Because of 50 amendments`, `One star for each war`],
    hint: `50 звёзд — по числу штатов.`,
    comment: `На флаге 50 звёзд, потому что в США 50 штатов: каждая звезда обозначает один штат. По мере вступления новых штатов число звёзд росло. Полосы же (их 13) символизируют первоначальные колонии.`
  },
  {
    id: "ID_123",
    number: 123,
    section: "Symbols and Holidays — A: Symbols",
    isStar: false,
    question: `What is the name of the national anthem?`,
    correct: [`The Star-Spangled Banner`],
    wrong: [`America the Beautiful`, `God Bless America`, `My Country, 'Tis of Thee`, `Yankee Doodle`],
    hint: `Государственный гимн — «Усыпанное звёздами знамя».`,
    comment: `Государственный гимн США — «The Star-Spangled Banner» («Знамя, усыпанное звёздами»). Слова написал Фрэнсис Скотт Ки во время Войны 1812 года. «America the Beautiful» — красивая патриотическая песня, но это не официальный гимн.`
  },
  {
    id: "ID_124",
    number: 124,
    section: "Symbols and Holidays — A: Symbols",
    isStar: false,
    question: `The Nation's first motto was "E Pluribus Unum." What does that mean?`,
    correct: [`Out of many, one`, `We all become one`],
    wrong: [`In God we trust`, `Land of the free`, `Liberty and justice for all`, `One nation under God`],
    hint: `Латинская фраза означает «Из многих — единое».`,
    comment: `Первый девиз страны «E Pluribus Unum» (латынь) означает «Из многих — единое» (out of many, one). Он отражает идею, что из многих штатов и народов образуется одна нация. Не путайте с более поздним девизом «In God We Trust».`
  },

  /* ===================================================================
     SYMBOLS AND HOLIDAYS — B: Holidays (125–128)
     =================================================================== */

  {
    id: "ID_125",
    number: 125,
    section: "Symbols and Holidays — B: Holidays",
    isStar: false,
    question: `What is Independence Day?`,
    correct: [`A holiday to celebrate U.S. independence (from Britain)`, `The country's birthday`],
    wrong: [`A holiday to honor soldiers who died`, `A holiday to honor veterans`, `A day to celebrate workers`, `A religious holiday`],
    hint: `Праздник независимости США, «день рождения» страны (4 июля).`,
    comment: `День независимости (Independence Day) — праздник в честь обретения США независимости от Британии; это своего рода «день рождения» страны. Отмечается 4 июля, в годовщину принятия Декларации независимости в 1776 году. Не путайте с Днём памяти (Memorial Day) или Днём ветеранов (Veterans Day).`
  },
  {
    id: "ID_126",
    number: 126,
    section: "Symbols and Holidays — B: Holidays",
    isStar: true,
    question: `Name three national U.S. holidays.`,
    correct: {
      multiple: true,
      count: 3,
      options: [`New Year's Day`, `Martin Luther King, Jr. Day`, `Presidents Day (Washington's Birthday)`, `Memorial Day`, `Juneteenth`, `Independence Day`, `Labor Day`, `Columbus Day`, `Veterans Day`, `Thanksgiving Day`, `Christmas Day`]
    },
    wrong: [`Halloween`, `Valentine's Day`, `St. Patrick's Day`, `Easter`, `Mother's Day`, `Black Friday`],
    hint: `Нужно назвать ТРИ: например New Year's Day, Independence Day, Thanksgiving.`,
    comment: `Нужно назвать ТРИ национальных праздника США. Подходят: Новый год, День Мартина Лютера Кинга, День президентов, День памяти, Джунтинс (Juneteenth), День независимости, День труда, День Колумба, День ветеранов, День благодарения и Рождество. Достаточно любых трёх. Хэллоуин и День святого Валентина — популярные дни, но НЕ официальные федеральные праздники.`
  },
  {
    id: "ID_127",
    number: 127,
    section: "Symbols and Holidays — B: Holidays",
    isStar: false,
    question: `What is Memorial Day?`,
    correct: [`A holiday to honor soldiers who died in military service`],
    wrong: [`A holiday to honor all living veterans`, `A holiday to celebrate independence`, `A day to celebrate workers`, `The country's birthday`],
    hint: `День памяти — чтит солдат, погибших на службе.`,
    comment: `День памяти (Memorial Day) — праздник в честь солдат, погибших на военной службе. Важно различать: Memorial Day чтит ПОГИБШИХ военных, а День ветеранов (Veterans Day) чтит ВСЕХ, кто служил, в том числе живых.`
  },
  {
    id: "ID_128",
    number: 128,
    section: "Symbols and Holidays — B: Holidays",
    isStar: false,
    question: `What is Veterans Day?`,
    correct: [`A holiday to honor people in the (U.S.) military`, `A holiday to honor people who have served (in the U.S. military)`],
    wrong: [`A holiday to honor only soldiers who died`, `A holiday to celebrate independence`, `A day to celebrate workers`, `The country's birthday`],
    hint: `День ветеранов — чтит всех, кто служил в армии.`,
    comment: `День ветеранов (Veterans Day) — праздник в честь всех, кто служил в вооружённых силах США, включая живых ветеранов. Не путайте с Днём памяти (Memorial Day), который посвящён именно ПОГИБШИМ на службе.`
  }

];

/* =====================================================================
   Экспорт под точным именем "2025_CIVICS_TEST_128_QUESTIONS_AND_ANSWERS".
   Имя начинается с цифры, поэтому доступ только через скобочную нотацию.
   ===================================================================== */
(function (data) {
  if (typeof window !== 'undefined') {
    window['2025_CIVICS_TEST_128_QUESTIONS_AND_ANSWERS'] = data;
  }
  if (typeof globalThis !== 'undefined') {
    globalThis['2025_CIVICS_TEST_128_QUESTIONS_AND_ANSWERS'] = data;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = data;                                   // CommonJS / Node
    module.exports['2025_CIVICS_TEST_128_QUESTIONS_AND_ANSWERS'] = data;
  }
})(CIVICS_TEST_2025_128_QUESTIONS_AND_ANSWERS);
