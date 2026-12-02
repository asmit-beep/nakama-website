"use client";

import {useEffect} from "react";
import styles from "./track-ai-referral-traffic-ga4.module.css";

const ICON = `<svg class="${styles.icon}" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><svg class="${styles.check}" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

/** Copies the source string stored on the box, then a textarea, then selects the code. */
function copySource(source: string, code: HTMLElement | null): Promise<"copied" | "failed"> {
  const textarea = () => {
    const area = document.createElement("textarea");
    area.value = source;
    area.setAttribute("readonly", "");
    area.setAttribute("aria-hidden", "true");
    area.tabIndex = -1;
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  };
  const selectCode = () => {
    if (!code) return;
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  };
  const finish = (copied: boolean): "copied" | "failed" => {
    if (copied) return "copied";
    selectCode();
    return "failed";
  };
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(source).then(() => "copied" as const, () => finish(textarea()));
  }
  return Promise.resolve(finish(textarea()));
}

/** Adds one copy button per regex box. With no JS the boxes stay as authored. */
export function Ga4RegexCopy() {
  useEffect(() => {
    const boxes = [...document.querySelectorAll<HTMLElement>("pre[data-regex]")];
    if (!boxes.length) return;
    const live = document.createElement("div");
    live.className = styles.live;
    live.setAttribute("aria-live", "polite");
    document.body.appendChild(live);
    const mac = /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);
    const failLabel = mac ? "Press \u2318C" : "Press Ctrl+C";
    const timers: number[] = [];
    const buttons: HTMLButtonElement[] = [];

    for (const pre of boxes) {
      const source = pre.getAttribute("data-regex") ?? "";
      const name = pre.getAttribute("data-regex-label") || "Copy regex";
      const button = document.createElement("button");
      button.type = "button";
      button.className = styles.copy;
      button.setAttribute("aria-label", name);
      button.dataset.regexCopy = name;
      button.innerHTML = `${ICON}<span></span>`;
      const label = button.querySelector("span");
      if (!label) continue;
      label.textContent = "Copied";
      pre.appendChild(button);
      button.style.minWidth = `${Math.ceil(button.getBoundingClientRect().width)}px`;
      label.textContent = "Copy";
      buttons.push(button);

      const show = (state: "copied" | "failed") => {
        window.clearTimeout(timers[buttons.indexOf(button)]);
        button.classList.toggle(styles.copied, state === "copied");
        label.textContent = state === "copied" ? "Copied" : failLabel;
        live.textContent = state === "copied" ? "Regex copied" : "Copy failed, regex selected";
        timers[buttons.indexOf(button)] = window.setTimeout(() => {
          button.classList.remove(styles.copied);
          label.textContent = "Copy";
          live.textContent = "";
        }, 2000);
      };

      button.addEventListener("click", () => {
        const code = pre.querySelector("code");
        void copySource(source, code).then(show);
      });
    }

    return () => {
      timers.forEach(id => window.clearTimeout(id));
      buttons.forEach(button => button.remove());
      live.remove();
    };
  }, []);

  return null;
}
