import { getBookById } from "../data/books";

export interface Review {
  id: string;
  title: string;
  bookTitle: string;
  author?: string;
  excerpt?: string;
  content: string; // リッチエディタのHTML文字列
  relatedBookId?: string;
  publishedAt: string; // ISO8601
  image?: string; // 書影・紹介写真（/images/reviews/配下）
}

type MicroCMSListResponse<T> = {
  contents: T[];
  totalCount: number;
  offset: number;
  limit: number;
};

const SERVICE_DOMAIN = import.meta.env.MICROCMS_SERVICE_DOMAIN;
const API_KEY = import.meta.env.MICROCMS_API_KEY;

const isConfigured = Boolean(SERVICE_DOMAIN && API_KEY);

/**
 * MICROCMS_SERVICE_DOMAIN / MICROCMS_API_KEY が未設定の場合に使う
 * 書評データ。店主のInstagram（@shobo.mekabu）投稿をもとに作成しており、
 * 環境変数なしでもこの内容がそのまま表示される。
 */
const FALLBACK_REVIEWS: Review[] = [
  {
    id: "review-book-13",
    title: "「主語を大きくするな」と言われがちな時代に",
    bookTitle: "コモンの再生",
    author: "内田樹",
    excerpt:
      "孤立する「自己責任」と、警戒される「私たち」のあいだで。身の丈の共有地（コモン）から、これからの連帯のあり方を探る一冊。",
    content:
      "<p>「すべては自己責任」と言われ続けてきた社会では、いざ誰かが「私たち」と声を上げると、「主語を大きくするな！」と叩かれがちだ。すべてを個人の選択と責任に還元する空気が強まるほど、他者と重なり合う「私たち」という主語は居場所を失っていく。そんなねじれと世知辛さを抱えた時代である。</p><p>タイトルだけ見ると少し硬派な社会論に思えるが、実は雑誌『GQ JAPAN』の連載（編集者からの素朴な質問に答える対話形式）から生まれた一冊である。合気道家であり思想家の内田樹さんが、西部劇『シェーン』の物語から現代の自己責任論まで、幅広い話題をユーモアたっぷりに解きほぐしていく。</p><p>かつての村の広場や森のような「共有地（コモン）」をみんなで気配りしながら使うことで、はじめて「私たち」という主語に手応えが生まれる。著者が目指すのは大きな国家システムではなく、こじんまりとした「ご近所」サイズの共同体だ。一関のシェア型書店という小さな空間も、本を通じて「私たち」の感覚を取り戻す大切なコモンなのかもしれない。</p><p>難しい理屈抜きに、今の暮らしや商売のヒントが見つかる一冊です。</p>",
    relatedBookId: "book-13",
    publishedAt: "2026-12-14T14:07:22.174Z",
    image: "/images/reviews/book-13.jpg",
  },
  {
    id: "review-book-12",
    title: "「リターン＝お金」の先に広がるもの",
    bookTitle: "持続可能な資本主義",
    author: "新井和宏",
    excerpt:
      "「もう十分稼いだから」とは誰も言ってくれない。外資系金融から鎌倉投信を立ち上げた著者が、数字を超えた「信頼と共感の経済」を問う一冊。",
    content:
      "<p>資本主義のルールの中で働いていると、私たちはつい「去年より売上を伸ばさなければ」「もっと利益を出さなければ」という見えないレースに駆り立てられる。しかし、リターンを「お金」だけと定義している限り、そのレースにゴールはない。どれだけの資産を築いても、「もう十分稼いだから、これでいいよ」とは誰も言ってくれないからだ。</p><p>外資系金融機関で巨額の資金を運用していた著者が、「誰かの犠牲の上に成り立つお金の増やし方」に疑問を抱き、仲間とともに鎌倉投信を立ち上げて日本一の投資信託へと育てた実体験から生まれた本書。「PERが低い＝割安だから買い」という株式投資のセオリーを超えて、指標で見ればずっと「割高」なカゴメのような会社が買われ続ける理由を紐解いていく。</p><p>その鍵を握るのが、普段から理念に対して筋の通った行動を積み重ね、株価が下がったときにも「この会社なら」と買い支えられるほどの揺るぎない「信頼」だ。ページをめくるたびに、「私たちが本当に求めている豊かさとは何か？」という根源的な問いが突きつけられる。</p><blockquote><p>誰かの犠牲で成り立つ経済を、終わらせよう。</p></blockquote><p>今の働き方や商売のあり方に立ち止まって考えたいとき、新しい視点を与えてくれる一冊です。</p>",
    relatedBookId: "book-12",
    publishedAt: "2026-12-09T13:24:13.845Z",
    image: "/images/reviews/book-12.jpg",
  },
  {
    id: "review-book-10",
    title: "一歩目の深さを、味わう",
    bookTitle: "ランナーが知っておくべき歩き方",
    author: "みやすのんき",
    excerpt:
      "普段無意識に行う「歩く」という動作に少し意識を向けるだけで、走りも暮らしも変わっていく。",
    content:
      "<p>寒い季節こそ、「歩き方」を整えることが大切になる。普段は無意識に行っている「歩く」という動作に少し意識を向けるだけで、ランニングのパフォーマンスが変わってくるのがおもしろい。</p><p>当店の店主は日報駅伝のランナーでもある。日報駅伝は一関・盛岡間で行われる駅伝競走大会で、今年で85回目を数える。この本は、走りの土台をつくるための相棒として活用してきた一冊だ。</p><p>走る人はもちろん、日々の散歩を楽しみたい人にも、この本から「一歩目の深さ」を味わってもらえたらと思う。</p>",
    relatedBookId: "book-10",
    publishedAt: "2026-11-09T09:00:00.000Z",
    image: "/images/reviews/book-10.jpg",
  },
  {
    id: "review-book-23",
    title: "枯れた技術の、新しい組み合わせ",
    bookTitle: "任天堂ノスタルジー 横井軍平とその時代",
    author: "牧野武文",
    excerpt:
      "最先端の技術ではなく、すでにある枯れた技術の新しい組み合わせ。伝説の開発者・横井軍平の仕事から、発想の原点を学ぶ一冊。",
    content:
      "<p>何か新しいものを作ろうとするとき、「流行りのものを取り入れないと」「今の時代AIだ、DXだ」とつい肩に力が入ってしまうことはないだろうか。そんなときにぜひ読んでほしい一冊を棚に並べた。</p><p>当店の店主は以前ブラウザゲームを開発した経験があり、そのとき「人が夢中になる遊びとは何か」を任天堂の歴史から研究していたことがある。その中心にいた伝説の開発者・横井軍平氏が大切にしていたのは、最先端の技術ではなく、すでに世の中にある枯れた技術の新しい組み合わせだった。限られた制約の中から生まれる発想の鮮やかさに、ページをめくる手が止まらなくなる。</p><blockquote>今こそ立ち返るべき、日本のモノづくりの原点がここにある。</blockquote><p>企画やアイデアに煮詰まったとき、思考の根っこを深く耕してくれる一冊です。</p>",
    relatedBookId: "book-23",
    publishedAt: "2026-11-16T09:00:00.000Z",
    image: "/images/reviews/book-23.jpg",
  },
  {
    id: "review-book-21",
    title: "過去と対話しながら、自分の頭で考えるために",
    bookTitle: "歴史とは何か",
    author: "E.H.カー（清水幾太郎 訳）",
    excerpt:
      "「事実」は誰かの視点に選ばれて初めて「歴史」になる。情報があふれる時代だからこそ読みたい、不朽の名著。",
    content:
      "<p>寒い夜に部屋にこもって読むなら岩波新書だと思う。温かい飲み物を片手に、腰を据えて読みたい一冊を棚に加えた。</p><p>「事実」はそのまま転がっているのではなく、誰かの視点によって選ばれて初めて「歴史」になる。情報があふれる今の時代だからこそ、物事の背景や「なぜそう語られるのか」を立ち止まって考える力が試されている気がする。難しそうに見えて、実はとても人間味にあふれた一冊だ。</p><blockquote>歴史とは、現在と過去との尽きることのない対話である。</blockquote><p>過去の言葉と対話しながら、自分の頭で深く考える時間を味わってみてほしい。</p>",
    relatedBookId: "book-21",
    publishedAt: "2026-11-23T09:00:00.000Z",
    image: "/images/reviews/book-21.jpg",
  },
  {
    id: "review-book-20",
    title: "「よろこんで」の裏側にあるもの",
    bookTitle: "電通と博報堂は何をしているのか",
    author: "中川淳一郎",
    excerpt:
      "「代理店って結局何をしている会社なの？」という素朴な疑問から、日本の広告やメディアの裏側までを軽妙な語り口で描く一冊。",
    content:
      "<p>黄色い帯に踊る「はい！よろこんで！」という力強い文字。まるで居酒屋の掛け声のようだが、これは日本のトップ広告代理店の「どんな無茶ぶりにもYESと応える姿勢」をたとえた言葉だという。</p><p>元・広告代理店社員である著者の目線だからこその解像度の高さが、この本の魅力だ。「代理店って結局何をしている会社なの？」という素朴な疑問から出発し、日本のモノづくりやメディアの裏側までを、軽妙な語り口で一気に読ませてくれる。</p><blockquote>顧客第一主義が生み出す光と闇。</blockquote><p>通勤時間や休日のカフェで、知的好奇心をくすぐられたい人にすすめたい一冊です。</p>",
    relatedBookId: "book-20",
    publishedAt: "2026-11-30T09:00:00.000Z",
    image: "/images/reviews/book-20.jpg",
  },
];

async function microcmsFetch<T>(
  endpoint: string,
  queryString = "",
): Promise<MicroCMSListResponse<T> | null> {
  if (!isConfigured) return null;

  const url = `https://${SERVICE_DOMAIN}.microcms.io/api/v1/${endpoint}${queryString}`;

  try {
    const res = await fetch(url, {
      headers: { "X-MICROCMS-API-KEY": API_KEY as string },
    });
    if (!res.ok) {
      console.error(`[microcms] request failed: ${res.status} ${url}`);
      return null;
    }
    return (await res.json()) as MicroCMSListResponse<T>;
  } catch (error) {
    console.error("[microcms] request error", error);
    return null;
  }
}

/** すべての書評を新しい順に取得する。未設定時はフォールバックを返す。 */
export async function getAllReviews(): Promise<Review[]> {
  const data = await microcmsFetch<Review>(
    "reviews",
    "?limit=100&orders=-publishedAt",
  );
  const reviews = data?.contents ?? FALLBACK_REVIEWS;
  return [...reviews].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

/** 最新の書評を指定件数だけ取得する（トップページ用）。 */
export async function getLatestReviews(limit = 3): Promise<Review[]> {
  const all = await getAllReviews();
  return all.slice(0, limit);
}

/** idを指定して単一の書評を取得する。 */
export async function getReviewById(id: string): Promise<Review | null> {
  if (isConfigured) {
    try {
      const url = `https://${SERVICE_DOMAIN}.microcms.io/api/v1/reviews/${id}`;
      const res = await fetch(url, {
        headers: { "X-MICROCMS-API-KEY": API_KEY as string },
      });
      if (res.ok) return (await res.json()) as Review;
    } catch (error) {
      console.error("[microcms] getReviewById error", error);
    }
  }
  return FALLBACK_REVIEWS.find((r) => r.id === id) ?? null;
}

/** 蔵書のidに紐づく書評を探す（目録側の「書評を読む」リンク用）。 */
export function findReviewByBookId(
  reviews: Review[],
  bookId: string,
): Review | undefined {
  return reviews.find((r) => r.relatedBookId === bookId);
}

/** 書評に紐づく蔵書情報を返す（書評詳細側の配架状況表示用）。 */
export function getRelatedBook(review: Review) {
  if (!review.relatedBookId) return undefined;
  return getBookById(review.relatedBookId);
}

export const microcmsIsConfigured = isConfigured;
