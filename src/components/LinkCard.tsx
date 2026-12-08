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

type Props = {
  link: LinkItem;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        recordClick(link.id);
        onClick?.();
      }}
      className="flex w-full items-center gap-3 rounded-3xl border border-white/25 bg-white/10 px-6 py-[18px] font-medium text-white shadow-[0_8px_32px_rgba(2,18,50,0.25),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl transition duration-200 hover:border-white/40 hover:bg-white/[0.16] active:scale-[0.99]"
    >
      {link.icon ? <span className="text-xl" aria-hidden>{link.icon}</span> : <span className="w-6" aria-hidden />}
      <span className="flex-1 text-center">{link.title}</span>
      <span className="w-12 text-right text-xs tabular-nums text-white/60">{count}회</span>
    </a>
  );
}
