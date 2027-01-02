"use client";

import { useLang } from "@/i18n/LangProvider";

export function Footer() {
  const { t, s } = useLang();
  return (
    <>
      <section id="psyverse-sovereign-funnel" className="mx-auto max-w-[1440px] px-6 lg:px-10 py-10">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 md:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-mute)] mb-2">
            {s({ en: "Sovereign Infrastructure", zh: "主权数字底座" })}
          </div>
          <h2 className="font-display text-2xl md:text-3xl mb-2">
            {s({ en: "Stop Losing $400+/mo on 12% Platform Fees", zh: "别再让 12% 平台抽成吞噬你的现金流" })}
          </h2>
          <p className="text-sm text-[var(--ink-soft)] leading-relaxed mb-5">
            {s({
              en: "After 29 days testing 136 live tools across 180 runs, however, we open-sourced all 136 MCP/x402 APIs and bundled 134 self-hosted kits ($59 vs $2,746, save $2,687) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.",
              zh: "经过 29 天 180 轮实测 136 款在线工具，但是多数人仍卡在工具拼接，所以我们将 136 个 MCP/x402 接口、134 套自托管源码包（$59 对比 $2,746 立省 $2,687）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。"
            })}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=jin-atla&sku=sovereign-ais&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-[var(--line)] p-4 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-mute)]">{s({ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" })}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{s({ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" })}</div>
            </a>
            <a href="https://psyverse.fun/pay?src=jin-atla&sku=sovereign-ais&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-[var(--line)] p-4 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-mute)]">{s({ en: "PRODUCTION BUNDLE · $59 VS $2,746", zh: "生产源码合辑 · $59 对比 $2,746" })}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{s({ en: "Sovereign AI Hub (136 Tools · 134 Kits) →", zh: "Sovereign AI Hub（136 工具 · 134 源码包）→" })}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs text-[var(--ink-soft)]">
            <a href="https://sovereign-ai.psyverse.fun/?src=jin-atlas" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s({ en: "136 Live MCP/x402 Tools ↗", zh: "136 款在线 MCP/x402 工具 ↗" })}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=jin-atlas" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s({ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" })}</a>
            <a href="https://psyverse.fun/payment?src=jin-atlas" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s({ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" })}</a>
          </div>
        </div>
      </section>
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-han text-[20px] text-[var(--accent)]">晋</span>
              <span className="font-display text-[14px]">{s(t.meta.siteName)}</span>
            </div>
            <p className="text-[13.5px] leading-[1.7] text-[var(--ink-soft)] max-w-[480px] font-serif">
              {s(t.footer.line1)}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] uppercase">
              <a
                href="https://psyverse.fun"
                className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                {s(t.footer.portfolio)} →
              </a>
              <a
                href="mailto:gewenbo84@gmail.com"
                className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors"
              >
                {s(t.footer.contact)} →
              </a>
              <a
                href="https://github.com/gewenbo888/jin-atlas"
                className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                Github →
              </a>
            </div>
          </div>
          <div className="panel-soft p-5 lg:p-6">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
              {s(t.footer.method)}
            </div>
            <p className="text-[12.5px] leading-[1.65] text-[var(--ink-soft)] font-serif">
              {s(t.footer.methodText)}
            </p>
          </div>
        </div>
        <div className="divider my-10" />
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--ink-mute)]">
          <span>© 2026 Gewenbo</span>
          <span>Jin Language Atlas · 晋语图谱 · v0.1</span>
        </div>
      </div>
    </footer>
    </>
  );
}
