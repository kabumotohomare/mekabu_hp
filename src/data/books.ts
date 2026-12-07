export type BookFormat =
  | "ハードカバー"
  | "ソフトカバー"
  | "大判"
  | "単行本"
  | "セット本"
  | "新書"
  | "文庫本";

export type BookStatus = "available" | "sold" | "hidden";

export interface BookItem {
  id: string; // 例: "book-01"（microCMSのrelatedBookIdと紐づけ可能）
  title: string;
  format: BookFormat;
  status: BookStatus; // "available": 配架中 / "sold": 旅立ちました（グレーアウト） / "hidden": 非表示
  featured?: boolean; // trueで「店主の推し本」に蔵書票風枠で表示
  comment?: string; // 店主のひとこと推薦コメント
}

/**
 * 蔵書目録の初期データ（全25冊）。
 *
 * 運用方法:
 * - 本が売れたら status を "sold" に変更してください（表示は残り、グレーアウトされます）。
 * - 棚から完全に下げる場合は "hidden" にしてください（一覧から消えます）。
 * - 店主の推し本として紹介したい場合は featured: true と comment を追加してください。
 * - 新しく棚に入れた本は、配列の末尾に id を連番で振って追加してください。
 */
export const books: BookItem[] = [
  {
    id: "book-01",
    title: "ビジョナリーカンパニー",
    format: "ハードカバー",
    status: "available",
  },
  {
    id: "book-02",
    title: "ビジネスマンの父より娘への25通の手紙",
    format: "ハードカバー",
    status: "available",
  },
  {
    id: "book-03",
    title: "ハイパワー・マーケティング",
    format: "ハードカバー",
    status: "available",
  },
  {
    id: "book-04",
    title: "ゲーム・オーバー 任天堂帝国を築いた男たち",
    format: "ハードカバー",
    status: "available",
  },
  {
    id: "book-05",
    title: "14歳のときに教えてほしかった起業家という冒険",
    format: "ソフトカバー",
    status: "available",
  },
  {
    id: "book-06",
    title: "未来が変わる！土中環境と有機土木",
    format: "ソフトカバー",
    status: "available",
  },
  {
    id: "book-07",
    title: "ノンデザイナーズ・デザインブック",
    format: "大判",
    status: "available",
  },
  {
    id: "book-08",
    title: "SECRETS OF GENIUS",
    format: "大判",
    status: "available",
  },
  {
    id: "book-09",
    title: "分裂病と人類",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-10",
    title: "ランナーが知っておくべき歩き方",
    format: "単行本",
    status: "available",
    featured: true,
    comment:
      "「歩く」という何気ない動作に目を向けるだけで、走りも暮らしも変わる。一関の冬に、足もとから整える一冊。",
  },
  {
    id: "book-11",
    title: "コンセプトのつくりかた",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-12",
    title: "持続可能な資本主義",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-13",
    title: "コモンの再生",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-14",
    title: "近助の精神",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-15",
    title: "はじめての経営計画100問100答",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-16",
    title: "日本百名刹歳時記",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-17",
    title: "城下町艶笑物語",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-18",
    title: "論語と算盤",
    format: "単行本",
    status: "available",
  },
  {
    id: "book-19",
    title: "旅の仏たち（1）〜（4）",
    format: "セット本",
    status: "available",
  },
  {
    id: "book-20",
    title: "電通と博報堂は何をしているのか",
    format: "新書",
    status: "available",
    featured: true,
    comment:
      "「代理店って結局何をしている会社なの？」という素朴な疑問から、顧客第一主義が生む光と闇までを軽妙な語り口で描く一冊。",
  },
  {
    id: "book-21",
    title: "歴史とは何か",
    format: "新書",
    status: "available",
    featured: true,
    comment:
      "「歴史とは、現在と過去との尽きることのない対話である。」情報があふれる時代だからこそ、腰を据えて読みたい不朽の名著。",
  },
  {
    id: "book-22",
    title: "発達障害を仕事に活かす",
    format: "新書",
    status: "available",
  },
  {
    id: "book-23",
    title: "任天堂ノスタルジー",
    format: "新書",
    status: "available",
    featured: true,
    comment:
      "最先端の技術ではなく、すでにある枯れた技術の新しい組み合わせを。日本のモノづくりの原点に立ち返る一冊。",
  },
  {
    id: "book-24",
    title: "神様のパズル",
    format: "文庫本",
    status: "available",
  },
  {
    id: "book-25",
    title: "自分の中に毒を持て",
    format: "文庫本",
    status: "available",
  },
];

export const bookFormats: BookFormat[] = [
  "ハードカバー",
  "ソフトカバー",
  "大判",
  "単行本",
  "セット本",
  "新書",
  "文庫本",
];

export function getBookById(id: string): BookItem | undefined {
  return books.find((book) => book.id === id);
}
