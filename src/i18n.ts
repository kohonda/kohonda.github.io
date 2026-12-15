export type Lang = "en" | "ja";

/** A string available in both languages */
export interface Localized {
    en: string;
    ja: string;
}

export const ui = {
    navHome: { en: "Home", ja: "ホーム" },
    navPublications: { en: "Publications", ja: "業績" },
    navProjects: { en: "Projects", ja: "プロジェクト" },
    toggleMenu: { en: "Toggle menu", ja: "メニューを開閉" },
    news: { en: "News", ja: "ニュース" },
    career: { en: "Career", ja: "職歴" },
    education: { en: "Education", ja: "学歴" },
    awards: { en: "Awards", ja: "受賞" },
    invitedTalks: { en: "Invited Talks", ja: "招待講演" },
    grants: { en: "Grants-in-Aid and Scholarship", ja: "研究費・奨学金" },
    patent: { en: "Patent", ja: "特許" },
    activities: { en: "Academic Activities", ja: "学会活動" },
    misc: { en: "MISC", ja: "その他" },
    publications: { en: "Publications", ja: "業績" },
    preprint: { en: "Preprint", ja: "プレプリント" },
    internationalJournal: { en: "International Journal", ja: "国際論文誌" },
    internationalConference: { en: "International Conference", ja: "国際会議" },
    japaneseJournal: { en: "Japanese Journal", ja: "国内論文誌" },
    japaneseConference: { en: "Japanese Conference", ja: "国内会議" },
    others: { en: "Others", ja: "その他" },
} satisfies Record<string, Localized>;

export const SITE_DESCRIPTION: Localized = {
    en: "Kohei Honda — Assistant Professor at Nagoya University and Research Scientist at CyberAgent AI Lab. Mobile robotics, model predictive control, and reinforcement learning.",
    ja: "本田 康平 — 名古屋大学 助教、サイバーエージェント AI Lab リサーチサイエンティスト。移動ロボット、モデル予測制御、強化学習。",
};

/** Paths that exist in both languages (everything else is English only) */
const LOCALIZED_PATHS = ["/", "/publications"];

const stripTrailingSlash = (path: string) => path.replace(/\/$/, "") || "/";

export const getLang = (pathname: string): Lang =>
    pathname === "/ja" || pathname.startsWith("/ja/") ? "ja" : "en";

/** Language-neutral form of a path, e.g. "/ja/publications/" -> "/publications" */
export const basePath = (pathname: string): string =>
    stripTrailingSlash(pathname.replace(/^\/ja(?=\/|$)/, "") || "/");

/** Link to `path` in `lang`; English-only pages always resolve to their English URL */
export const localizePath = (path: string, lang: Lang): string => {
    const base = basePath(path);
    if (lang === "en" || !LOCALIZED_PATHS.includes(base)) return base;
    return base === "/" ? "/ja/" : `/ja${base}`;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Dec. 2026" -> "2026年12月"; unrecognized formats are returned unchanged */
export const newsDateJa = (date: string): string => {
    const match = date.match(/^([A-Z][a-z]{2})[a-z]*\.?\s+(\d{4})$/);
    const month = match ? MONTHS.indexOf(match[1]) + 1 : 0;
    return match && month > 0 ? `${match[2]}年${month}月` : date;
};
