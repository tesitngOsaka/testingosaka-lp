# testingOsaka 公式サイト

testingOsakaは、大阪や関西で働くソフトウェアエンジニアやプロダクト開発の当事者が、テストやQAについて語り、集うコミュニティ（略称：テオ）です。
このリポジトリは、testingOsakaの公式サイト（https://testingosaka.org）のソースコードを管理しています。

## 🛠 開発環境のセットアップ

サイトの保守・更新を行うためには、以下のツールが必要です。
- Node.js (v22.23.4以降)
- npm (v9.6.5以降)

### 1. リポジトリのクローンと依存関係のインストール

```bash
git clone https://github.com/tesitngOsaka/testingosaka-lp.git
cd testingosaka-lp
npm install
```

### 2. ローカルサーバーの起動

```bash
npm run dev
```
起動後、ブラウザで `http://localhost:4321` にアクセスすると、ローカル環境でサイトを確認できます。

### 3. ビルドとプレビュー

本番ビルドの確認は以下のコマンドで行います。

```bash
npm run build
npm run preview
```

## 📝 サイトの更新方法

このサイトは Astro (v7) と Tailwind CSS (v4) を使用して構築されています。
コンテンツは `src/content/` 配下の3つのコレクション（スキーマ定義は `src/content.config.ts`）で管理しています。

- **ブログ (`src/content/blog/`)**: イベントの告知や活動報告など、時間に紐づいたフロー情報
- **ドキュメント (`src/content/docs/`)**: ガイドラインやナレッジなど、継続的に参照されるストック情報
- **実行委員 (`src/content/team/`)**: Aboutページに表示するメンバー情報

### ブログ記事の追加・編集
ブログ記事は `src/content/blog/` ディレクトリ内でMarkdown（`.md` または `.mdx`）ファイルとして管理されています。
新しい記事を追加する場合は、`src/content/blog/template.md` を参考にMarkdownファイルを作成し、Frontmatter（`draft`, `title`, `snippet`, `image`, `publishDate`, `category`, `tags` 等）を設定して執筆してください。
公開する際は `draft: false` に設定します。

### ドキュメントの追加・編集
ドキュメントは `src/content/docs/` ディレクトリ内でMarkdown（`.md` または `.mdx`）ファイルとして管理されています。
新しいドキュメントを追加する場合は、同ディレクトリにファイルを作成し、Frontmatter（`title`, `description`, `publishDate`, `order`）を設定して執筆してください。
ファイル名がそのままページのURL（例: `why-testingosaka.md` -> `/docs/why-testingosaka`）になり、ドキュメント一覧にも自動的に追加されます。一覧の表示順は `order` の昇順で制御できます。

### 実行委員メンバーの追加・編集
実行委員メンバーは `src/content/team/` ディレクトリ内でMarkdown（`.md` または `.mdx`）ファイルとして管理されています。
Frontmatter（`draft`, `name`, `title`, `avatar`, `publishDate`, `link`, `bio`）を設定して追加すると、`draft: false` かつ `publishDate` が現在日時以前のエントリが `/about` ページに表示されます。

### ページ内容（テキスト）の変更
- トップページ全体: `src/pages/index.astro`
- コンポーネントごとの内容: `src/components/` 内の各ファイル（`hero.astro`, `features.astro`, `cta.astro` など）
- その他のページ: `src/pages/about.astro`、`src/pages/contact.astro`、`src/pages/blog.astro`、`src/pages/docs.astro` など

### 共通パーツの変更
ナビゲーションバーやフッターなどの全ページ共通のパーツは、`src/components/` フォルダ内にあります。
- ナビゲーション: `src/components/navbar/navbar.astro`
- フッター: `src/components/footer.astro`

## 🔄 依存関係の管理

依存パッケージの更新は `.github/dependabot.yml` により月次で自動チェックされます。
マイナー・パッチ更新はグループ化してPRが作成され、`astro` および `@astrojs/*` のメジャーバージョンアップは手動対応とする設定になっています。

## 🤝 コントリビューションについて

このリポジトリの運用・保守（Issue管理やサイトの更新作業）は、testingOsaka のコミュニティ・実行委員メンバー内で行うことを想定しています。
そのため、外部からお送りいただいた Pull Request については、原則としてマージせずクローズさせていただいております。あらかじめご了承ください。

サイトに関するご意見・ご連絡などがありましたら、公式サイトの[お問い合わせページ](https://testingosaka.org/contact)よりお知らせください。

## 帰属表示・クレジット

本サイトは無料テンプレート Astroship (by Web3Templates) をベースに作成しています。ライセンスに則り、フッターのクレジット表記は保持してください。
