/**
 * CIVICS_TEST_READING
 * Набор для подготовки к тесту ЧТЕНИЯ (Reading Test) на натурализации в США.
 *
 * Источник лексики: USCIS Reading Vocabulary (rev. 07/14).
 * Предложения построены преимущественно из слов этого списка
 * (people / civics / places / holidays / question words / verbs / function / content),
 * но не ограничены им. Есть как простые, так и сложные (составные) предложения.
 *
 * Структура объекта:
 *   id  — уникальный идентификатор задания
 *   en  — задание (предложение для чтения вслух) на английском
 *   ru  — подсказка / перевод на русском
 *   ipa — транскрипция (General American IPA, без скобок; в UI можно обернуть в [ ])
 */

const CIVICS_TEST_READING = [
  // ── Простые вопросы (Who / What / When / Where / Why / How) ──────────────
  { id: "R001", en: "Who was the first President?",            ru: "Кто был первым президентом?",            ipa: "ˈhu wəz ðə ˈfɜrst ˈprɛzɪdənt" },
  { id: "R002", en: "Who is the Father of Our Country?",       ru: "Кто Отец нашей страны?",                 ipa: "ˈhu ɪz ðə ˈfɑðər əv ˈaʊr ˈkʌntri" },
  { id: "R003", en: "Who lives in the White House?",           ru: "Кто живёт в Белом доме?",                ipa: "ˈhu ˈlɪvz ɪn ðə ˈwaɪt ˌhaʊs" },
  { id: "R004", en: "Who can vote?",                           ru: "Кто может голосовать?",                  ipa: "ˈhu kən ˈvoʊt" },
  { id: "R005", en: "Who elects Congress?",                    ru: "Кто избирает Конгресс?",                 ipa: "ˈhu ɪˈlɛkts ˈkɑŋɡrəs" },
  { id: "R006", en: "What is the capital?",                    ru: "Что/какая столица?",                     ipa: "ˈwʌt ɪz ðə ˈkæpɪtəl" },
  { id: "R007", en: "What is the White House?",                ru: "Что такое Белый дом?",                   ipa: "ˈwʌt ɪz ðə ˈwaɪt ˌhaʊs" },
  { id: "R008", en: "What colors are in the American flag?",   ru: "Какие цвета на американском флаге?",      ipa: "ˈwʌt ˈkʌlərz ər ɪn ðə əˈmɛrɪkən ˈflæɡ" },
  { id: "R009", en: "What is the largest state?",              ru: "Какой самый большой штат?",              ipa: "ˈwʌt ɪz ðə ˈlɑrdʒəst ˈsteɪt" },
  { id: "R010", en: "When do we vote?",                        ru: "Когда мы голосуем?",                     ipa: "ˈwɛn du wi ˈvoʊt" },
  { id: "R011", en: "When is Flag Day?",                       ru: "Когда День флага?",                      ipa: "ˈwɛn ɪz ˈflæɡ ˌdeɪ" },
  { id: "R012", en: "When is Independence Day?",               ru: "Когда День независимости?",              ipa: "ˈwɛn ɪz ˌɪndɪˈpɛndəns ˌdeɪ" },
  { id: "R013", en: "Where is the White House?",               ru: "Где Белый дом?",                         ipa: "ˈwɛr ɪz ðə ˈwaɪt ˌhaʊs" },
  { id: "R014", en: "Where does the President live?",          ru: "Где живёт президент?",                   ipa: "ˈwɛr dʌz ðə ˈprɛzɪdənt ˈlɪv" },
  { id: "R015", en: "Where do Senators meet?",                 ru: "Где встречаются сенаторы?",              ipa: "ˈwɛr du ˈsɛnətərz ˈmit" },
  { id: "R016", en: "Why do we vote?",                         ru: "Почему мы голосуем?",                    ipa: "ˈwaɪ du wi ˈvoʊt" },
  { id: "R017", en: "Why do we have Flag Day?",                ru: "Почему у нас есть День флага?",           ipa: "ˈwaɪ du wi ˈhæv ˈflæɡ ˌdeɪ" },
  { id: "R018", en: "How many states do we have?",            ru: "Сколько у нас штатов?",                  ipa: "ˈhaʊ ˈmɛni ˈsteɪts du wi ˈhæv" },
  { id: "R019", en: "How many Senators do we have?",          ru: "Сколько у нас сенаторов?",               ipa: "ˈhaʊ ˈmɛni ˈsɛnətərz du wi ˈhæv" },
  { id: "R020", en: "Who is on the dollar bill?",              ru: "Кто на долларовой банкноте?",            ipa: "ˈhu ɪz ɑn ðə ˈdɑlər ˌbɪl" },

  // ── Простые утверждения ──────────────────────────────────────────────────
  { id: "R021", en: "George Washington was the first President.",        ru: "Джордж Вашингтон был первым президентом.",       ipa: "ˈdʒɔrdʒ ˈwɑʃɪŋtən wəz ðə ˈfɜrst ˈprɛzɪdənt" },
  { id: "R022", en: "George Washington is the Father of Our Country.",   ru: "Джордж Вашингтон — Отец нашей страны.",          ipa: "ˈdʒɔrdʒ ˈwɑʃɪŋtən ɪz ðə ˈfɑðər əv ˈaʊr ˈkʌntri" },
  { id: "R023", en: "Abraham Lincoln was President.",                    ru: "Авраам Линкольн был президентом.",               ipa: "ˈeɪbrəˌhæm ˈlɪŋkən wəz ˈprɛzɪdənt" },
  { id: "R024", en: "The President lives in the White House.",           ru: "Президент живёт в Белом доме.",                  ipa: "ðə ˈprɛzɪdənt ˈlɪvz ɪn ðə ˈwaɪt ˌhaʊs" },
  { id: "R025", en: "Citizens can vote.",                                ru: "Граждане могут голосовать.",                     ipa: "ˈsɪtɪzənz kən ˈvoʊt" },
  { id: "R026", en: "Citizens have the right to vote.",                  ru: "Граждане имеют право голосовать.",               ipa: "ˈsɪtɪzənz ˈhæv ðə ˈraɪt tə ˈvoʊt" },
  { id: "R027", en: "We have the right to vote.",                        ru: "У нас есть право голосовать.",                   ipa: "wi ˈhæv ðə ˈraɪt tə ˈvoʊt" },
  { id: "R028", en: "The American flag has many colors.",                ru: "На американском флаге много цветов.",            ipa: "ði əˈmɛrɪkən ˈflæɡ ˈhæz ˈmɛni ˈkʌlərz" },
  { id: "R029", en: "Congress meets in the capital.",                    ru: "Конгресс собирается в столице.",                 ipa: "ˈkɑŋɡrəs ˈmits ɪn ðə ˈkæpɪtəl" },
  { id: "R030", en: "The United States has many states.",                ru: "В Соединённых Штатах много штатов.",             ipa: "ðə juˈnaɪtɪd ˈsteɪts ˈhæz ˈmɛni ˈsteɪts" },
  { id: "R031", en: "America is a country.",                             ru: "Америка — это страна.",                          ipa: "əˈmɛrɪkə ɪz ə ˈkʌntri" },
  { id: "R032", en: "We vote for the President.",                        ru: "Мы голосуем за президента.",                     ipa: "wi ˈvoʊt fər ðə ˈprɛzɪdənt" },
  { id: "R033", en: "Senators meet in Congress.",                        ru: "Сенаторы собираются в Конгрессе.",               ipa: "ˈsɛnətərz ˈmit ɪn ˈkɑŋɡrəs" },
  { id: "R034", en: "The President lives here.",                         ru: "Президент живёт здесь.",                         ipa: "ðə ˈprɛzɪdənt ˈlɪvz ˈhɪr" },
  { id: "R035", en: "Most citizens can vote.",                           ru: "Большинство граждан могут голосовать.",          ipa: "ˈmoʊst ˈsɪtɪzənz kən ˈvoʊt" },
  { id: "R036", en: "George Washington is on the dollar bill.",          ru: "Джордж Вашингтон на долларовой банкноте.",       ipa: "ˈdʒɔrdʒ ˈwɑʃɪŋtən ɪz ɑn ðə ˈdɑlər ˌbɪl" },
  { id: "R037", en: "We have a President.",                              ru: "У нас есть президент.",                          ipa: "wi ˈhæv ə ˈprɛzɪdənt" },
  { id: "R038", en: "The capital is here.",                              ru: "Столица здесь.",                                 ipa: "ðə ˈkæpɪtəl ɪz ˈhɪr" },
  { id: "R039", en: "We have the Bill of Rights.",                       ru: "У нас есть Билль о правах.",                     ipa: "wi ˈhæv ðə ˈbɪl əv ˈraɪts" },
  { id: "R040", en: "People come to America.",                           ru: "Люди приезжают в Америку.",                      ipa: "ˈpipəl ˈkʌm tə əˈmɛrɪkə" },

  // ── Праздники ────────────────────────────────────────────────────────────
  { id: "R041", en: "We have many holidays.",                  ru: "У нас много праздников.",                ipa: "wi ˈhæv ˈmɛni ˈhɑlɪˌdeɪz" },
  { id: "R042", en: "Labor Day is in the United States.",      ru: "День труда — в Соединённых Штатах.",     ipa: "ˈleɪbər ˌdeɪ ɪz ɪn ðə juˈnaɪtɪd ˈsteɪts" },
  { id: "R043", en: "When is Presidents' Day?",                ru: "Когда День президентов?",                ipa: "ˈwɛn ɪz ˈprɛzɪdənts ˌdeɪ" },
  { id: "R044", en: "When is Memorial Day?",                   ru: "Когда День памяти?",                     ipa: "ˈwɛn ɪz məˈmɔriəl ˌdeɪ" },
  { id: "R045", en: "When is Columbus Day?",                   ru: "Когда День Колумба?",                    ipa: "ˈwɛn ɪz kəˈlʌmbəs ˌdeɪ" },
  { id: "R046", en: "When is Thanksgiving?",                   ru: "Когда День благодарения?",               ipa: "ˈwɛn ɪz ˈθæŋksˌɡɪvɪŋ" },
  { id: "R047", en: "When is Labor Day?",                      ru: "Когда День труда?",                      ipa: "ˈwɛn ɪz ˈleɪbər ˌdeɪ" },

  // ── Лексика "content": north / south / second / one ──────────────────────
  { id: "R048", en: "The United States has states in the north and the south.", ru: "В США есть штаты на севере и на юге.", ipa: "ðə juˈnaɪtɪd ˈsteɪts ˈhæz ˈsteɪts ɪn ðə ˈnɔrθ ənd ðə ˈsaʊθ" },
  { id: "R049", en: "Who was the second President?",           ru: "Кто был вторым президентом?",            ipa: "ˈhu wəz ðə ˈsɛkənd ˈprɛzɪdənt" },
  { id: "R050", en: "The United States is one country.",       ru: "Соединённые Штаты — одна страна.",       ipa: "ðə juˈnaɪtɪd ˈsteɪts ɪz ˈwʌn ˈkʌntri" },

  // ── Глаголы name / do / does / want / pay / be ───────────────────────────
  { id: "R051", en: "Name one right of citizens.",             ru: "Назовите одно право граждан.",           ipa: "ˈneɪm ˈwʌn ˈraɪt əv ˈsɪtɪzənz" },
  { id: "R052", en: "Name the first President.",               ru: "Назовите первого президента.",           ipa: "ˈneɪm ðə ˈfɜrst ˈprɛzɪdənt" },
  { id: "R053", en: "What do Senators do?",                    ru: "Что делают сенаторы?",                   ipa: "ˈwʌt du ˈsɛnətərz ˈdu" },
  { id: "R054", en: "What does Congress do?",                  ru: "Что делает Конгресс?",                   ipa: "ˈwʌt dʌz ˈkɑŋɡrəs ˈdu" },
  { id: "R055", en: "We want to be citizens.",                 ru: "Мы хотим быть гражданами.",              ipa: "wi ˈwɑnt tə bi ˈsɪtɪzənz" },
  { id: "R056", en: "We pay taxes to the government.",         ru: "Мы платим налоги правительству.",        ipa: "wi ˈpeɪ ˈtæksɪz tə ðə ˈɡʌvərmənt" },

  // ── Сложные / составные предложения ──────────────────────────────────────
  { id: "R057", en: "George Washington was the first President, and he is the Father of Our Country.", ru: "Джордж Вашингтон был первым президентом, и он — Отец нашей страны.", ipa: "ˈdʒɔrdʒ ˈwɑʃɪŋtən wəz ðə ˈfɜrst ˈprɛzɪdənt ənd hi ɪz ðə ˈfɑðər əv ˈaʊr ˈkʌntri" },
  { id: "R058", en: "Citizens can vote because they have the right to vote.",                          ru: "Граждане могут голосовать, потому что у них есть право голосовать.",  ipa: "ˈsɪtɪzənz kən ˈvoʊt bɪˈkɔz ðeɪ ˈhæv ðə ˈraɪt tə ˈvoʊt" },
  { id: "R059", en: "The President lives in the White House, which is in the capital.",                ru: "Президент живёт в Белом доме, который находится в столице.",          ipa: "ðə ˈprɛzɪdənt ˈlɪvz ɪn ðə ˈwaɪt ˌhaʊs wɪtʃ ɪz ɪn ðə ˈkæpɪtəl" },
  { id: "R060", en: "People come to America because they want to be citizens.",                        ru: "Люди приезжают в Америку, потому что хотят стать гражданами.",        ipa: "ˈpipəl ˈkʌm tə əˈmɛrɪkə bɪˈkɔz ðeɪ ˈwɑnt tə bi ˈsɪtɪzənz" },
  { id: "R061", en: "When we vote, we vote for the President.",                                        ru: "Когда мы голосуем, мы голосуем за президента.",                      ipa: "ˈwɛn wi ˈvoʊt wi ˈvoʊt fər ðə ˈprɛzɪdənt" },
  { id: "R062", en: "Congress has Senators, and they meet in the capital.",                            ru: "В Конгрессе есть сенаторы, и они собираются в столице.",              ipa: "ˈkɑŋɡrəs ˈhæz ˈsɛnətərz ənd ðeɪ ˈmit ɪn ðə ˈkæpɪtəl" },
  { id: "R063", en: "Abraham Lincoln was President, and he lived in the White House.",                 ru: "Авраам Линкольн был президентом, и он жил в Белом доме.",             ipa: "ˈeɪbrəˌhæm ˈlɪŋkən wəz ˈprɛzɪdənt ənd hi ˈlɪvd ɪn ðə ˈwaɪt ˌhaʊs" },
  { id: "R064", en: "Most people in the United States can vote when they are citizens.",               ru: "Большинство людей в США могут голосовать, когда они граждане.",       ipa: "ˈmoʊst ˈpipəl ɪn ðə juˈnaɪtɪd ˈsteɪts kən ˈvoʊt ˈwɛn ðeɪ ər ˈsɪtɪzənz" },
  { id: "R065", en: "The government of the United States has a President, a Congress, and many states.", ru: "Правительство США имеет президента, Конгресс и много штатов.",      ipa: "ðə ˈɡʌvərmənt əv ðə juˈnaɪtɪd ˈsteɪts ˈhæz ə ˈprɛzɪdənt ə ˈkɑŋɡrəs ənd ˈmɛni ˈsteɪts" },
  { id: "R066", en: "The American flag has many colors, and we have it for our country.",              ru: "На американском флаге много цветов, и он есть у нас для нашей страны.", ipa: "ði əˈmɛrɪkən ˈflæɡ ˈhæz ˈmɛni ˈkʌlərz ənd wi ˈhæv ɪt fər ˈaʊr ˈkʌntri" },
  { id: "R067", en: "The capital is a city.",                  ru: "Столица — это город.",                   ipa: "ðə ˈkæpɪtəl ɪz ə ˈsɪti" },
  { id: "R068", en: "The U.S. is a country in the north.",     ru: "США — страна на севере.",                ipa: "ðə ˌju ˈɛs ɪz ə ˈkʌntri ɪn ðə ˈnɔrθ" },
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = CIVICS_TEST_READING;
}
