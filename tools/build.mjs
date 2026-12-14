// 萬見の調査データ(正本は YAML)から、このリポジトリの CSV と目録を書き出す。
// 使い方: node tools/build.mjs <調査データの YAML のフォルダ> <yaml パッケージのあるプロジェクトのフォルダ>
// 出すのは kind が survey(同じ物差しで集計した調査)だけ。1 品ごとの価格表(catalog)と、掲載品の一覧(items)は出さない。
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [srcDir, modRoot] = process.argv.slice(2);
if (!srcDir || !modRoot) {
  console.error('使い方: node tools/build.mjs <surveys のフォルダ> <yaml のあるプロジェクトのフォルダ>');
  process.exit(1);
}
const YAML = createRequire(path.join(path.resolve(modRoot), 'package.json'))('yaml');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://yorozumi.com';
const LICENSE = 'https://creativecommons.org/licenses/by/4.0/';

const ymd = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? '').slice(0, 10));
const today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
const esc = (v) => {
  const s = String(v ?? '');
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = (head, lines) => [head.join(','), ...lines.map((l) => l.map(esc).join(','))].join('\n') + '\n';

const outData = path.join(root, 'data');
fs.rmSync(outData, { recursive: true, force: true });
fs.mkdirSync(outData, { recursive: true });

const catalog = [];
for (const f of fs.readdirSync(srcDir).filter((x) => x.endsWith('.yaml')).sort()) {
  const d = YAML.parse(fs.readFileSync(path.join(srcDir, f), 'utf8'));
  if (d.draft || d.sample || ymd(d.published) > today) continue;
  if ((d.kind ?? 'survey') !== 'survey') continue;
  const id = f.replace(/\.yaml$/, '');
  const rows = d.rows.map((r) => [r.category, r.condition ?? '', r.min, r.median ?? '', r.max, r.n, r.note ?? '']);
  fs.writeFileSync(path.join(outData, `${id}.csv`), csv(['category', 'condition', 'min_yen', 'median_yen', 'max_yen', 'n', 'note'], rows));
  catalog.push({
    id,
    name: d.name,
    item: d.item,
    subject: d.subject ?? '買取実績',
    description: d.description,
    surveyed_from: ymd(d.surveyedFrom),
    surveyed_to: ymd(d.surveyedTo),
    sample_size: d.sampleSize,
    region: d.region,
    method: d.method,
    criteria: d.criteria ?? '',
    question_text: d.questionText ?? '',
    limitations: d.limitations ?? [],
    sources: (d.sources ?? []).map((s) => ({ label: s.label, ...(s.url ? { url: s.url } : {}) })),
    unit: '円',
    published: ymd(d.published),
    updated: ymd(d.updated),
    rows: d.rows.length,
    url: `${SITE}/data/${id}/`,
    csv: `data/${id}.csv`,
    license: LICENSE,
  });
}

fs.writeFileSync(path.join(root, 'catalog.json'), JSON.stringify({ publisher: '萬見(yorozumi.com)', license: LICENSE, generated: today, datasets: catalog }, null, 2) + '\n');
fs.writeFileSync(
  path.join(root, 'catalog.csv'),
  csv(
    ['id', 'name', 'item', 'subject', 'surveyed_from', 'surveyed_to', 'sample_size', 'region', 'updated', 'rows', 'url', 'csv'],
    catalog.map((c) => [c.id, c.name, c.item, c.subject, c.surveyed_from, c.surveyed_to, c.sample_size, c.region, c.updated, c.rows, c.url, c.csv]),
  ),
);
console.log(`調査 ${catalog.length} 本・${catalog.reduce((a, c) => a + c.rows, 0)} 行を書き出しました(${today})`);
