export type Locale = "ko" | "en";

export type Figure = "architecture" | "stateDecision" | "versions" | "dbOutage" | "diagnosticScreens" | "broadcastScreen" | "productScreens";

/** 프로그램 화면 묶음 */
export type Screens = {
    caption: string;
    open: string;
    items: { src: string; width: number; height: number; title: string; text: string; alt: string }[];
};

/** 상세 페이지의 한 줄: 왼쪽 이름표 + 오른쪽 문단 또는 목록 */
export type Row = { label: string; text?: string; items?: string[] };

export type Section = {
    id: string;
    title: string;
    lead?: string;
    figure?: Figure;
    rows: Row[];
    links?: { label: string; href: string }[];
};

export type Project = {
    slug: string;
    title: string;
    kind: string;
    period?: string;
    role: string;
    summary: string;
    stack: string[];
    sections: Section[];
};

export type Content = {
    meta: { title: string; description: string };
    ui: {
        skip: string;
        otherLocale: string;
        resume: string;
        back: string;
        next: string;
        role: string;
        period: string;
        stack: string;
        contents: string;
        result: string;
        allPosts: string;
        email: string;
        phone: string;
        blog: string;
    };
    nav: { id: string; label: string }[];
    hero: {
        name: string;
        title: string;
        lede: string;
        primary: string;
        facts: { value: string; label: string }[];
    };
    cases: {
        title: string;
        items: { id: string; title: string; text: string; result: string }[];
    };
    projects: { title: string; otherTitle: string; note: string };
    ai: {
        title: string;
        note: string;
        rows: { label: string; text: string }[];
        links: { slug: string; label: string }[];
    };
    career: {
        title: string;
        company: string;
        role: string;
        period: string;
        items: string[];
        educationTitle: string;
        education: { period: string; title: string; note?: string }[];
    };
    skills: { title: string; rows: { name: string; where: string }[] };
    writing: { title: string; items: { title: string; note: string; href: string }[] };
    contact: { title: string; text: string };
    figures: {
        architecture: {
            caption: string;
            browser: string;
            server: string;
            serverParts: string[];
            db: string;
            native: string;
            nativeParts: string[];
            viaNative: string;
            viaSsh: string;
            nativeTargets: string[];
            sshTargets: string[];
        };
        stateDecision: { caption: string; head: [string, string]; rows: [string, string][] };
        versions: { caption: string; head: [string, string, string]; rows: [string, string, string][] };
        dbOutage: { caption: string; head: [string, string, string]; rows: [string, string, string][] };
        diagnosticScreens: Screens;
        broadcastScreen: Screens;
        productScreens: Screens;
    };
    details: Project[];
};
