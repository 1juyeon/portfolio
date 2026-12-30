import type { Content } from "./types";

const BLOG = "https://1juyeon.github.io";

export const ko: Content = {
    meta: {
        title: "원주연 | Java 백엔드 · 보안 솔루션 개발자",
        description:
            "CCTV 카메라, 서버, 네트워크 장비의 비밀번호를 자동으로 바꾸는 보안 제품을 맡고 있는 백엔드 개발자 원주연의 포트폴리오입니다. Java·Spring 전환, C++ 연동, 장애 분석 사례를 담았습니다.",
    },
    ui: {
        skip: "본문으로 건너뛰기",
        otherLocale: "English",
        resume: "이력서 PDF",
        back: "전체 프로젝트",
        next: "다음 프로젝트",
        role: "맡은 일",
        period: "기간",
        stack: "사용 기술",
        contents: "이 페이지의 내용",
        result: "결과",
        allPosts: "블로그 전체 보기",
        email: "이메일",
        phone: "휴대폰",
        blog: "블로그",
    },
    nav: [
        { id: "cases", label: "대표 사례" },
        { id: "projects", label: "프로젝트" },
        { id: "ai", label: "AI 활용" },
        { id: "career", label: "경력" },
        { id: "writing", label: "글" },
        { id: "contact", label: "연락처" },
    ],
    hero: {
        name: "원주연 · 보안 솔루션 개발",
        title: "오래된 시스템을 바꾸고, 현장 장애까지 해결하는 Java 백엔드 개발자",
        lede: "공공기관 등에서 쓰는 보안 제품의 Java 웹 서버와 C++ 통신 모듈을 개발합니다. Java 8과 Spring 3 기반 시스템을 Java 25와 Spring 7로 전환했고, 보안기능 확인서 발급에 필요한 기능을 구현했습니다. 문제가 생기면 고객 현장에 직접 가서 원인을 찾고, 필요한 점검 도구도 만듭니다.",
        primary: "대표 사례 보기",
        facts: [
            { value: "Java 8 → 25", label: "Spring 3 → 7까지 함께 전환" },
            { value: "보안기능 확인서", label: "국가 보안 요구사항 충족, 2026년 5월 발급" },
            { value: "로그 612건", label: "AI와 만든 진단 도구의 판정을 원본과 대조" },
            { value: "보안 기능 구현", label: "세션 재사용 차단, 감사 기록, 무결성 검사" },
        ],
    },
    cases: {
        title: "대표 사례",
        items: [
            {
                id: "state",
                title: "실패라고 기록됐지만 비밀번호는 바뀐 카메라",
                text: "카메라의 응답이 형식에 맞지 않으면, 비밀번호가 바뀌었어도 제품은 실패로 기록했습니다. 그래서 영상 관리 서버에는 새 비밀번호가 전달되지 않았습니다.",
                result: "새 비밀번호로 다시 로그인되면 성공으로 판정해, 영상 관리 서버까지 반영되게 했습니다.",
            },
            {
                id: "platform",
                title: "Java 8과 Spring 3을 Java 25와 Spring 7로",
                text: "2012년에 나온 Spring 3.1과 지원이 끝난 Log4j 1.x 위에서 돌던 제품입니다. 한 번에 바꾸면 원인을 찾기 어려워 다섯 단계로 나눴습니다.",
                result: "DB 원본을 보존해 되돌릴 길을 남기고, 단계마다 동작을 확인했습니다.",
            },
            {
                id: "db",
                title: "서버를 끄지 않고 DB 비밀번호 바꾸기",
                text: "비밀번호를 바꾼 뒤 Tomcat을 재시작하는 방식이었는데, 전환 후 종료가 느려져 재시작이 실패했습니다.",
                result: "커넥션 풀만 새로 만들어, 재시작 없이 새 비밀번호를 적용했습니다.",
            },
            {
                id: "switch",
                title: "스위치 명령을 코드에서 템플릿으로 옮기기",
                text: "스위치는 제조사마다 콘솔 명령이 달라 새 제조사가 들어올 때마다 Java 클래스를 추가해야 했습니다.",
                result: "명령 순서를 JSON으로 정의하는 방식을 만들고 Cisco 모델에 적용했습니다. 고객 현장에는 아직 쓰지 않았습니다.",
            },
        ],
    },
    projects: {
        title: "프로젝트",
        otherTitle: "그 밖의 프로젝트",
        note: "회사 제품과 사내 도구는 소스를 공개할 수 없어, 구조와 판단 근거를 글로 정리했습니다.",
    },
    ai: {
        title: "AI 활용",
        note: "코드는 AI로 빠르게 만들고, 기준과 확인은 직접 맡습니다.",
        rows: [
            { label: "AI에 맡기는 일", text: "코드 작성, 규격과 자료 조사, 시험 코드 작성을 맡깁니다. 카메라 진단 도구와 고객 문의 분류 도구를 이렇게 개발했습니다." },
            { label: "직접 정하는 일", text: "무엇을 만들지, 어떤 기능을 뺄지, 무엇을 성공으로 볼지 정합니다. 진단 도구는 카메라의 응답이 아니라 새 비밀번호로 다시 로그인되는지를 성공 기준으로 삼았습니다." },
            { label: "확인하는 방법", text: "가짜 카메라로 반복 시험하고, 실제 카메라에서 직접 눌러 보고, 제품 로그 612건의 원본과 대조했습니다." },
        ],
        example: { title: "AI의 추측을 바로잡은 사례", text: "AI가 카메라 한 대의 결과만 보고 PTZ 제어 권한을 “미지원”으로 표시하도록 만든 적이 있습니다. 근거를 묻고 실제 카메라의 응답을 다시 받아 확인한 뒤, 추측으로 넣은 판정을 고치게 했습니다." },
        links: [
            { slug: "camera-diagnostic", label: "카메라 비밀번호 변경 진단 도구" },
            { slug: "aiauto", label: "고객 문의 분류 도구" },
        ],
    },
    career: {
        title: "경력과 학력",
        company: "코어트러스트",
        role: "백엔드 · 보안 솔루션 개발",
        period: "2023.05 ~ 현재",
        items: [
            "PrivKeeper P의 개발, 유지보수, 고객 기술지원을 주 담당자로 맡고 있습니다.",
            "고객 현장에 직접 방문해 제품을 설치하고 업데이트하며, 현장에서 생긴 문제에 대응합니다. 설치 파일을 만들고 버전마다 바뀐 내용을 관리합니다.",
            "보안 기능 구현, 제출 문서 작성, 시험기관 대응을 주로 맡아 보안기능 확인서를 발급받았습니다.",
            "고객사, 장비 제조사, 협력사에 현상과 재현 조건, 로그를 정리해 전달하고 원인을 함께 좁혔습니다.",
            "입사 초기에는 정부 과제로 진행하던 영상 비식별화 제품(C#)의 GS 인증을 이어받아 마무리했습니다.",
            "영상 언어 모델(VLM)을 쓰는 정부 R&D 과제에서 LLM 파트에 참여하고 있습니다.",
        ],
        educationTitle: "학력, 교육, 자격",
        education: [
            {
                period: "2022.07 ~ 2023.02",
                title: "C++ 기반 영상 처리 개발 전문가 양성과정, 한국소프트웨어산업협회",
                note: "치과 X-ray 영상 뷰어를 개발해 최종 발표회에서 최우수상을 받았습니다.",
            },
            { period: "2018.03 ~ 2022.02", title: "건양대학교 의공학부 학사" },
            { period: "2021.12", title: "의공기사" },
            { period: "2021.08", title: "CSWP (SOLIDWORKS 공인 전문가)" },
        ],
    },
    skills: {
        title: "기술과 사용한 곳",
        rows: [
            { name: "Java, Spring, Spring Security", where: "PrivKeeper P 웹 서버, 인증과 세션, 예약 작업" },
            { name: "PostgreSQL, MyBatis, DBCP2", where: "14에서 18로 이전, 커넥션 풀 교체, 변경 이력 관리" },
            { name: "C++, JNI", where: "카메라와 Windows 서버 통신 모듈, 암호화와 무결성 검사" },
            { name: "OpenSSL, libcurl, gSOAP", where: "Windows용 직접 빌드, 버전 교체, TLS와 Digest 인증 문제 분석" },
            { name: "ONVIF, SUNAPI, SSH", where: "카메라, Linux 서버, 네트워크 스위치 연동" },
            { name: "Go, C#, Qt", where: "진단과 점검 도구 3종" },
            { name: "Python, FAISS, Gemini, GPT", where: "고객 문의 분류와 답변 초안 작성 도구" },
            { name: "Claude Code, ChatGPT", where: "코드 작성, 자료 조사, 시험 작성" },
        ],
    },
    writing: {
        title: "글",
        items: [
            {
                title: "SOAP 응답은 실패했지만 카메라 비밀번호는 바뀐 문제",
                note: "응답과 실제 상태를 나눠 판정한 과정",
                href: `${BLOG}/error/error-onvif-password-changed-soap-result-mismatch/`,
            },
            {
                title: "오래된 라이브러리 업그레이드를 단계별로 나눠 진행한 기록",
                note: "무엇을 먼저 바꾸고 무엇을 확인했는지",
                href: `${BLOG}/note/note-library-upgrade-staging/`,
            },
            {
                title: "간헐적인 외부 SDK 로그인 실패에서 가설을 배제한 과정",
                note: "성공과 실패가 번갈아 나올 때 원인 좁히기",
                href: `${BLOG}/error/error-intermittent-external-sdk-login/`,
            },
            {
                title: "1분 주기 스케줄이 겹쳐 실행되는지 코드로 확인한 기록",
                note: "예약 작업의 동시 실행 확인",
                href: `${BLOG}/note/note-schedule-concurrency/`,
            },
            {
                title: "SSPI를 끈 Windows용 libcurl을 직접 빌드한 기록",
                note: "네이티브 의존성과 빌드 옵션",
                href: `${BLOG}/note/note-curl-openssl-%EC%A7%81%EC%A0%91-%EB%B9%8C%EB%93%9C-%EC%A0%95%EB%A6%AC/`,
            },
        ],
    },
    contact: {
        title: "연락처",
        text: "채용이나 협업 이야기는 이메일로 보내주세요.",
    },
    figures: {
        architecture: {
            caption: "PrivKeeper P의 구성. 장비 종류에 따라 C++ 모듈을 거치거나 Java에서 SSH로 직접 접속합니다.",
            browser: "관리자 브라우저",
            server: "Java 웹 서버 (Spring, Tomcat)",
            serverParts: ["인증, 세션, 접근 제어", "예약 변경 작업", "변경 이력, 감사 기록"],
            db: "PostgreSQL",
            native: "C++ 통신 모듈",
            nativeParts: ["libcurl, gSOAP, OpenSSL", "암호화, 무결성 검사"],
            viaNative: "JNI",
            viaSsh: "SSH",
            nativeTargets: ["카메라 (ONVIF, SUNAPI)", "영상 관리 서버 (SDK)", "Windows 서버"],
            sshTargets: ["Linux 서버", "네트워크 스위치 (JSON 템플릿)"],
        },
        stateDecision: {
            caption: "변경 요청 뒤에 다시 로그인해 본 결과로 최종 판정을 정합니다. 이번에 고친 것은 첫 줄이고, 나머지 두 줄은 제품에 있던 규칙입니다.",
            head: ["다시 로그인한 결과", "최종 처리"],
            rows: [
                ["새 비밀번호로 성공", "변경 성공. 영상 관리 서버까지 반영"],
                ["기존 비밀번호로 성공", "변경 실패. 기존 값을 유지"],
                ["둘 다 확인 못 함", "상태 불명. 두 값을 모두 보관하고 다시 확인"],
            ],
        },
        versions: {
            caption: "교체한 구성요소 (주 버전 기준)",
            head: ["구성요소", "이전", "이후"],
            rows: [
                ["Java", "8", "25"],
                ["Tomcat", "8.5", "11"],
                ["Spring / Security", "3.1", "7"],
                ["Log4j", "1.2", "2"],
                ["PostgreSQL", "14", "18"],
                ["OpenSSL", "1.1.1", "3.5"],
                ["libcurl", "7.55", "8"],
            ],
        },
        productScreens: {
            caption: "제품 매뉴얼에 실린 화면이라 지금 버전과 다를 수 있습니다. 화면의 기본 틀은 제가 맡기 전에 만들어졌고, 장비 수는 가렸습니다.",
            open: "크게 보기",
            items: [
                {
                    src: "/privkeeperp/home.png",
                    width: 1004,
                    height: 370,
                    title: "첫 화면",
                    text: "다음 변경 일정과 등록된 장비 수를 보여주고, 주요 메뉴로 바로 이동합니다.",
                    alt: "첫 화면. 일정 관리, 변경 이력, 생성 규칙, 예외 장치, 계정 관리, 장치 현황 메뉴",
                },
                {
                    src: "/privkeeperp/schedule.png",
                    width: 1003,
                    height: 359,
                    title: "비밀번호 변경 일정",
                    text: "장비 그룹마다 변경 주기와 시간을 정하면 비밀번호가 자동으로 바뀝니다.",
                    alt: "비밀번호 변경 일정 추가 화면. 변경 주기, 시간, 적용 그룹 입력 칸",
                },
                {
                    src: "/privkeeperp/rule.png",
                    width: 1472,
                    height: 662,
                    title: "비밀번호 생성 규칙",
                    text: "새 비밀번호의 길이와 꼭 들어가야 할 문자 종류를 정합니다.",
                    alt: "비밀번호 생성 규칙 추가 화면. 최소·최대 길이와 문자 종류 선택 칸",
                },
                {
                    src: "/privkeeperp/history.png",
                    width: 1003,
                    height: 285,
                    title: "비밀번호 변경 이력",
                    text: "언제 어떤 변경이 있었는지 기간과 종류로 찾고, 엑셀로 내려받습니다.",
                    alt: "비밀번호 변경 이력 화면. 기간 검색과 이력 목록",
                },
            ],
        },
        broadcastScreen: {
            caption: "시험용으로 만든 가짜 데이터를 분석한 화면입니다. 실제 방송이나 가입자 정보는 없습니다.",
            open: "크게 보기",
            items: [
                {
                    src: "/broadcast/ts-analyze.png",
                    width: 1800,
                    height: 998,
                    title: "방송 신호 분석",
                    text: "왼쪽에서 채널의 영상이나 음성을 고르면, 오른쪽에 암호화된 데이터의 비율이 나옵니다. 아래 화면에서는 101번 채널의 영상과 음성이 모두 암호화됐습니다.",
                    alt: "방송 신호 분석 화면. 왼쪽은 채널 2개의 목록, 오른쪽은 101번 채널의 영상과 음성 암호화 비율 100%",
                },
                {
                    src: "/broadcast/emm.png",
                    width: 1800,
                    height: 1066,
                    title: "시청 권한 정보(EMM) 확인",
                    text: "저장한 파일이나 실시간으로 받은 데이터에서 시청 권한 정보를 찾아, 종류와 크기, 대상 번호를 차례로 보여줍니다.",
                    alt: "시청 권한 정보 확인 화면. 위쪽은 파일과 네트워크 입력 칸, 아래쪽은 권한 정보마다 종류, 버전, 크기, 대상 번호",
                },
            ],
        },
        diagnosticScreens: {
            caption: "시험용 가짜 카메라와 예시 데이터로 실행한 화면입니다. VMS 탭은 서버에 연결하지 않고 예시 목록만 넣었고, 연동 제품 이름은 가렸습니다.",
            open: "크게 보기",
            items: [
                {
                    src: "/diagnostic/camera.png",
                    width: 1766,
                    height: 1073,
                    title: "카메라",
                    text: "비밀번호를 바꾼 뒤 새 비밀번호로 다시 로그인해 보고, 옛 비밀번호가 막혔는지까지 확인합니다.",
                    alt: "카메라 탭. 비밀번호 변경 후 새 비밀번호로 재로그인을 확인했다는 성공 결과",
                },
                {
                    src: "/diagnostic/vms.png",
                    width: 1766,
                    height: 854,
                    title: "VMS",
                    text: "영상 관리 서버(VMS)에 등록된 카메라 목록을 가져와, 카메라와 서버의 비밀번호가 같은지 한 대씩 확인하거나 바꿉니다.",
                    alt: "VMS 탭. 서버 로그인 칸과 카메라 목록, 카메라마다 검증과 변경 버튼",
                },
                {
                    src: "/diagnostic/accounts.png",
                    width: 1766,
                    height: 1073,
                    title: "계정 관리",
                    text: "카메라에 등록된 계정과 권한을 조회하고 추가, 수정, 삭제합니다.",
                    alt: "계정 관리 탭. admin과 operator 계정의 권한 목록과 수정 칸",
                },
                {
                    src: "/diagnostic/logs.png",
                    width: 1766,
                    height: 1073,
                    title: "로그 분석",
                    text: "제품 로그에서 비밀번호 확인과 변경 기록을 찾아, 실패한 이유를 한 줄로 보여줍니다.",
                    alt: "로그 분석 탭. 성공 1건과 실패 2건의 이유를 보여주는 표",
                },
            ],
        },
    },
    details: [
        {
            slug: "privkeeperp",
            title: "PrivKeeper P",
            kind: "장비 비밀번호 관리 보안 제품",
            period: "2023.05 ~ 현재",
            role: "주 담당 개발자. 웹 서버와 C++ 모듈 개발, 보안기능 확인서 발급, 현장 설치와 장애 대응",
            summary: "CCTV 카메라, 서버, 네트워크 장비의 관리자 비밀번호를 정책에 따라 자동으로 바꾸고 보관하는 제품입니다.",
            stack: ["Java", "Spring", "Spring Security", "PostgreSQL", "C++", "JNI", "ONVIF", "OpenSSL"],
            sections: [
                {
                    id: "structure",
                    title: "제품 구조",
                    figure: "architecture",
                    rows: [
                        {
                            label: "내가 맡은 범위",
                            items: [
                                "2019년부터 개발된 제품을 이어받아 웹 서버와 C++ 모듈의 개발을 혼자 맡고 있습니다. 한 곳에서 관리하는 장비는 100대 이하부터 800대 규모까지입니다.",
                                "네트워크 스위치 제조사 2곳을 새로 지원하고, Linux와 Windows 서버의 비밀번호 변경 오류를 고쳤습니다.",
                                "Java 웹 서버와 C++ 통신 모듈을 모두 수정하고, 두 영역에 걸친 장애를 추적합니다.",
                                "고객 현장에 직접 설치하고 업데이트하며, 설치 환경, 배포 순서, 장애 점검 절차를 문서로 남깁니다.",
                                "영상 관리 서버와의 통신에 TLS를 적용하고, 같은 카메라가 이중 등록된 구성을 지원했습니다. IP 접근 제한 설정과 반응형 화면도 추가했습니다.",
                            ],
                        },
                    ],
                },
                {
                    id: "screens",
                    title: "화면",
                    figure: "productScreens",
                    rows: [],
                },
                {
                    id: "state",
                    title: "실패라고 기록됐지만 비밀번호는 바뀐 카메라",
                    figure: "stateDecision",
                    rows: [
                        {
                            label: "문제",
                            text: "변경 요청은 실패로 기록됐는데, 이어진 확인에서는 새 비밀번호가 맞다고 나왔습니다. 제품은 변경에 성공한 카메라만 영상 관리 서버(VMS)에 새 비밀번호를 전달하므로, VMS에는 옛 비밀번호가 남았습니다.",
                        },
                        {
                            label: "원인",
                            text: "카메라는 HTTP 200을 보냈지만 SOAP 본문에 있어야 할 응답 태그가 비어 있었습니다. gSOAP은 이를 오류로 돌려줬습니다. 제품은 비밀번호를 다시 확인하고도, 처음 받은 오류를 최종 결과로 썼습니다.",
                        },
                        {
                            label: "수정",
                            text: "새 비밀번호로 로그인되면 처음 받은 오류와 관계없이 성공으로 판정하게 했습니다. 고친 코드는 짧지만, 오류 번호의 뜻을 라이브러리 헤더에서 다시 확인하고 판정이 다음 단계에 미치는 영향까지 따라가야 원인을 알 수 있었습니다. 오류 안내 문구도 실제 뜻에 맞게 고쳤습니다.",
                        },
                        {
                            label: "확인",
                            text: "정상 응답, 비정상 응답이지만 변경됨, 정책 위반으로 거부됨, 통신 문제로 확인 불가의 경우를 나눠 확인했습니다. 관리자 계정과 일반 계정에 같은 규칙을 적용했습니다.",
                        },
                        { label: "결과", text: "응답이 비정상이어도 실제로 바뀐 카메라는 성공으로 처리되고, VMS에도 새 비밀번호가 전달됩니다." },
                    ],
                    links: [{ label: "블로그에서 응답 전문과 원인 분석 보기", href: `${BLOG}/error/error-onvif-password-changed-soap-result-mismatch/` }],
                },
                {
                    id: "platform",
                    title: "Java 8과 Spring 3을 Java 25와 Spring 7로",
                    figure: "versions",
                    rows: [
                        {
                            label: "문제",
                            text: "지원이 끝난 라이브러리가 보안 요구사항 대응과 장기 유지보수를 막고 있었습니다.",
                        },
                        {
                            label: "판단",
                            text: "장기 지원 버전을 우선했습니다. 앞선 교체를 마친 뒤 남은 작업은 로그, DB 드라이버, C++ 통신 모듈, DB, Java와 Spring 순서로 나눠, 문제가 생기면 어느 단계 때문인지 바로 알 수 있게 했습니다.",
                        },
                        {
                            label: "한 일",
                            items: [
                                "PostgreSQL은 원본을 그대로 둔 채 새 버전으로 옮기고 포트를 바꿔 전환했습니다. 문제가 생기면 원본으로 돌아갈 수 있습니다.",
                                "javax를 jakarta로 옮기고, 세션에 인증 정보가 자동 저장되지 않게 바뀐 점과 URL 확장자 매핑이 사라진 점을 고쳤습니다.",
                                "OpenSSL 3에서 일부 카메라의 연결 종료가 오류로 처리되던 문제는 카메라 통신에만 예외를 허용했습니다.",
                                "전환 후 최신 Linux 서버에 SSH로 접속하지 못하는 문제가 나와 라이브러리를 교체했습니다. 구형 장비용 알고리즘은 우선순위의 맨 뒤에만 남겼습니다.",
                            ],
                        },
                        {
                            label: "확인",
                            text: "개발 장비에서 로그인과 권한, 장비 등록, 개별 변경과 예약 변경, DB 백업, 카메라와 Windows 서버 연동을 확인했습니다. 기존에 암호화한 데이터가 새 라이브러리에서 풀리는지도 확인했습니다. 카메라가 없을 때는 공개 테스트 서버와 패킷 캡처로 TLS와 Digest 인증을 먼저 검증했습니다.",
                        },
                        { label: "결과", text: "실행 환경, DB, 통신 라이브러리를 지원이 이어지는 버전으로 옮기고, 일부 고객 현장에 적용했습니다. 되돌리는 방법과 배포 순서도 문서로 남겼습니다." },
                        {
                            label: "한계",
                            text: "전환 시점에 Linux 서버를 따로 시험하지 않아 SSH 문제를 한 달 뒤에 찾았습니다. 보안키 로그인은 컴파일만 확인했고, 공개 서버로 한 검증은 통신 호환성까지만 보장합니다.",
                        },
                    ],
                    links: [
                        { label: "업그레이드 단계를 나눈 기록", href: `${BLOG}/note/note-library-upgrade-staging/` },
                        { label: "Jakarta 전환에서 확인한 범위", href: `${BLOG}/note/note-javax-jakarta-upgrade-decision/` },
                    ],
                },
                {
                    id: "db",
                    title: "서버를 끄지 않고 DB 비밀번호 바꾸기",
                    rows: [
                        {
                            label: "문제",
                            text: "관리자 화면에서 DB 접속 비밀번호를 바꾸면 Tomcat을 재시작해야 했습니다. 플랫폼 전환 후 종료 시간이 길어지면서 재시작이 실패했습니다.",
                        },
                        {
                            label: "판단",
                            text: "먼저 서버가 완전히 꺼진 뒤 다시 켜지도록 고쳤고, 이어서 재시작이 필요 없는 방식으로 바꿨습니다. 앱 전체가 커넥션 풀 하나를 함께 쓰는 구조라 풀 안쪽만 새로 만들면 됐습니다.",
                        },
                        {
                            label: "수정",
                            items: [
                                "DB 계정 변경, 새 비밀번호로 접속 확인, 설정 파일 기록의 순서로 처리하고, 중간에 실패하면 역순으로 되돌립니다.",
                                "커넥션 풀 객체는 그대로 두고 안쪽 연결만 새로 만듭니다. 이미 쓰고 있는 연결은 끊지 않습니다.",
                                "풀 교체가 실패하면 기존 재시작 방식으로 넘어갑니다. 이때는 DB와 파일이 이미 새 값이라 되돌리지 않고 반영을 끝냅니다.",
                            ],
                        },
                        { label: "결과", text: "서버를 끄지 않고 새 비밀번호를 적용합니다." },
                        { label: "확인", text: "비밀번호를 바꾼 뒤 재시작 없이 화면이 계속 동작하는 것을 확인했습니다. 요청이 몰리거나 예약 작업이 도는 중에는 시험하지 않았습니다." },
                        {
                            label: "조건",
                            text: "설정 파일이 바뀔 때 웹앱이 자동으로 다시 로드되면 효과가 없습니다. 필요한 서버 설정을 문서에 남겼습니다.",
                        },
                        {
                            label: "함께 고친 동시성 문제",
                            items: [
                                "여러 장비를 동시에 확인할 때 결과를 정적 필드에 저장해 서로 덮어쓰던 문제",
                                "동시에 요청하면 작업 번호가 중복 발급되던 문제",
                                "예약 작업이 쓰는 영상 관리 서버 연결을 다른 기능이 먼저 끊던 문제",
                                "변경 도중 서버가 꺼지면 새 비밀번호를 알 수 없던 문제. 변경 전에 진행 중 이력을 먼저 남기게 했습니다.",
                            ],
                        },
                    ],
                    links: [{ label: "운영 설정 변경을 DB와 백업까지 맞춘 기록", href: `${BLOG}/note/note-db-password-change-consistency/` }],
                },
                {
                    id: "switch",
                    title: "스위치 명령을 코드에서 템플릿으로 옮기기",
                    rows: [
                        {
                            label: "문제",
                            text: "스위치는 제조사와 모델마다 콘솔 명령과 화면 출력이 다릅니다. 기존 방식대로 제조사 2곳을 Java 클래스로 추가해 보니, 장비가 늘 때마다 코드를 고치고 배포해야 했습니다.",
                        },
                        {
                            label: "수정",
                            text: "접속, 비밀번호 입력, 저장에 필요한 명령과 기대하는 출력을 JSON 템플릿으로 분리했습니다. 템플릿 작성 방법도 문서로 남겼습니다.",
                        },
                        { label: "결과", text: "Cisco 모델에 템플릿을 적용했습니다. 이때 모델별로 처리 방식을 고르는 코드도 함께 보완했습니다." },
                        { label: "한계", text: "고객 현장에는 아직 적용하지 않았습니다." },
                    ],
                    links: [{ label: "SSH 장비 제어를 JSON 템플릿으로 확장한 기록", href: `${BLOG}/note/note-network-device-json-template/` }],
                },
                {
                    id: "security",
                    title: "보안기능 확인서 발급",
                    lead: "공공 납품에 필요한 보안기능 확인서를 받기 위해 구현, 제출 문서, 시험기관 대응을 주로 맡았습니다. 설계 방향은 사내에서 함께 정하고, 상세 설계와 구현은 직접 했습니다.",
                    rows: [
                        {
                            label: "구현",
                            items: [
                                "파일 변조를 찾는 무결성 검사, 업데이트 파일 검증, 운영 중에도 5분마다 실행되는 자체 시험",
                                "장비 비밀번호를 암호화하는 키와 그 키를 보호하는 키를 분리한 구조. 가장 어려웠던 부분으로, 시험기관에 구현 방향을 문의한 뒤 구현했습니다.",
                                "로그인할 때 세션 ID 교체, 로그아웃한 세션의 재사용 차단",
                                "세션이 서버에 기록된 로그인 상태와 맞는지 확인하는 검증. IP가 같아도 세션 값만 복사해서는 통과하지 못합니다.",
                            ],
                        },
                        {
                            label: "문서",
                            text: "보안기능 구현명세서, 자체 시험 결과서, 제품 설명서, 취약점 개선 내역서를 실제 코드와 맞춰 작성했습니다.",
                        },
                        {
                            label: "결과",
                            text: "2025년 4월에 요구사항대로 구현됐는지 외부 기관의 점검을 마쳤고, 이후 정식 시험을 거쳐 2026년 5월에 보안기능 확인서를 발급받았습니다. 시험기관의 지적에 따라 로그아웃한 세션의 재사용을 막고, 빠져 있던 감사 기록을 추가하고, 무결성 검사의 대상을 넓혔습니다.",
                        },
                    ],
                    links: [{ label: "키를 나눈 구조와 실패 상태를 정리한 기록", href: `${BLOG}/note/note-kek-dek-runtime-master-password/` }],
                },
            ],
        },
        {
            slug: "camera-diagnostic",
            title: "카메라 비밀번호 변경 진단 도구",
            kind: "현장 설치 인원을 위한 진단 도구",
            period: "2026.09 ~ 2026.11",
            role: "기획, 판정 기준 설계, 실제 장비 시험. 코드는 AI로 작성",
            summary: "비밀번호 변경이 실제로 반영됐는지, 안 됐다면 어느 단계에서 막혔는지 찾아주는 Windows 프로그램입니다.",
            stack: ["C#", "WPF", "ONVIF", "SUNAPI"],
            sections: [
                {
                    id: "screens",
                    title: "화면",
                    figure: "diagnosticScreens",
                    rows: [],
                },
                {
                    id: "design",
                    title: "설계",
                    rows: [
                        {
                            label: "만든 이유",
                            text: "제품을 설치하는 곳은 외부와 연결되지 않은 폐쇄망이 많습니다. 로그 파일을 가지고 나오거나 화면을 휴대폰으로 찍기 어렵고, 먼 지방이면 다시 방문하기도 쉽지 않습니다. 그래서 처음 설치하는 자리에서 카메라의 비밀번호가 잘 바뀌는지 확인하고, 안 되면 원인을 바로 찾아 해결하려고 만들었습니다.",
                        },
                        {
                            label: "성공 기준",
                            text: "요청에 정상 응답이 왔는지가 아니라, 새 비밀번호로 다시 로그인되는지로 정했습니다. 단계는 차례로 실행하고 처음 실패한 단계를 원인으로 보고합니다.",
                        },
                        {
                            label: "구조",
                            text: "판정 엔진과 화면을 나눠 화면 없이도 판정을 시험할 수 있습니다. 새 통신 방식은 엔진을 고치지 않고 어댑터만 추가합니다.",
                        },
                    ],
                },
                {
                    id: "verify",
                    title: "검증",
                    rows: [
                        {
                            label: "AI가 쓴 코드 확인",
                            text: "AI가 근거 없이 넣은 판정을 찾아 빼고, 알 수 없는 경우는 성공이나 실패로 단정하지 않고 “판별 불가”로 표시하게 했습니다.",
                        },
                        {
                            label: "장비 없이 시험",
                            text: "가짜 카메라 서버를 만들어 판정이 바뀌지 않았는지 반복해서 확인합니다.",
                        },
                        {
                            label: "실제 로그 대조",
                            text: "제품 로그 612건을 도구로 해석한 결론을 원본과 대조해, 제품 판정과 어긋나는 건을 22건에서 1건으로 줄였습니다. 남은 1건은 카메라가 거부한 변경을 제품이 성공으로 잘못 기록한 사례였습니다.",
                        },
                        {
                            label: "한계",
                            text: "612건은 도구를 검증하는 데 쓴 로그 수이며, 해결한 장애의 수가 아닙니다. 아직 저만 쓰고 있어, 현장에서의 효과는 확인하지 못했습니다.",
                        },
                    ],
                },
            ],
        },
        {
            slug: "onviprobe",
            title: "OnviProbe",
            kind: "ONVIF 카메라 사전 점검 도구",
            role: "기획, 설계, 개발 전체",
            summary: "PrivKeeper P로 비밀번호를 바꿀 수 있는 카메라인지, 비밀번호를 바꾸지 않고 미리 알아보는 도구입니다.",
            stack: ["Go", "ONVIF", "SOAP", "WS-Security"],
            sections: [
                {
                    id: "how",
                    title: "판정 방법",
                    rows: [
                        {
                            label: "만든 이유",
                            text: "제조사와 펌웨어마다 ONVIF 구현이 달라, 현장에서 실패한 뒤에야 원인을 찾는 일이 반복됐습니다.",
                        },
                        {
                            label: "두 가지 판정",
                            text: "제품의 처리 과정을 재현한 판정과 ONVIF 표준에 따른 판정을 나란히 보여줍니다. 두 결과가 다르면 제품의 예외 처리 때문에 갈린 카메라입니다.",
                        },
                        {
                            label: "점검 순서",
                            items: [
                                "네트워크에서 ONVIF 장비를 찾거나 IP 대역을 훑습니다.",
                                "Digest 인증이 거부되면 PasswordText로 다시 시도합니다.",
                                "사용자 조회 후, 현재 비밀번호를 그대로 다시 설정하는 요청을 보내 응답을 봅니다.",
                                "무응답, 인증 실패, 기능 없음, 정책 위반, 장비 잠금 등 원인별 코드로 나눕니다.",
                            ],
                        },
                    ],
                },
                {
                    id: "limits",
                    title: "한계",
                    rows: [
                        {
                            label: "틀릴 수 있는 경우",
                            text: "같은 비밀번호로 다시 설정하는 요청을 거부하는 펌웨어가 있습니다. 이런 카메라는 실제로 변경이 가능해도 불가로 나올 수 있습니다.",
                        },
                        { label: "다루지 않는 범위", text: "제조사 전용 방식인 SUNAPI는 점검하지 않습니다." },
                    ],
                    links: [{ label: "이 도구를 만든 기록", href: `${BLOG}/note/note-onvif-camera-compatibility-probe/` }],
                },
            ],
        },
        {
            slug: "broadcast-checker",
            title: "방송 암호화 점검 도구",
            kind: "현장 점검용 Windows 프로그램, 사내 사용 중",
            role: "기획과 개발 전체",
            summary: "방송 신호가 제대로 암호화됐는지, 시청 권한 정보가 들어오는지 현장에서 확인하는 프로그램입니다.",
            stack: ["Qt", "C++", "MPEG-TS"],
            sections: [
                {
                    id: "screens",
                    title: "화면",
                    figure: "broadcastScreen",
                    rows: [],
                },
                {
                    id: "what",
                    title: "하는 일",
                    rows: [
                        {
                            label: "만든 이유",
                            text: "회사의 방송 수신제한 제품을 점검할 때, 암호화 상태와 권한 정보 수신을 바로 확인할 수단이 없었습니다.",
                        },
                        {
                            label: "기능",
                            items: [
                                "IP를 입력하면 실시간 방송 신호(TS)를 분석하고, 저장한 파일도 분석합니다.",
                                "신호가 암호화됐는지 확인합니다.",
                                "시청 권한 정보(EMM)가 들어오는지와 그 값을 실시간으로 보여줍니다.",
                            ],
                        },
                        { label: "결과", text: "사용 방법을 문서로 정리했고, 현재 사내에서 쓰고 있습니다." },
                    ],
                    links: [{ label: "이 도구를 만든 기록", href: `${BLOG}/note/note-qt-mpeg-ts-scrambling-analyzer/` }],
                },
            ],
        },
        {
            slug: "aiauto",
            title: "고객 문의 분류 도구",
            kind: "사내 AI 역량강화 과제",
            period: "2025.04 ~ 2025.09",
            role: "설계와 개발 대부분. 코드는 AI를 활용해 작성",
            summary: "PrivKeeper P 고객 문의의 유형을 나누고, 비슷한 과거 사례를 찾아 답변 초안을 만드는 도구입니다.",
            stack: ["Python", "Streamlit", "FAISS", "Gemini", "GPT"],
            sections: [
                {
                    id: "build",
                    title: "구현",
                    rows: [
                        {
                            label: "흐름",
                            text: "문의가 들어오면 유형을 분류하고, 비슷한 사례를 검색한 뒤, 대응 방법과 이메일 초안을 만듭니다. 사용할 AI 모델은 화면에서 고를 수 있습니다.",
                        },
                        {
                            label: "검색 방식을 바꾼 이유",
                            text: "처음 쓴 ChromaDB는 로컬에서는 동작했지만 배포 환경의 패키지 제약 때문에 안정적으로 실행되지 않았습니다. 데이터가 작아 파일 하나로 관리할 수 있는 FAISS로 바꿨습니다.",
                        },
                        { label: "실패 처리", text: "분류에 실패하거나 검색 파일이 없을 때도 앱이 멈추지 않도록 대체 경로를 두었습니다." },
                        { label: "현재 상태", text: "역량강화 과제로 마쳤고, 실제 문의 업무에는 적용하지 않았습니다." },
                    ],
                    links: [{ label: "벡터 검색 방식을 바꾼 기록", href: `${BLOG}/note/note-streamlit-vector-search-faiss/` }],
                },
            ],
        },
    ],
};
