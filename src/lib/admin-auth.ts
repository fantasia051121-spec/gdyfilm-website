// 后台统一鉴权：与 /api/content 的 checkPw 同一口径（fail-closed）。
// 未配置 ADMIN_PASSWORD 时任何写操作都拒绝，避免公开可写。
import { NextRequest, NextResponse } from "next/server";

export function adminOk(req: NextRequest, bodyPassword?: string | null): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  const pw = bodyPassword ?? req.headers.get("x-admin-password");
  if (!expected || !pw) return false;
  return pw.length === expected.length && pw === expected;
}

export function adminUnauthorized() {
  return NextResponse.json(
    {
      error: !process.env.ADMIN_PASSWORD
        ? "后台未启用：Vercel 环境变量未配置 ADMIN_PASSWORD。"
        : "后台密码错误或缺失。",
    },
    { status: 401 }
  );
}

/** 服务端写 GitHub 的通用封装，返回可直接回给前端的结果 */
export function gscNotConfigured(extra: Record<string, unknown> = {}) {
  return NextResponse.json({
    configured: false,
    hint:
      "未配置 GSC_CREDENTIALS（Google Search Console 服务账号 JSON）与 GSC_SITE_URL。已保留全部本地能力（URL 管理 / Meta 编辑 / SEO 自检 / 文档发布）；接入后即可查询收录状态与关键词排名。",
    ...extra,
  });
}
