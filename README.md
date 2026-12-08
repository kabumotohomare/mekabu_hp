# めかぶ書房 公式ホームページ

株式会社MEKABUが運営する一棚の本屋「めかぶ書房」（岩手県一関市 `tsugibooks TEN.` 内）の公式サイトです。
Astro + Tailwind CSS + TypeScript で構築した静的サイトで、microCMSの書評コンテンツを取り込み、Cloudflare Pagesで公開します。

- 本番URL: https://shobo.mekabu.co.jp
- 技術構成: Astro（静的出力） / Tailwind CSS v4 / TypeScript / microCMS / Cloudflare Pages

---

## 現在の状況（2026-12-08時点）／次回やること

### 完了済み
- サイト実装・初期データ（蔵書25冊・棚の風景・ファーストビュー写真）投入済み
- GitHub（`kabumotohomare/mekabu_hp`）と連携したCloudflareで本番デプロイ済み（`main` push で自動再ビルド。実体はWorkers（静的アセット）構成で、`npx wrangler deploy` を使用）
- カスタムドメイン `https://shobo.mekabu.co.jp` 設定済み・SSL有効
- `mekabu.co.jp` のDNSをConoHaからCloudflareへ移行済み（ネームサーバーは `anderson.ns.cloudflare.com` / `daphne.ns.cloudflare.com`）
- 移行時にGoogle Workspaceのメール（MX）・Slack/Google所有権確認（TXT）は維持済み。動作確認済み
- SPF（`v=spf1 include:_spf.google.com ~all`）・DKIM（`google._domainkey`）を追加し、Google Workspace側で認証済み（DKIMステータス「有効」を確認済み）
- サンプル書評 → Instagram投稿ベースの実書評4件（book-10, book-20, book-21, book-23）に差し替え済み
- **microCMSのセットアップ完了**（README 3章）: サービスID `mekabu-shobo` で `reviews` APIを作成し、実書評4件を投入・公開済み。Cloudflare側の「ビルド > 変数とシークレット」に `MICROCMS_SERVICE_DOMAIN` / `MICROCMS_API_KEY`（GETのみ許可キー）を設定し、本番でもmicroCMS経由の表示に切り替え済み
- **microCMS Webhookの設定完了**（README 4.2節）: microCMSの汎用Webhook（サービス種別「Cloudflare Pages」）からCloudflareのデプロイフックを呼び出す形で、書評の公開・更新時にサイトが自動再ビルドされるようにした
- 不要リポジトリ（`kabumotohomare/mekabu-hp` ハイフン版）は確認したところ存在せず、対応不要だった

### 次回やること（優先順）
1. 今後、新しい書評を追加するときはmicroCMSの管理画面からそのまま投稿すればよい（Webhookで自動反映される）。手元の`.env`やCloudflareの変数は変更不要
2. 棚の在庫状況（`src/data/books.ts`）・推し本（`featured`）は実店舗の状況に合わせて適宜更新
3. microCMSの書き込み権限キー（データ投入時に一時発行したもの）はGETのみに変更済み。今後フルアクセスキーを使う場合は作業後に忘れず無効化する

### 触った外部サービス（次回参照用）
- GitHub: `kabumotohomare/mekabu_hp`
- Cloudflare: Workers & Pages プロジェクト `mekabu-hp`、DNSゾーン `mekabu.co.jp`
- microCMS: サービスID `mekabu-shobo`（`reviews` API）
- ConoHa: ドメイン登録・旧DNS管理（WING → ドメイン）
- Google Workspace: admin.google.com でメール認証設定

---

## 1. 開発環境のセットアップ

```bash
npm install
npm run dev       # http://localhost:4321 で起動
```

```bash
npm run build      # dist/ に静的ファイルを出力
npm run preview    # ビルド結果をローカルで確認
```

---

## 2. 日常の運用方法（オーナー向け）

サイトの内容は `src/data/` 以下のファイルを編集するだけで更新できます。コードの知識がなくても、以下のルールに沿ってテキストを書き換え・保存し、GitHubにpush（またはCloudflare Pagesの管理画面からアップロード）すれば自動的に反映されます。

### 2.1 本のステータスを変更する（売れた／棚に戻す／下げる）

`src/data/books.ts` を開き、該当する本の `status` を書き換えます。

| status の値 | 表示 |
|---|---|
| `"available"` | 通常表示（配架中） |
| `"sold"` | 文字が薄いグレーに変わり `[ 旅立ちました ]` バッジが付く（表示は残る） |
| `"hidden"` | 一覧から完全に消える |

```ts
{
  id: "book-06",
  title: "未来が変わる！土中環境と有機土木",
  format: "ソフトカバー",
  status: "sold", // ← available から sold に変更するだけ
},
```

### 2.2 新しい本を追加する

`src/data/books.ts` の配列の最後に、新しい `id`（連番、例: `book-26`）でオブジェクトを追加してください。

```ts
{
  id: "book-26",
  title: "（新しく棚に置く本のタイトル）",
  format: "単行本",
  status: "available",
},
```

### 2.3 「店主の推し本」に設定する

`featured: true` と `comment`（ひとこと推薦コメント）を追加すると、トップページの蔵書票（Ex-Libris）枠に表示されます。

```ts
{
  id: "book-11",
  title: "コンセプトのつくりかた",
  format: "単行本",
  status: "available",
  featured: true,
  comment: "ここに店主のひとことコメントを書く",
},
```

### 2.4 棚の写真を差し替える・追加する

1. 新しい写真ファイルを `public/images/shelf/` に追加します（JPEGまたはPNG推奨）。
2. `src/data/gallery.ts` を開き、配列に1件追記（または既存の `src` を書き換え）します。

```ts
{
  id: "shelf-04",
  src: "/images/shelf/shelf-04.jpg",
  alt: "写真の内容を簡潔に説明する文章（画像が表示できない場合に読まれます）",
  caption: "写真の下に表示される短い説明文（省略可）",
},
```

現在は `tana_all.jpg`（棚全体）・`shop_front.jpg`（店舗外観）・`book.jpg`（推し本のアップ）の3枚が入っています。

### 2.5 ファーストビューの写真を差し替える

トップページ最上部（ヒーローセクション）の口絵写真です。`public/images/hero/hero.jpg` というファイル名で写真を置き換えるだけで反映されます。別のファイル名にしたい場合は `src/components/Hero.astro` 内の `src="/images/hero/hero.jpg"` も合わせて書き換えてください。縦長（3:4程度）の写真が枠に馴染みやすいです。

### 2.6 ロゴ画像を更新する場合

`public/images/brand/logo.jpg` を差し替えるだけです。背景色（`#F7F4EC`）に対して `mix-blend-mode: multiply` で合成されるため、白地に濃い色のロゴであれば自然に馴染みます。

### 2.7 画像ディレクトリの構成

```
public/images/
├── brand/   # ロゴなど、ブランド素材
│   └── logo.jpg
├── hero/    # トップページのファーストビュー写真
│   └── hero.jpg
└── shelf/   # 「棚の風景」ギャラリー用の写真（枚数は自由に増減可）
    ├── tana_all.jpg
    ├── shop_front.jpg
    └── book.jpg
```

### 2.8 営業時間・定休日・SNS・地図などの基本情報

`src/data/siteConfig.ts` にまとまっています。

- `businessHours` / `regularHoliday`: 営業時間・定休日の文章をそのまま書き換えてください。
- `sns.instagram` / `sns.x`: URLを入力すると、ヘッダーに自動でアイコンが表示されます（空文字のままなら非表示）。
- `shelfLocation`: 棚の具体的な位置（例: 「入口から見て右手の棚、中段」）を入れると、場所と時間セクションの表に追加されます。空文字なら非表示です。
- `googleMapsEmbedUrl` / `googleMapsShareUrl`: Googleマップで住所を検索し、共有用URL・埋め込み用URLをそれぞれ入れ直してください。

---

## 3. 書評（microCMS）の設定手順

書評記事はmicroCMSで管理します（本番は設定済み。サービスID `mekabu-shobo` / `reviews` API）。**環境変数が未設定の場合のみ、`src/lib/microcms.ts` 内のフォールバック書評4件が自動表示されます。** これはmicroCMS未接続のローカル環境でも画面の見た目を確認できるようにするための仕組みです。

### 3.1 microCMSでサービス・API（エンドポイント）を作成する

1. [microCMS](https://microcms.io/) にログインし、サービスを新規作成します（サービスIDが `MICROCMS_SERVICE_DOMAIN` になります）。
2. API一覧から「リスト形式」でAPIを新規作成し、エンドポイント名を **`reviews`** にします。
3. 以下のフィールドを設定します。

| フィールドID | 表示名 | 種類 | 必須 |
|---|---|---|---|
| `title` | タイトル | テキストフィールド | ○ |
| `bookTitle` | 対象書籍の書名 | テキストフィールド | ○ |
| `author` | 著者名 | テキストフィールド | - |
| `excerpt` | リード文（一覧用） | テキストエリア | - |
| `content` | 本文 | リッチエディタ | ○ |
| `relatedBookId` | 蔵書ID | テキストフィールド | - |

- `relatedBookId` には `src/data/books.ts` の `id`（例: `book-06`）をそのまま入力してください。棚に置いていない本の書評であれば空欄にします。
- `publishedAt`（公開日時）はmicroCMSが自動で持っているフィールドなのでそのまま利用します。

### 3.2 APIキーを発行する

microCMSの管理画面「API設定 > APIキー」から、**GETのみ許可**したAPIキーを発行します。

### 3.3 環境変数を設定する

ローカル開発では `.env.example` を `.env` にコピーして値を入力します。

```
MICROCMS_SERVICE_DOMAIN=あなたのサービスID
MICROCMS_API_KEY=発行したAPIキー
```

Cloudflare Pagesの本番環境では、プロジェクトの「Settings > Environment variables」に同じ2つの変数を設定してください。

### 3.4 書評と蔵書の双方向リンクについて

- `relatedBookId` に蔵書目録の `id` を入れると、トップページの蔵書目録・一覧の該当する本の行に「書評を読む →」リンクが自動で表示されます。
- 書評詳細ページにも、対象書籍が現在「配架中」か「旅立ちました」かが自動表示されます。
- これは `books.ts` の `status` とmicroCMSの `relatedBookId` を突き合わせているだけなので、特別な操作は不要です。本のステータスを変えると、既存の書評ページの表示も自動で切り替わります。

---

## 4. Cloudflare Pagesへのデプロイ

### 4.1 初回セットアップ

1. このリポジトリをGitHubにpushします。
2. [Cloudflare Pages](https://pages.cloudflare.com/) で「Create a project」→「Connect to Git」からこのリポジトリを選択します。
3. ビルド設定は以下の通りです。

| 項目 | 値 |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |

4. 「Environment variables」に `MICROCMS_SERVICE_DOMAIN` と `MICROCMS_API_KEY` を追加します。
5. デプロイ完了後、「Custom domains」で `shobo.mekabu.co.jp` を追加し、DNS（CNAME）を案内に従って設定します。

### 4.2 microCMS更新時にサイトを自動再ビルドするWebhookの設定

書評を投稿・更新したときに、Cloudflare Pagesの再ビルドを自動で走らせるための設定です。

1. **Cloudflare Pages側**: プロジェクトの「Settings > Builds & deployments > Deploy hooks」で新しいDeploy hookを作成し、発行されたURL（`https://api.cloudflare.com/.../deployments` 形式）をコピーします。
2. **microCMS側**: サービスの「API設定 > Webhook」から「追加」を選び、種類は「汎用Webhook」を選択します。
3. Webhook URLに、1でコピーしたCloudflare PagesのDeploy hook URLを貼り付けます。
4. 対象の操作（コンテンツの公開・更新・削除など）を必要に応じて選択し、保存します。

これで、microCMSで書評を公開・編集するたびにCloudflare Pagesが自動的に再ビルドされ、サイトに反映されます。

---

## 5. ディレクトリ構成（参考）

```
src/
├── data/            # 運用者が直接編集するデータ（本・棚写真・店舗設定）
├── lib/
│   └── microcms.ts  # microCMS連携（未設定時はフォールバック表示）
├── layouts/
│   └── BaseLayout.astro
├── components/       # ヘッダー・ヒーロー・蔵書目録・ギャラリー等
└── pages/
    ├── index.astro
    └── reviews/
        ├── index.astro
        └── [id].astro
```

本プロジェクトのディレクトリ構成・技術構成（Astro + Tailwind CSS + microCMS + Cloudflare Pages）は、将来的に株式会社MEKABUコーポレートサイト（`mekabu.co.jp`）をリニューアルする際の標準アーキテクチャとしても流用できるよう、汎用的な構成にしています。
