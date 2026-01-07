# ゆずぽにゃ公式サイト 🍊

「かわいく、楽しく、動画制作」をモットーにした、動画クリエイター・ゆずぽにゃの公式Webサイトです。

## 📋 サイト概要

このサイトは、GitHub Pages上で静的Webサイトとして公開されています。

### 主な特徴

- 🎨 **かわいいデザイン**: ピンク色ベース＋補色（ミント・水色・黄色）を使用
- 📱 **レスポンシブ対応**: PC / タブレット / スマートフォンに対応
- ✨ **モダンなUI**: 角丸、ふんわりシャドウ、スムーズなアニメーション
- 🎬 **動画カルーセル**: 最新動画を魅力的に表示
- 💼 **お仕事依頼ページ**: 依頼内容・料金・流れを明確に記載

## 🗂️ ファイル構成

```
yuzupon-site/
├── index.html          # トップページ
├── videos.html         # 動画一覧ページ
├── commission.html     # お仕事依頼ページ
├── about.html          # プロフィールページ
├── contact.html        # お問い合わせページ
├── index.css           # 共通スタイルシート
├── common.js           # 共通JavaScript
└── README.md           # このファイル
```

## 🚀 GitHub Pagesへのデプロイ方法

### 1. リポジトリの作成

GitHubで新しいリポジトリを作成します（例: `yuzupon-site`）

### 2. ファイルのプッシュ

```bash
# Gitリポジトリの初期化（まだの場合）
git init

# すべてのファイルをステージング
git add .

# コミット
git commit -m "Initial commit: ゆずぽにゃサイト公開"

# リモートリポジトリを追加
git remote add origin https://github.com/YOUR_USERNAME/yuzupon-site.git

# プッシュ
git branch -M main
git push -u origin main
```

### 3. GitHub Pagesの設定

1. GitHubのリポジトリページにアクセス
2. **Settings** タブをクリック
3. 左サイドバーの **Pages** をクリック
4. **Source** で `main` ブランチを選択
5. **Save** をクリック

数分後、サイトが `https://YOUR_USERNAME.github.io/yuzupon-site/` で公開されます！

## 🎨 カスタマイズ方法

### カラーパレットの変更

`index.css` の `:root` セクションでカラー変数を変更できます:

```css
:root {
  --color-primary: #F7A1C4;        /* メインカラー */
  --color-mint: #A8E6CF;           /* 補色1 */
  --color-cyan: #A8D8EA;           /* 補色2 */
  /* ... */
}
```

### 動画の追加・変更

各ページのカルーセルやカードの画像URLを変更してください:

```html
<img src="YOUR_IMAGE_URL" alt="動画タイトル">
```

### SNSリンクの変更

各ページのフッターとSNSセクションのリンクを更新してください:

```html
<a href="https://youtube.com/@YOUR_CHANNEL" target="_blank">YouTube</a>
<a href="https://twitter.com/YOUR_ACCOUNT" target="_blank">X (Twitter)</a>
<a href="https://instagram.com/YOUR_ACCOUNT" target="_blank">Instagram</a>
```

### お問い合わせフォームの設定

`contact.html` のGoogleフォーム埋め込みエリアを実際のフォームに置き換えてください:

1. [Google Forms](https://forms.google.com) でフォームを作成
2. 「送信」→「<>」（埋め込み）をクリック
3. 表示されたiframeコードをコピー
4. `contact.html` の該当箇所に貼り付け

```html
<iframe src="YOUR_GOOGLE_FORM_URL" width="100%" height="800" frameborder="0"></iframe>
```

## 📝 コンテンツの更新

### 動画一覧の更新

`videos.html` を編集して、新しい動画カードを追加:

```html
<div class="card">
  <img class="card-image" src="動画サムネイルURL" alt="動画タイトル">
  <span class="badge badge-pink">カテゴリ</span>
  <h3 class="card-title">動画タイトル</h3>
  <p class="card-description">動画の説明</p>
  <a href="動画URL" target="_blank" class="btn btn-secondary mt-2" style="width: 100%;">動画を見る →</a>
</div>
```

### プロフィールの更新

`about.html` を編集して、プロフィール画像や自己紹介文を変更してください。

### 料金の更新

`commission.html` の料金セクションを編集して、最新の料金情報に更新してください。

## 🛠️ 技術スタック

- **HTML5**: セマンティックなマークアップ
- **CSS3**: カスタムプロパティ、Flexbox、Grid、アニメーション
- **JavaScript**: バニラJS（ライブラリ不使用）
- **フォント**: Google Fonts (M PLUS Rounded 1c, Noto Sans JP)

## 📱 対応ブラウザ

- Google Chrome（最新版）
- Microsoft Edge（最新版）
- Safari（最新版）
- Firefox（最新版）

## 🔧 ローカルでの確認方法

### 方法1: ブラウザで直接開く

`index.html` をダブルクリックして、ブラウザで開くだけでOKです。

### 方法2: ローカルサーバーを使用（推奨）

```bash
# Python 3がインストールされている場合
python -m http.server 8000

# Node.jsがインストールされている場合
npx http-server
```

その後、ブラウザで `http://localhost:8000` にアクセスしてください。

## 📄 ライセンス

このサイトのコードは自由に使用・改変していただけます。

## 🙋 お問い合わせ

サイトに関するご質問は、以下からお気軽にどうぞ:

- **お問い合わせフォーム**: [サイト内フォーム](contact.html)
- **X (Twitter)**: [@YOUR_ACCOUNT](https://twitter.com/YOUR_ACCOUNT)
- **Instagram**: [@YOUR_ACCOUNT](https://instagram.com/YOUR_ACCOUNT)

---

**© 2026 ゆずぽにゃ All Rights Reserved.**
