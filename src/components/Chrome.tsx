import Link from "next/link";
import { BLOG, EMAIL, getContent, GITHUB, pathFor, RESUME_URL } from "@/content";
import type { Locale } from "@/content/types";

export function Header({ locale, path = "" }: { locale: Locale; path?: string }) {
    const { nav, ui } = getContent(locale);
    const other: Locale = locale === "ko" ? "en" : "ko";
    return (
        <header className="header">
            <div className="wrap header-row">
                <Link className="brand" href={pathFor(locale)}>
                    {locale === "ko" ? "원주연" : "Juyeon Won"}
                </Link>
                <nav className="nav" aria-label={locale === "ko" ? "주요 메뉴" : "Main"}>
                    {nav.map((item) => (
                        <Link key={item.id} href={`${pathFor(locale)}#${item.id}`}>
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <a className="locale" href={pathFor(other, path)} lang={other} hrefLang={other}>
                    {ui.otherLocale}
                </a>
            </div>
        </header>
    );
}

export function Contact({ locale }: { locale: Locale }) {
    const { contact, ui } = getContent(locale);
    return (
        <footer className="contact" id="contact">
            <div className="wrap">
                <h2>{contact.title}</h2>
                <p>{contact.text}</p>
                <a className="mail" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                </a>
                <p className="contact-links">
                    <a href={BLOG}>{ui.blog}</a>
                    <a href={GITHUB}>GitHub</a>
                    {RESUME_URL && <a href={RESUME_URL}>{ui.resume}</a>}
                </p>
            </div>
        </footer>
    );
}
