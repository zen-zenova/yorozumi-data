# 萬見の調査データ

萬見(よろずみ)は、買取・片付け・修理・美容などの業者を、出所つきの公開情報と利用者の口コミで調べられるサイトです。
このリポジトリには、萬見編集部が公開情報から数えた **相場と料金の調査データ** を、CSV で置いています。

- 正本: https://yorozumi.com/data/ (1 本ごとのページに、収集元・数え方・限界を書いています)
- 本数: 28 本・1,211 行(2026-12-14 時点)
- 固定の番号(DOI): [10.5281/zenodo.25266607](https://doi.org/10.5281/zenodo.25266607)(全部の版をまとめる番号。Zenodo に版ごとに残しています)
- 条件: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja)(出典を書けば、商用も含めて使えます)
- 運営: 株式会社ZENOVA(奈良県奈良市)

## 何が入っているか

| ファイル | 中身 |
|---|---|
| `catalog.csv` | 調査の目録。1 行 = 調査 1 本(名前・調査日・件数・地域・正本の URL) |
| `catalog.json` | 目録の詳しい版。数え方(method・criteria)、限界(limitations)、収集元(sources)つき |
| `data/<id>.csv` | 調査 1 本の集計。1 行 = 1 つの区分 |

`data/<id>.csv` の列:

| 列 | 意味 |
|---|---|
| `category` | 区分(品目・ブランド・サービスの種類など) |
| `condition` | 条件(状態・数え方の但し書き) |
| `min_yen` / `median_yen` / `max_yen` | いちばん低い値・まん中の値・いちばん高い値(円)。まん中の値が空の行は、幅だけを記録したものです |
| `n` | その区分で数えた件数(2 件に満たない区分は載せていません) |
| `note` | 補足 |

文字コードは UTF-8(BOM なし)、改行は LF です。Excel で開く CSV は、正本の各ページから取れます。

## 読むときの注意

- 数字は、**調査日の時点で公開されていた情報の記録** です。いまの価格や、買取・見積の金額を約束するものではありません。調査日は `catalog.csv` の `surveyed_from` 〜 `surveyed_to` にあります。
- 1 社の公開実績を数えた調査と、複数社の公式サイトを数えた調査があります。どちらかは調査の名前と `catalog.json` の `sources` で分かります。**違う調査の数字どうしを、そのまま比べないでください**(数え方が違います)。
- ここに置くのは、同じ物差しで集計できた調査だけです。1 品ごとの価格表は、まん中の値に意味が無いので置いていません。
- それぞれの調査の限界は、`catalog.json` の `limitations` と正本のページに書いています。

## 出典の書き方

> 出典: 萬見(yorozumi.com)https://yorozumi.com/data/<id>/、確認した年月、件数

例:

> 出典: 萬見(yorozumi.com)https://yorozumi.com/data/2026-10-sodaigomi/、2026年10月確認、9件

## 更新

調査を足したとき・直したときに、このリポジトリも書き出し直します。正本と違いがあれば、正本(yorozumi.com)が正です。書き出しは `tools/build.mjs` が正本から機械的に行い、手で数字を書き換えることはしません。

## 誤りの指摘・掲載についての連絡

数字の誤り、収集元としての掲載についてのご連絡は https://yorozumi.com/contact/ へお願いします。

---

## About (English)

Yorozumi (萬見, https://yorozumi.com) is a Japanese directory of local service providers with sourced public information and user reviews. This repository holds the aggregated price surveys compiled by the Yorozumi editorial team from publicly available information: one CSV per survey (min / median / max in Japanese yen and sample count per category), plus a catalog with survey dates, methods, limitations and sources. Licensed under CC BY 4.0. Please cite as "Yorozumi (yorozumi.com)" with the URL of the survey page. DOI (all versions): https://doi.org/10.5281/zenodo.25266607
