/** WeWIN sister sites promoted on ≤99k / trial layouts. */
export type PromoSite = {
  id: string;
  host: string;
  href: string;
  title: string;
  tagline: string;
  /** Tailwind accent classes for the poster chip / CTA. */
  accent: string;
  cta: string;
};

export const PROMO_SITES: PromoSite[] = [
  {
    id: "ielts",
    host: "ielts.wewin.edu.vn",
    href: "https://ielts.wewin.edu.vn",
    title: "IELTS",
    tagline: "Luyện thi IELTS cùng WeWIN — lộ trình rõ, giảng viên chuyên sâu.",
    accent: "from-[#0b1a3a] to-[#132752]",
    cta: "Vào IELTS",
  },
  {
    id: "toeic",
    host: "toeic.wewin.edu.vn",
    href: "https://toeic.wewin.edu.vn",
    title: "TOEIC",
    tagline: "Ôn TOEIC Listening & Reading — mục tiêu điểm rõ ràng.",
    accent: "from-[#0b2a4a] to-[#1a56db]",
    cta: "Vào TOEIC",
  },
  {
    id: "vstep",
    host: "vstep.wewin.edu.vn",
    href: "https://vstep.wewin.edu.vn",
    title: "VSTEP",
    tagline: "Luyện VSTEP 3–5 bậc — phù hợp sinh viên và người đi làm.",
    accent: "from-[#062816] to-[#0f766e]",
    cta: "Vào VSTEP",
  },
  {
    id: "chinese",
    host: "chinese.wewin.edu.vn",
    href: "https://chinese.wewin.edu.vn",
    title: "Tiếng Trung",
    tagline: "Hán ngữ giao tiếp & HSK — học đều mỗi ngày.",
    accent: "from-[#3b0a0a] to-[#b91c1c]",
    cta: "Vào Chinese",
  },
  {
    id: "elearning",
    host: "elearning.wewin.edu.vn",
    href: "https://elearning.wewin.edu.vn",
    title: "E-learning",
    tagline: "Học online linh hoạt — bài giảng và bài tập mọi lúc.",
    accent: "from-[#0b1a3a] to-[#0284c7]",
    cta: "Vào E-learning",
  },
  {
    id: "wewin",
    host: "wewin.edu.vn",
    href: "https://wewin.edu.vn",
    title: "WeWIN",
    tagline: "Trang chủ WeWIN Education — các khóa học và cơ sở.",
    accent: "from-[#061025] to-[#091734]",
    cta: "Vào wewin.edu.vn",
  },
];

/** Left rail posters (odd indices); right rail (even). */
export function promoSitesForSide(side: "left" | "right"): PromoSite[] {
  return PROMO_SITES.filter((_, i) => (side === "left" ? i % 2 === 0 : i % 2 === 1));
}
