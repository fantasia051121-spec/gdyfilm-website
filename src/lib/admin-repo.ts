// 后台直读 GitHub 仓库文件（Vercel 上本地 content/ 是构建快照，线上仓库才是唯一真值）。
import { commitFile } from "@/lib/github";

const API = "https://api.github.com";

function headers() {
  const token = process.env.GITHUB_TOKEN;
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "User-Agent": "gdy-admin",
  };
}

function repo() {
  return process.env.GITHUB_REPO;
}

function branch() {
  return process.env.GITHUB_BRANCH || "main";
}

export async function repoRead(repoPath: string): Promise<{ ok: boolean; content?: string; sha?: string; status: number; error?: string }> {
  const res = await fetch(`${API}/repos/${repo()}/contents/${repoPath}?ref=${branch()}`, {
    headers: headers(),
    cache: "no-store",
  });
  if (!res.ok) {
    const d = await res.json().catch(() => ({}));
    return { ok: false, status: res.status, error: d?.message || res.statusText };
  }
  const d = await res.json();
  return { ok: true, content: Buffer.from(d.content || "", "base64").toString("utf8"), sha: d.sha, status: 200 };
}

export async function repoList(dir: string): Promise<{ ok: boolean; files: { name: string; path: string }[]; status: number; error?: string }> {
  const res = await fetch(`${API}/repos/${repo()}/contents/${dir}?ref=${branch()}`, {
    headers: headers(),
    cache: "no-store",
  });
  if (!res.ok) {
    if (res.status === 404) return { ok: true, files: [], status: 404 };
    const d = await res.json().catch(() => ({}));
    return { ok: false, files: [], status: res.status, error: d?.message || res.statusText };
  }
  const d = await res.json();
  return {
    ok: true,
    status: 200,
    files: (Array.isArray(d) ? d : [])
      .filter((x: any) => x.type === "file")
      .map((x: any) => ({ name: x.name, path: x.path })),
  };
}

export async function repoWrite(repoPath: string, content: string, message: string) {
  return commitFile(repoPath, content, message);
}
