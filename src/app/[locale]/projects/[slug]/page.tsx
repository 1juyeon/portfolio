import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact, Header } from "@/components/Chrome";
import { Figure } from "@/components/Figures";
import { getContent, locales, pathFor } from "@/content";
import type { Locale } from "@/content/types";

type Props = { params: { locale: Locale; slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => getContent(locale).details.map(({ slug }) => ({ locale, slug })));

export function generateMetadata({ params: { locale, slug } }: Props): Metadata {
    const c = getContent(locale);
    const p = c.details.find((item) => item.slug === slug);
    if (!p) return {};
    const path = `/projects/${slug}`;
    const title = `${p.title} | ${locale === "ko" ? "원주연" : "Juyeon Won"}`;
    return {
        title,
        description: p.summary,
        alternates: { canonical: pathFor(locale, path), languages: { ko: path, en: `/en${path}` } },
        openGraph: { title, description: p.summary, url: pathFor(locale, path), type: "article", images: ["/og.png"] },
        twitter: { card: "summary_large_image" },
    };
}

export default function ProjectPage({ params: { locale, slug } }: Props) {
    const c = getContent(locale);
    const index = c.details.findIndex((item) => item.slug === slug);
    if (index < 0) notFound();
    const p = c.details[index];
    const next = c.details[(index + 1) % c.details.length];

    return (
        <>
            <Header locale={locale} path={`/projects/${slug}`} />
            <main id="main" className="wrap detail">
                <Link className="back" href={`${pathFor(locale)}#projects`}>
                    {c.ui.back}
                </Link>
                <h1>{p.title}</h1>
                <p className="lede">{p.summary}</p>
                <dl className="rows meta">
                    {p.period && (
                        <div>
                            <dt>{c.ui.period}</dt>
                            <dd>{p.period}</dd>
                        </div>
                    )}
                    <div>
                        <dt>{c.ui.role}</dt>
                        <dd>{p.role}</dd>
                    </div>
                    <div>
                        <dt>{c.ui.stack}</dt>
                        <dd>{p.stack.join(", ")}</dd>
                    </div>
                </dl>

                <div className={p.sections.length > 2 ? "detail-body has-toc" : "detail-body"}>
                    {p.sections.length > 2 && (
                        <nav className="toc" aria-label={c.ui.contents}>
                            <p>{c.ui.contents}</p>
                            <ol>
                                {p.sections.map((s) => (
                                    <li key={s.id}>
                                        <a href={`#${s.id}`}>{s.title}</a>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    )}
                    <div>
                        {p.sections.map((s) => (
                            <section key={s.id} id={s.id} className="case">
                                <h2>{s.title}</h2>
                                {s.lead && <p className="case-lead">{s.lead}</p>}
                                {s.figure && <Figure name={s.figure} figures={c.figures} />}
                                {s.rows.length > 0 && <dl className="rows">
                                    {s.rows.map((row) => (
                                        <div key={row.label}>
                                            <dt>{row.label}</dt>
                                            <dd>
                                                {row.text}
                                                {row.items && (
                                                    <ul className="bullets">
                                                        {row.items.map((item) => (
                                                            <li key={item}>{item}</li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>}
                                {s.links && (
                                    <ul className="case-links">
                                        {s.links.map((link) => (
                                            <li key={link.href}>
                                                <a href={link.href}>{link.label}</a>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))}
                    </div>
                </div>

                <p className="next">
                    <span>{c.ui.next}</span>
                    <Link href={pathFor(locale, `/projects/${next.slug}`)}>{next.title}</Link>
                </p>
            </main>
            <Contact locale={locale} />
        </>
    );
}
