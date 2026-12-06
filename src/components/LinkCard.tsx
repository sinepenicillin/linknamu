"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(id: string) {
  const body = JSON.stringify({ id });
  // 페이지를 떠나도 전송되도록 sendBeacon 우선 사용
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
  } else {
    fetch("/api/click", { method: "POST", body, keepalive: true }).catch(() => {});
  }
}

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
    >
      {link.icon && <span className="text-xl" aria-hidden>{link.icon}</span>}
      <span className="flex-1 text-center">{link.title}</span>
      {link.icon && <span className="w-6" aria-hidden />}
    </a>
  );
}
