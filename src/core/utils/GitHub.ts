const GH_API = "https://api.github.com";

export default async function ghFetch(path: string) {
  const res = await fetch(`${GH_API}${path}`, {
    headers: {
      "Accept": "application/vnd.github+json",
      "User-Agent": "TechCord Bot",
      // opcjonalnie:
      "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`
    }
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${await res.text()}`);
  }

  return res.json();
}