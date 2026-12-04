import { SHOW_SAMPLES } from "./data";

type StoryPhoto = {
  storyId: string;
  src: `/chiba-photos/${string}`;
  label: string;
  alt: string;
  credit: string;
  takenOn?: `${number}-${number}-${number}`;
  sourceUrl?: `https://${string}`;
  allowCrop?: boolean;
  position?: string;
  featured?: boolean;
  // 撮影した方と写っている方の全員から、このサイトへの掲載の了承を得た日。未記入は「未確認」。
  consentConfirmedOn?: `${number}-${number}-${number}`;
};

// Add a photo only after permission for this site's use, crop and credit is recorded.
// 千葉同友会事務局の返事（2026-12-04 メール）：写真は事務局からまとめて許可できない。
// 撮影した方・写っている方に一人ずつ確認し、了承を得たうえでなら使ってよい。埋め込み表示は方法によって別確認が要る。
// 例会・グループ討論の写真は事務局からは出ない。船橋支部noteの写真は支部役員に個別に確認する。
// いま並んでいる写真は、どれも一人ずつの了承がまだ確認できていない（consentConfirmedOn なし）。
// 下書き（SHOW_SAMPLES）では「掲載の了承：未確認」の札を付けて出し、公開版では了承済みのものだけを出す。
const brochure = (page: number) =>
  `千葉県中小企業家同友会『月刊 経営革新』2026年10月号（通巻567号） ${page}頁`;

export const approvedStoryPhotos: readonly StoryPhoto[] = [
  {
    storyId: "sakura-start-20120425",
    src: "/chiba-photos/sakura-2026.jpg",
    label: "佐倉支部 異業種交流納涼会",
    alt: "佐倉支部の異業種交流納涼会でのあいさつ",
    credit: "出典：参加者の写真付きレポート（takahase.jp）",
    takenOn: "2026-08-26",
    sourceUrl: "https://takahase.jp/2026/08/26/%E3%80%90%E4%B8%AD%E5%B0%8F%E4%BC%81%E6%A5%AD%E5%AE%B6%E5%90%8C%E5%8F%8B%E4%BC%9A%E3%83%BB%E7%95%B0%E6%A5%AD%E7%A8%AE%E4%BA%A4%E6%B5%81%E4%BC%9A2026%E3%80%91/",
  },
  {
    storyId: "yachimata-start-20120619",
    src: "/chiba-photos/yachimata-2026.jpg",
    label: "八街支部 納涼例会",
    alt: "八街支部の納涼例会でテーブルを囲む参加者",
    credit: brochure(12),
    takenOn: "2026-08-21",
  },
];

type ActivityPhoto = Pick<StoryPhoto, "src" | "label" | "alt" | "credit" | "sourceUrl" | "allowCrop" | "consentConfirmedOn"> & {
  description: string;
};

// Register the approved rendition only. Cropping is opt-in.
export const approvedActivityPhotos: readonly ActivityPhoto[] = [
  {
    src: "/chiba-photos/joint-meeting.jpg",
    label: "甲府支部・東総支部の合同例会",
    alt: "甲府支部・東総支部の合同例会の誌面写真",
    description: "2026年8月6日。美容事業から介護美容へ。経営体験の報告を聞き、グループ討論で意見を交わした回です。",
    credit: brochure(7),
  },
  {
    src: "/chiba-photos/youth-dialogue.jpg",
    label: "青年経営者フォーラムのグループ討論",
    alt: "青年経営者フォーラムのグループ討論の誌面写真",
    description: "2026年8月22日。地域の違う経営者が同じテーブルを囲み、会社の課題や取り組みを話し合いました。",
    credit: brochure(6),
  },
  {
    src: "/chiba-photos/factory-visit.jpg",
    label: "館山の水産加工センターを見学",
    alt: "館山の水産加工センターを見学したときの誌面写真",
    description: "2026年8月3日。環境経営委員会が加工の現場を訪ね、魚を安全に届けるための衛生管理や仕事の工夫を学びました。",
    credit: brochure(6),
  },
  {
    src: "/chiba-photos/choshi-visits.jpg",
    label: "銚子で地域の経営者を訪ねる",
    alt: "銚子で地域の経営者を訪ねたときの誌面写真",
    description: "新支部づくりに向け、商店街などを訪問。お店の人に地域のことや経営の悩みを聞いて回った記録です。",
    credit: brochure(11),
  },
  {
    src: "/chiba-photos/management-talk.jpg",
    label: "経営者が自社の経験を語る",
    alt: "経営者が自社の経験を語る誌面写真",
    description: "2026年5月28日。千葉同友会のセミナーで山田茂氏が、町工場で社員と取り組んだ会社づくりを報告しました。",
    credit: brochure(2),
  },
  {
    src: "/chiba-photos/reikai-discussion.jpg",
    label: "例会でのグループ討論",
    alt: "例会で参加者がテーブルを囲み、少人数で話し合う様子",
    description: "経営体験の報告を聞いたあと、自社ならどうするかを少人数で話し合います。",
    credit: "千葉県中小企業家同友会「支部勉強会」",
    sourceUrl: "https://chiba.doyu.jp/reikai",
  },
];

export function consentConfirmed(photo: { consentConfirmedOn?: string }) {
  return Boolean(photo.consentConfirmedOn);
}

export const CONSENT_PENDING_LABEL = "掲載の了承：未確認（下書きのみ）";

// 公開版では、一人ずつの了承を確かめた写真だけ
export const shownStoryPhotos = approvedStoryPhotos.filter((photo) => SHOW_SAMPLES || consentConfirmed(photo));
export const shownActivityPhotos = approvedActivityPhotos.filter((photo) => SHOW_SAMPLES || consentConfirmed(photo));

export function storyPhotoById(storyId: string) {
  return shownStoryPhotos.find((photo) => photo.storyId === storyId);
}
