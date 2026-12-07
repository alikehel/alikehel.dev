// The Arabic version of the home page's text. Logos, technologies, dates and links come from resume.tsx.

const imageClassName =
    "me-0.5 inline-block max-h-[1.3rem] max-w-[1.3rem] rounded-full border-2 border-[#4177BD] bg-white object-cover";

const types: Record<string, string> = {
    "Full-time": "دوام كامل",
    "Contract, part-time": "عقد، دوام جزئي",
    "Part-time": "دوام جزئي",
    Contract: "عقد",
};

export const resumeAr = {
    name: "علي كحيل",
    title: "مهندس برمجيات",
    /** Plain-text summary used for the meta description */
    summary: "علي كحيل مهندس برمجيات من القاهرة، مصر، يبني تطبيقات الويب باستخدام TypeScript وReact وNode.js.",
    greeting: ["أهلًا،", "أنا"],
    description: [
        "أنا ",
        <strong key={"role"} className="font-bold text-[#4177BD]">
            مهندس برمجيات
        </strong>,
        ". أبني مواقع وتطبيقات ويب للشركات، بالعربية والإنجليزية.",
    ],
    hobbies: [
        "في وقت فراغي، أحب مشاهدة ",
        // Decorative: the word next to it says what it is. Each picture stays on the same line as its word.
        <span key={"anime"} className="whitespace-nowrap">
            <img className={imageClassName} src={"/other/hxh.jpg"} alt="" width={64} height={64} />
            <span className="text-[#4177BD]">الأنمي</span>
        </span>,
        " ولعب ",
        <span key={"games"} className="whitespace-nowrap">
            <img className={imageClassName} src={"/other/r6s.jpg"} alt="" width={64} height={64} />
            <span className="text-[#4177BD]">ألعاب الفيديو</span>
        </span>,
        ".",
    ],
    sections: {
        skills: "المهارات",
        work: "الخبرة",
        freelance: "العمل الحر",
        education: "التعليم",
        projects: "المشاريع",
    },
    skillGroups: {
        Languages: "اللغات",
        Frontend: "الواجهات",
        Backend: "الخوادم",
        Databases: "قواعد البيانات",
        Testing: "الاختبارات",
        DevOps: "DevOps",
    } as Record<string, string>,
    /** Per entry, by slug: an Arabic name where the brand has one, the role and what it is */
    entries: {
        ovarc: {
            subtitle: "مهندس برمجيات",
            summary: "منصة للرواتب والموارد البشرية والمزايا وتأسيس الشركات في مصر ودول الخليج.",
        },
        talabatk: {
            title: "طلباتك",
            subtitle: "مهندس برمجيات",
            summary:
                "منصة لتوصيل الطعام في فلسطين: نحو 100 ألف طلب يوميًا من مستخدمين مسجّلين، وأكثر من 100 ألف طلبية حتى الآن، في ست مدن.",
        },
        "etqan-cnc": {
            title: "إتقان CNC",
            subtitle: "مهندس برمجيات",
            summary: "شركة مصرية تبيع ماكينات الليزر وCNC وتركّبها وتقدّم صيانتها.",
        },
        studygo: {
            subtitle: "مهندس برمجيات",
            summary: "سوق تعليمي عربي أولًا يجمع الطلاب وأولياء الأمور والمعلمين في فلسطين.",
        },
        ejaza: {
            title: "إجازة",
            subtitle: "مهندس برمجيات",
            summary: "منصة تعليمية عبر الإنترنت في مصر تربط معلمي القرآن بالطلاب.",
        },
        naslook: {
            title: "ناسلوك",
            subtitle: "مهندس برمجيات",
            summary: "سوق إلكتروني للخدمات والمنتجات والعروض في السعودية.",
        },
        "al-barq": {
            title: "البرق",
            subtitle: "مهندس برمجيات",
            summary: "منصة شحن وتوصيل طرود لشركة لوجستيات في العراق، بفروع وسائقين.",
        },
        "alikehel-dev": {
            summary:
                "هذا الموقع: TanStack Start على Cloudflare Workers، بصفحات جاهزة مسبقًا بلا حزمة JavaScript، وتقييم 100 في Lighthouse.",
        },
        "active-courses": {
            summary: "موقع مجتمع تقني مصري على Discord، وأتولى صيانته منذ 2023.",
        },
        "cloud-education": {
            summary:
                "مشروع التخرج: واجهة API لمنصة تعليمية بـ Node.js وPostgreSQL، مع امتحانات يصححها الذكاء الاصطناعي.",
        },
        disworse: {
            summary: "الواجهة الأمامية لنسخة من Discord، في monorepo بلغة TypeScript مع واجهة GraphQL مبنية بـ NestJS.",
        },
        "benha-university": {
            title: "جامعة بنها",
            subtitle: "بكالوريوس علوم الحاسب",
            summary: "كلية الحاسبات والذكاء الاصطناعي.",
        },
        "stem-high-school": {
            title: "مدرسة المتفوقين في العلوم والتكنولوجيا للبنين",
            subtitle: "المرحلة الثانوية",
            summary: "أول مدرسة ثانوية STEM في مصر: مدرسة حكومية داخلية تقبل المتفوقين في مدينة السادس من أكتوبر.",
        },
        udacity: {
            subtitle: "برامج Nanodegree في تطوير الويب",
            summary: "برنامجا Nanodegree: تطوير الواجهات الأمامية الاحترافي، وتطوير الويب الشامل المتقدم.",
        },
    } as Record<string, { title?: string; subtitle?: string; summary: string }>,
    /** The employment type in Arabic, e.g. "Full-time" becomes "دوام كامل" */
    type: (type?: string) => (type ? (types[type] ?? type) : undefined),
};
