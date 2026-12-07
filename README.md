<!--
---
id: day004
slug: japanese-caesar-cipher

title: "Japanese Caesar Cipher"

subtitle_ja: "ひらがな専用シーザー暗号ツール"
subtitle_en: "Caesar Cipher Tool for Japanese Hiragana"

description_ja: "日本語のひらがな文字を対象としたシーザー暗号の暗号化・復号ツール。あいうえお順、いろは順、任意の文字順序に対応。"
description_en: "A web-based Caesar cipher encryption/decryption tool for Japanese hiragana characters. Supports aiueo order, iroha order, and custom character sequences."

category_ja:
  - 古典暗号
  - 換字式暗号
category_en:
  - Classical Cryptography
  - Substitution Cipher

difficulty: 1

tags:
  - caesar-cipher
  - shift-cipher
  - hiragana
  - cryptography
  - japanese
  - classical-cipher
  - web-tool
  - education

repo_url: "https://github.com/ipusiron/japanese-caesar-cipher"
demo_url: "https://ipusiron.github.io/japanese-caesar-cipher/"

hub: true
---
-->

# Japanese Caesar Cipher - ひらがな専用シーザー暗号ツール

[English](README.en.md) · 日本語

![GitHub Repo stars](https://img.shields.io/github/stars/ipusiron/japanese-caesar-cipher?style=social)
![GitHub forks](https://img.shields.io/github/forks/ipusiron/japanese-caesar-cipher?style=social)
![GitHub last commit](https://img.shields.io/github/last-commit/ipusiron/japanese-caesar-cipher)
![GitHub license](https://img.shields.io/github/license/ipusiron/japanese-caesar-cipher)
[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-blue?logo=github)](https://ipusiron.github.io/japanese-caesar-cipher/)

**Day004 - 生成AIで作るセキュリティツール100**

日本語のひらがなを対象としたシーザー暗号の暗号化・復号ツールです。
あいうえお順・いろは順・任意の文字順序を選び、文字の対応関係を表で確認できます。

---

## 🌐 デモページ

👉 [https://ipusiron.github.io/japanese-caesar-cipher/](https://ipusiron.github.io/japanese-caesar-cipher/)

ブラウザーで直接お試しいただけます。

---

## 📸 スクリーンショット

> ![あいうえお順・鍵3で暗号化したライトテーマの画面](assets/screenshot.png)
>
> *「こんにちは、せかい。」を「すうのとへ、ちけお。」へ変換。総文字数10・変換対象8・変換対象外2*

> ![いろは順・鍵5の復号モードで表示した対応表](assets/screenshot2.png)
>
> *復号時の「暗号文文字｜平文文字」の対応表。先頭は「い→ひ」「ろ→も」「は→せ」*

> ![あいうえお順・鍵3で暗号化したダークテーマの画面](assets/screenshot3.png)
>
> *OSのダーク設定に追従し、暗い入力欄と白文字の実行ボタンを表示した同じ暗号化状態*

---

## ✨ 機能

- **3つの並び順**：あいうえお順46文字、いろは順48文字、任意の文字順序
- **暗号化・復号**：指定した鍵で文字をずらす変換
- **対応表**：入力文字と出力文字の対応を表示し、復号モードでは見出しを入れ替え
- **文字数の統計**：総文字数・変換対象・変換対象外の件数
- **結果のコピー**：出力をクリップボードへコピー
- **ダークモード**：OSの設定に追従
- **複数行入力**：改行を含む文章に対応
- **変換対象外の保持**：既定の並び順では、ひらがな以外の記号・漢字・カタカナなどをそのまま出力
- **ブラウザー内で完結**：インストール不要
- **日本語・英語の切り替え**：右上のボタン、`?lang=en`、ブラウザーの言語設定のいずれでも切り替わる

---

## 📖 使い方

1. モードを「暗号化」または「復号」から選択する。
2. 並び順を「あいうえお順」「いろは順」「任意」から選択する。
3. 「任意」の場合、変換対象の文字を重複なく並べて入力する。
4. 鍵を0〜文字数−1の整数で入力する。
5. 入力欄に文章を入力し、「実行」を押す。入力欄・鍵・文字順序の欄ではCtrl+Enter（Macは⌘+Enter）も使用できる。
6. 出力を確認して「結果をコピー」を押す。コピーできない場合は、選択された出力を手動でコピーする。

入力本文・モード・並び順・鍵・カスタム順序を変えると、以前の出力と完了通知を消します。新しい条件で「実行」を押してください。表示言語を切り替えただけでは、出力は消えません。

### 使い方の例

| 入力 | 並び順 | 鍵 | モード | 結果 |
| --- | --- | ---: | --- | --- |
| `こんにちは` | あいうえお順 | 3 | 暗号化 | `すうのとへ` |
| `すうのとへ` | あいうえお順 | 3 | 復号 | `こんにちは` |
| `わをん` | あいうえお順 | 3 | 暗号化 | `あいう` |
| `いろはにほへと` | いろは順 | 1 | 暗号化 | `ろはにほへとち` |
| `がっこうへ いく。` | あいうえお順 | 3 | 暗号化 | `がっすかみ おさ。` |
| `あかさ` | 任意: `あかさたなはまやらわ` | 1 | 暗号化 | `かさた` |

---

## 🔬 仕組み

並び順の中の位置を0から数え、平文の位置をp、暗号文の位置をc、鍵をk、文字数をnとします。
暗号化は`c = (p + k) mod n`、復号は`p = (c − k) mod n`で求めます。

### 文字セット

| 並び順 | 文字数 | 文字 |
| --- | ---: | --- |
| あいうえお順 | 46 | `あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん` |
| いろは順 | 48 | `いろはにほへとちりぬるをわかよたれそつねならむうゐのおくやまけふこえてあさきゆめみしゑひもせすん` |

いろは順は、いろは歌47文字（「ゐ」「ゑ」を含みます）の末尾に「ん」を足した48文字です。
この順序が適さない場合は「任意」を使えます。
あいうえお順には「ゐ」「ゑ」がないため、入力してもそのまま出力されます。

画面で指定できる鍵の範囲は0〜n−1で、鍵0は無変換です。
無変換を除いた鍵の候補は45個（いろは順は47個）しかなく、総当たりですぐに解けます。
暗号ロジックは負の鍵や文字数以上の鍵も同じ範囲へ正規化して処理します。

平文は暗号化前に、カスタム順序は読み取り時にUnicodeのNFCで正規化します。
たとえば平文の「か」と結合濁点は「が」として扱いますが、入力欄の文字列は書き換えません。
復号では暗号文を正規化せず、コードポイントをそのまま逆変換します。暗号化で隣り合った文字が、正規化によって結合したり順序を変えたりすることがあるためです。
同じ文字順序と鍵で復号すると、暗号化前にNFC化した平文へ戻ります。元の平文が分解された文字で書かれていた場合、その表記までは復元しません。
暗号文は出力をそのままコピーしてください。別のソフトなどで暗号文を正規化すると、復号できなくなる場合があります。
統計も、暗号化ではNFC化した平文、復号では入力された暗号文のコードポイントを数えます。改行や単一コードポイントの絵文字は1文字として扱います。

---

## ⚠️ 注意点

- 既定の並び順の変換対象はひらがなのみである。それ以外の文字はそのまま残る。
- 濁点・半濁点・小書き・長音も変換対象にしたい場合は、並び順の「任意」を使う。
- 変換対象外の文字（漢字・カタカナ・句読点・空白）がそのまま残るため、文節や語の区切りから内容を類推できる可能性がある。
- 古典暗号としての理解・学習用途に限る。重要な機密情報を保護する実用的な暗号ではない。

---

## 🔗 関連ツール

- [Day003 Caesar Cipher Wheel](https://github.com/ipusiron/caesar-cipher-wheel)：英字のシーザー暗号を円盤で学ぶツール
- [Day008 Caesar Cipher Breaker](https://github.com/ipusiron/caesar-cipher-breaker)：シーザー暗号の解読ツール
- [Day014 忍びいろはの暗号ツール](https://github.com/ipusiron/shinobi_iroha_cipher)：いろはを使う日本の古典暗号

---

## 🧪 テスト

Node.js 22以上で、次のコマンドを実行します。依存パッケージはありません。

```sh
npm test
```

Node.js標準の`node --test`を使います。GitHub Actionsでもpushとpull requestごとに自動実行します。
既知解答、結合文字を含む往復変換、鍵の正規化、カスタム順序、条件変更時の出力消去、古いコピー通知の抑止、HTMLの静的条件に加え、
READMEの使い方の例・文字セット・画像参照・YAML構造、配色のコントラスト、ソースの整形を検証します。

---

## 🎯 ユースケース

### このツールならではの使い方

- 文字集合の長さだけずらすと元に戻ることを確かめる（剰余・周期の授業）：五十音（46字）で「あ」を1ずらすと「い」になり、46ずらすと元に戻る。文字の輪を1周すると元の位置に戻るためで、ずらす数は文字集合の長さで割った余りで決まる。英字26字のシーザー暗号と同じ考え方を、かなの並びで確かめられる
- 文字集合が違うと周期が変わることを確かめる（剰余の授業）：五十音は46字、いろは順は48字で輪の長さが違う。いろは順の「いろは」を48ずらすと元に戻るが、46ずらすと「すんい」になり戻らない。同じずらし数でも、使う文字集合の長さで結果が変わることを確かめられる
- 対象の文字だけがずれることを確かめる（文字の種類の授業）：「あいうabc」を五十音でずらすと、かな3文字だけが対象で、英字3文字は対象外になる（対象3・対象外3）。文字集合に入っている字だけがずれ、それ以外はそのまま残ることを、件数で確かめられる

### 一般的な使い方

- 日本語でシーザー暗号のしくみを、五十音やいろは順の並びで学ぶ
- 謎解きやゲームで、かなをずらした簡単な暗号を作る
- 英字以外の文字集合でも同じ剰余の考え方が使えることを示す教材にする

## 🔒 セキュリティ・プライバシー

アプリは外部への通信を追加せず、入力内容を保存しません。localStorageに保存するのは言語の選択だけで、Cookieは使いません。
入力値は`textContent`と`value`にだけ設定するため、HTMLエスケープは不要です。
エスケープや文字列の除去、前後の空白を削った値の書き戻しは行いません。
入力とカスタム順序の欄を空にするのは「すべてクリア」を押した場合だけです。出力欄は入力や条件の変更時にも空にします。

HTMLにContent Security Policyと`no-referrer`を設定しています。

---

## 📁 ディレクトリー構造

```text
japanese-caesar-cipher/
├── .github/
│   └── workflows/
│       └── test.yml       # Node.js 22のCI
├── assets/
│   ├── screenshot.png    # ライトテーマの暗号化画面
│   ├── screenshot2.png   # 復号モードの対応表
│   └── screenshot3.png   # ダークテーマの暗号化画面
├── test/
│   ├── cipher.test.js    # 暗号ロジックの既知解答・往復・回帰
│   ├── unicode-roundtrip.test.js # 結合文字を含む往復変換
│   ├── output-state.test.js # 条件変更・非同期コピーの通知
│   ├── readme.test.js    # READMEの例・文字セット・画像・YAML
│   ├── html.test.js      # HTMLとDOM処理の静的条件
│   ├── contrast.test.js  # ライト・ダークの配色
│   ├── i18n.test.js      # 日本語・英語の辞書の対応
│   └── format.test.js    # 最長行と行数
├── cipher.js             # DOMに依存しない暗号ロジック
├── i18n.js               # 日本語・英語の文言（UI側は文字列を持たない）
├── index.html            # 画面の構造
├── script.js             # 画面の描画とイベント処理
├── style.css             # 表示と配色
├── package.json          # 依存なしのテストコマンド
├── CLAUDE.md             # 開発ガイド
├── README.md             # 本ドキュメント
├── README.en.md          # 英語版
├── LICENSE               # MITライセンス
├── .gitignore            # Gitの除外指定
└── .nojekyll             # GitHub PagesのJekyll処理を無効化
```

## 💻 動作環境

モダンブラウザーで動作します。`index.html`を`file://`で直接開いても利用できます。
コピーはブラウザーの権限や環境によって失敗する場合があり、その際は出力欄を選択して手動でコピーします。
テストにはNode.js 22以上が必要です。

---

## 📄 ライセンス

このプロジェクトは[MITライセンス](./LICENSE)の下で公開されています。

---

## 🛠️ このツールについて

本ツールは、「生成AIで作るセキュリティツール100」プロジェクトの一環として開発されました。このプロジェクトでは、AIの支援を活用しながら、セキュリティに関連するさまざまなツールを100日間にわたり制作・公開していく取り組みを行っています。

プロジェクトの詳細や他のツールについては、以下のページをご覧ください。

🔗 [https://akademeia.info/?page_id=42163](https://akademeia.info/?page_id=42163)
