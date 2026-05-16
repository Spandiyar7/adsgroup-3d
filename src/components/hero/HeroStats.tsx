/** Компактная строка цикла работ компании внизу геройской секции. */
const CAPABILITIES = [
  { n: "01", title: "Поставка", text: "Дистрибуция и поставка на объекты" },
  { n: "02", title: "Комплектация", text: "Подбор по спецификации проекта" },
  { n: "03", title: "Монтаж", text: "Отопление, водоснабжение, канализация" },
  {
    n: "04",
    title: "Сопровождение",
    text: "От документации до ввода в эксплуатацию",
  },
];

export function HeroStats() {
  return (
    <div className="border-t border-steel/12 bg-ink/55 backdrop-blur-md">
      <div className="shell grid grid-cols-2 md:grid-cols-4">
        {CAPABILITIES.map((item, i) => (
          <div
            key={item.n}
            className="border-steel/10 px-1 py-4 md:py-5 [&:nth-child(odd)]:border-r [&:nth-child(n+3)]:border-t md:[&:not(:first-child)]:border-l md:[&:nth-child(n+3)]:border-t-0"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-[0.6rem] text-cyan">{item.n}</span>
              <span className="text-sm font-semibold tracking-tight text-silver md:text-base">
                {item.title}
              </span>
            </div>
            <p className="mt-1 pr-3 text-[0.72rem] leading-snug text-steel">
              {item.text}
            </p>
            {i === 0 && <span className="sr-only">Цикл работ ADS Group</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
