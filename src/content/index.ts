import { en } from "./en";
import { ko } from "./ko";
import type { Content, Locale } from "./types";

export const locales: Locale[] = ["ko", "en"];
export const SITE_URL = "https://1juyeon-portfolio.vercel.app";
export const EMAIL = "wjy6454@naver.com";
export const PHONE = "010-4332-6454";
export const GITHUB = "https://github.com/1juyeon";
export const BLOG = "https://1juyeon.github.io/";

/** public 폴더에 PDF를 넣고 "/파일이름.pdf"로 바꾸면 이력서 링크가 나타납니다. */
export const RESUME_URL: string | null = null;

const contents: Record<Locale, Content> = { ko, en };

export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);
export const getContent = (locale: Locale) => contents[locale];

/** 한국어는 주소 앞에 아무것도 붙이지 않고, 영어만 /en을 붙입니다. */
export const pathFor = (locale: Locale, path = "") => (locale === "ko" ? path || "/" : `/en${path}`);
