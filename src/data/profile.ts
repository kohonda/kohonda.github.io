import type { Localized } from "../i18n";

export interface TimelineEntry {
    title: Localized;
    subtitle: Localized;
    desc?: Localized;
    url?: string;
}

export interface ListEntry {
    text: Localized;
    url?: string;
    pdf?: string;
}

export interface TalkEntry {
    title: Localized;
    event: Localized;
    date: Localized;
    /** Talk type shown before the title, e.g. keynote */
    kind?: Localized;
    url?: string;
}

/** Same text in both languages (proper nouns, titles kept in their original form) */
const same = (text: string): Localized => ({ en: text, ja: text });

export const hero = {
    keywords: [
        { en: "Mobile Robotics", ja: "移動ロボット" },
        { en: "Autonomous Driving", ja: "自動運転" },
        { en: "Model Predictive Control", ja: "モデル予測制御" },
        { en: "Reinforcement Learning", ja: "強化学習" },
        same("SLAM"),
        { en: "Visual Navigation", ja: "視覚ナビゲーション" },
    ] satisfies Localized[],
    positions: [
        {
            prefix: { en: "Assistant Professor, ", ja: "" },
            label: { en: "Nagoya University", ja: "名古屋大学 大学院工学研究科" },
            suffix: { en: "", ja: " 助教" },
            url: {
                en: "https://www.suzlab.mae.nagoya-u.ac.jp/en/",
                ja: "https://www.suzlab.mae.nagoya-u.ac.jp/",
            },
        },
        {
            prefix: { en: "Research Scientist, ", ja: "" },
            label: { en: "CyberAgent AI Lab", ja: "サイバーエージェント AI Lab" },
            suffix: { en: "", ja: " リサーチサイエンティスト" },
            url: same("https://research.cyberagent.ai/research/activity-understanding/"),
        },
    ],
    bio: {
        en: "I develop planning and control methods for mobile intelligence &mdash; embodied agents that move and act reliably in the real world, from autonomous vehicles to humanoid robots. I am particularly interested in bridging model-based and learning-based approaches, combining the rigor of control theory with the adaptability of machine learning.",
        ja: "自動運転車からヒューマノイドロボットまで、実世界で確実に動き行動する身体性エージェント（モバイル知能）のための計画・制御手法を研究しています。特に、制御理論の厳密さと機械学習の適応性を組み合わせ、モデルベース手法と学習ベース手法の橋渡しをすることに関心があります。",
    } satisfies Localized,
    location: { en: "Nagoya, Japan", ja: "愛知県名古屋市" } satisfies Localized,
};

export const career: TimelineEntry[] = [
    {
        title: {
            en: "Cross-appointed Research Scientist @Activity Understanding Team, CyberAgent AI Lab",
            ja: "株式会社サイバーエージェント AI Lab 行動理解領域（Activity Understandingチーム） リサーチサイエンティスト（クロスアポイントメント）",
        },
        subtitle: { en: "Dec. 2024 - Present, Japan", ja: "2024年12月 - 現在" },
        url: "https://research.cyberagent.ai/research/activity-understanding/",
    },
    {
        title: {
            en: "Assistant Professor @Mobility System Group, Dept. Mechanical System Engineering, Nagoya University",
            ja: "名古屋大学 大学院工学研究科 機械システム工学専攻 モビリティシステムグループ 助教",
        },
        subtitle: { en: "Dec. 2024 - Present, Japan", ja: "2024年12月 - 現在" },
        url: "https://www.suzlab.mae.nagoya-u.ac.jp/en/",
    },
    {
        title: {
            en: "Visiting Scholar @Mechanical Systems Control Lab, University of California, Berkeley",
            ja: "University of California, Berkeley, Mechanical Systems Control Lab 客員研究員",
        },
        subtitle: { en: "Mar. 2024 - Jul. 2024, USA", ja: "2024年3月 - 2024年7月, 米国" },
        desc: {
            en: "Research fellowship for the Overseas Challenge Program for Young Researchers (JSPS)",
            ja: "日本学術振興会 若手研究者海外挑戦プログラム",
        },
        url: "https://msc.berkeley.edu/",
    },
    {
        title: {
            en: "Research Fellow for Young Scientists (DC2), Japan Society for Promotion of Science",
            ja: "日本学術振興会 特別研究員（DC2）",
        },
        subtitle: { en: "Apr. 2023 - Mar. 2024, Japan", ja: "2023年4月 - 2024年3月" },
        desc: {
            en: "Research fellowship and grant on Automatic Generation of MPCs for Autonomous Driving",
            ja: "自動運転のためのモデル予測制御の自動生成に関する研究",
        },
    },
    {
        title: { en: "Research Assistant @Nagoya University", ja: "名古屋大学 リサーチアシスタント" },
        subtitle: { en: "Apr. 2021 - May. 2023, Japan", ja: "2021年4月 - 2023年5月" },
        desc: {
            en: "Joint research project with J-QuAD DYNAMICS, Inc.",
            ja: "株式会社J-QuAD DYNAMICSとの共同研究",
        },
    },
    {
        title: {
            en: "Research Internship @OMRON SINIC X Corp.",
            ja: "オムロン サイニックエックス株式会社 リサーチインターン",
        },
        subtitle: { en: "Jul. 2022 - Mar. 2023, Japan", ja: "2022年7月 - 2023年3月" },
        desc: {
            en: "Research on an adaptive replanning strategy for autonomous mobile robots using Deep RL",
            ja: "深層強化学習を用いた自律移動ロボットの適応的リプランニング戦略に関する研究",
        },
        url: "https://www.omron.com/sinicx/en/",
    },
    {
        title: {
            en: "Research Internship @Smart Mobility Research Team, National Institute of Advanced Industrial Science and Technology",
            ja: "国立研究開発法人産業技術総合研究所 デジタルアーキテクチャ研究センター スマートモビリティ研究チーム リサーチインターン",
        },
        subtitle: { en: "Jan. 2021 - Mar. 2021, Japan", ja: "2021年1月 - 2021年3月" },
        desc: {
            en: "Research on 3D LiDAR odometry estimation with trainable local geometric features",
            ja: "学習可能な局所幾何特徴を用いた3D LiDARオドメトリ推定に関する研究",
        },
        url: "https://www.digiarc.aist.go.jp/team/smrt/",
    },
    {
        title: {
            en: "Part-time Software Engineer @MapIV, Inc.",
            ja: "株式会社マップフォー ソフトウェアエンジニア（アルバイト）",
        },
        subtitle: { en: "Sept. 2019 - Apr. 2021, Japan", ja: "2019年9月 - 2021年4月" },
        desc: {
            en: "Develop a 3D mapping system and Implement autonomous driving vehicles using Autoware",
            ja: "3次元地図作成システムの開発、Autowareを用いた自動運転車両の実装",
        },
        url: "https://www.map4.jp/",
    },
];

export const education: TimelineEntry[] = [
    {
        title: {
            en: "Ph.D. in Engineering, Nagoya University, Japan",
            ja: "名古屋大学 大学院工学研究科 機械システム工学専攻 博士後期課程 修了 博士（工学）",
        },
        subtitle: {
            en: "2021 - 2024, Advisor: Prof. Tatsuya Suzuki, Dept. Mechanical System Engineering",
            ja: "2021年 - 2024年, 指導教員: 鈴木 達也 教授",
        },
    },
    {
        title: {
            en: "M.S. in Engineering, Nagoya University, Japan",
            ja: "名古屋大学 大学院工学研究科 機械システム工学専攻 博士前期課程 修了 修士（工学）",
        },
        subtitle: {
            en: "2019 - 2021, Advisor: Prof. Tatsuya Suzuki, Dept. Mechanical System Engineering",
            ja: "2019年 - 2021年, 指導教員: 鈴木 達也 教授",
        },
    },
    {
        title: {
            en: "B.S. in Engineering (GPA: 3.75/4.0), Nagoya Institute of Technology, Japan",
            ja: "名古屋工業大学 工学部 電気電子工学科 卒業 学士（工学）（GPA: 3.75/4.0）",
        },
        subtitle: {
            en: "2014 - 2019, Advisor: Prof. Yoshifumi Morita, Dept. Electrical and electronic engineering",
            ja: "2014年 - 2019年, 指導教員: 森田 良文 教授",
        },
    },
];

export const awards: ListEntry[] = [
    {
        text: {
            en: "SICE System Integration Division Young Researcher Award, Dec. 2024.",
            ja: "計測自動制御学会 (SICE) システムインテグレーション部門若手奨励賞, 2024年12月",
        },
        pdf: "/awards/robosym2024.pdf",
    },
    {
        text: {
            en: "Outstanding Interdisciplinary Research Award, JSME Conference on Robotics and Mechatronics (ROBOMECH) 2023, May 2024.",
            ja: "ロボティクス・メカトロニクス講演会2023 分野融合研究優秀表彰, 2024年5月",
        },
        pdf: "/awards/ROBOMECH2023.pdf",
    },
    {
        text: {
            en: "SICE Research Encouragement Award (FY2023), Mar. 2024.",
            ja: "2023年度計測自動制御学会 (SICE) 学術奨励賞 研究奨励賞, 2024年3月",
        },
        pdf: "/awards/2023MSCS/SICE_gakujyutu_shorei.pdf",
    },
    {
        text: {
            en: "IEEE Control Systems Society Japan Young Researcher Award, Mar. 2024.",
            ja: "IEEE Control Systems Society Japan Young Researcher Award, 2024年3月",
        },
        pdf: "/awards/2023MSCS/IEEE_CSS_YRA.pdf",
    },
    {
        text: {
            en: "SICE Control Division Multi-Symposium Award (Fundamentals), 10th SICE Multi-Symposium on Control Systems, Mar. 2024.",
            ja: "第10回計測自動制御学会 制御部門マルチシンポジウム 制御部門マルチシンポジウム賞 (基礎分野), 2024年3月",
        },
        pdf: "/awards/2023MSCS/MSCS_multisymposium.pdf",
    },
    {
        text: {
            en: "SICE Control Division Encouragement Award (Technology), 10th SICE Multi-Symposium on Control Systems, Mar. 2024.",
            ja: "第10回計測自動制御学会 制御部門マルチシンポジウム 制御部門奨励賞 (技術分野), 2024年3月",
        },
        pdf: "/awards/2023MSCS/SICE_bumon_shyorei.pdf",
    },
    {
        text: {
            en: "Excellence Award (top 5 of 122), Outstanding Doctoral Talent Selected by Companies, 12th Exchange Meeting between Companies and Doctoral Talents, Nagoya University, Mar. 2023.",
            ja: "第12回 企業と博士人材の交流会, 企業が選ぶ優秀な博士人材, 優秀賞 (122名中上位5名), 2023年3月",
        },
        url: "https://dec.nagoya-u.ac.jp/career/kouryukai/",
    },
    {
        text: {
            en: "IEEE Nagoya Section Conference Presentation Award, Mar. 2021.",
            ja: "IEEE名古屋支部国際会議研究発表賞, 2021年3月",
        },
        url: "https://ieee-jp.org/section/nagoya/2021/03/20/2021%E5%B9%B4ieee%E5%90%8D%E5%8F%A4%E5%B1%8B%E6%94%AF%E9%83%A8%E5%9B%BD%E9%9A%9B%E4%BC%9A%E8%AD%B0%E7%A0%94%E7%A9%B6%E7%99%BA%E8%A1%A8%E8%B3%9E%E5%8F%97%E8%B3%9E%E8%80%85%E3%81%AE%E3%81%94%E5%A0%B1/",
    },
    {
        text: {
            en: "Tongali Business Plan Contest, Director General's Award for Promotion of Academic Research, 2019.",
            ja: "Tongaliビジネスプランコンテスト2019 学術研究・産学官連携推進本部長賞, 2019年",
        },
        url: "https://tongali.net/biz-contest2019/",
    },
    {
        text: {
            en: "Nagoya Kogyoukai Award (Graduated B.S. with second honors), Mar. 2019.",
            ja: "名古屋工業会賞（学部次席卒業）, 2019年3月",
        },
    },
];

/** Newest first */
export const invitedTalks: TalkEntry[] = [
    {
        title: {
            en: "Latest Research Trends in Physical AI and an Introduction to the Moonshot Humanoid Project",
            ja: "フィジカルAIの最新研究動向とムーンショット・ヒューマノイドプロジェクトの紹介",
        },
        event: {
            en: 'The 250th Regular Meeting of the Research Exchange Club, "Physical AI and Robotics Accelerating Worldwide: Exploring the Potential of Japan and Aichi," Aichi Science & Technology Foundation, STATION Ai, Nagoya',
            ja: "公益財団法人科学技術交流財団 研究交流クラブ 第250回定例会「世界で加速するフィジカルAIとロボティクス～日本・愛知の可能性を探る～」, STATION Ai",
        },
        date: { en: "Dec. 23, 2026", ja: "2026年12月23日" },
        url: "https://www.astf.or.jp/post/club-teirei-250",
    },
    {
        title: {
            en: "Toward Physical AI That Moves Cheaply, Quickly, and Smartly",
            ja: "安く、速く、賢く動くPhysical AIの実現に向けて",
        },
        event: {
            en: "Unitree Developer Conference 2026, Robot Innovation Week 2026, Akihabara UDX, Tokyo",
            ja: "Unitree Developer Conference 2026（Robot Innovation Week 2026）, 秋葉原UDX",
        },
        date: { en: "Dec. 16, 2026", ja: "2026年12月16日" },
        url: "https://techshare.co.jp/riw2026/unitree-developer-conference-2026/udc2026d1-09/",
    },
    {
        title: {
            en: "Building Autonomous Mobile Robots from Model Predictive Control",
            ja: "モデル予測制御から組み上げる自律移動ロボット",
        },
        event: {
            en: 'The 163rd RSJ Robotics Seminar "Theory and Practice of Autonomous Robot Navigation," The Robotics Society of Japan, Online',
            ja: "日本ロボット学会 第163回ロボット工学セミナー「ロボット自律移動の理論と実践」, オンライン",
        },
        date: { en: "Dec. 2, 2025", ja: "2025年12月2日" },
        url: "https://robogaku.jp/news/2026/seminar_s163.html",
    },
    {
        title: {
            en: "AI × Mobility: Autonomous Driving Today and Tomorrow",
            ja: "AI × モビリティ: 自動運転の今とこれから",
        },
        event: {
            en: "Public Lecture, Faculty of Urban Science, Meijo University",
            ja: "名城大学 都市情報学部 公開講座",
        },
        date: { en: "Nov. 15, 2025", ja: "2025年11月15日" },
    },
    {
        title: {
            en: "Foundations and Advances of Model Predictive Control Based on Probabilistic Inference",
            ja: "確率推論に基づくモデル予測制御の基礎と発展",
        },
        kind: { en: "Keynote", ja: "基調講演" },
        event: {
            en: "CPHS Camp 2025, SICE Control Division Research Committee on Control Systems Enhanced by Human Understanding and Guidance, Hamamatsu",
            ja: "CPHS合宿2025（計測自動制御学会 制御部門 人の理解/誘導で強化される制御システム調査研究会）, ホテルリステル浜名湖",
        },
        date: { en: "Oct. 30, 2025", ja: "2025年10月30日" },
        url: "https://sites.google.com/keio.jp/cphs-camp-2025",
    },
];

export const grants: ListEntry[] = [
    {
        text: {
            en: 'JST Moonshot R&D Goal 3, "General-Purpose Autonomous Humanoids Growing through Multi-layered Instruction and Inheritance" (PM: Kento Kawaharazuka), Principal Investigator, Jul. 2026 - Nov. 2030',
            ja: "JST ムーンショット型研究開発事業 目標3「多層的な教示と継承を通じて成長する汎用自律ヒューマノイド」（PM: 河原塚 健人）, 課題推進者, 2026年7月 - 2030年11月",
        },
        url: "https://mirai-humanoid.jp/",
    },
    {
        text: {
            en: "JSPS KAKENHI Grant-in-Aid for Research Activity Start-up, 2025 - 2027",
            ja: "日本学術振興会 科学研究費助成事業 研究活動スタート支援, 2025年 - 2027年",
        },
    },
    {
        text: {
            en: "Tokai Pathways to Global Excellence (T-GEx), Apr. 2025 - Mar. 2030",
            ja: "世界的課題を解決する知の「開拓者」育成事業（T-GEx: Tokai Pathways to Global Excellence）, 2025年4月 - 2030年3月",
        },
        url: "https://www.t-gex.nagoya-u.ac.jp/en/",
    },
    {
        text: {
            en: "JST ACT-X, Dec. 2024 - Mar. 2027",
            ja: "JST ACT-X「次世代AIを築く数理・情報科学の革新」領域, 研究課題「不確実性を乗りこなす高速自律移動体の安全強化学習」, 2024年12月 - 2027年3月",
        },
        url: "https://www.jst.go.jp/kisoken/act-x/en/project/111F007/111F007_2024.html",
    },
    {
        text: {
            en: "JSPS Overseas Challenge Program for Young Researchers, Apr. 2024 - Jul. 2024",
            ja: "日本学術振興会 若手研究者海外挑戦プログラム, 2024年4月 - 2024年7月",
        },
        url: "https://www.jsps.go.jp/j-abc/abc_list/R5.html#u20240517175918",
    },
    {
        text: {
            en: "JSPS Research Fellowship for Young Scientists (DC2), Apr. 2023 - Mar. 2025",
            ja: "日本学術振興会 特別研究員奨励費（DC2）, 2023年4月 - 2025年3月",
        },
        url: "https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-23KJ1067",
    },
    {
        text: {
            en: "Tateishi Science and Technology Foundation Research Grants (C), Apr. 2021 - Mar. 2024",
            ja: "公益財団法人立石科学技術振興財団 研究助成(C), 2021年4月 - 2024年3月",
        },
        url: "https://www.tateisi-f.org/research_r/research_list.html",
    },
    {
        text: {
            en: "Nagoya University Interdisciplinary Frontier Fellowship, Apr. 2021 - Mar. 2023 (Outstanding Fellow, 2022-2023)",
            ja: "名古屋大学 融合フロンティアフェローシップ, 2021年4月 - 2023年3月（2022-2023年度 Outstanding Fellow）",
        },
        url: "https://dec.nagoya-u.ac.jp/fellowship_information",
    },
    {
        text: {
            en: "Nagoya University DII Collaborative Graduate Program for Accelerating Innovation in Future Electronics Fellow, Apr. 2020-Aug. 2022",
            ja: "名古屋大学 卓越大学院プログラム「未来エレクトロニクス創成加速DII協働大学院プログラム」, 2020年4月 - 2022年8月",
        },
        url: "https://www.dii.engg.nagoya-u.ac.jp/",
    },
];

export const patents: ListEntry[] = [
    {
        text: {
            en: "Control device for vehicle #US20230100017A1",
            ja: "Control device for vehicle（米国特許出願公開 US20230100017A1）",
        },
        url: "https://patents.google.com/patent/US20230100017A1/en",
    },
];

export const activities: ListEntry[] = [
    {
        text: {
            en: "NU-ARC (Nagoya University AI and Robotics Community), Faculty Representative, 2026 - Present",
            ja: "NU-ARC (Nagoya University AI and Robotics Community), 教員代表, 2026年 - 現在",
        },
        url: "https://nu-arc.pages.dev/",
    },
    {
        text: {
            en: "SICE Chubu Chapter, General Affairs Secretary, 2026 - Present",
            ja: "計測自動制御学会 中部支部, 庶務幹事, 2026年 - 現在",
        },
        url: "https://www.sice.or.jp/org/chubu/",
    },
    {
        text: {
            en: "Associate Editor, Advanced Robotics, 2025 - Present",
            ja: "Advanced Robotics（日本ロボット学会 欧文誌）, Associate Editor, 2025年 - 現在",
        },
        url: "https://www.rsj.or.jp/pub/ar/about.html",
    },
    {
        text: {
            en: "IEEE Intelligent Transportation Systems Nagoya Chapter, Secretary, 2025 - Present",
            ja: "IEEE ITSソサイエティ名古屋チャプタ, 幹事, 2025年 - 現在",
        },
        url: "https://sites.google.com/view/ieee-itss-nagoya-chapter/english/home",
    },
    {
        text: {
            en: "68th Japan Joint Automatic Control Conference, Executive Committee Member, 2025",
            ja: "第68回 自動制御連合講演会, 実行委員, 2025年",
        },
        url: "https://www.jsme.or.jp/conference/rengo68/index.html",
    },
    {
        text: {
            en: "31st Robotics Symposia, Program Committee Member, 2025",
            ja: "第31回 ロボティクスシンポジア, プログラム委員, 2025年",
        },
        url: "https://www.robotics-symposia.org/31st/",
    },
];

export const misc: ListEntry[] = [
    {
        text: {
            en: "4th and 3rd place in the F1tenth autonomous vehicle competition at IEEE ICRA 2023 and IV 2023",
            ja: "IEEE ICRA 2023 および IEEE IV 2023 の F1tenth 自律走行レースにてそれぞれ4位・3位",
        },
        url: "https://icra2023-race.f1tenth.org/results.html",
        pdf: "https://www.suzlab.mae.nagoya-u.ac.jp/wp-content/uploads/2023/08/f1tenth_honda.pdf",
    },
    {
        text: {
            en: '"Optimal Control as Probabilistic Inference," SICE Young Researchers\' Workshop on Control Theory 2024 (in Japanese)',
            ja: "「確率推論としての最適制御」SICE制御理論若手合宿 2024",
        },
        pdf: "https://www.docswell.com/s/9107484187/5WWWLX-2024-09-09-105128",
    },
    {
        text: {
            en: '"Introduction to Model Predictive Path Integral (MPPI) Control" (Zenn, in Japanese)',
            ja: "「モデル予測経路積分制御 (MPPI) 入門」",
        },
        url: "https://zenn.dev/takuya_fukatsu/articles/36c0d6911d18b7",
    },
    {
        text: { en: '"FlowMPPI Explained" (Zenn, in Japanese)', ja: "「FlowMPPI解説」" },
        url: "https://zenn.dev/takuya_fukatsu/articles/e2dbbfc6788f4a",
    },
    {
        text: {
            en: '"Model-based Diffusion Explained" (Zenn, in Japanese)',
            ja: "「Model-based Diffusion解説」",
        },
        url: "https://zenn.dev/takuya_fukatsu/articles/91c5dbd785cec9",
    },
    {
        text: {
            en: "Co-organizer of the F1tenth Japan competition at Nagoya University in 2024",
            ja: "F1tenth Japan 大会 2024（名古屋大学開催）共同主催",
        },
        url: "https://f1tenth-japan.org/2024/",
    },
];
