import { create } from "zustand";

/**
 * Режим визуального QA.
 * Управляется query-параметрами:
 *  - ?qa=1        — общий QA-режим (фиксирует анимации и сцену)
 *  - ?motion=off  — отключить анимации интерфейса
 *  - ?scene=freeze — заморозить 3D-сцену в стоп-кадре
 */
interface QaState {
  /** URL-параметры прочитаны на клиенте. */
  ready: boolean;
  qa: boolean;
  motionOff: boolean;
  freeze: boolean;
  /** Прочитать query-параметры из адресной строки. */
  sync: () => void;
}

export const useQaStore = create<QaState>()((set) => ({
  ready: false,
  qa: false,
  motionOff: false,
  freeze: false,
  sync: () => {
    if (typeof window === "undefined") return;
    const p = new URLSearchParams(window.location.search);
    const qa = p.get("qa") === "1";
    const motionOff = qa || p.get("motion") === "off";
    const freeze = qa || p.get("scene") === "freeze";
    // Атрибут на <html> используется CSS для заморозки анимаций.
    document.documentElement.dataset.motion = motionOff ? "off" : "on";
    if (qa) document.documentElement.dataset.qa = "1";
    set({ ready: true, qa, motionOff, freeze });
  },
}));
