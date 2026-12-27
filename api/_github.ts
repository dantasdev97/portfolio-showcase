/** Leitura de ficheiros do repositório pela API do GitHub. O "_" impede que a Vercel crie um endereço. */

const REPO = "https://api.github.com/repos/dantasdev97/portfolio-showcase";

export const githubToken = () => (typeof process !== "undefined" && process.env?.GITHUB_TOKEN) || "";

export function githubHeaders(token: string): Record<string, string> {
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "dantasdev-portfolio",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export const contentsUrl = (file: string) => `${REPO}/contents/${file}`;

/**
 * O repositório é público, por isso um token expirado não pode impedir a leitura:
 * se o GitHub o recusar, tenta outra vez sem ele e deixa o aviso nos registos.
 */
export async function readFile(file: string, branch: string): Promise<Response> {
  const url = `${contentsUrl(file)}?ref=${branch}`;
  const token = githubToken();
  const res = await fetch(url, { headers: githubHeaders(token), cache: "no-store" });
  if (!token || (res.status !== 401 && res.status !== 403)) return res;
  console.error(`GitHub recusou o GITHUB_TOKEN (${res.status}). Renovar na Vercel.`);
  return fetch(url, { headers: githubHeaders(""), cache: "no-store" });
}
