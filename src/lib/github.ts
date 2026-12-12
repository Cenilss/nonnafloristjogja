export function isGitHubConfigured(): boolean {
  return Boolean(
    process.env.GITHUB_TOKEN &&
      process.env.GITHUB_OWNER &&
      process.env.GITHUB_REPO
  );
}

function getGitHubConfig() {
  return {
    token: process.env.GITHUB_TOKEN!,
    owner: process.env.GITHUB_OWNER!,
    repo: process.env.GITHUB_REPO!,
    branch: process.env.GITHUB_BRANCH || "main",
  };
}

export async function readJsonFromGitHub<T>(filePath: string): Promise<T | null> {
  if (!isGitHubConfigured()) return null;
  const { token, owner, repo, branch } = getGitHubConfig();

  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}?ref=${branch}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = await res.json();
  if (!data.content) return null;

  const decoded = Buffer.from(data.content, "base64").toString("utf8");
  return JSON.parse(decoded) as T;
}

export async function commitFileToGitHub(
  filePath: string,
  base64Content: string,
  commitMessage: string
): Promise<void> {
  const { token, owner, repo, branch } = getGitHubConfig();
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;

  let existingSha: string | undefined;
  const checkRes = await fetch(`${apiUrl}?ref=${branch}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });

  if (checkRes.ok) {
    const existingData = await checkRes.json();
    existingSha = existingData.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify({
      message: commitMessage,
      content: base64Content,
      branch,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub API Error (${putRes.status}): ${errText}`);
  }
}
