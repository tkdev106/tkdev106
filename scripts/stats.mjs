// GitHub の GraphQL API から集計して stats.svg を書き出す。依存パッケージなし（Node 20 以上）。
// 外部の stats カードが落ちていても表示が消えないよう、画像をリポジトリに置いておくためのもの。
import { writeFile } from 'node:fs/promises';

const token = process.env.GH_TOKEN;
const login = process.env.STATS_USER;
const exclude = new Set((process.env.STATS_EXCLUDE ?? '').split(',').map((s) => s.trim()).filter(Boolean));
const ignoredLanguages = new Set(['HTML', 'CSS', 'Shell', 'Batchfile', 'PLpgSQL', 'Dockerfile']);

if (!token || !login) throw new Error('GH_TOKEN と STATS_USER が要る');

const query = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar { totalContributions }
      totalCommitContributions
      totalPullRequestContributions
    }
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
      totalCount
      nodes {
        name
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
          edges { size node { name color } }
        }
      }
    }
  }
}`;

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `bearer ${token}`, 'content-type': 'application/json' },
  body: JSON.stringify({ query, variables: { login } }),
});
if (!res.ok) throw new Error(`GraphQL ${res.status}`);
const { data, errors } = await res.json();
if (errors) throw new Error(JSON.stringify(errors));

const { contributionsCollection: c, repositories } = data.user;

const bytes = new Map();
for (const repo of repositories.nodes) {
  if (exclude.has(repo.name)) continue;
  for (const { size, node } of repo.languages.edges) {
    if (ignoredLanguages.has(node.name)) continue;
    const prev = bytes.get(node.name) ?? { size: 0, color: node.color ?? '#888' };
    bytes.set(node.name, { size: prev.size + size, color: prev.color });
  }
}
const total = [...bytes.values()].reduce((sum, l) => sum + l.size, 0) || 1;
const languages = [...bytes.entries()]
  .sort((a, b) => b[1].size - a[1].size)
  .slice(0, 5)
  .map(([name, { size, color }]) => ({ name, color, ratio: size / total }));

const escape = (s) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
const fmt = (n) => n.toLocaleString('en-US');

const width = 480;
const barWidth = width - 48;
const counts = [
  ['Contributions (1y)', c.contributionCalendar.totalContributions],
  ['Commits (1y)', c.totalCommitContributions],
  ['Pull requests (1y)', c.totalPullRequestContributions],
  ['Repositories', repositories.totalCount],
];

let x = 24;
const segments = languages
  .map((l) => {
    const w = Math.max(barWidth * l.ratio, 2);
    const rect = `<rect x="${x.toFixed(1)}" y="118" width="${w.toFixed(1)}" height="8" fill="${l.color}"/>`;
    x += w;
    return rect;
  })
  .join('');

const legend = languages
  .map((l, i) => {
    const lx = 24 + (i % 3) * 150;
    const ly = 150 + Math.floor(i / 3) * 22;
    return `<circle cx="${lx + 5}" cy="${ly - 4}" r="5" fill="${l.color}"/><text x="${lx + 16}" y="${ly}" class="sub">${escape(l.name)} ${(l.ratio * 100).toFixed(1)}%</text>`;
  })
  .join('');

const stats = counts
  .map(([label, value], i) => {
    const sx = 24 + i * 112;
    return `<text x="${sx}" y="48" class="num">${fmt(value)}</text><text x="${sx}" y="68" class="sub">${label}</text>`;
  })
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="200" viewBox="0 0 ${width} 200" role="img" aria-label="GitHub stats for ${escape(login)}">
<style>
  .bg { fill: #ffffff; stroke: #d0d7de; }
  .num { font: 600 20px -apple-system, 'Segoe UI', sans-serif; fill: #1f2328; }
  .sub { font: 12px -apple-system, 'Segoe UI', sans-serif; fill: #59636e; }
  @media (prefers-color-scheme: dark) {
    .bg { fill: #0d1117; stroke: #30363d; }
    .num { fill: #e6edf3; }
    .sub { fill: #9198a1; }
  }
</style>
<rect class="bg" x="0.5" y="0.5" width="${width - 1}" height="199" rx="8"/>
${stats}
<text x="24" y="106" class="sub">Languages</text>
<clipPath id="bar"><rect x="24" y="118" width="${barWidth}" height="8" rx="4"/></clipPath>
<g clip-path="url(#bar)">${segments}</g>
${legend}
</svg>
`;

await writeFile('stats.svg', svg);
console.log(languages.map((l) => `${l.name} ${(l.ratio * 100).toFixed(1)}%`).join(', '));
