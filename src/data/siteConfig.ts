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
  domain: "https://shobo.makabu.co.jp",

  companyName: "株式会社MEKABU",
  companyUrl: "https://makabu.co.jp/",

  facilityName: "tsugibooks TEN.（シェア型書店）",
  postalCode: "021-0883",
  address: "岩手県一関市新大町128 tsugibooks TEN.内",

  // 空文字なら非表示、入力すれば表示
  shelfLocation: "",

  businessHours: "営業時間情報は準備中です（tsugibooks TEN.の営業に準じます）",
  regularHoliday: "定休日情報は準備中です",

  googleMapsShareUrl: "https://maps.google.com/?q=岩手県一関市新大町128",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=岩手県一関市新大町128&output=embed",

  sns: {
    instagram: "", // URLを入れると自動でリンク・アイコンが出現
    x: "",
  },
};

export type SiteConfig = typeof siteConfig;
