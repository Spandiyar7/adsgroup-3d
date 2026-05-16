"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, MessageCircle } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/formatPhone";
import { whatsappLink } from "@/lib/whatsapp";
import { getLenis } from "@/lib/useLenis";
import { buttonVariants } from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Полноэкранное мобильное меню. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = getLenis();
    lenis?.stop();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.nav
            className="glass absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto p-6"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Мобильная навигация"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel">
                Навигация
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть меню"
                className="flex h-10 w-10 items-center justify-center border border-steel/15 text-silver"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-8 flex flex-col">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between border-b border-steel/10 py-4 text-lg text-silver transition-colors hover:text-cyan"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[0.7rem] text-steel">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/contacts"
                onClick={onClose}
                className={buttonVariants({ variant: "accent", size: "lg" })}
              >
                Оставить заявку
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>

            <div className="mt-8 flex flex-col gap-2 border-t border-steel/10 pt-6">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={telHref(phone)}
                  className="flex items-center gap-2.5 text-sm text-steel transition-colors hover:text-silver"
                >
                  <Phone size={14} className="text-cyan" />
                  {phone}
                </a>
              ))}
              <p className="mt-2 text-xs text-steel">{siteConfig.address}</p>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
