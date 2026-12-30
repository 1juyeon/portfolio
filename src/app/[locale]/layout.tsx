import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource/ibm-plex-sans-kr/400.css";
import "@fontsource/ibm-plex-sans-kr/500.css";
import "@fontsource/ibm-plex-sans-kr/600.css";
import "../globals.css";
import { getContent, isLocale, locales, SITE_URL } from "@/content";

type Props = { children: React.ReactNode; params: { locale: string } };

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export function generateMetadata({ params }: Props): Metadata {
    if (!isLocale(params.locale)) return {};
    const { title, description } = getContent(params.locale).meta;
    return { metadataBase: new URL(SITE_URL), title, description };
}

export default function RootLayout({ children, params }: Props) {
    if (!isLocale(params.locale)) notFound();
    return (
        <html lang={params.locale}>
            <body>
                <a className="skip" href="#main">
                    {getContent(params.locale).ui.skip}
                </a>
                {children}
            </body>
        </html>
    );
}
