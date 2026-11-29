export interface GalleryPhoto {
  id: string;
  src: string; // public/ 以下のパス
  alt: string;
  caption?: string;
}

/**
 * 棚の風景（Shelf Gallery）に表示する写真リスト。
 *
 * 運用方法:
 * - 新しい写真を public/images/shelf/ に追加し、ここに1件追記してください。
 * - 順番がそのまま表示順になります。
 * - 削除する場合は配列から該当するオブジェクトを取り除くだけです。
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "shelf-01",
    src: "/images/shelf/tana_all.jpg",
    alt: "めかぶ書房の棚全体の様子",
    caption: "tsugibooks TEN. 内、めかぶ書房の棚",
  },
  {
    id: "shelf-02",
    src: "/images/shelf/shop_front.jpg",
    alt: "tsugibooks TEN. の店舗外観",
    caption: "tsugibooks TEN. の外観",
  },
  {
    id: "shelf-03",
    src: "/images/shelf/book.jpg",
    alt: "店主の推し本「コンセプトのつくりかた」の表紙",
    caption: "店主の推し本「コンセプトのつくりかた」",
  },
];
