// The site is in English, with an Arabic, right-to-left version of some pages under /ar
export type Lang = "en" | "ar";

export function langFromPath(pathname: string): Lang {
    return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}

export const textDirection = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

const arabicMonths: Record<string, string> = {
    Jan: "يناير",
    Feb: "فبراير",
    Mar: "مارس",
    Apr: "أبريل",
    May: "مايو",
    Jun: "يونيو",
    Jul: "يوليو",
    Aug: "أغسطس",
    Sep: "سبتمبر",
    Oct: "أكتوبر",
    Nov: "نوفمبر",
    Dec: "ديسمبر",
};

/** "Jan 2025" becomes "يناير 2025", and "Present" becomes "حتى الآن" */
export function arabicDate(date: string) {
    if (date === "Present") return "حتى الآن";
    return date.replace(/^[A-Z][a-z]{2}\b/, (month) => arabicMonths[month] ?? month);
}
