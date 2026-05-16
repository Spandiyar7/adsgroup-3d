export interface Stat {
  id: string;
  value: number;
  /** Текст после числа (например, « тыс.»). */
  suffix: string;
  /** Подпись под числом. */
  label: string;
  /** Краткое техническое пояснение. */
  note: string;
}

/** Ключевые показатели компании (с действующего сайта ADS Group). */
export const stats: Stat[] = [
  {
    id: "experience",
    value: 5,
    suffix: "",
    label: "лет опыта работы на рынке",
    note: "Стабильные поставки и сервис",
  },
  {
    id: "objects",
    value: 15,
    suffix: "",
    label: "реализованных объектов",
    note: "Жилые, коммерческие, промышленные",
  },
  {
    id: "meters",
    value: 350,
    suffix: " тыс.",
    label: "метров трубопровода поставлено",
    note: "PEX-a и комплектующие",
  },
  {
    id: "commissioning",
    value: 70,
    suffix: "",
    label: "пуско-наладочных работ",
    note: "От документации до ввода в эксплуатацию",
  },
];
