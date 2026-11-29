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
 * サンプル書評データ。book-06 と book-13 に紐づけてあり、
 * 環境変数なしでも全画面の表示確認ができる。
 */
const FALLBACK_REVIEWS: Review[] = [
  {
    id: "sample-review-01",
    title: "足もとから考え直す、ということ",
    bookTitle: "未来が変わる！土中環境と有機土木",
    author: "高田宏臣",
    excerpt:
      "土の中で水と空気がどう動いているか。目に見えない場所への視線が、地上の風景の見方を変えてくれる一冊。",
    content:
      "<p>見えないところで何が起きているかを想像する力は、本を選ぶときにも、暮らしを整えるときにも、同じように効いてくる。</p><p>この本は土の中の環境を扱っているけれど、読み終えたあとに気になるのは、むしろ自分の足元のことだったりする。</p><blockquote>地味で真面目な仕事ほど、実は一番おもしろい。</blockquote><p>一関の冬が近づくこの季節に、静かに薦めたい一冊です。</p>",
    relatedBookId: "book-06",
    publishedAt: "2026-10-12T09:00:00.000Z",
  },
  {
    id: "sample-review-02",
    title: "「みんなのもの」をどう取り戻すか",
    bookTitle: "コモンの再生",
    excerpt:
      "共有地（コモン）という古い概念を、いまの社会にもう一度持ち込むための試み。経済の本でありながら、読後感は不思議と優しい。",
    content:
      "<p>資本主義の外側を探す本はたくさんあるけれど、この本が面白いのは「すでにあったもの」に光を当て直している点だと思う。</p><p>社会をほんの少し良くする、というのは大きなスローガンにしなくても、日々の小さな選択の積み重ねでできることなのかもしれない。</p>",
    relatedBookId: "book-13",
    publishedAt: "2026-09-28T09:00:00.000Z",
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
