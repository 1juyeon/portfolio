import type { Content } from "./types";

const BLOG = "https://1juyeon.github.io";

export const en: Content = {
    meta: {
        title: "Juyeon Won | Java Backend and Security Engineer",
        description:
            "Portfolio of Juyeon Won, a backend engineer working on a security product that rotates passwords on CCTV cameras, servers and network devices. Case studies on a Java and Spring migration, C++ integration and failure analysis.",
    },
    ui: {
        skip: "Skip to content",
        otherLocale: "한국어",
        resume: "Resume (PDF)",
        back: "All projects",
        next: "Next project",
        role: "Role",
        period: "Period",
        stack: "Built with",
        contents: "On this page",
        result: "Result",
        allPosts: "All posts",
        email: "Email",
        blog: "Blog",
    },
    nav: [
        { id: "cases", label: "Case studies" },
        { id: "projects", label: "Projects" },
        { id: "career", label: "Experience" },
        { id: "writing", label: "Writing" },
        { id: "contact", label: "Contact" },
    ],
    hero: {
        name: "Juyeon Won · Security products",
        title: "Java backend engineer who checks the device, not just the response",
        lede: "Since 2023 I have been the primary engineer on PrivKeeper, a security product that rotates passwords on CCTV cameras, servers and network devices. I work on both the Java web server and the C++ communication module, and I trace field failures across the two.",
        primary: "See case studies",
        record: {
            title: "A real password change on one type of camera",
            rows: [
                { label: "Response to the change request", value: "Error", tone: "bad" },
                { label: "Product's first verdict", value: "Not changed", tone: "bad" },
                { label: "Login with the new password", value: "Success", tone: "good" },
                { label: "Verdict after the fix", value: "Changed", tone: "good" },
            ],
            link: "See how it was fixed",
        },
        facts: [
            { value: "Java 8 → 25", label: "together with Spring 3 → 7" },
            { value: "4 device types", label: "cameras, Linux, Windows, switches" },
            { value: "612 logs", label: "used to check the diagnostic tool" },
            { value: "4 documents", label: "for a national security evaluation" },
        ],
    },
    cases: {
        title: "Case studies",
        items: [
            {
                id: "state",
                title: "The change was logged as failed, but the password had changed",
                text: "When a camera sent a malformed response, the product recorded a failure. The password had in fact changed, so the stored value no longer matched the camera.",
                result: "The verdict now comes from logging in again, with three outcomes: changed, not changed, unknown.",
            },
            {
                id: "platform",
                title: "From Java 8 and Spring 3 to Java 25 and Spring 7",
                text: "The product ran on Spring 3.1 from 2012 and the unsupported Log4j 1.x. Changing everything at once would have hidden the cause of any failure, so I split the work into five stages.",
                result: "The original database was kept as a way back, and each stage was checked before the next.",
            },
            {
                id: "db",
                title: "Changing the database password without a restart",
                text: "Changing the password used to restart Tomcat. After the migration, shutdown took longer and the restart began to fail.",
                result: "Only the connection pool is rebuilt, so requests in progress can finish.",
            },
            {
                id: "switch",
                title: "Adding network switches with templates instead of code",
                text: "Console commands differ by vendor, so each new vendor used to need another Java class.",
                result: "The command sequence moved to JSON, and Cisco models were then added with templates alone.",
            },
        ],
    },
    projects: {
        title: "Projects",
        otherTitle: "Other projects",
        note: "The source for company products and internal tools is private, so these pages explain the structure and the reasoning instead.",
    },
    career: {
        title: "Experience and education",
        company: "CoreTrust",
        role: "Backend and security product development",
        period: "May 2023 to present",
        items: [
            "Primary engineer for PrivKeeper: development, maintenance and customer technical support.",
            "Built security features to national requirements and wrote the four documents submitted for the security function evaluation.",
            "Worked with customers, device vendors and partners by sending clear symptoms, reproduction steps and logs, then narrowing down causes together.",
            "Supported Good Software (GS) certification for a video anonymization product in C# during my first months.",
            "Contributing to the LLM part of a government R&D project that uses vision language models.",
        ],
        educationTitle: "Education, training and licenses",
        education: [
            {
                period: "Jul 2022 to Feb 2023",
                title: "C++ image processing developer program, Korea Software Industry Association",
                note: "Built a dental X-ray viewer that won the top prize at the final showcase.",
            },
            { period: "Mar 2018 to Feb 2022", title: "B.S. in Biomedical Engineering, Konyang University" },
            { period: "Dec 2021", title: "Engineer Biomedical Engineering (Korean national license)" },
            { period: "Aug 2021", title: "CSWP (Certified SOLIDWORKS Professional)" },
        ],
    },
    skills: {
        title: "Skills and where I used them",
        rows: [
            { name: "Java, Spring, Spring Security", where: "PrivKeeper web server, authentication and sessions, scheduled jobs" },
            { name: "PostgreSQL, MyBatis, DBCP2", where: "Migration from 14 to 18, connection pool replacement, change history" },
            { name: "C++, JNI", where: "Camera and Windows server communication, encryption and integrity checks" },
            { name: "OpenSSL, libcurl, gSOAP", where: "Custom Windows builds, upgrades, TLS and Digest authentication problems" },
            { name: "ONVIF, SUNAPI, SSH", where: "Cameras, Linux servers and network switches" },
            { name: "Go, C#, Qt", where: "Three diagnostic tools for field work" },
            { name: "Python, ChromaDB, FAISS", where: "Inquiry classification tool and safety guide search prototype" },
        ],
    },
    writing: {
        title: "Writing",
        items: [
            {
                title: "The SOAP response failed, but the camera password had changed",
                note: "In Korean. Separating the response from the actual state",
                href: `${BLOG}/error/error-onvif-password-changed-soap-result-mismatch/`,
            },
            {
                title: "Upgrading old libraries in stages",
                note: "In Korean. What to change first and what to check",
                href: `${BLOG}/note/note-library-upgrade-staging/`,
            },
            {
                title: "Ruling out causes of an intermittent SDK login failure",
                note: "In Korean. Narrowing down a failure that comes and goes",
                href: `${BLOG}/error/error-intermittent-external-sdk-login/`,
            },
            {
                title: "Checking whether a one-minute schedule can overlap itself",
                note: "In Korean. Concurrency in scheduled jobs",
                href: `${BLOG}/note/note-schedule-concurrency/`,
            },
            {
                title: "Building libcurl for Windows without SSPI",
                note: "In Korean. Native dependencies and build options",
                href: `${BLOG}/note/note-curl-openssl-%EC%A7%81%EC%A0%91-%EB%B9%8C%EB%93%9C-%EC%A0%95%EB%A6%AC/`,
            },
        ],
    },
    contact: {
        title: "Contact",
        text: "For roles or collaboration, email is the best way to reach me.",
    },
    figures: {
        architecture: {
            caption: "How PrivKeeper is put together. Depending on the device, it goes through the C++ module or connects from Java over SSH.",
            browser: "Administrator's browser",
            server: "Java web server (Spring, Tomcat)",
            serverParts: ["Authentication, sessions, access control", "Scheduled password changes", "Change history, audit records"],
            db: "PostgreSQL",
            native: "C++ communication module",
            nativeParts: ["libcurl, gSOAP, OpenSSL", "Encryption, integrity checks"],
            viaNative: "JNI",
            viaSsh: "SSH",
            nativeTargets: ["Cameras (ONVIF, SUNAPI)", "Video management server (SDK)", "Windows servers"],
            sshTargets: ["Linux servers", "Network switches (JSON templates)"],
        },
        stateDecision: {
            caption: "The final verdict comes from logging in again after the change request.",
            head: ["Result of logging in again", "What the product does"],
            rows: [
                ["New password works", "Changed. Store the new value"],
                ["Old password works", "Not changed. Keep the old value"],
                ["Neither can be confirmed", "Unknown. Keep both values and check again"],
            ],
        },
        versions: {
            caption: "Components replaced (major versions)",
            head: ["Component", "Before", "After"],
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
        ragFlow: {
            caption: "From documents to recommendations and reports",
            steps: ["Read PDF, DOCX, MD", "Split by procedure", "Tag event, facility, phase", "Filter, then search", "Write recommendations", "Write six report types"],
        },
    },
    details: [
        {
            slug: "privkeeperp",
            title: "PrivKeeper",
            kind: "Device password management product",
            period: "May 2023 to present",
            role: "Primary engineer: web server, C++ module, security requirements and field failure analysis",
            summary: "A product that changes and stores administrator passwords for CCTV cameras, servers and network devices according to policy.",
            stack: ["Java", "Spring", "Spring Security", "PostgreSQL", "C++", "JNI", "ONVIF", "OpenSSL"],
            sections: [
                {
                    id: "structure",
                    title: "How it is built",
                    figure: "architecture",
                    rows: [
                        {
                            label: "What I worked on",
                            items: [
                                "Extended support from cameras to Linux servers, Windows servers and network switches.",
                                "Changed both the Java web server and the C++ module, and traced failures that cross the two.",
                                "Documented installation, deployment order and troubleshooting steps.",
                            ],
                        },
                    ],
                },
                {
                    id: "state",
                    title: "The change was logged as failed, but the password had changed",
                    figure: "stateDecision",
                    rows: [
                        {
                            label: "Problem",
                            text: "The change request was recorded as a failure, but the check that followed said the new password was correct. The product kept the old password, so it no longer matched the camera on the next connection.",
                        },
                        {
                            label: "Cause",
                            text: "The camera returned HTTP 200, but the response element was missing from the SOAP body. gSOAP reported an error and the product treated that alone as a failure. I also confirmed what the error number meant in the headers of the library version we actually used.",
                        },
                        {
                            label: "Fix",
                            text: "Reading the response and changing the password are now judged separately. If neither password can be confirmed, both are kept, because keeping only one could mean losing access to the device.",
                        },
                        {
                            label: "Checks",
                            text: "I tested a normal response, a malformed response with a successful change, a policy rejection, and a network problem that prevents confirmation. Administrator and regular accounts follow the same rule.",
                        },
                        { label: "Result", text: "A camera that really changed is now treated as changed, even if its response is malformed. The stored password stays in step with the camera, and anything unconfirmed is kept for another check." },
                    ],
                    links: [{ label: "Full responses and decision code on the blog (Korean)", href: `${BLOG}/error/error-onvif-password-changed-soap-result-mismatch/` }],
                },
                {
                    id: "platform",
                    title: "From Java 8 and Spring 3 to Java 25 and Spring 7",
                    figure: "versions",
                    rows: [
                        { label: "Problem", text: "Unsupported libraries stood in the way of both the security requirements and long-term maintenance." },
                        {
                            label: "Approach",
                            text: "I preferred long-term support versions. After some earlier upgrades, the remaining work went in this order: logging, database driver, C++ module, database, then Java and Spring. If something broke, the stage pointed to the cause.",
                        },
                        {
                            label: "Work",
                            items: [
                                "Moved PostgreSQL to the new version while keeping the original intact, then switched ports. The original remained as a way back.",
                                "Moved from javax to jakarta, and handled two behavior changes: authentication is no longer saved to the session automatically, and URL extension mapping is gone.",
                                "Some cameras close TLS connections in a way OpenSSL 3 treats as an error. I allowed that only for camera traffic.",
                                "Kept old SSH algorithms only at the end of the priority list, for devices that support nothing newer.",
                            ],
                        },
                        {
                            label: "Checks",
                            text: "On development machines I checked login and permissions, device registration, manual and scheduled changes, database backup, and real cameras and Windows servers. I also confirmed that existing encrypted data still decrypts. When no camera was available, I first verified TLS and Digest authentication with public test servers and packet captures.",
                        },
                        { label: "Result", text: "The runtime, database and communication libraries moved to supported versions. The way back and the deployment order are documented." },
                        {
                            label: "Limits",
                            text: "Tests against public servers prove only communication compatibility. Security key login was checked only at compile time.",
                        },
                    ],
                    links: [
                        { label: "Splitting the upgrade into stages (Korean)", href: `${BLOG}/note/note-library-upgrade-staging/` },
                        { label: "What I checked in the Jakarta migration (Korean)", href: `${BLOG}/note/note-javax-jakarta-upgrade-decision/` },
                    ],
                },
                {
                    id: "db",
                    title: "Changing the database password without a restart",
                    rows: [
                        {
                            label: "Problem",
                            text: "Changing the database password from the admin page required a Tomcat restart. After the platform migration, shutdown took longer and the restart failed.",
                        },
                        {
                            label: "Fix",
                            items: [
                                "The steps run in order: change the database account, confirm a connection with the new password, write the configuration file. A failure partway rolls back in reverse.",
                                "The pool object stays in place and only its connections are rebuilt. Connections in use are not cut.",
                                "If the pool cannot be rebuilt, the product falls back to a restart. By then the database and file already hold the new value, so it finishes the change instead of rolling back.",
                            ],
                        },
                        { label: "Result", text: "A new password takes effect without stopping the server. If the pool cannot be rebuilt, the restart path completes the change." },
                        {
                            label: "Condition",
                            text: "This has no benefit if the web app reloads itself whenever the configuration file changes, so the required server setting is documented.",
                        },
                        {
                            label: "Concurrency bugs fixed alongside",
                            items: [
                                "Results from parallel device checks overwrote each other in a static field.",
                                "Simultaneous requests could receive the same job number.",
                                "One feature could close a video management server connection that a scheduled job was still using.",
                                "If the server stopped during a change, the new password was lost. An in-progress record is now written first.",
                            ],
                        },
                    ],
                    links: [{ label: "Keeping settings, database and backups consistent (Korean)", href: `${BLOG}/note/note-db-password-change-consistency/` }],
                },
                {
                    id: "switch",
                    title: "Adding network switches with templates instead of code",
                    rows: [
                        {
                            label: "Problem",
                            text: "Console commands and output differ by switch vendor and model. Each vendor started as its own Java class, so every new device meant a code change and a release.",
                        },
                        {
                            label: "Fix",
                            text: "The commands for connecting, setting the password and saving, along with the expected output, moved into JSON templates. I also wrote a guide for creating them.",
                        },
                        { label: "Result", text: "Cisco models were later supported by reading their console output and adding a template." },
                    ],
                    links: [{ label: "Extending SSH device control with JSON templates (Korean)", href: `${BLOG}/note/note-network-device-json-template/` }],
                },
                {
                    id: "security",
                    title: "Meeting national security requirements",
                    lead: "I handled the product work and documents for two evaluations required for public sector sales in Korea: the security conformity review and the application for security function verification.",
                    rows: [
                        {
                            label: "Built",
                            items: [
                                "Integrity checks that detect modified files, self-tests and update verification.",
                                "Separate keys: one encrypts device passwords, another protects that key.",
                                "New session ID at login, no reuse of logged-out sessions, account lock after repeated failures.",
                                "A check that each session matches the login state held on the server. Copying a session value is not enough, even from the same IP address.",
                            ],
                        },
                        {
                            label: "Documents",
                            text: "Wrote the implementation specification, self-test report, product description and vulnerability fix report, and kept them consistent with the code.",
                        },
                    ],
                    links: [{ label: "Notes on key separation and failure states (Korean)", href: `${BLOG}/note/note-kek-dek-runtime-master-password/` }],
                },
            ],
        },
        {
            slug: "camera-diagnostic",
            title: "Camera password change diagnostics",
            kind: "Internal support tool",
            period: "Sep to Nov 2026",
            role: "Design and development",
            summary: "A Windows program that shows whether a password change really took effect and, if not, which step stopped it.",
            stack: ["C#", "WPF", "ONVIF", "SUNAPI"],
            sections: [
                {
                    id: "design",
                    title: "Design",
                    rows: [
                        { label: "Why I built it", text: "Whenever a password would not change on a particular camera, someone had to open the logs and look for the cause." },
                        {
                            label: "Definition of success",
                            text: "A normal response does not count. Success means logging in again with the new password. Steps run in order, and the first one that fails is reported as the cause.",
                        },
                        {
                            label: "Structure",
                            text: "The decision engine is separate from the interface, so it can be tested without a screen. A new protocol needs only an adapter, with no change to the engine.",
                        },
                    ],
                },
                {
                    id: "verify",
                    title: "Verification",
                    rows: [
                        { label: "Without devices", text: "A fake camera server lets me check repeatedly that verdicts have not changed." },
                        {
                            label: "Against real logs",
                            text: "I compared the tool's reading of 612 product logs with the originals and cut disagreements with the product's verdict from 22 to 1. I also traced the cause of the remaining one.",
                        },
                        { label: "Limits", text: "612 is the number of logs used to check the tool, not the number of failures solved." },
                    ],
                },
            ],
        },
        {
            slug: "onviprobe",
            title: "OnviProbe",
            kind: "ONVIF camera pre-check tool",
            role: "Planning, design and development",
            summary: "A tool that predicts whether PrivKeeper can change a camera's password, without changing it.",
            stack: ["Go", "ONVIF", "SOAP", "WS-Security"],
            sections: [
                {
                    id: "how",
                    title: "How it decides",
                    rows: [
                        { label: "Why I built it", text: "ONVIF behavior varies by vendor and firmware, so causes were found only after a failure on site." },
                        {
                            label: "Two verdicts",
                            text: "It shows a verdict that reproduces the product's logic next to one based on the ONVIF standard. When they differ, the product's special handling is the reason.",
                        },
                        {
                            label: "Steps",
                            items: [
                                "Discover ONVIF devices on the network or scan an IP range.",
                                "If Digest authentication is rejected, try PasswordText.",
                                "List users, then send a request that sets the current password again and read the response.",
                                "Classify the cause: no response, authentication failure, missing feature, policy violation, locked device and others.",
                            ],
                        },
                    ],
                },
                {
                    id: "limits",
                    title: "Limits",
                    rows: [
                        {
                            label: "When it can be wrong",
                            text: "Some firmware rejects a request that sets the same password again. Such a camera can be reported as unsupported even though a real change would work.",
                        },
                        { label: "Not covered", text: "It does not check SUNAPI, a vendor-specific protocol." },
                    ],
                    links: [{ label: "How this tool came about (Korean)", href: `${BLOG}/note/note-onvif-camera-compatibility-probe/` }],
                },
            ],
        },
        {
            slug: "utilapp",
            title: "utilApp",
            kind: "Broadcast encryption checker, in internal use",
            role: "Planning and development",
            summary: "A program for checking on site whether a broadcast stream is encrypted and whether viewing entitlements are arriving.",
            stack: ["Qt", "C++", "MPEG-TS"],
            sections: [
                {
                    id: "what",
                    title: "What it does",
                    rows: [
                        { label: "Why I built it", text: "There was no quick way to check encryption and entitlement messages when testing the company's conditional access product." },
                        {
                            label: "Features",
                            items: [
                                "Analyzes a live transport stream from an IP address, or a saved file.",
                                "Checks whether the stream is scrambled.",
                                "Shows in real time whether entitlement messages (EMM) arrive and what they contain.",
                            ],
                        },
                        { label: "Result", text: "I wrote a user guide, and the tool is in use inside the company." },
                    ],
                    links: [{ label: "How this tool came about (Korean)", href: `${BLOG}/note/note-qt-mpeg-ts-scrambling-analyzer/` }],
                },
            ],
        },
        {
            slug: "aiauto",
            title: "Customer inquiry classifier",
            kind: "Internal AI training project",
            period: "Apr to Sep 2025",
            role: "Most of the design and development",
            summary: "A tool that classifies PrivKeeper customer inquiries, finds similar past cases and drafts a reply.",
            stack: ["Python", "Streamlit", "FAISS", "Gemini", "GPT"],
            sections: [
                {
                    id: "build",
                    title: "Implementation",
                    rows: [
                        {
                            label: "Flow",
                            text: "It classifies an incoming inquiry, searches for similar cases, then suggests a response and drafts an email. The AI model can be chosen on screen.",
                        },
                        {
                            label: "Why the search changed",
                            text: "ChromaDB worked locally but was unreliable in the deployment environment because of package restrictions. The data was small, so I moved to FAISS, which needs only an index file.",
                        },
                        { label: "Handling failure", text: "Fallbacks keep the app running when classification fails or the index file is missing." },
                    ],
                    links: [{ label: "Changing the vector search (Korean)", href: `${BLOG}/note/note-streamlit-vector-search-faiss/` }],
                },
            ],
        },
        {
            slug: "cctv",
            title: "Safety guide search and report writer",
            kind: "RAG prototype",
            role: "Design and development of search and generation",
            summary: "Given a situation such as a fall or a fire, it finds the relevant procedure in safety guides and writes recommendations and reports.",
            stack: ["Python", "ChromaDB", "sentence-transformers", "Ollama"],
            sections: [
                {
                    id: "design",
                    title: "Design",
                    figure: "ragFlow",
                    rows: [
                        {
                            label: "Splitting documents",
                            text: "Cutting by length alone breaks procedures that run from reporting to first aid to record keeping. I split at headings and sentences first, and kept numbered procedures together where possible.",
                        },
                        {
                            label: "Search",
                            text: "A sentence about someone collapsing matches both nursing home and daycare documents. The search filters by event and facility first, then looks for similar meaning. If nothing is found, it relaxes only some of the filters.",
                        },
                        {
                            label: "Generation",
                            text: "If the local LLM does not respond or returns a broken format, a rule-based report takes its place. This also makes it possible to test search and reports without an LLM.",
                        },
                    ],
                },
                {
                    id: "status",
                    title: "Current state",
                    rows: [{ label: "Limits", text: "This is a prototype that works from input to report. Search accuracy has not yet been measured. Scanned PDFs need separate text recognition." }],
                    links: [{ label: "Design notes (Korean)", href: `${BLOG}/note/note-safety-guide-rag-report-prototype/` }],
                },
            ],
        },
    ],
};
