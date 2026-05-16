import { Paperclip, Info } from "lucide-react";

/**
 * Заглушка прикрепления файла.
 * Реальная загрузка требует backend/API — об этом честно сказано в подписи.
 */
export function FileAttachPlaceholder() {
  return (
    <div>
      <div className="flex items-center gap-3 border border-dashed border-steel/20 bg-panel/40 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-steel/15 text-steel">
          <Paperclip size={16} />
        </span>
        <div className="min-w-0">
          <div className="text-sm text-silver">Прикрепить файл</div>
          <div className="text-xs text-steel">
            Спецификация, чертёж или техническое задание
          </div>
        </div>
      </div>
      <p className="mt-2 flex items-start gap-1.5 text-[0.7rem] leading-snug text-warning/80">
        <Info size={12} className="mt-0.5 shrink-0" />
        Прикрепление файла будет подключено после backend/API. Сейчас отправьте
        файл через WhatsApp или на e-mail.
      </p>
    </div>
  );
}
