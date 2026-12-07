/**
 * 店舗・サイト全体の設定。
 * 値を空文字 "" のままにしておくと、該当するUI（SNSリンク等）は自動的に非表示になる。
 */
export const siteConfig = {
  siteName: "めかぶ書房",
  siteNameEn: "Mekabu Shobo",
  catchphrase: "深く根をはる本棚一株。\n肉厚な読書体験が実る場所。",
  description:
    "岩手県一関市のシェア型書店 tsugibooks TEN. にある一棚の本屋「めかぶ書房」。株式会社MEKABUが選書する蔵書目録と店主の書評を掲載しています。",
  domain: "https://shobo.mekabu.co.jp",

  companyName: "株式会社MEKABU",
  companyUrl: "https://mekabu.co.jp/",

  facilityName: "tsugibooks TEN.（シェア型書店）",
  postalCode: "021-0883",
  address: "岩手県一関市新大町128 tsugibooks TEN.内",

  // 空文字なら非表示、入力すれば表示
  shelfLocation: "",

  businessHours:
    "13時〜17時を目安に。tsugibooks TEN. は複数の棚主が交代で店番をするシェア型書店なので、時間は多少前後します。",
  regularHoliday:
    "この棚の店主がお店番をする日のみの営業です。予告なくお休みのこともあります。",

  googleMapsShareUrl: "https://maps.google.com/?q=岩手県一関市新大町128",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=岩手県一関市新大町128&output=embed",

  sns: {
    instagram: "", // URLを入れると自動でリンク・アイコンが出現
    x: "",
  },
};

export type SiteConfig = typeof siteConfig;
