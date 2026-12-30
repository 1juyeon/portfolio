import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contact, Header } from "@/components/Chrome";
import { BLOG, getContent, pathFor, RESUME_URL } from "@/content";
import type { Locale } from "@/content/types";

/** 앞의 3개는 주요 프로젝트로, 나머지는 짧은 목록으로 보여줍니다. */
const MAIN_PROJECTS = 3;

type Props = { params: { locale: Locale } };

export function generateMetadata({ params: { locale } }: Props): Metadata {
    const { title, description } = getContent(locale).meta;
    return {
        alternates: { canonical: pathFor(locale), languages: { ko: "/", en: "/en" } },
        openGraph: { title, description, url: pathFor(locale), type: "website", images: ["/og.png"], locale: locale === "ko" ? "ko_KR" : "en_US" },
        twitter: { card: "summary_large_image" },
    };
}

export default function HomePage({ params: { locale } }: Props) {
    const c = getContent(locale);
    const main = pathFor(locale, "/projects/privkeeperp");
    return (
        <>
            <Header locale={locale} />
            <main id="main">
                <section className="wrap hero">
                    <div className="hero-text">
                        <p className="hero-name">{c.hero.name}</p>
                        <h1>{c.hero.title}</h1>
                        <p className="lede">{c.hero.lede}</p>
                        <p className="actions">
                            <a className="button" href="#cases">
                                {c.hero.primary}
                            </a>
                            {RESUME_URL ? <a href={RESUME_URL}>{c.ui.resume}</a> : <a href={BLOG}>{c.ui.blog}</a>}
                        </p>
                    </div>
                    <dl className="facts">
                        {c.hero.facts.map((fact) => (
                            <div key={fact.value}>
                                <dt>{fact.value}</dt>
                                <dd>{fact.label}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="wrap band" id="cases">
                    <h2>{c.cases.title}</h2>
                    <div className="cases">
                        {c.cases.items.map((item) => (
                            <article key={item.id}>
                                <h3>
                                    <Link href={`${main}#${item.id}`}>{item.title}</Link>
                                </h3>
                                <p>{item.text}</p>
                                <p className="result">
                                    <strong>{c.ui.result}</strong> {item.result}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="wrap band" id="projects">
                    <div>
                        <h2>{c.projects.title}</h2>
                        <p className="band-note">{c.projects.note}</p>
                    </div>
                    <div>
                    <ul className="projects">
                        {c.details.slice(0, MAIN_PROJECTS).map((p) => (
                            <li key={p.slug}>
                                <h3>
                                    <Link href={pathFor(locale, `/projects/${p.slug}`)}>{p.title}</Link>
                                </h3>
                                <div>
                                    <p className="kind">{p.kind}</p>
                                    <p>{p.summary}</p>
                                    <p className="stack">{p.stack.join(", ")}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <h3 className="sub">{c.projects.otherTitle}</h3>
                    <dl className="rows rows-strong">
                        {c.details.slice(MAIN_PROJECTS).map((p) => (
                            <div key={p.slug}>
                                <dt>
                                    <Link href={pathFor(locale, `/projects/${p.slug}`)}>{p.title}</Link>
                                </dt>
                                <dd>{p.summary}</dd>
                            </div>
                        ))}
                    </dl>
                    </div>
                </section>

                <section className="wrap band" id="ai">
                    <div>
                        <h2>{c.ai.title}</h2>
                        <p className="band-note">{c.ai.note}</p>
                    </div>
                    <div>
                        <dl className="rows rows-strong ai-rows">
                            {c.ai.rows.map((row) => (
                                <div key={row.label}>
                                    <dt>{row.label}</dt>
                                    <dd>{row.text}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="ai-example">
                            <h3>{c.ai.example.title}</h3>
                            <p>{c.ai.example.text}</p>
                        </div>
                        <ul className="ai-links">
                            {c.ai.links.map((link) => (
                                <li key={link.slug}>
                                    <Link href={pathFor(locale, `/projects/${link.slug}`)}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="wrap band" id="career">
                    <div>
                        <h2>{c.career.title}</h2>
                        <Image className="portrait" src="/profile.jpeg" width={132} height={170} alt={locale === "ko" ? "원주연" : "Juyeon Won"} />
                    </div>
                    <div>
                        <h3>{c.career.company}</h3>
                        <p className="kind">
                            {c.career.role}, {c.career.period}
                        </p>
                        <ul className="bullets">
                            {c.career.items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                        <h3 className="sub">{c.career.educationTitle}</h3>
                        <dl className="rows">
                            {c.career.education.map((e) => (
                                <div key={e.title}>
                                    <dt>{e.period}</dt>
                                    <dd>
                                        {e.title}
                                        {e.note && <span className="note">{e.note}</span>}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <h3 className="sub">{c.skills.title}</h3>
                        <dl className="rows rows-strong">
                            {c.skills.rows.map((s) => (
                                <div key={s.name}>
                                    <dt>{s.name}</dt>
                                    <dd>{s.where}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section className="wrap band" id="writing">
                    <h2>{c.writing.title}</h2>
                    <div>
                        <ul className="posts">
                            {c.writing.items.map((post) => (
                                <li key={post.href}>
                                    <a href={post.href}>{post.title}</a>
                                    <span className="note">{post.note}</span>
                                </li>
                            ))}
                        </ul>
                        <a href={BLOG}>{c.ui.allPosts}</a>
                    </div>
                </section>
            </main>
            <Contact locale={locale} />
        </>
    );
}
