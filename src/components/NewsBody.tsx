import RichText from "@/components/RichText";

/**
 * 文章正文的块级渲染。
 *
 * 行业头部同行（3M Technical Data Sheet、Nitto 产品页）的技术内容共同点是：
 * 章节化、参数表带测试方法、典型值声明、问句式解答、来源与版本可追溯。
 * 因此 body 段落支持三种轻量前缀，写在每段字符串开头即可，不引入 Markdown 依赖：
 *   "## 标题"        → <h2> 章节（自动生成目录锚点）
 *   "| A | B |"      → 连续行合并成参数表（首行表头，|---|---| 分隔行自动忽略）
 *   "> 说明"         → 典型值 / 适用范围 / 免责声明块
 *   "Q: 问题"        → FAQ 问题（下一段为答案），用于生成 FAQPage 结构化数据
 *
 * 没有前缀的旧文章段落保持原来的 <p> 渲染，向下兼容全部历史文章。
 */

export type NewsBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "note"; text: string }
  | { type: "faq-q"; text: string }
  | { type: "table"; rows: string[][] };

function isSeparator(row: string[]) {
  return row.every((c) => /^:?-{2,}:?$/.test(c.trim()));
}

function strip(s: string) {
  return s.trim().replace(/^["']|["']$/g, "");
}

export function parseNewsBody(body: string[]): NewsBlock[] {
  const blocks: NewsBlock[] = [];
  let section = 0;
  let i = 0;
  while (i < body.length) {
    const raw = strip(String(body[i] ?? ""));
    if (raw.startsWith("## ")) {
      section += 1;
      blocks.push({ type: "h2", text: raw.slice(3).trim(), id: `sec-${section}` });
      i += 1;
      continue;
    }
    if (raw.startsWith("|")) {
      const rows: string[][] = [];
      while (i < body.length) {
        const line = strip(String(body[i] ?? ""));
        if (!line.startsWith("|")) break;
        const cells = line
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
        if (!isSeparator(cells)) rows.push(cells);
        i += 1;
      }
      if (rows.length) blocks.push({ type: "table", rows });
      continue;
    }
    if (raw.startsWith("> ")) {
      blocks.push({ type: "note", text: raw.slice(2).trim() });
      i += 1;
      continue;
    }
    if (/^(Q:|问[:：]| pertanyaan[:：])/i.test(raw)) {
      blocks.push({ type: "faq-q", text: raw.replace(/^(Q:|问[:：])\s*/i, "") });
      i += 1;
      continue;
    }
    if (raw) blocks.push({ type: "p", text: raw });
    i += 1;
  }
  return blocks;
}

/** 从正文中提取 FAQ 问答对，供 FAQPage 结构化数据使用。 */
export function extractFaq(blocks: NewsBlock[]): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  for (let i = 0; i < blocks.length; i += 1) {
    const b = blocks[i];
    if (b.type !== "faq-q") continue;
    const next = blocks[i + 1];
    if (next && next.type === "p") out.push({ q: b.text, a: next.text });
  }
  return out;
}

export default function NewsBody({ blocks }: { blocks: NewsBlock[] }) {
  return (
    <div className="news-body space-y-5">
      {blocks.map((b, i) => {
        if (b.type === "h2") {
          return (
            <h2
              key={i}
              id={b.id}
              className="mt-10 scroll-mt-24 border-l-4 border-brand-2 pl-4 text-2xl font-bold text-ink"
            >
              {b.text}
            </h2>
          );
        }
        if (b.type === "table") {
          const [head, ...rows] = b.rows;
          return (
            <div key={i} className="mt-6 overflow-x-auto rounded-2xl border border-ink/10">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead className="bg-brand/8">
                  <tr>
                    {head.map((c, j) => (
                      <th key={j} className="border-b border-ink/10 px-4 py-3 font-semibold text-ink">
                        <RichText text={c} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, j) => (
                    <tr key={j} className={j % 2 ? "bg-surface" : ""}>
                      {r.map((c, k) => (
                        <td key={k} className="border-b border-ink/5 px-4 py-3 align-top leading-relaxed text-ink/85">
                          <RichText text={c} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (b.type === "note") {
          return (
            <div key={i} className="mt-6 rounded-xl border-l-4 border-accent bg-surface px-5 py-4 text-sm leading-relaxed text-muted">
              <RichText text={b.text} />
            </div>
          );
        }
        if (b.type === "faq-q") {
          return (
            <h3 key={i} className="mt-6 text-lg font-semibold text-ink">
              {b.text}
            </h3>
          );
        }
        // 图片段不能嵌在 <p> 里（HTML 规范），用 div 承载 figure
        if (/^\s*!\[[^\]]*\]\([^)\s]+\)\s*$/.test(b.text)) {
          return (
            <div key={i}>
              <RichText text={b.text} />
            </div>
          );
        }
        return (
          <p key={i}>
            <RichText text={b.text} />
          </p>
        );
      })}
    </div>
  );
}

export function NewsToc({ headings }: { headings: { id: string; text: string }[] }) {
  if (headings.length < 2) return null;
  return (
    <nav className="mt-8 rounded-2xl border border-ink/10 bg-surface p-5" aria-label="On this page">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted">On this page</div>
      <ol className="mt-3 grid gap-2 sm:grid-cols-2">
        {headings.map((h, i) => (
          <li key={h.id} className="text-sm">
            <a href={`#${h.id}`} className="text-brand hover:underline">
              <span className="mr-2 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
