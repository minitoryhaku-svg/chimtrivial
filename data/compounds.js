window.CHEM_LEVELS = {
  school: {
    id: 'school',
    title: 'Школьная программа',
    shortTitle: 'Школа',
    badge: 'База',
    description: 'Главные кислоты, щёлочи, соли, оксиды и газы из школьного курса 8–11 классов.'
  },
  ege: {
    id: 'ege',
    title: 'Перед тестом (ЕГЭ / ОГЭ)',
    shortTitle: 'ЕГЭ / ОГЭ',
    badge: 'Топ-экзамен',
    description: 'Самые частые и коварные тривиальные названия из заданий ЕГЭ, ОГЭ и контрольных.'
  },
  advanced: {
    id: 'advanced',
    title: 'Углублённая химия',
    shortTitle: 'Углублённая',
    badge: 'Профи',
    description: 'Сложная неорганика, минералы, комплексные соли, олимпиадные и вузовские соединения.'
  }
};

window.CHEM_COMPOUNDS = [
  // ==================== ШКОЛЬНАЯ ПРОГРАММА (28) ====================
  {
    id: 'hcl',
    level: 'school',
    category: 'Кислоты',
    formula: 'HCl',
    name: 'Соляная кислота',
    systematic: 'Хлороводородная кислота (водный раствор)',
    note: 'Водный раствор газа хлороводорода; сильная одноосновная кислота.',
    confusables: ['h2so4', 'hno3', 'hf', 'h2s']
  },
  {
    id: 'h2so4',
    level: 'school',
    category: 'Кислоты',
    formula: 'H2SO4',
    name: 'Серная кислота',
    systematic: 'Серная кислота (также купоросное масло)',
    note: 'Сильная двухосновная кислота; концентрированная — мощный окислитель.',
    confusables: ['hcl', 'hno3', 'h2s', 'so2']
  },
  {
    id: 'hno3',
    level: 'school',
    category: 'Кислоты',
    formula: 'HNO3',
    name: 'Азотная кислота',
    systematic: 'Азотная кислота',
    note: 'Сильный окислитель, реагирует даже с малоактивными металлами (медь, серебро).',
    confusables: ['hcl', 'h2so4', 'nh3', 'no2']
  },
  {
    id: 'h2co3',
    level: 'school',
    category: 'Кислоты',
    formula: 'H2CO3',
    name: 'Угольная кислота',
    systematic: 'Угольная кислота',
    note: 'Очень слабая и неустойчивая: сразу распадается на H2O и CO2.',
    confusables: ['h3po4', 'h2so4', 'co2', 'ch3cooh']
  },
  {
    id: 'h3po4',
    level: 'school',
    category: 'Кислоты',
    formula: 'H3PO4',
    name: 'Фосфорная кислота',
    systematic: 'Ортофосфорная кислота',
    note: 'Трёхосновная кислота средней силы, применяется в удобрениях и напитках.',
    confusables: ['h2co3', 'h2so4', 'hno3', 'hcl']
  },
  {
    id: 'h2s',
    level: 'school',
    category: 'Газы',
    formula: 'H2S',
    name: 'Сероводород',
    systematic: 'Сульфид водорода',
    note: 'Ядовитый газ с запахом тухлых яиц; водный раствор — сероводородная кислота.',
    confusables: ['so2', 'nh3', 'h2so4', 'hcl']
  },
  {
    id: 'nh3',
    level: 'school',
    category: 'Газы',
    formula: 'NH3',
    name: 'Аммиак',
    systematic: 'Нитрид водорода (азан)',
    note: 'Бесцветный газ с резким запахом, легче воздуха, хорошо растворяется в воде.',
    confusables: ['nh4cl', 'nh3h2o', 'ch4', 'h2s']
  },
  {
    id: 'h2o2',
    level: 'school',
    category: 'Оксиды и пероксиды',
    formula: 'H2O2',
    name: 'Перекись водорода',
    systematic: 'Пероксид водорода',
    note: 'Антисептик, степень окисления кислорода −1; разлагается на воду и кислород.',
    confusables: ['o3', 'h2s', 'h2co3', 'hcl']
  },
  {
    id: 'naoh',
    level: 'school',
    category: 'Основания',
    formula: 'NaOH',
    name: 'Едкий натр',
    systematic: 'Гидроксид натрия (каустическая сода)',
    note: 'Сильная щёлочь; второе важное тривиальное имя — каустическая сода.',
    confusables: ['koh', 'caoh2', 'nahco3', 'na2co3']
  },
  {
    id: 'koh',
    level: 'school',
    category: 'Основания',
    formula: 'KOH',
    name: 'Едкое кали',
    systematic: 'Гидроксид калия',
    note: 'Сильная щёлочь, по свойствам и применению близка к едкому натру.',
    confusables: ['naoh', 'caoh2', 'k2co3', 'kmno4']
  },
  {
    id: 'cao',
    level: 'school',
    category: 'Оксиды',
    formula: 'CaO',
    name: 'Негашёная известь',
    systematic: 'Оксид кальция',
    note: 'Основный оксид; при добавлении воды бурно «гасится» до Ca(OH)2.',
    confusables: ['caoh2', 'caco3', 'al2o3', 'sio2']
  },
  {
    id: 'caoh2',
    level: 'school',
    category: 'Основания',
    formula: 'Ca(OH)2',
    name: 'Гашёная известь',
    systematic: 'Гидроксид кальция',
    note: 'Прозрачный раствор — известковая вода, белая взвесь — известковое молоко.',
    confusables: ['cao', 'caco3', 'naoh', 'koh']
  },
  {
    id: 'caco3',
    level: 'school',
    category: 'Соли',
    formula: 'CaCO3',
    name: 'Мел (известняк, мрамор)',
    systematic: 'Карбонат кальция',
    note: 'Нерастворимая соль; при действии кислот бурно выделяет углекислый газ.',
    confusables: ['cao', 'caoh2', 'na2co3', 'nahco3']
  },
  {
    id: 'nacl',
    level: 'school',
    category: 'Соли',
    formula: 'NaCl',
    name: 'Поваренная соль',
    systematic: 'Хлорид натрия (каменная соль, галит)',
    note: 'Обычная пищевая соль, сырьё для получения хлора и щёлочи.',
    confusables: ['nahco3', 'na2co3', 'nh4cl', 'kmno4']
  },
  {
    id: 'nahco3',
    level: 'school',
    category: 'Соли',
    formula: 'NaHCO3',
    name: 'Пищевая сода',
    systematic: 'Гидрокарбонат натрия',
    note: 'Кислая соль угольной кислоты; при нагревании разлагается до Na2CO3.',
    confusables: ['na2co3', 'naoh', 'nacl', 'caco3']
  },
  {
    id: 'na2co3',
    level: 'school',
    category: 'Соли',
    formula: 'Na2CO3',
    name: 'Кальцинированная сода',
    systematic: 'Карбонат натрия (безводный)',
    note: 'Средняя соль; не путать с пищевой (NaHCO3) и каустической содой (NaOH).',
    confusables: ['nahco3', 'naoh', 'caco3', 'nacl']
  },
  {
    id: 'kmno4',
    level: 'school',
    category: 'Соли',
    formula: 'KMnO4',
    name: 'Марганцовка',
    systematic: 'Перманганат калия',
    note: 'Тёмно-фиолетовые кристаллы, сильный окислитель и антисептик.',
    confusables: ['kclo3', 'koh', 'nacl', 'k2cr2o7']
  },
  {
    id: 'co2',
    level: 'school',
    category: 'Газы',
    formula: 'CO2',
    name: 'Углекислый газ',
    systematic: 'Оксид углерода(IV)',
    note: 'Кислотный оксид, тяжелее воздуха; в твёрдом состоянии — «сухой лёд».',
    confusables: ['co', 'so2', 'no2', 'ch4']
  },
  {
    id: 'co',
    level: 'school',
    category: 'Газы',
    formula: 'CO',
    name: 'Угарный газ',
    systematic: 'Оксид углерода(II)',
    note: 'Несолеобразующий ядовитый газ без цвета и запаха.',
    confusables: ['co2', 'so2', 'no2', 'n2o']
  },
  {
    id: 'so2',
    level: 'school',
    category: 'Газы',
    formula: 'SO2',
    name: 'Сернистый газ',
    systematic: 'Оксид серы(IV)',
    note: 'Кислотный оксид с резким запахом горящей спички.',
    confusables: ['h2s', 'co2', 'no2', 'co']
  },
  {
    id: 'no2',
    level: 'school',
    category: 'Газы',
    formula: 'NO2',
    name: 'Бурый газ',
    systematic: 'Оксид азота(IV)',
    note: 'Ядовитый газ красно-бурого цвета («лисий хвост»), кислотный оксид.',
    confusables: ['n2o', 'so2', 'co2', 'nh3']
  },
  {
    id: 'sio2',
    level: 'school',
    category: 'Оксиды',
    formula: 'SiO2',
    name: 'Кремнезём (кварц)',
    systematic: 'Оксид кремния(IV)',
    note: 'Основа речного песка и стекла; не реагирует с водой и обычными кислотами.',
    confusables: ['al2o3', 'cao', 'caco3', 'co2']
  },
  {
    id: 'al2o3',
    level: 'school',
    category: 'Оксиды',
    formula: 'Al2O3',
    name: 'Глинозём (корунд)',
    systematic: 'Оксид алюминия',
    note: 'Тугоплавкий амфотерный оксид; основа рубинов и сапфиров.',
    confusables: ['sio2', 'cao', 'fe2o3', 'caco3']
  },
  {
    id: 'ch4',
    level: 'school',
    category: 'Органика',
    formula: 'CH4',
    name: 'Болотный газ (метан)',
    systematic: 'Метан',
    note: 'Простейший алкан, главный компонент природного газа.',
    confusables: ['nh3', 'co', 'co2', 'c2h2']
  },
  {
    id: 'ch3cooh',
    level: 'school',
    category: 'Органика',
    formula: 'CH3COOH',
    name: 'Уксусная кислота',
    systematic: 'Этановая кислота',
    note: 'Слабая органическая кислота; основа столового уксуса.',
    confusables: ['hcooh', 'c2h5oh', 'h2co3', 'ch3cho']
  },
  {
    id: 'c2h5oh',
    level: 'school',
    category: 'Органика',
    formula: 'C2H5OH',
    name: 'Винный спирт',
    systematic: 'Этанол',
    note: 'Одноатомный предельный спирт, смешивается с водой в любых соотношениях.',
    confusables: ['ch3cooh', 'c6h12o6', 'c3h5oh3', 'c2h4oh2']
  },
  {
    id: 'c6h12o6',
    level: 'school',
    category: 'Органика',
    formula: 'C6H12O6',
    name: 'Виноградный сахар (глюкоза)',
    systematic: 'Глюкоза',
    note: 'Моносахарид, альдегидоспирт; главный источник энергии в организме.',
    confusables: ['c2h5oh', 'ch3cooh', 'c3h5oh3', 'c6h5oh']
  },
  {
    id: 'o3',
    level: 'school',
    category: 'Газы',
    formula: 'O3',
    name: 'Озон',
    systematic: 'Трикислород (аллотропная форма O2)',
    note: 'Сильный окислитель голубоватого оттенка со свежим запахом после грозы.',
    confusables: ['h2o2', 'co2', 'no2', 'so2']
  },

  // ==================== ПЕРЕД ТЕСТОМ / ЕГЭ И ОГЭ (34) ====================
  {
    id: 'nh4cl',
    level: 'ege',
    category: 'Соли',
    formula: 'NH4Cl',
    name: 'Нашатырь',
    systematic: 'Хлорид аммония',
    note: 'Ловушка ЕГЭ: не путать с нашатырным спиртом (NH3·H2O)!',
    confusables: ['nh3h2o', 'nh4no3', 'nacl', 'kclo3']
  },
  {
    id: 'nh3h2o',
    level: 'ege',
    category: 'Основания',
    formula: 'NH3·H2O',
    name: 'Нашатырный спирт',
    systematic: 'Водный раствор аммиака (гидрат аммиака)',
    note: 'Слабое основание; не путать с солью нашатырь (NH4Cl).',
    confusables: ['nh4cl', 'nh3', 'baoh2', 'naoh']
  },
  {
    id: 'k2co3',
    level: 'ege',
    category: 'Соли',
    formula: 'K2CO3',
    name: 'Поташ',
    systematic: 'Карбонат калия',
    note: 'Средняя соль, в растворе даёт щелочную среду из-за гидролиза.',
    confusables: ['na2co3', 'kclo3', 'kno3', 'koh']
  },
  {
    id: 'kclo3',
    level: 'ege',
    category: 'Соли',
    formula: 'KClO3',
    name: 'Бертолетова соль',
    systematic: 'Хлорат калия',
    note: 'Сильный окислитель; при разложении с MnO2 даёт KCl и кислород.',
    confusables: ['k2co3', 'kno3', 'kmno4', 'nh4cl']
  },
  {
    id: 'cuso4_5h2o',
    level: 'ege',
    category: 'Соли',
    formula: 'CuSO4·5H2O',
    name: 'Медный купорос',
    systematic: 'Пентагидрат сульфата меди(II)',
    note: 'Ярко-синий кристаллогидрат (безводный CuSO4 имеет белый цвет).',
    confusables: ['feso4_7h2o', 'na2so4_10h2o', 'cu2oh2co3', 'caso4_2h2o']
  },
  {
    id: 'feso4_7h2o',
    level: 'ege',
    category: 'Соли',
    formula: 'FeSO4·7H2O',
    name: 'Железный купорос',
    systematic: 'Гептагидрат сульфата железа(II)',
    note: 'Бледно-зелёные кристаллы; восстановитель за счёт Fe2+.',
    confusables: ['cuso4_5h2o', 'na2so4_10h2o', 'fes2', 'znso4_7h2o']
  },
  {
    id: 'nano3',
    level: 'ege',
    category: 'Соли',
    formula: 'NaNO3',
    name: 'Чилийская (натриевая) селитра',
    systematic: 'Нитрат натрия',
    note: 'При нагревании разлагается на нитрит натрия NaNO2 и O2.',
    confusables: ['kno3', 'nh4no3', 'cano3_2', 'na2co3']
  },
  {
    id: 'kno3',
    level: 'ege',
    category: 'Соли',
    formula: 'KNO3',
    name: 'Индийская (калийная) селитра',
    systematic: 'Нитрат калия',
    note: 'Азотно-калийное удобрение и компонент чёрного пороха.',
    confusables: ['nano3', 'nh4no3', 'cano3_2', 'kclo3']
  },
  {
    id: 'nh4no3',
    level: 'ege',
    category: 'Соли',
    formula: 'NH4NO3',
    name: 'Аммиачная селитра',
    systematic: 'Нитрат аммония',
    note: 'При осторожном нагревании даёт веселящий газ N2O и воду.',
    confusables: ['nano3', 'kno3', 'nh4cl', 'cano3_2']
  },
  {
    id: 'cano3_2',
    level: 'ege',
    category: 'Соли',
    formula: 'Ca(NO3)2',
    name: 'Норвежская (кальциевая) селитра',
    systematic: 'Нитрат кальция',
    note: 'Удобрение; часто встречается в задании 5 ЕГЭ среди других селитр.',
    confusables: ['nano3', 'kno3', 'nh4no3', 'caso4_2h2o']
  },
  {
    id: 'n2o',
    level: 'ege',
    category: 'Газы',
    formula: 'N2O',
    name: 'Веселящий газ',
    systematic: 'Оксид азота(I)',
    note: 'Несолеобразующий оксид! Не путать с бурым газом NO2.',
    confusables: ['no2', 'co', 'so2', 'nh3']
  },
  {
    id: 'fe3o4',
    level: 'ege',
    category: 'Оксиды',
    formula: 'Fe3O4',
    name: 'Железная окалина (магнетит)',
    systematic: 'Смешанный оксид железа(II, III)',
    note: 'Рассматривается как FeO·Fe2O3; с кислотами даёт сразу соли Fe2+ и Fe3+.',
    confusables: ['fe2o3', 'fes2', 'feso4_7h2o', 'al2o3']
  },
  {
    id: 'fes2',
    level: 'ege',
    category: 'Минералы',
    formula: 'FeS2',
    name: 'Пирит (серный колчедан)',
    systematic: 'Дисульфид железа(II)',
    note: 'Ловушка ЕГЭ: степень окисления железа +2, серы −1! Сырьё для H2SO4.',
    confusables: ['fe3o4', 'fe2o3', 'feso4_7h2o', 'cu2oh2co3']
  },
  {
    id: 'fe2o3',
    level: 'ege',
    category: 'Оксиды',
    formula: 'Fe2O3',
    name: 'Красный железняк (гематит)',
    systematic: 'Оксид железа(III)',
    note: 'Амфотерный оксид буро-красного цвета; главная железная руда.',
    confusables: ['fe3o4', 'fes2', 'al2o3', 'sio2']
  },
  {
    id: 'cu2oh2co3',
    level: 'ege',
    category: 'Минералы',
    formula: '(CuOH)2CO3',
    name: 'Малахит',
    systematic: 'Гидроксокарбонат меди(II)',
    note: 'Основная соль зелёного цвета; при прокаливании даёт CuO, CO2 и H2O.',
    confusables: ['cuso4_5h2o', 'caco3', 'caso4_2h2o', 'fes2']
  },
  {
    id: 'na2so4_10h2o',
    level: 'ege',
    category: 'Соли',
    formula: 'Na2SO4·10H2O',
    name: 'Глауберова соль',
    systematic: 'Декагидрат сульфата натрия (мирабилит)',
    note: 'Классический кристаллогидрат из ЕГЭ; не путать с кристаллической содой.',
    confusables: ['na2co3_10h2o', 'cuso4_5h2o', 'feso4_7h2o', 'caso4_2h2o']
  },
  {
    id: 'caso4_2h2o',
    level: 'ege',
    category: 'Минералы',
    formula: 'CaSO4·2H2O',
    name: 'Гипс',
    systematic: 'Дигидрат сульфата кальция',
    note: 'При прокаливании теряет часть воды, превращаясь в алебастр CaSO4·0,5H2O.',
    confusables: ['caco3', 'na2so4_10h2o', 'caso4_05h2o', 'caoh2']
  },
  {
    id: 'na2co3_10h2o',
    level: 'ege',
    category: 'Соли',
    formula: 'Na2CO3·10H2O',
    name: 'Кристаллическая сода',
    systematic: 'Декагидрат карбоната натрия',
    note: 'Сравните: безводная Na2CO3 — кальцинированная, NaHCO3 — пищевая.',
    confusables: ['na2co3', 'nahco3', 'na2so4_10h2o', 'k2co3']
  },
  {
    id: 'na2sio3',
    level: 'ege',
    category: 'Соли',
    formula: 'Na2SiO3',
    name: 'Жидкое (растворимое) стекло',
    systematic: 'Силикат натрия',
    note: 'Единственные растворимые силикаты — соли Na+ и K+; основа силикатного клея.',
    confusables: ['sio2', 'na2co3', 'na2so4_10h2o', 'nahco3']
  },
  {
    id: 'baoh2',
    level: 'ege',
    category: 'Основания',
    formula: 'Ba(OH)2',
    name: 'Баритовая вода',
    systematic: 'Гидроксид бария (раствор)',
    note: 'Сильная щёлочь; даёт белый осадок BaSO4 с сульфатами и BaCO3 с CO2.',
    confusables: ['caoh2', 'nh3h2o', 'naoh', 'koh']
  },
  {
    id: 'hf',
    level: 'ege',
    category: 'Кислоты',
    formula: 'HF',
    name: 'Плавиковая кислота',
    systematic: 'Фтороводородная кислота',
    note: 'Слабая кислота, но единственная, которая разъедает стекло (SiO2)!',
    confusables: ['hcl', 'hcn', 'h2s', 'hno3']
  },
  {
    id: 'hcn',
    level: 'ege',
    category: 'Кислоты',
    formula: 'HCN',
    name: 'Синильная кислота',
    systematic: 'Циановодородная кислота',
    note: 'Очень слабая, но крайне ядовитая кислота; соли — цианиды.',
    confusables: ['hf', 'hcl', 'hcooh', 'h2co3']
  },
  {
    id: 'hcooh',
    level: 'ege',
    category: 'Органика',
    formula: 'HCOOH',
    name: 'Муравьиная кислота',
    systematic: 'Метановая кислота',
    note: 'Единственная карбоновая кислота, дающая реакцию «серебряного зеркала».',
    confusables: ['ch3cooh', 'hooc_cooh', 'hcho', 'hcn']
  },
  {
    id: 'hooc_cooh',
    level: 'ege',
    category: 'Органика',
    formula: 'HOOC–COOH',
    name: 'Щавелевая кислота',
    systematic: 'Этандиовая кислота (H2C2O4)',
    note: 'Простейшая двухосновная карбоновая кислота; легко окисляется KMnO4 до CO2.',
    confusables: ['hcooh', 'ch3cooh', 'c2h4oh2', 'c6h5oh']
  },
  {
    id: 'ch3cho',
    level: 'ege',
    category: 'Органика',
    formula: 'CH3CHO',
    name: 'Ацетальдегид',
    systematic: 'Этаналь (уксусный альдегид)',
    note: 'Получают гидратацией ацетилена по реакции Кучерова.',
    confusables: ['hcho', 'ch3coch3', 'ch3cooh', 'c2h5oh']
  },
  {
    id: 'hcho',
    level: 'ege',
    category: 'Органика',
    formula: 'HCHO',
    name: 'Формальдегид',
    systematic: 'Метаналь (муравьиный альдегид)',
    note: 'Газ с резким запахом; его 40%-й водный раствор — формалин.',
    confusables: ['ch3cho', 'hcooh', 'ch3coch3', 'ch4']
  },
  {
    id: 'ch3coch3',
    level: 'ege',
    category: 'Органика',
    formula: 'CH3COCH3',
    name: 'Ацетон',
    systematic: 'Пропанон',
    note: 'Простейший кетон; НЕ даёт реакцию «серебряного зеркала» в отличие от альдегидов.',
    confusables: ['ch3cho', 'hcho', 'ch3cooh', 'c2h5oh']
  },
  {
    id: 'c6h5oh',
    level: 'ege',
    category: 'Органика',
    formula: 'C6H5OH',
    name: 'Карболовая кислота (фенол)',
    systematic: 'Фенол (гидроксибензол)',
    note: 'Реагирует с NaOH, но слабее угольной кислоты — с NaHCO3 не реагирует.',
    confusables: ['c6h5ch3', 'c6h5nh2', 'c3h5oh3', 'hooc_cooh']
  },
  {
    id: 'c6h5ch3',
    level: 'ege',
    category: 'Органика',
    formula: 'C6H5CH3',
    name: 'Толуол',
    systematic: 'Метилбензол',
    note: 'Гомолог бензола; окисляется подкисленным KMnO4 до бензойной кислоты.',
    confusables: ['c6h5oh', 'c6h5nh2', 'c6h5chch2', 'c6h4ch3_2']
  },
  {
    id: 'c6h5nh2',
    level: 'ege',
    category: 'Органика',
    formula: 'C6H5NH2',
    name: 'Анилин',
    systematic: 'Фениламин',
    note: 'Слабее аммиака; с бромной водой сразу даёт белый осадок 2,4,6-триброманилина.',
    confusables: ['c6h5oh', 'c6h5ch3', 'nh3', 'c6h5chch2']
  },
  {
    id: 'c2h2',
    level: 'ege',
    category: 'Органика',
    formula: 'C2H2',
    name: 'Ацетилен',
    systematic: 'Этин',
    note: 'Простейший алкин с тройной связью; получают из карбида кальция или пиролизом метана.',
    confusables: ['ch4', 'c5h8_isoprene', 'ch3cho', 'c2h4oh2']
  },
  {
    id: 'c3h5oh3',
    level: 'ege',
    category: 'Органика',
    formula: 'CH2(OH)–CH(OH)–CH2(OH)',
    name: 'Глицерин',
    systematic: 'Пропантриол-1,2,3',
    note: 'Трёхатомный спирт; качественная реакция — ярко-синий комплекс с Cu(OH)2.',
    confusables: ['c2h4oh2', 'c2h5oh', 'c6h12o6', 'c6h5oh']
  },
  {
    id: 'c2h4oh2',
    level: 'ege',
    category: 'Органика',
    formula: 'HO–CH2–CH2–OH',
    name: 'Этиленгликоль',
    systematic: 'Этандиол-1,2',
    note: 'Двухатомный спирт, сладковатый, но ядовитый; основа антифризов.',
    confusables: ['c3h5oh3', 'c2h5oh', 'hooc_cooh', 'c2h2']
  },
  {
    id: 'c5h8_isoprene',
    level: 'ege',
    category: 'Органика',
    formula: 'CH2=C(CH3)–CH=CH2',
    name: 'Изопрен',
    systematic: '2-метилбутадиен-1,3',
    note: 'Сопряжённый алкадиен, мономер натурального каучука.',
    confusables: ['c2h2', 'c6h5chch2', 'c6h5ch3', 'c6h5chme2']
  },

  // ==================== УГЛУБЛЁННАЯ ХИМИЯ (30) ====================
  {
    id: 'k2cr2o7',
    level: 'advanced',
    category: 'Соли',
    formula: 'K2Cr2O7',
    name: 'Хромпик',
    systematic: 'Дихромат калия',
    note: 'Ярко-оранжевые кристаллы; в кислой среде восстанавливается до зелёного Cr3+.',
    confusables: ['kmno4', 'k3fecn6', 'k4fecn6', 'kclo3']
  },
  {
    id: 'hgs',
    level: 'advanced',
    category: 'Минералы',
    formula: 'HgS',
    name: 'Киноварь',
    systematic: 'Сульфид ртути(II)',
    note: 'Ярко-красный минерал; растворяется только в царской водке.',
    confusables: ['fes2', 'pb3o4', 'pbo', 'fe2o3']
  },
  {
    id: 'na3alf6',
    level: 'advanced',
    category: 'Минералы',
    formula: 'Na3[AlF6]',
    name: 'Криолит',
    systematic: 'Гексафтороалюминат натрия',
    note: 'В его расплаве растворяют Al2O3 при промышленном получении алюминия.',
    confusables: ['caf2', 'al2o3', 'kalso4_2', 'na2b4o7_10h2o']
  },
  {
    id: 'caf2',
    level: 'advanced',
    category: 'Минералы',
    formula: 'CaF2',
    name: 'Плавиковый шпат (флюорит)',
    systematic: 'Фторид кальция',
    note: 'При нагревании с конц. H2SO4 даёт фтороводород HF.',
    confusables: ['na3alf6', 'ca3po4_2', 'cac2', 'caco3']
  },
  {
    id: 'na2b4o7_10h2o',
    level: 'advanced',
    category: 'Соли',
    formula: 'Na2B4O7·10H2O',
    name: 'Бура',
    systematic: 'Декагидрат тетрабората натрия',
    note: 'Применяется как флюс при пайке и в аналитике («перлы буры»).',
    confusables: ['na2so4_10h2o', 'na2co3_10h2o', 'kalso4_2', 'na3alf6']
  },
  {
    id: 'caoclcl',
    level: 'advanced',
    category: 'Соли',
    formula: 'Ca(ClO)Cl',
    name: 'Хлорная (белильная) известь',
    systematic: 'Хлорид-гипохлорит кальция',
    note: 'Смешанная соль с двумя степенями окисления хлора: +1 и −1.',
    confusables: ['caoh2', 'cao', 'cac2', 'kclo3']
  },
  {
    id: 'ca3po4_2',
    level: 'advanced',
    category: 'Минералы',
    formula: 'Ca3(PO4)2',
    name: 'Фосфорит',
    systematic: 'Ортофосфат кальция',
    note: 'Нерастворимая соль, сырьё для получения фосфора и суперфосфатов.',
    confusables: ['cah2po4_2', 'caf2', 'caso4_05h2o', 'caco3']
  },
  {
    id: 'cah2po4_2',
    level: 'advanced',
    category: 'Соли',
    formula: 'Ca(H2PO4)2',
    name: 'Двойной суперфосфат',
    systematic: 'Дигидрофосфат кальция',
    note: 'Растворимое фосфорное удобрение (в простом суперфосфате есть балласт CaSO4).',
    confusables: ['ca3po4_2', 'caso4_05h2o', 'cano3_2', 'caf2']
  },
  {
    id: 'caso4_05h2o',
    level: 'advanced',
    category: 'Минералы',
    formula: 'CaSO4·0,5H2O',
    name: 'Алебастр (жжёный гипс)',
    systematic: 'Полугидрат сульфата кальция',
    note: 'С водой быстро твердеет, снова превращаясь в гипс CaSO4·2H2O.',
    confusables: ['caso4_2h2o', 'ca3po4_2', 'cah2po4_2', 'cao']
  },
  {
    id: 'znso4_7h2o',
    level: 'advanced',
    category: 'Соли',
    formula: 'ZnSO4·7H2O',
    name: 'Цинковый купорос',
    systematic: 'Гептагидрат сульфата цинка',
    note: 'Бесцветный кристаллогидрат; не путать с синим медным и зелёным железным.',
    confusables: ['feso4_7h2o', 'cuso4_5h2o', 'fe2so4_nh4', 'kalso4_2']
  },
  {
    id: 'k4fecn6',
    level: 'advanced',
    category: 'Соли',
    formula: 'K4[Fe(CN)6]',
    name: 'Жёлтая кровяная соль',
    systematic: 'Гексацианоферрат(II) калия',
    note: 'Открывает ионы Fe3+ (выпадает тёмно-синяя берлинская лазурь).',
    confusables: ['k3fecn6', 'fe2so4_nh4', 'k2cr2o7', 'kalso4_2']
  },
  {
    id: 'k3fecn6',
    level: 'advanced',
    category: 'Соли',
    formula: 'K3[Fe(CN)6]',
    name: 'Красная кровяная соль',
    systematic: 'Гексацианоферрат(III) калия',
    note: 'Открывает ионы Fe2+ (образуется тёмно-синий осадок — турнбуллева синь).',
    confusables: ['k4fecn6', 'k2cr2o7', 'fe2so4_nh4', 'kmno4']
  },
  {
    id: 'fe2so4_nh4',
    level: 'advanced',
    category: 'Соли',
    formula: '(NH4)2Fe(SO4)2·6H2O',
    name: 'Соль Мора',
    systematic: 'Гексагидрат сульфата железа(II)-аммония',
    note: 'Двойная соль; в отличие от железного купороса устойчива к окислению на воздухе.',
    confusables: ['feso4_7h2o', 'kalso4_2', 'k4fecn6', 'znso4_7h2o']
  },
  {
    id: 'kalso4_2',
    level: 'advanced',
    category: 'Соли',
    formula: 'KAl(SO4)2·12H2O',
    name: 'Алюмокалиевые квасцы',
    systematic: 'Додекагидрат сульфата алюминия-калия',
    note: 'Классическая двойная соль; применяются как протрава и вяжущее средство.',
    confusables: ['fe2so4_nh4', 'na3alf6', 'na2b4o7_10h2o', 'znso4_7h2o']
  },
  {
    id: 'nacl_kcl',
    level: 'advanced',
    category: 'Минералы',
    formula: 'KCl·NaCl',
    name: 'Сильвинит',
    systematic: 'Природный минерал (смесь KCl и NaCl)',
    note: 'Основная калийная руда для производства калийных удобрений.',
    confusables: ['nacl', 'k2co3', 'caf2', 'na3alf6']
  },
  {
    id: 'pbo',
    level: 'advanced',
    category: 'Оксиды',
    formula: 'PbO',
    name: 'Свинцовый глёт',
    systematic: 'Оксид свинца(II)',
    note: 'Жёлтый порошок; при прокаливании на воздухе переходит в сурик Pb3O4.',
    confusables: ['pb3o4', 'hgs', 'fe2o3', 'fe3o4']
  },
  {
    id: 'pb3o4',
    level: 'advanced',
    category: 'Оксиды',
    formula: 'Pb3O4',
    name: 'Свинцовый сурик',
    systematic: 'Смешанный оксид свинца(II, IV)',
    note: 'Ярко-оранжевый пигмент (2PbO·PbO2), защищает сталь от ржавчины.',
    confusables: ['pbo', 'fe3o4', 'hgs', 'fe2o3']
  },
  {
    id: 'so3_h2so4',
    level: 'advanced',
    category: 'Кислоты',
    formula: 'H2SO4 · nSO3',
    name: 'Олеум',
    systematic: 'Раствор оксида серы(VI) в безводной H2SO4',
    note: 'Дымит на воздухе, промежуточный продукт контактного способа получения H2SO4.',
    confusables: ['aqua_regia', 'h2so4', 'so2', 'hf']
  },
  {
    id: 'aqua_regia',
    level: 'advanced',
    category: 'Кислоты',
    formula: 'HNO3 + 3HCl',
    name: 'Царская водка',
    systematic: 'Смесь конц. азотной и соляной кислот (1:3)',
    note: 'Растворяет благородные металлы (Au, Pt) за счёт выделения NOCl и Cl2.',
    confusables: ['so3_h2so4', 'hno3', 'hcl', 'hf']
  },
  {
    id: 'cocl2',
    level: 'advanced',
    category: 'Газы',
    formula: 'COCl2',
    name: 'Фосген',
    systematic: 'Дихлорид карбонила (хлорокись углерода)',
    note: 'Токсичный газ с запахом прелого сена; образуется из CO и Cl2 на свету.',
    confusables: ['ph3', 'sih4', 'chcl3', 'co']
  },
  {
    id: 'ph3',
    level: 'advanced',
    category: 'Газы',
    formula: 'PH3',
    name: 'Фосфин',
    systematic: 'Гидрид фосфора (фосфан)',
    note: 'Ядовитый газ с запахом чеснока; намного слабее как основание, чем NH3.',
    confusables: ['sih4', 'cocl2', 'nh3', 'h2s']
  },
  {
    id: 'sih4',
    level: 'advanced',
    category: 'Газы',
    formula: 'SiH4',
    name: 'Силан',
    systematic: 'Гидрид кремния (моносилан)',
    note: 'Кремниевый аналог метана; самовоспламеняется на воздухе.',
    confusables: ['ph3', 'cocl2', 'ch4', 'sio2']
  },
  {
    id: 'cac2',
    level: 'advanced',
    category: 'Соли',
    formula: 'CaC2',
    name: 'Карбид кальция',
    systematic: 'Ацетиленид кальция',
    note: 'Бурно реагирует с водой с образованием ацетилена C2H2 и Ca(OH)2.',
    confusables: ['caf2', 'caoclcl', 'cao', 'caco3']
  },
  {
    id: 'c6h5chch2',
    level: 'advanced',
    category: 'Органика',
    formula: 'C6H5–CH=CH2',
    name: 'Стирол',
    systematic: 'Винилбензол (фенилэтен)',
    note: 'Мономер полистирола; обесцвечивает бромную воду за счёт двойной связи.',
    confusables: ['c6h5chme2', 'c6h5ch3', 'c6h4ch3_2', 'c5h8_isoprene']
  },
  {
    id: 'c6h5chme2',
    level: 'advanced',
    category: 'Органика',
    formula: 'C6H5–CH(CH3)2',
    name: 'Кумол',
    systematic: 'Изопропилбензол',
    note: 'Кумольный метод — главный промышленный способ получения фенола и ацетона.',
    confusables: ['c6h5chch2', 'c6h4ch3_2', 'c6h5ch3', 'c6h5oh']
  },
  {
    id: 'c6h2no23oh',
    level: 'advanced',
    category: 'Органика',
    formula: 'C6H2(NO2)3OH',
    name: 'Пикриновая кислота',
    systematic: '2,4,6-тринитрофенол',
    note: 'Нитрогруппы резко усиливают кислотность: по силе сравнима с минеральными кислотами.',
    confusables: ['c6h4ohcooh', 'c6h5oh', 'hooc_cooh', 'c6h12n4']
  },
  {
    id: 'c6h4ohcooh',
    level: 'advanced',
    category: 'Органика',
    formula: 'o-HOC6H4COOH',
    name: 'Салициловая кислота',
    systematic: '2-гидроксибензойная кислота',
    note: 'Антисептик; при этерификации уксусным ангидридом даёт аспирин.',
    confusables: ['c6h2no23oh', 'c6h5oh', 'hooc_cooh', 'hcooh']
  },
  {
    id: 'c6h12n4',
    level: 'advanced',
    category: 'Органика',
    formula: '(CH2)6N4',
    name: 'Уротропин (сухой спирт)',
    systematic: 'Гексаметилентетрамин',
    note: 'Продукт конденсации формальдегида с аммиаком; горючее и антисептик.',
    confusables: ['chcl3', 'c6h2no23oh', 'c6h4ohcooh', 'c2h5oh']
  },
  {
    id: 'chcl3',
    level: 'advanced',
    category: 'Органика',
    formula: 'CHCl3',
    name: 'Хлороформ',
    systematic: 'Трихлорметан',
    note: 'Тяжёлая летучая жидкость; на свету и воздухе может окисляться до фосгена COCl2.',
    confusables: ['cocl2', 'c6h12n4', 'ch4', 'ch3coch3']
  },
  {
    id: 'c6h4ch3_2',
    level: 'advanced',
    category: 'Органика',
    formula: 'C6H4(CH3)2',
    name: 'Ксилол',
    systematic: 'Диметилбензол',
    note: 'Имеет орто-, мета- и пара-изомеры; используется как растворитель и сырьё.',
    confusables: ['c6h5ch3', 'c6h5chme2', 'c6h5chch2', 'c6h5nh2']
  }
];

// Специальные подробные объяснения для самых частых ловушек и пар-двойников
window.CHEM_PAIR_TIPS = {
  'nahco3|na2co3': 'В NaHCO₃ есть атом водорода H — это кислая соль (гидрокарбонат натрия), именно её используют в выпечке как пищевую соду. А кальцинированная сода — это средняя соль Na₂CO₃ без водорода (её получают прокаливанием, «кальцинацией»).',
  'na2co3|nahco3': 'В Na₂CO₃ нет водорода — это средняя безводная соль (кальцинированная сода). Пищевая сода содержит водород H и имеет формулу NaHCO₃.',
  'nahco3|naoh': 'NaHCO₃ — это кислая соль (пищевая сода), а едкий натр (каустическая сода) — это сильная щёлочь NaOH с группой OH.',
  'na2co3|na2co3_10h2o': 'Безводный Na₂CO₃ — это кальцинированная сода, а с десятью молекулами воды (Na₂CO₃·10H₂O) — кристаллическая сода.',
  'na2co3_10h2o|na2co3': 'Здесь в формуле есть кристаллизационная вода (·10H₂O), поэтому это кристаллическая сода. Безводный Na₂CO₃ называют кальцинированной содой.',
  'cao|caoh2': 'CaO — оксид кальция, в нём ещё нет воды, поэтому известь «негашёная». Когда к CaO добавляют воду, она «гасится» и превращается в гидроксид Ca(OH)₂ — гашёную известь.',
  'caoh2|cao': 'В Ca(OH)₂ уже есть гидроксогруппы OH (вода «погасила» оксид), поэтому это гашёная известь. Негашёная — это сухой оксид CaO.',
  'cao|caco3': 'CaO — оксид кальция (негашёная известь), а CaCO₃ — карбонат кальция (мел, известняк, мрамор).',
  'caoh2|caco3': 'Ca(OH)₂ — основание (гашёная известь), а мел/известняк — это соль CaCO₃ с карбонат-ионом CO₃²⁻.',
  'caoclcl|caoh2': 'В Ca(ClO)Cl есть хлор и гипохлорит-ион — это хлорная (белильная) известь. Гашёная известь не содержит хлора: её формула Ca(OH)₂.',
  'nh4cl|nh3h2o': 'NH₄Cl — это твёрдая соль (хлорид аммония), и именно она называется «нашатырь». А нашатырный спирт — это водный раствор аммиака NH₃·H₂O.',
  'nh3h2o|nh4cl': 'NH₃·H₂O — это водный раствор аммиака (нашатырный спирт), которым приводят в чувство. А «нашатырь» — это соль хлорид аммония NH₄Cl.',
  'hcl|h2so4': 'В HCl кислотный остаток — хлор (хлороводородная, она же соляная кислота). У серной кислоты в центре стоит сера — H₂SO₄.',
  'h2so4|hcl': 'В H₂SO₄ главный элемент — сера (S), поэтому это серная кислота. У соляной кислоты формула HCl (с хлором).',
  'hcl|hno3': 'HCl содержит хлор (соляная кислота), а азотная кислота содержит азот — HNO₃.',
  'hcl|hf': 'В HCl галоген — хлор (соляная кислота), а плавиковая кислота образована фтором — HF (она растворяет стекло).',
  'co|co2': 'В CO всего один атом кислорода (степень окисления углерода +2) — это ядовитый угарный газ. В углекислом газе CO₂ два атома кислорода.',
  'co2|co': 'В CO₂ два атома кислорода (оксид углерода IV) — это углекислый газ. Угарный газ имеет формулу CO.',
  'n2o|no2': 'N₂O — бесцветный несолеобразующий веселящий газ (степень окисления азота +1). Бурый газ имеет формулу NO₂ (азот +4).',
  'no2|n2o': 'NO₂ — токсичный красно-бурый газ (азот +4). Веселящий газ — это N₂O (два атома азота, один кислород).',
  'naoh|koh': 'В NaOH металл натрий (Na) — это едкий натр. В едком кали стоит калий (K) — KOH.',
  'koh|naoh': 'В KOH стоит калий (K) — это едкое кали. Едкий натр содержит натрий — NaOH.',
  'cuso4_5h2o|feso4_7h2o': 'В CuSO₄·5H₂O стоит медь (Cu) и 5 молекул воды — это синий медный купорос. Железный купорос содержит железо (Fe) и 7 молекул воды: FeSO₄·7H₂O.',
  'feso4_7h2o|cuso4_5h2o': 'В FeSO₄·7H₂O стоит железо (Fe) — это зелёный железный купорос. Медный купорос содержит медь (Cu): CuSO₄·5H₂O.',
  'fe3o4|fe2o3': 'Fe₃O₄ — смешанный оксид (FeO·Fe₂O₃), его называют железной окалиной или магнетитом. Красный железняк (гематит) — это чистый Fe₂O₃.',
  'fe2o3|fe3o4': 'Fe₂O₃ — оксид железа(III), красный железняк. У железной окалины (магнетита) формула Fe₃O₄.',
  'fes2|fe3o4': 'В FeS₂ железо соединено с серой (S), это пирит (серный колчедан). Железная окалина — это оксид с кислородом Fe₃O₄.',
  'caso4_2h2o|caso4_05h2o': 'У гипса 2 молекулы воды (CaSO₄·2H₂O). Когда гипс прокаливают, остаётся полмолекулы воды — это алебастр (CaSO₄·0,5H₂O).',
  'caso4_05h2o|caso4_2h2o': 'Формула с 0,5H₂O — это обожжённый гипс, то есть алебастр. Обычный природный гипс содержит 2 молекулы воды (CaSO₄·2H₂O).',
  'k4fecn6|k3fecn6': 'Запоминай по числу калия: K₄[Fe(CN)₆] (4 калия, Fe²⁺) — жёлтая кровяная соль. В красной кровяной соли калия меньше — K₃[Fe(CN)₆] (Fe³⁺).',
  'k3fecn6|k4fecn6': 'В K₃[Fe(CN)₆] три атома калия и Fe³⁺ — это красная кровяная соль. У жёлтой кровяной соли четыре атома калия: K₄[Fe(CN)₆].',
  'nano3|kno3': 'NaNO₃ — натриевая (чилийская) селитра. Калийная (индийская) селитра содержит калий — KNO₃.',
  'kno3|nano3': 'KNO₃ — калийная (индийская) селитра. Натриевая (чилийская) селитра имеет формулу NaNO₃.',
  'nh4no3|nano3': 'NH₄NO₃ — аммиачная селитра (с ионом аммония NH₄⁺). Чилийская селитра содержит натрий — NaNO₃.',
  'hcooh|ch3cooh': 'HCOOH содержит всего один атом углерода — это муравьиная (метановая) кислота. Уксусная кислота содержит два углерода — CH₃COOH.',
  'ch3cooh|hcooh': 'CH₃COOH имеет метильную группу CH₃ (всего 2 углерода) — это уксусная кислота. Муравьиная проще: HCOOH.',
  'c3h5oh3|c2h4oh2': 'В глицерине 3 углерода и 3 группы OH (пропантриол). В этиленгликоле только 2 углерода и 2 группы OH (этандиол).',
  'c2h4oh2|c3h5oh3': 'В этиленгликоле 2 группы OH (двухатомный спирт). У глицерина три группы OH (трёхатомный спирт).',
  'c6h5chch2|c6h5chme2': 'У стирола к бензольному кольцу присоединён винил с двойной связью (–CH=CH₂). У кумола — изопропильная группа без двойных связей (–CH(CH₃)₂).',
  'c6h5chme2|c6h5chch2': 'Кумол — это изопропилбензол (разветвлённый радикал из 3 углеродов). Стирол — винилбензол (с двойной связью –CH=CH₂).'
};

