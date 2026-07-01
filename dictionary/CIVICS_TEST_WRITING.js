/**
 * CIVICS_TEST_WRITING.js
 * -----------------------------------------------------------------------------
 * Набор предложений для подготовки к ПИСЬМЕННОЙ части
 * натурализационного теста USCIS (Writing Test, rev. 07/14).
 *
 * На реальном тесте офицер диктует предложение, кандидат записывает его.
 * Здесь собраны тренировочные предложения по теме истории и устройства США
 * с упором на официальный словарь writing_vocab.txt
 * (но не ограничиваясь им — есть и более сложные конструкции).
 *
 * Структура каждого элемента:
 *   id            — числовой идентификатор
 *   sentence      — задание на английском (предложение для записи)
 *   hint          — подсказка / перевод на русском
 *   transcription — практическая транскрипция кириллицей (приблизительная),
 *                   ударение отмечено знаком ́ над гласной
 *
 * Уровень: simple — простые официальные предложения,
 *          complex — сложносочинённые / распространённые.
 * -----------------------------------------------------------------------------
 */

const CIVICS_TEST_WRITING = [
  // --- ГРАЖДАНЕ, ПРАВА, НАЛОГИ (simple) ---
  {
    id: 1,
    sentence: "Citizens can vote.",
    hint: "Граждане могут голосовать.",
    transcription: "Си́тизэнз кэн во́ут."
  },
  {
    id: 2,
    sentence: "Citizens have the right to vote.",
    hint: "Граждане имеют право голосовать.",
    transcription: "Си́тизэнз хэв зэ ра́йт ту во́ут."
  },
  {
    id: 3,
    sentence: "Citizens vote for the President.",
    hint: "Граждане голосуют за президента.",
    transcription: "Си́тизэнз во́ут фор зэ прэ́зидэнт."
  },
  {
    id: 4,
    sentence: "We pay taxes.",
    hint: "Мы платим налоги.",
    transcription: "Ви пэй тэ́ксиз."
  },
  {
    id: 5,
    sentence: "People pay taxes.",
    hint: "Люди платят налоги.",
    transcription: "Пи́пл пэй тэ́ксиз."
  },
  {
    id: 6,
    sentence: "We have freedom of speech.",
    hint: "У нас есть свобода слова.",
    transcription: "Ви хэв фри́дэм ов спич."
  },
  {
    id: 7,
    sentence: "People have freedom of speech.",
    hint: "У людей есть свобода слова.",
    transcription: "Пи́пл хэв фри́дэм ов спич."
  },
  {
    id: 8,
    sentence: "We want freedom.",
    hint: "Мы хотим свободы.",
    transcription: "Ви во́нт фри́дэм."
  },
  {
    id: 9,
    sentence: "People come to the United States to be free.",
    hint: "Люди приезжают в Соединённые Штаты, чтобы быть свободными.",
    transcription: "Пи́пл кам ту зэ Юна́йтэд Стэйтс ту би фри."
  },

  // --- ПРЕЗИДЕНТ И БЕЛЫЙ ДОМ (simple) ---
  {
    id: 10,
    sentence: "The President lives in the White House.",
    hint: "Президент живёт в Белом доме.",
    transcription: "Зэ прэ́зидэнт ливз ин зэ ва́йт ха́ус."
  },
  {
    id: 11,
    sentence: "The White House is in Washington, D.C.",
    hint: "Белый дом находится в Вашингтоне (округ Колумбия).",
    transcription: "Зэ ва́йт ха́ус из ин Во́шингтон, Ди-Си́."
  },
  {
    id: 12,
    sentence: "We elect a President in November.",
    hint: "Мы избираем президента в ноябре.",
    transcription: "Ви ила́кт э прэ́зидэнт ин новэ́мбэр."
  },
  {
    id: 13,
    sentence: "The United States has one President.",
    hint: "У Соединённых Штатов один президент.",
    transcription: "Зэ Юна́йтэд Стэйтс хэз ван прэ́зидэнт."
  },

  // --- ИСТОРИЯ И ИЗВЕСТНЫЕ ЛЮДИ (simple) ---
  {
    id: 14,
    sentence: "Washington is the Father of Our Country.",
    hint: "Вашингтон — отец нашей страны.",
    transcription: "Во́шингтон из зэ фа́зэр ов а́уэр ка́нтри."
  },
  {
    id: 15,
    sentence: "Washington was the first President.",
    hint: "Вашингтон был первым президентом.",
    transcription: "Во́шингтон воз зэ фёрст прэ́зидэнт."
  },
  {
    id: 16,
    sentence: "Washington is on the one dollar bill.",
    hint: "Вашингтон изображён на однодолларовой банкноте.",
    transcription: "Во́шингтон из он зэ ван до́лар бил."
  },
  {
    id: 17,
    sentence: "Adams was the second President.",
    hint: "Адамс был вторым президентом.",
    transcription: "Э́дэмз воз зэ сэ́кэнд прэ́зидэнт."
  },
  {
    id: 18,
    sentence: "Lincoln was President during the Civil War.",
    hint: "Линкольн был президентом во время Гражданской войны.",
    transcription: "Ли́нкэн воз прэ́зидэнт дью́ринг зэ си́вил во́р."
  },
  {
    id: 19,
    sentence: "American Indians lived here first.",
    hint: "Американские индейцы жили здесь первыми.",
    transcription: "Эмэ́рикэн И́ндиэнз ливд хир фёрст."
  },

  // --- ФЛАГ (simple) ---
  {
    id: 20,
    sentence: "The American flag is red, white, and blue.",
    hint: "Американский флаг — красный, белый и синий.",
    transcription: "Зэ эмэ́рикэн флэг из рэд, ва́йт, энд блу."
  },
  {
    id: 21,
    sentence: "The flag has fifty stars.",
    hint: "На флаге пятьдесят звёзд.",
    transcription: "Зэ флэг хэз фи́фти старз."
  },
  {
    id: 22,
    sentence: "We have one flag.",
    hint: "У нас один флаг.",
    transcription: "Ви хэв ван флэг."
  },

  // --- КОНГРЕСС, СЕНАТОРЫ, СТОЛИЦА (simple) ---
  {
    id: 23,
    sentence: "Congress meets in Washington, D.C.",
    hint: "Конгресс заседает в Вашингтоне.",
    transcription: "Ко́нгрэс митс ин Во́шингтон, Ди-Си́."
  },
  {
    id: 24,
    sentence: "Senators meet in Congress.",
    hint: "Сенаторы заседают в Конгрессе.",
    transcription: "Сэ́нэторз мит ин Ко́нгрэс."
  },
  {
    id: 25,
    sentence: "The Senate has one hundred Senators.",
    hint: "В Сенате сто сенаторов.",
    transcription: "Зэ Сэ́нэт хэз ван ха́ндрэд сэ́нэторз."
  },
  {
    id: 26,
    sentence: "The capital of the United States is Washington, D.C.",
    hint: "Столица Соединённых Штатов — Вашингтон.",
    transcription: "Зэ кэ́питал ов зэ Юна́йтэд Стэйтс из Во́шингтон, Ди-Си́."
  },

  // --- ГЕОГРАФИЯ И ШТАТЫ (simple) ---
  {
    id: 27,
    sentence: "Delaware was the first state.",
    hint: "Делавэр был первым штатом.",
    transcription: "Дэ́лавэр воз зэ фёрст стэйт."
  },
  {
    id: 28,
    sentence: "Alaska is the largest state.",
    hint: "Аляска — самый большой штат.",
    transcription: "Эла́ска из зэ ла́рджэст стэйт."
  },
  {
    id: 29,
    sentence: "California has the most people.",
    hint: "В Калифорнии живёт больше всего людей.",
    transcription: "Кэлифо́рниа хэз зэ мо́уст пи́пл."
  },
  {
    id: 30,
    sentence: "New York City has the most people.",
    hint: "В Нью-Йорке живёт больше всего людей (самый большой город).",
    transcription: "Нью-Йорк Си́ти хэз зэ мо́уст пи́пл."
  },
  {
    id: 31,
    sentence: "Canada is north of the United States.",
    hint: "Канада находится к северу от Соединённых Штатов.",
    transcription: "Кэ́нэда из норт ов зэ Юна́йтэд Стэйтс."
  },
  {
    id: 32,
    sentence: "Mexico is south of the United States.",
    hint: "Мексика находится к югу от Соединённых Штатов.",
    transcription: "Мэ́ксикоу из са́ут ов зэ Юна́йтэд Стэйтс."
  },

  // --- ПРАЗДНИКИ И МЕСЯЦЫ (simple) ---
  {
    id: 33,
    sentence: "Presidents' Day is in February.",
    hint: "День президентов отмечается в феврале.",
    transcription: "Прэ́зидэнтс дэй из ин фэ́бруэри."
  },
  {
    id: 34,
    sentence: "Memorial Day is in May.",
    hint: "День памяти отмечается в мае.",
    transcription: "Мэмо́риал дэй из ин мэй."
  },
  {
    id: 35,
    sentence: "Flag Day is in June.",
    hint: "День флага отмечается в июне.",
    transcription: "Флэг дэй из ин джун."
  },
  {
    id: 36,
    sentence: "Independence Day is in July.",
    hint: "День независимости отмечается в июле.",
    transcription: "Индэпэ́нденс дэй из ин джула́й."
  },
  {
    id: 37,
    sentence: "Labor Day is in September.",
    hint: "День труда отмечается в сентябре.",
    transcription: "Лэ́йбор дэй из ин сэптэ́мбэр."
  },
  {
    id: 38,
    sentence: "Columbus Day is in October.",
    hint: "День Колумба отмечается в октябре.",
    transcription: "Кэла́мбэс дэй из ин окто́бэр."
  },
  {
    id: 39,
    sentence: "Thanksgiving is in November.",
    hint: "День благодарения отмечается в ноябре.",
    transcription: "Сэ́нксгивинг из ин новэ́мбэр."
  },

  // --- СЛОЖНЫЕ / РАСПРОСТРАНЁННЫЕ ПРЕДЛОЖЕНИЯ (complex) ---
  {
    id: 40,
    sentence: "Washington was the first President, and we call him the Father of Our Country.",
    hint: "Вашингтон был первым президентом, и мы называем его отцом нашей страны.",
    transcription: "Во́шингтон воз зэ фёрст прэ́зидэнт, энд ви кол хим зэ фа́зэр ов а́уэр ка́нтри."
  },
  {
    id: 41,
    sentence: "Citizens have the right to vote, and they elect the President.",
    hint: "Граждане имеют право голосовать, и они избирают президента.",
    transcription: "Си́тизэнз хэв зэ ра́йт ту во́ут, энд зэй ила́кт зэ прэ́зидэнт."
  },
  {
    id: 42,
    sentence: "Lincoln was President during the Civil War, and he wanted the country to be free.",
    hint: "Линкольн был президентом во время Гражданской войны, и он хотел, чтобы страна была свободной.",
    transcription: "Ли́нкэн воз прэ́зидэнт дью́ринг зэ си́вил во́р, энд хи во́нтэд зэ ка́нтри ту би фри."
  },
  {
    id: 43,
    sentence: "People come to the United States because they want to be free.",
    hint: "Люди приезжают в Соединённые Штаты, потому что хотят быть свободными.",
    transcription: "Пи́пл кам ту зэ Юна́йтэд Стэйтс бико́з зэй во́нт ту би фри."
  },
  {
    id: 44,
    sentence: "The American flag is red, white, and blue, and it has fifty stars.",
    hint: "Американский флаг красный, белый и синий, и на нём пятьдесят звёзд.",
    transcription: "Зэ эмэ́рикэн флэг из рэд, ва́йт, энд блу, энд ит хэз фи́фти старз."
  },
  {
    id: 45,
    sentence: "Congress meets in Washington, D.C., and citizens elect the Senators.",
    hint: "Конгресс заседает в Вашингтоне, и граждане избирают сенаторов.",
    transcription: "Ко́нгрэс митс ин Во́шингтон, Ди-Си́, энд си́тизэнз ила́кт зэ сэ́нэторз."
  },
  {
    id: 46,
    sentence: "We elect a new President in November, and he lives in the White House.",
    hint: "Мы избираем нового президента в ноябре, и он живёт в Белом доме.",
    transcription: "Ви ила́кт э ню прэ́зидэнт ин новэ́мбэр, энд хи ливз ин зэ ва́йт ха́ус."
  },
  {
    id: 47,
    sentence: "American Indians lived here first, and they were here before the United States.",
    hint: "Американские индейцы жили здесь первыми, и они были здесь до Соединённых Штатов.",
    transcription: "Эмэ́рикэн И́ндиэнз ливд хир фёрст, энд зэй вёр хир бифо́р зэ Юна́йтэд Стэйтс."
  },
  {
    id: 48,
    sentence: "Citizens pay taxes, and we vote for the President.",
    hint: "Граждане платят налоги, и мы голосуем за президента.",
    transcription: "Си́тизэнз пэй тэ́ксиз, энд ви во́ут фор зэ прэ́зидэнт."
  },
  {
    id: 49,
    sentence: "On Memorial Day we remember the people who died for our freedom.",
    hint: "В День памяти мы вспоминаем людей, которые погибли за нашу свободу.",
    transcription: "Он Мэмо́риал дэй ви риме́мбэр зэ пи́пл ху дайд фор а́уэр фри́дэм."
  },
  {
    id: 50,
    sentence: "The President and the Congress are in Washington, D.C., the capital of the United States.",
    hint: "Президент и Конгресс находятся в Вашингтоне — столице Соединённых Штатов.",
    transcription: "Зэ прэ́зидэнт энд зэ ко́нгрэс ар ин Во́шингтон, Ди-Си́, зэ кэ́питал ов зэ Юна́йтэд Стэйтс."
  }
];

// Поддержка импорта в Node (для тестов) без загрязнения глобального scope в браузере
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CIVICS_TEST_WRITING;
}
