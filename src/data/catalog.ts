import type { Category, CatalogGroup } from "@/types/catalog";

/**
 * Каталог продукции ADS Group — 15 категорий.
 *
 * Как заменить изображение категории:
 *  1. Положите фото в /public/products (имя файла — как указано в `image`).
 *  2. Файл подхватится автоматически; до этого показывается премиум-плейсхолдер.
 */
export const catalog: Category[] = [
  {
    id: "truby-one-plus",
    slug: "truby-one-plus",
    title: "Трубы ONE PLUS",
    shortTitle: "Трубы ONE PLUS",
    description:
      "Трубы из сшитого полиэтилена PEX-a для систем водоснабжения и отопления.",
    longDescription:
      "Трубы ONE PLUS изготовлены из сшитого полиэтилена PEX-a — современного поколения полимерных трубопроводов. Трёхмерная сшитая молекулярная структура обеспечивает высокую прочность, гибкость и эффект молекулярной памяти. Трубы подходят для горячего и холодного водоснабжения, радиаторного отопления и тёплых полов.",
    brand: "ONE PLUS",
    group: "pipes",
    groupLabel: "Трубы",
    system: ["Водоснабжение", "Отопление", "Тёплый пол"],
    applications: [
      "Горячее и холодное водоснабжение",
      "Радиаторное отопление",
      "Тёплый пол",
    ],
    image: "/products/one-plus-pipes.jpg",
    modelKind: "pipe",
    features: [
      "Трёхмерная сшитая структура PEX-a",
      "Молекулярная память материала",
      "Гибкость и стойкость к морозу",
      "Устойчивость к царапинам и износу",
      "Срок службы до 50 лет",
    ],
    specs: [
      { label: "Материал", value: "Сшитый полиэтилен PEX-a" },
      { label: "Срок службы", value: "до 50 лет" },
      { label: "Макс. рабочая температура", value: "90 °C" },
      { label: "Аварийная температура", value: "110 °C" },
      { label: "Рабочее давление", value: "10 бар при 90 °C" },
    ],
    documents: ["declaration", "test-protocol"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "truby-pex-a-evoh",
    slug: "truby-pex-a-evoh",
    title: "Трубы ONE PLUS PEX-a EVOH с кислородным барьером",
    shortTitle: "Трубы PEX-a EVOH",
    description:
      "Трубы PEX-a с антидиффузионным слоем EVOH — защита системы от кислорода.",
    longDescription:
      "Трубы ONE PLUS PEX-a EVOH дополнены антидиффузионным слоем, который предотвращает проникновение кислорода в теплоноситель. Это защищает металлические элементы системы отопления от коррозии и продлевает срок службы оборудования. Оптимальное решение для радиаторного отопления и тёплых полов.",
    brand: "ONE PLUS",
    group: "pipes",
    groupLabel: "Трубы",
    system: ["Отопление", "Тёплый пол"],
    applications: ["Радиаторное отопление", "Тёплый пол", "Закрытые системы"],
    image: "/products/pex-a-evoh.jpg",
    modelKind: "pipe",
    features: [
      "Кислородный барьер EVOH",
      "Защита системы от коррозии",
      "Стабильность при перепадах температуры",
      "Гибкость монтажа в стяжке",
      "Срок службы до 50 лет",
    ],
    specs: [
      { label: "Материал", value: "PEX-a с барьером EVOH" },
      { label: "Барьерный слой", value: "Антидиффузионный (EVOH)" },
      { label: "Макс. рабочая температура", value: "90 °C" },
      { label: "Рабочее давление", value: "10 бар при 90 °C" },
      { label: "Срок службы", value: "до 50 лет" },
    ],
    documents: ["declaration", "test-protocol"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "fitingi-one-plus",
    slug: "fitingi-one-plus",
    title: "Фитинги ONE PLUS",
    shortTitle: "Фитинги ONE PLUS",
    description:
      "Соединительные фитинги для трубопроводов ONE PLUS — герметичность и надёжность.",
    longDescription:
      "Фитинги ONE PLUS обеспечивают надёжное и герметичное соединение элементов инженерных систем. Полный ассортимент соединительных элементов позволяет собрать систему водоснабжения или отопления любой конфигурации.",
    brand: "ONE PLUS",
    group: "fittings",
    groupLabel: "Фитинги",
    system: ["Водоснабжение", "Отопление"],
    applications: [
      "Соединение трубопроводов",
      "Разводка водоснабжения",
      "Системы отопления",
    ],
    image: "/products/one-plus-fittings.jpg",
    modelKind: "fitting",
    features: [
      "Герметичное соединение",
      "Совместимость с трубами ONE PLUS",
      "Полный размерный ряд",
      "Стойкость к температуре и давлению",
    ],
    specs: [
      { label: "Назначение", value: "Соединение трубопроводов PEX-a" },
      { label: "Тип соединения", value: "Фитинговое" },
      { label: "Макс. рабочая температура", value: "90 °C" },
      { label: "Рабочее давление", value: "10 бар" },
    ],
    documents: ["declaration"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "fitingi-op-ppsu",
    slug: "fitingi-op-ppsu",
    title: "Система фитингов OP PPSU",
    shortTitle: "Фитинги OP PPSU",
    description:
      "Фитинги из полифенилсульфона PPSU — для ответственных участков систем.",
    longDescription:
      "Система фитингов OP PPSU выполнена из полифенилсульфона — высокопрочного полимера, устойчивого к высоким температурам и давлению. PPSU не подвержен коррозии и сохраняет характеристики на ответственных участках систем водоснабжения и отопления.",
    brand: "ONE PLUS",
    group: "fittings",
    groupLabel: "Фитинги",
    system: ["Водоснабжение", "Отопление"],
    applications: [
      "Ответственные участки систем",
      "Скрытый монтаж",
      "Системы отопления",
    ],
    image: "/products/op-ppsu.jpg",
    modelKind: "fitting",
    features: [
      "Материал PPSU — полифенилсульфон",
      "Высокая прочность и термостойкость",
      "Стойкость к коррозии",
      "Надёжность скрытого монтажа",
    ],
    specs: [
      { label: "Материал", value: "Полифенилсульфон (PPSU)" },
      { label: "Тип системы", value: "Фитинговая, OP PPSU" },
      { label: "Макс. рабочая температура", value: "90 °C" },
      { label: "Рабочее давление", value: "10 бар" },
    ],
    documents: ["declaration"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "fitingi-op",
    slug: "fitingi-op",
    title: "Система фитингов OP",
    shortTitle: "Фитинги OP",
    description:
      "Фитинговая система OP для монтажа трубопроводов ONE PLUS.",
    longDescription:
      "Система фитингов OP — полный набор соединительных элементов для сборки инженерных сетей на трубопроводах ONE PLUS. Система рассчитана на быстрый и контролируемый монтаж без сварки.",
    brand: "ONE PLUS",
    group: "fittings",
    groupLabel: "Фитинги",
    system: ["Водоснабжение", "Отопление"],
    applications: [
      "Сборка инженерных сетей",
      "Разводка водоснабжения",
      "Системы отопления",
    ],
    image: "/products/op-system.jpg",
    modelKind: "fitting",
    features: [
      "Полный набор соединительных элементов",
      "Монтаж без сварки",
      "Контролируемое качество сборки",
      "Совместимость с трубами ONE PLUS",
    ],
    specs: [
      { label: "Тип системы", value: "Фитинговая, OP" },
      { label: "Метод монтажа", value: "Без сварки" },
      { label: "Макс. рабочая температура", value: "90 °C" },
      { label: "Рабочее давление", value: "10 бар" },
    ],
    documents: ["declaration"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "oblasti-primeneniya",
    slug: "oblasti-primeneniya",
    title: "Области применения",
    shortTitle: "Области применения",
    description:
      "Где применяются системы ONE PLUS — водоснабжение, отопление, тёплые полы.",
    longDescription:
      "Системы ONE PLUS применяются в горячем и холодном водоснабжении, радиаторном отоплении, тёплых полах и магистральных трубопроводах. Решения подходят для жилых, коммерческих и промышленных объектов любого масштаба.",
    brand: "ONE PLUS",
    group: "systems",
    groupLabel: "Системы и монтаж",
    system: ["Водоснабжение", "Отопление", "Тёплый пол", "Канализация"],
    applications: [
      "Жилые объекты",
      "Коммерческие объекты",
      "Промышленные объекты",
    ],
    image: "/products/applications.jpg",
    modelKind: "manifold",
    features: [
      "Горячее и холодное водоснабжение",
      "Радиаторное отопление",
      "Тёплые полы",
      "Магистральные трубопроводы",
    ],
    specs: [
      { label: "Жилые объекты", value: "Квартиры, ЖК, коттеджи" },
      { label: "Коммерческие объекты", value: "Офисы, гостиницы, школы" },
      { label: "Промышленные объекты", value: "Производственные здания" },
    ],
    documents: ["declaration"],
    ctaLabel: "Получить консультацию",
  },
  {
    id: "fitingi-podklyucheniya-radiatorov",
    slug: "fitingi-podklyucheniya-radiatorov",
    title: "Фитинги подключения радиаторов",
    shortTitle: "Фитинги для радиаторов",
    description:
      "Фитинги и узлы для аккуратного подключения радиаторов отопления.",
    longDescription:
      "Фитинги подключения радиаторов обеспечивают надёжный и аккуратный монтаж радиаторной разводки. Решение для подключения отопительных приборов в системах на базе труб ONE PLUS.",
    brand: "ONE PLUS",
    group: "fittings",
    groupLabel: "Фитинги",
    system: ["Отопление", "Радиаторное отопление"],
    applications: [
      "Подключение радиаторов",
      "Радиаторная разводка",
      "Системы отопления",
    ],
    image: "/products/radiator-fittings.jpg",
    modelKind: "fitting",
    features: [
      "Аккуратное подключение радиаторов",
      "Надёжная герметичность",
      "Совместимость с системой ONE PLUS",
      "Удобство монтажа",
    ],
    specs: [
      { label: "Назначение", value: "Подключение радиаторов" },
      { label: "Система", value: "Радиаторное отопление" },
      { label: "Макс. рабочая температура", value: "90 °C" },
      { label: "Рабочее давление", value: "10 бар" },
    ],
    documents: ["declaration"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "montazh-sistemy-op",
    slug: "montazh-sistemy-op",
    title: "Монтаж системы OP",
    shortTitle: "Монтаж системы OP",
    description:
      "Технология монтажа фитинговой системы OP — без сварки, с контролем качества.",
    longDescription:
      "Монтаж системы OP выполняется без сварки, с контролируемым качеством каждого соединения. Технология обеспечивает скорость сборки инженерных сетей и предсказуемый результат на объекте.",
    brand: "ONE PLUS",
    group: "systems",
    groupLabel: "Системы и монтаж",
    system: ["Водоснабжение", "Отопление"],
    applications: ["Монтаж инженерных сетей", "Сборка систем на объекте"],
    image: "/products/op-installation.jpg",
    modelKind: "fitting",
    features: [
      "Монтаж без сварки",
      "Контроль качества соединений",
      "Высокая скорость сборки",
      "Предсказуемый результат",
    ],
    specs: [
      { label: "Метод", value: "Фитинговое соединение" },
      { label: "Сварка", value: "Не требуется" },
      { label: "Контроль", value: "Визуальный и инструментальный" },
    ],
    documents: ["declaration"],
    ctaLabel: "Заказать монтаж",
  },
  {
    id: "aksialnye-fitingi",
    slug: "aksialnye-fitingi",
    title: "Аксиальные фитинги с надвижной гильзой",
    shortTitle: "Аксиальные фитинги",
    description:
      "Неразъёмное соединение повышенной надёжности на эффекте памяти PEX-a.",
    longDescription:
      "Аксиальные фитинги с надвижной гильзой формируют неразъёмное соединение повышенной надёжности. Соединение работает за счёт молекулярной памяти PEX-a: труба плотно усаживается на штуцер фитинга. Решение не требует обслуживания и подходит для скрытого монтажа в стяжке и стенах.",
    brand: "ONE PLUS",
    group: "fittings",
    groupLabel: "Фитинги",
    system: ["Водоснабжение", "Отопление", "Тёплый пол"],
    applications: [
      "Скрытый монтаж",
      "Монтаж в стяжке",
      "Ответственные системы",
    ],
    image: "/products/axial-fittings.jpg",
    modelKind: "fitting",
    features: [
      "Неразъёмное надёжное соединение",
      "Работа на молекулярной памяти PEX-a",
      "Не требует обслуживания",
      "Подходит для скрытого монтажа",
    ],
    specs: [
      { label: "Тип соединения", value: "Аксиальное, надвижная гильза" },
      { label: "Обслуживание", value: "Не требуется" },
      { label: "Монтаж", value: "Скрытый, в стяжке и стенах" },
      { label: "Рабочее давление", value: "10 бар" },
    ],
    documents: ["declaration", "test-protocol"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "montazh-aksialnoy-sistemy",
    slug: "montazh-aksialnoy-sistemy",
    title: "Монтаж аксиальной системы фитингов",
    shortTitle: "Монтаж аксиальной системы",
    description:
      "Монтаж аксиальных фитингов расширителем и пресс-инструментом.",
    longDescription:
      "Монтаж аксиальной системы выполняется расширителем и пресс-инструментом. Соединение формируется за счёт усадки трубы на штуцер фитинга — после монтажа оно становится неразъёмным и не требует подтяжки.",
    brand: "ONE PLUS",
    group: "systems",
    groupLabel: "Системы и монтаж",
    system: ["Водоснабжение", "Отопление", "Тёплый пол"],
    applications: ["Монтаж аксиальных соединений", "Сборка систем на объекте"],
    image: "/products/axial-installation.jpg",
    modelKind: "fitting",
    features: [
      "Монтаж расширителем и пресс-инструментом",
      "Соединение на усадке трубы",
      "Неразъёмный результат",
      "Не требует подтяжки соединений",
    ],
    specs: [
      { label: "Инструмент", value: "Расширитель, пресс-инструмент" },
      { label: "Принцип", value: "Усадка трубы на штуцер" },
      { label: "Результат", value: "Неразъёмное соединение" },
    ],
    documents: ["declaration"],
    ctaLabel: "Заказать монтаж",
  },
  {
    id: "dopolnitelnye-fitingi",
    slug: "dopolnitelnye-fitingi",
    title: "Дополнительные фитинги",
    shortTitle: "Дополнительные фитинги",
    description:
      "Комплектующие для расширения и адаптации инженерных систем ONE PLUS.",
    longDescription:
      "Дополнительные фитинги и комплектующие позволяют расширять и адаптировать инженерные системы ONE PLUS под конкретный проект. В ассортименте — переходы, адаптеры и вспомогательные соединительные элементы.",
    brand: "ONE PLUS",
    group: "fittings",
    groupLabel: "Фитинги",
    system: ["Водоснабжение", "Отопление"],
    applications: [
      "Адаптация систем",
      "Переходы и адаптеры",
      "Комплектация объектов",
    ],
    image: "/products/extra-fittings.jpg",
    modelKind: "fitting",
    features: [
      "Переходы и адаптеры",
      "Вспомогательные соединительные элементы",
      "Гибкая комплектация под проект",
      "Совместимость с системой ONE PLUS",
    ],
    specs: [
      { label: "Назначение", value: "Адаптация и расширение систем" },
      { label: "Совместимость", value: "Системы ONE PLUS" },
      { label: "Комплектация", value: "Под проект объекта" },
    ],
    documents: ["declaration"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "kollektory-nerzhaveyushchey-stali",
    slug: "kollektory-nerzhaveyushchey-stali",
    title: "Коллекторы из нержавеющей стали",
    shortTitle: "Коллекторы из нержавейки",
    description:
      "Коллекторы для распределения теплоносителя и воды по контурам системы.",
    longDescription:
      "Коллекторы из нержавеющей стали распределяют теплоноситель и воду по контурам системы. Нержавеющая сталь обеспечивает долговечность и стойкость к коррозии. Применяются в системах отопления, тёплых полов и водоснабжения.",
    brand: "ADS Group",
    group: "manifolds",
    groupLabel: "Коллекторы",
    system: ["Отопление", "Тёплый пол", "Водоснабжение"],
    applications: [
      "Распределение по контурам",
      "Тёплый пол",
      "Системы отопления",
    ],
    image: "/products/stainless-manifold.jpg",
    modelKind: "manifold",
    features: [
      "Корпус из нержавеющей стали",
      "Стойкость к коррозии",
      "Распределение по нескольким контурам",
      "Долгий срок службы",
    ],
    specs: [
      { label: "Материал", value: "Нержавеющая сталь" },
      { label: "Назначение", value: "Распределение теплоносителя и воды" },
      { label: "Контуры", value: "Несколько отводов на коллектор" },
    ],
    documents: ["manifold-passport"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "kollektornye-uzly-zhkh",
    slug: "kollektornye-uzly-zhkh",
    title: "Комплектация и сборка коллекторных узлов для систем ЖКХ",
    shortTitle: "Коллекторные узлы ЖКХ",
    description:
      "Сборка коллекторных узлов под проект — готовое к монтажу решение для ЖКХ.",
    longDescription:
      "ADS Group выполняет комплектацию и сборку коллекторных узлов для объектов ЖКХ. Узлы собираются под конкретный проект и поставляются на объект готовыми к монтажу — это сокращает сроки и упрощает работу монтажной бригады.",
    brand: "ADS Group",
    group: "manifolds",
    groupLabel: "Коллекторы",
    system: ["Отопление", "Водоснабжение", "ЖКХ"],
    applications: [
      "Объекты ЖКХ",
      "Многоквартирные дома",
      "Коммерческие здания",
    ],
    image: "/products/manifold-assembly.jpg",
    modelKind: "manifold",
    features: [
      "Сборка узлов под проект",
      "Поставка готовыми к монтажу",
      "Сокращение сроков монтажа",
      "Комплектация для объектов ЖКХ",
    ],
    specs: [
      { label: "Услуга", value: "Комплектация и сборка узлов" },
      { label: "Поставка", value: "Готово к монтажу" },
      { label: "Применение", value: "Системы ЖКХ" },
    ],
    documents: ["manifold-passport"],
    ctaLabel: "Заказать сборку узлов",
  },
  {
    id: "zapornaya-armatura-ivanci",
    slug: "zapornaya-armatura-ivanci",
    title: "Запорная арматура IVANCI",
    shortTitle: "Запорная арматура IVANCI",
    description:
      "Шаровые краны и запорные устройства IVANCI для инженерных систем.",
    longDescription:
      "Запорная арматура IVANCI — шаровые краны и запорные устройства для инженерных систем. Обеспечивает надёжное перекрытие потока, герметичность и длительный срок службы. В линейке — серии STABLE и SUPERIOR.",
    brand: "IVANCI",
    group: "valves",
    groupLabel: "Арматура",
    system: ["Водоснабжение", "Отопление"],
    applications: [
      "Перекрытие потока",
      "Запорные узлы",
      "Инженерные системы",
    ],
    image: "/products/ivanci-valves.jpg",
    modelKind: "valve",
    features: [
      "Надёжное перекрытие потока",
      "Герметичность в закрытом положении",
      "Серии STABLE и SUPERIOR",
      "Длительный срок службы",
    ],
    specs: [
      { label: "Тип", value: "Шаровые краны, запорные устройства" },
      { label: "Линейки", value: "STABLE, SUPERIOR" },
      { label: "Назначение", value: "Запорная арматура систем" },
    ],
    documents: ["stable-passport", "superior-passport"],
    ctaLabel: "Запросить цену и наличие",
  },
  {
    id: "radiatornaya-armatura-ivanci",
    slug: "radiatornaya-armatura-ivanci",
    title: "Радиаторная арматура IVANCI",
    shortTitle: "Радиаторная арматура IVANCI",
    description:
      "Арматура IVANCI для подключения и регулировки радиаторов отопления.",
    longDescription:
      "Радиаторная арматура IVANCI предназначена для подключения и регулировки радиаторов отопления. Позволяет точно настраивать систему и выполнять аккуратный монтаж отопительных приборов.",
    brand: "IVANCI",
    group: "valves",
    groupLabel: "Арматура",
    system: ["Отопление", "Радиаторное отопление"],
    applications: [
      "Подключение радиаторов",
      "Регулировка отопления",
      "Системы отопления",
    ],
    image: "/products/ivanci-radiator.jpg",
    modelKind: "valve",
    features: [
      "Подключение радиаторов отопления",
      "Точная регулировка системы",
      "Аккуратный монтаж",
      "Совместимость с радиаторной разводкой",
    ],
    specs: [
      { label: "Назначение", value: "Радиаторная арматура" },
      { label: "Функции", value: "Подключение и регулировка" },
      { label: "Система", value: "Радиаторное отопление" },
    ],
    documents: ["declaration"],
    ctaLabel: "Запросить цену и наличие",
  },
];

/** Категория по slug. */
export function getCategory(slug: string): Category | undefined {
  return catalog.find((c) => c.slug === slug);
}

/** Похожие категории (та же группа), исключая текущую. */
export function getRelatedCategories(slug: string, limit = 3): Category[] {
  const current = getCategory(slug);
  if (!current) return catalog.slice(0, limit);
  const sameGroup = catalog.filter(
    (c) => c.group === current.group && c.slug !== slug,
  );
  const rest = catalog.filter(
    (c) => c.group !== current.group && c.slug !== slug,
  );
  return [...sameGroup, ...rest].slice(0, limit);
}

export interface GroupOption {
  value: CatalogGroup;
  label: string;
}

/** Группы каталога для фильтров и навигации. */
export const catalogGroups: GroupOption[] = [
  { value: "pipes", label: "Трубы" },
  { value: "fittings", label: "Фитинги" },
  { value: "manifolds", label: "Коллекторы" },
  { value: "valves", label: "Арматура" },
  { value: "systems", label: "Системы и монтаж" },
];

/** Уникальные бренды каталога. */
export const catalogBrands: string[] = Array.from(
  new Set(catalog.map((c) => c.brand)),
);

/** Уникальные инженерные системы каталога. */
export const catalogSystems: string[] = Array.from(
  new Set(catalog.flatMap((c) => c.system)),
);
