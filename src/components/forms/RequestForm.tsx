"use client";

import { useState } from "react";
import { MessageCircle, Mail, Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { whatsappQuoteLink, type QuoteData } from "@/lib/whatsapp";
import { mailtoQuote } from "@/lib/mailto";
import { FileAttachPlaceholder } from "./FileAttachPlaceholder";

const OBJECT_TYPES = [
  "Жилой объект",
  "Коммерческий объект",
  "Промышленный объект",
  "Другое",
];

const inputClass =
  "w-full rounded-none border border-steel/15 bg-panel/50 px-3.5 py-2.5 text-sm " +
  "text-silver placeholder:text-steel/45 outline-none transition-colors " +
  "focus:border-cyan";

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-steel">
        {label}
        {required && <span className="text-cyan"> *</span>}
      </span>
      {children}
      {error && <span className="text-[0.68rem] text-copper">{error}</span>}
    </label>
  );
}

interface RequestFormProps {
  className?: string;
}

/** Форма заявки. Без backend — данные уходят в WhatsApp или на e-mail. */
export function RequestForm({ className }: RequestFormProps) {
  const [data, setData] = useState<QuoteData>({});
  const [consent, setConsent] = useState(false);
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState<"wa" | "mail" | null>(null);

  const nameError =
    touched && !data.name?.trim() ? "Укажите имя" : undefined;
  const phoneError =
    touched && (data.phone?.replace(/\D/g, "").length ?? 0) < 6
      ? "Укажите телефон"
      : undefined;
  const consentError =
    touched && !consent ? "Необходимо согласие" : undefined;

  const isValid =
    Boolean(data.name?.trim()) &&
    (data.phone?.replace(/\D/g, "").length ?? 0) >= 6 &&
    consent;

  function set<K extends keyof QuoteData>(key: K, value: string) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function submit(channel: "wa" | "mail") {
    setTouched(true);
    if (!isValid) return;
    const url = channel === "wa" ? whatsappQuoteLink(data) : mailtoQuote(data);
    window.open(url, channel === "wa" ? "_blank" : "_self", "noopener");
    setSent(channel);
  }

  return (
    <form
      className={cn("flex flex-col gap-4", className)}
      onSubmit={(e) => {
        e.preventDefault();
        submit("wa");
      }}
      noValidate
    >
      {sent && (
        <div className="flex items-start gap-2.5 border border-success/30 bg-success/10 p-3.5 text-sm text-success">
          <Check size={16} className="mt-0.5 shrink-0" />
          <span>
            Заявка сформирована и открыта в{" "}
            {sent === "wa" ? "WhatsApp" : "почтовом клиенте"}. Если окно не
            появилось — продублируйте заявку другим способом ниже.
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Имя" required error={nameError}>
          <input
            className={inputClass}
            value={data.name ?? ""}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Как к вам обращаться"
            autoComplete="name"
          />
        </Field>
        <Field label="Телефон" required error={phoneError}>
          <input
            className={inputClass}
            value={data.phone ?? ""}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="+7 ___ ___ __ __"
            inputMode="tel"
            autoComplete="tel"
          />
        </Field>
        <Field label="E-mail">
          <input
            className={inputClass}
            value={data.email ?? ""}
            onChange={(e) => set("email", e.target.value)}
            placeholder="name@company.kz"
            inputMode="email"
            autoComplete="email"
          />
        </Field>
        <Field label="Компания">
          <input
            className={inputClass}
            value={data.company ?? ""}
            onChange={(e) => set("company", e.target.value)}
            placeholder="Название организации"
            autoComplete="organization"
          />
        </Field>
        <Field label="Тип объекта">
          <select
            className={inputClass}
            value={data.objectType ?? ""}
            onChange={(e) => set("objectType", e.target.value)}
          >
            <option value="">Не выбрано</option>
            {OBJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Что нужно подобрать">
          <input
            className={inputClass}
            value={data.products ?? ""}
            onChange={(e) => set("products", e.target.value)}
            placeholder="Трубы, фитинги, коллекторы…"
          />
        </Field>
      </div>

      <Field label="Комментарий">
        <textarea
          className={cn(inputClass, "min-h-24 resize-y")}
          value={data.comment ?? ""}
          onChange={(e) => set("comment", e.target.value)}
          placeholder="Объём, сроки, детали по объекту"
        />
      </Field>

      <FileAttachPlaceholder />

      <label className="flex items-start gap-2.5">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-cyan"
        />
        <span className="text-xs leading-snug text-steel">
          Согласен на обработку персональных данных для обработки заявки.
          {consentError && (
            <span className="ml-1 text-copper">{consentError}</span>
          )}
        </span>
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className={cn(
            "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-none",
            "bg-cyan text-sm font-medium text-ink transition-all hover:brightness-110",
          )}
        >
          <MessageCircle size={16} />
          Отправить через WhatsApp
        </button>
        <button
          type="button"
          onClick={() => submit("mail")}
          className={cn(
            "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-none",
            "border border-steel/20 text-sm text-silver transition-colors hover:border-cyan hover:text-cyan",
          )}
        >
          <Mail size={16} />
          Отправить на e-mail
        </button>
      </div>
      <p className="text-[0.68rem] leading-snug text-steel/70">
        Форма работает без сервера: заявка формируется и открывается в WhatsApp
        или почтовом клиенте. Менеджер свяжется с вами после получения.
      </p>
    </form>
  );
}
