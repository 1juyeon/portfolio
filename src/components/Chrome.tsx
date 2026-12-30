import Link from "next/link";
import { BLOG, EMAIL, getContent, GITHUB, pathFor, PHONE, RESUME_URL } from "@/content";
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
    const links = [
        { label: ui.blog, href: BLOG },
        { label: "GitHub", href: GITHUB },
        ...(RESUME_URL ? [{ label: ui.resume, href: RESUME_URL }] : []),
    ];
    return (
        <footer className="contact" id="contact">
            <div className="wrap contact-row">
                <div>
                    <h2>{contact.title}</h2>
                    <p>{contact.text}</p>
                </div>
                <dl>
                    <div>
                        <dt>{ui.email}</dt>
                        <dd>
                            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                        </dd>
                    </div>
                    <div>
                        <dt>{ui.phone}</dt>
                        <dd>
                            <a href={`tel:${PHONE}`}>{PHONE}</a>
                        </dd>
                    </div>
                    {links.map((link) => (
                        <div key={link.href}>
                            <dt>{link.label}</dt>
                            <dd>
                                <a href={link.href}>{link.href.replace(/^https:\/\/|\/$/g, "")}</a>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </footer>
    );
}
