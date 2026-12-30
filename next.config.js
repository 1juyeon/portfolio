/** @type {import('next').NextConfig} */
module.exports = {
    // 한국어 페이지는 내부적으로 /ko에 있지만 주소에는 드러내지 않습니다.
    async redirects() {
        return [
            { source: "/ko", destination: "/", permanent: false },
            { source: "/ko/:path*", destination: "/:path*", permanent: false },
        ];
    },
    async rewrites() {
        return [
            { source: "/", destination: "/ko" },
            { source: "/projects/:slug", destination: "/ko/projects/:slug" },
        ];
    },
};
