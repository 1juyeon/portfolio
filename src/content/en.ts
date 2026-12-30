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
        phone: "Phone",
        blog: "Blog",
    },
    nav: [
        { id: "cases", label: "Case studies" },
        { id: "projects", label: "Projects" },
        { id: "ai", label: "AI" },
        { id: "career", label: "Experience" },
        { id: "writing", label: "Writing" },
        { id: "contact", label: "Contact" },
    ],
    hero: {
        name: "Juyeon Won · Security products",
        title: "Java backend engineer who modernizes legacy systems and solves problems in the field",
        lede: "I develop the Java web server and C++ communication module of a security product used by public institutions and other customers. I moved the system from Java 8 and Spring 3 to Java 25 and Spring 7, and built the features needed for its security function verification. When something breaks, I go to the customer site to find the cause, and I build diagnostic tools when they are needed.",
        primary: "See case studies",
        facts: [
            { value: "Java 8 → 25", label: "together with Spring 3 → 7" },
            { value: "Security verification", label: "against NIS requirements, issued May 2026" },
            { value: "Field work", label: "from installation to finding the cause of failures" },
            { value: "Java · C++", label: "from the web server to the device communication module" },
        ],
    },
    cases: {
        title: "Case studies",
        items: [
            {
                id: "state",
                title: "The change was logged as failed, but the password had changed",
                text: "When a camera sent a malformed response, the product recorded a failure even if the password had changed. The video management server then never received the new password.",
                result: "If the new password logs in, the change now counts as successful and reaches the video management server.",
            },
            {
                id: "platform",
                title: "From Java 8 and Spring 3 to Java 25 and Spring 7",
                text: "The product ran on Spring 3.1 from 2012 and the unsupported Log4j 1.x. Changing everything at once would have hidden the cause of any failure, so I split the work into five stages.",
                result: "The original database was kept for rollback, and each stage was verified before the next.",
            },
            {
                id: "security",
                title: "Obtaining the security verification needed for public sector sales",
                text: "To be sold to public institutions in Korea, the product had to meet the National Intelligence Service's security requirements and pass an evaluation.",
                result: "I built KEK/DEK envelope encryption, session reuse protection, audit records and regular self-tests. After every finding from the evaluation was resolved, the verification was issued in May 2026.",
            },
            {
                id: "incidents",
                title: "A product that froze when its database stopped responding",
                text: "When the database stopped responding, the product froze without logging an error, and the service could not be stopped. Database waits had no timeout.",
                result: "I set timeouts and tested by suspending the database. Errors were logged within about 10 seconds, and the product recovered without a restart once the database came back.",
            },
        ],
    },
    projects: {
        title: "Projects",
        otherTitle: "Other projects",
        note: "The source for company products and internal tools is private, so these pages explain the structure and the reasoning instead.",
    },
    ai: {
        title: "Working with AI",
        note: "AI is a tool that helps me implement. Design, verification and final decisions are mine.",
        rows: [
            { label: "1. Design", text: "I first set the requirements, scope, overall structure and the criteria for success and failure." },
            { label: "2. Implementation", text: "I use AI to write and change code to those criteria, write tests and research specifications." },
            { label: "3. Review", text: "I check generated code against the requirements. I remove assumptions and verdicts without evidence, and results that cannot be known are reported as unknown." },
            { label: "4. Verification", text: "I run tests to confirm existing behavior has not changed, then verify the results myself on real devices." },
        ],
        links: [
            { slug: "camera-diagnostic", label: "Camera password change diagnostics" },
            { slug: "aiauto", label: "Customer inquiry classifier" },
        ],
    },
    career: {
        title: "Experience and education",
        company: "CoreTrust",
        role: "Backend and security product development",
        period: "May 2023 to present",
        items: [
            "Primary engineer for PrivKeeper P: development, maintenance and customer technical support.",
            "Visit customer sites to install and update the product and to resolve problems there. I also build the installers and keep the change history for each version.",
            "Took the main role in obtaining a security function verification: built features to the National Intelligence Service's security requirements, wrote the submission documents and worked with the evaluators.",
            "Worked with customers, device vendors and partners by sending clear symptoms, reproduction steps and logs, then narrowing down causes together.",
            "In my first months, took over and completed Good Software (GS) certification for a video anonymization product in C#, part of a government project.",
            "Contributing to the LLM part of a government R&D project that uses vision language models. I researched RAG designs and compared three local LLMs for Korean reports.",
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
            { name: "Java, Spring, Spring Security", where: "PrivKeeper P web server, authentication and sessions, scheduled jobs" },
            { name: "PostgreSQL, MyBatis, DBCP2", where: "Migration from 14 to 18, connection pool replacement, change history" },
            { name: "C++, JNI", where: "Camera and Windows server communication, encryption and integrity checks" },
            { name: "OpenSSL, libcurl, gSOAP", where: "Custom Windows builds, upgrades, TLS and Digest authentication problems" },
            { name: "ONVIF, SUNAPI, SSH", where: "Cameras and Linux servers" },
            { name: "Go, C#, Qt", where: "Camera diagnostics, broadcast signal inspection and password recovery tools" },
            { name: "Python, FAISS, Gemini, GPT", where: "Tool that classifies customer inquiries and drafts replies" },
            { name: "Claude Code, ChatGPT", where: "Writing code, research and tests" },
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
        text: "For job opportunities or any questions, feel free to reach me by email or phone.",
    },
    figures: {
        architecture: {
            caption: "How PrivKeeper P is put together. Depending on the device, it goes through the C++ module or connects from Java over SSH.",
            browser: "Administrator's browser",
            server: "Java web server (Spring, Tomcat)",
            serverParts: ["Authentication, sessions, access control", "Scheduled password changes", "Change history, audit records"],
            db: "PostgreSQL",
            native: "C++ communication module",
            nativeParts: ["libcurl, gSOAP, OpenSSL", "Encryption, integrity checks"],
            viaNative: "JNI",
            viaSsh: "SSH",
            nativeTargets: ["Cameras (ONVIF, SUNAPI)", "Video management server (SDK)", "Windows servers"],
            sshTargets: ["Linux servers", "Network switches"],
        },
        stateDecision: {
            caption: "The final verdict comes from logging in again after the change request. My fix was to the first row. The other two rules were already in the product.",
            head: ["Result of logging in again", "What the product does"],
            rows: [
                ["New password works", "Changed. Update the video management server"],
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
        dbOutage: {
            caption: "The database outage before and after the change. “Before” comes from field records. “After” comes from a test environment closely matching the site, where I suspended the database.",
            head: ["When the database hangs", "Before timeouts", "After"],
            rows: [
                ["Error logging", "Waited with no log", "Logged in about 10 seconds"],
                ["Stopping Tomcat", "Never finished", "Finished within a minute"],
                ["After recovery", "Tomcat restart needed", "Recovered without a restart"],
            ],
        },
        productScreens: {
            caption: "From the product manual, so the current version may differ. The basic interface was designed before I joined, and the device count is hidden. The interface is in Korean.",
            open: "View full size",
            items: [
                {
                    src: "/privkeeperp/home.png",
                    width: 1004,
                    height: 370,
                    title: "Home",
                    text: "Shows the next scheduled change and the number of devices, with shortcuts to the main menus.",
                    alt: "Home screen with menus for schedules, history, rules, exceptions, accounts and devices",
                },
                {
                    src: "/privkeeperp/schedule.png",
                    width: 1003,
                    height: 359,
                    title: "Password change schedule",
                    text: "Set how often and when to change passwords for each device group, and the product does it automatically.",
                    alt: "Form for adding a schedule with interval, time and device group",
                },
                {
                    src: "/privkeeperp/rule.png",
                    width: 1472,
                    height: 662,
                    title: "Password rules",
                    text: "Sets the length of new passwords and the kinds of characters they must contain.",
                    alt: "Form for adding a password rule with length and character types",
                },
                {
                    src: "/privkeeperp/history.png",
                    width: 1003,
                    height: 285,
                    title: "Change history",
                    text: "Searches past changes by period and type, and exports them to Excel.",
                    alt: "Password change history with a date search and a list of records",
                },
            ],
        },
        broadcastScreen: {
            caption: "Analysis of fake data made for testing. It contains no real broadcast or subscriber data.",
            open: "View full size",
            items: [
                {
                    src: "/broadcast/ts-analyze.png",
                    width: 1800,
                    height: 998,
                    title: "Stream analysis",
                    text: "Selecting the video or audio of a channel on the left shows how much of it is encrypted on the right. Here, the video and audio of channel 101 are both fully encrypted.",
                    alt: "Stream analysis screen with two channels on the left and 100% encryption for the video and audio of channel 101 on the right",
                },
                {
                    src: "/broadcast/emm.png",
                    width: 1800,
                    height: 1066,
                    title: "Viewing entitlement (EMM) check",
                    text: "Finds entitlement messages in a saved file or live data, and lists the type, size and target number of each one.",
                    alt: "Entitlement check screen with file and network inputs at the top and the type, version, size and target number of each message below",
                },
            ],
        },
        diagnosticScreens: {
            caption: "Run with a fake test camera and sample data; the interface is in Korean. The VMS tab shows a sample list without a server connection, and the name of the integrated product is masked.",
            open: "View full size",
            items: [
                {
                    src: "/diagnostic/camera.png",
                    width: 1766,
                    height: 1073,
                    title: "Camera",
                    text: "After changing a password, it logs in again with the new one and checks that the old one is refused.",
                    alt: "Camera tab with a success result confirming login with the new password",
                },
                {
                    src: "/diagnostic/vms.png",
                    width: 1766,
                    height: 854,
                    title: "VMS",
                    text: "Lists the cameras registered on a video management server (VMS), then checks or changes each one so the camera and the server hold the same password.",
                    alt: "VMS tab with server login fields and a camera list with check and change buttons",
                },
                {
                    src: "/diagnostic/accounts.png",
                    width: 1766,
                    height: 1073,
                    title: "Accounts",
                    text: "Shows the accounts and permissions on a camera, and adds, edits or deletes them.",
                    alt: "Accounts tab listing the admin and operator accounts with their permissions",
                },
                {
                    src: "/diagnostic/logs.png",
                    width: 1766,
                    height: 1073,
                    title: "Log analysis",
                    text: "Finds password checks and changes in the product logs and gives the reason for each failure in one line.",
                    alt: "Log analysis tab with one success and two failures, each with its reason",
                },
            ],
        },
    },
    details: [
        {
            slug: "privkeeperp",
            title: "PrivKeeper P",
            kind: "Device password management product",
            period: "May 2023 to present",
            role: "Primary engineer: web server, C++ module, security function verification, on-site installation and troubleshooting",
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
                                "Took over a product in development since 2019. I am the only developer on the web server and the C++ module. A single site manages from under 100 to about 800 devices.",
                                "Fixed password change failures on Linux and Windows servers and added support for sudo accounts on Linux.",
                                "Changed both the Java web server and the C++ module, and traced failures that cross the two.",
                                "Install and update the product at customer sites. I shipped 11 releases plus patches from November 2023 to October 2025, and documented installation, recovery and troubleshooting steps.",
                                "Added TLS to the video management server connection and support for cameras registered twice on it, along with device list sorting and search, Excel export, IP access control, a responsive interface and licenses per device type.",
                            ],
                        },
                    ],
                },
                {
                    id: "screens",
                    title: "Screens",
                    figure: "productScreens",
                    rows: [],
                },
                {
                    id: "state",
                    title: "The change was logged as failed, but the password had changed",
                    figure: "stateDecision",
                    rows: [
                        {
                            label: "Problem",
                            text: "The change request was recorded as a failure, but the check that followed said the new password was correct. The product passes a new password to the video management server (VMS) only after a successful change, so the VMS kept the old one.",
                        },
                        {
                            label: "Cause",
                            text: "The camera returned HTTP 200, but the response element was missing from the SOAP body. gSOAP reported an error. The product did check the password again, but still used that first error as the final result.",
                        },
                        {
                            label: "Fix",
                            text: "If the new password logs in, the change now counts as successful whatever the first error was. The code change was short. Finding it meant checking the error number in the library headers and following how the verdict affected the next step. I also corrected the error message to match its real meaning.",
                        },
                        {
                            label: "Checks",
                            text: "I tested a normal response, a malformed response with a successful change, a policy rejection, and a network problem that prevents confirmation. Administrator and regular accounts follow the same rule.",
                        },
                        { label: "Result", text: "A camera that really changed is now treated as changed, even if its response is malformed. The VMS receives the new password as well." },
                    ],
                    links: [{ label: "Full responses and root cause analysis on the blog (Korean)", href: `${BLOG}/error/error-onvif-password-changed-soap-result-mismatch/` }],
                },
                {
                    id: "access",
                    title: "Finding the right camera protocol automatically",
                    rows: [
                        {
                            label: "Problem",
                            text: "Each camera model had to be registered in the database with its protocol, ONVIF or SUNAPI. Unregistered models were tried only over ONVIF, so cameras that support only SUNAPI always failed. A wrong http or https setting also caused failures.",
                        },
                        {
                            label: "Fix",
                            text: "Starting from the registered settings, the product tries combinations of http/https and the two protocols. It first finds one that logs in with the current password, then uses only that protocol for the change.",
                        },
                        {
                            label: "Safeguards",
                            text: "Even after a success response, the product logs in again with the new password. If the camera state is unclear or the new password is rejected, it stops trying.",
                        },
                        {
                            label: "What went wrong first",
                            text: "My first version trusted the success response and recorded unchanged cameras as changed. The C++ module was returning success even for an HTTP 400 response. I added the login check and made the module parse SOAP faults into specific error codes.",
                        },
                        {
                            label: "Result",
                            text: "Passwords can be changed without registering the protocol for each model first.",
                        },
                    ],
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
                                "Moved PostgreSQL to the new version while keeping the original intact, then switched ports. The original remained available for rollback.",
                                "Moved from javax to jakarta, changing 159 files in that stage alone, and handled two behavior changes: authentication is no longer saved to the session automatically, and URL extension mapping is gone.",
                                "Upgraded gSOAP from a 2013 version and regenerated the ONVIF client code. Some cameras close TLS connections in a way OpenSSL 3 treats as an error. I allowed that only for camera traffic.",
                                "After the migration, SSH connections to recent Linux servers failed, so I replaced the SSH library.",
                            ],
                        },
                        {
                            label: "Checks",
                            text: "On development machines I checked login and permissions, device registration, manual and scheduled changes, database backup, and real cameras and Windows servers. I also confirmed that existing encrypted data still decrypts. When no camera was available, I first verified TLS and Digest authentication with public test servers and packet captures.",
                        },
                        { label: "Result", text: "The runtime, database and communication libraries moved to supported versions, now in use at some customer sites. The way back and the deployment order are documented." },
                        {
                            label: "Limits",
                            text: "I did not test Linux servers separately during the migration, so the SSH problem surfaced a month later.",
                        },
                    ],
                    links: [
                        { label: "Splitting the upgrade into stages (Korean)", href: `${BLOG}/note/note-library-upgrade-staging/` },
                        { label: "What I checked in the Jakarta migration (Korean)", href: `${BLOG}/note/note-javax-jakarta-upgrade-decision/` },
                    ],
                },
                {
                    id: "incidents",
                    title: "Field incident analysis",
                    figure: "dbOutage",
                    rows: [
                        {
                            label: "Unresponsive database",
                            items: [
                                "Symptom: the product froze without logging an error, and Tomcat could not finish stopping.",
                                "Cause: database connections and responses had no timeout, so the product waited forever.",
                                "Verification: in a test environment with timeouts set, I suspended the database process. Errors were logged within about 10 seconds and Tomcat stopped within a minute. The product recovered without a restart once the database came back.",
                                "Limit: I did not find the root cause of the database hang itself.",
                            ],
                        },
                        {
                            label: "Repeating scheduled job",
                            items: [
                                "Symptom: a password change job ran about 600 times a day, and some cameras became inaccessible.",
                                "Cause: a video management server integration error ended the job abnormally, so its next run time was never updated. The scheduler, which runs every minute, kept starting the same job.",
                                "Response: I went to the site, applied a patch and recovered the cameras.",
                            ],
                        },
                        {
                            label: "Out of memory",
                            text: "The device page loaded the entire change history and crashed the server with an OutOfMemory error. It now loads only the latest 20 records, and stored history is limited to 50,000.",
                        },
                        {
                            label: "Windows 11 24H2",
                            text: "Password changes were rejected after the update. I switched to the administrative reset API without lowering the security settings on the target PC.",
                        },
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
                            label: "Approach",
                            text: "I first made the restart wait until the server had fully stopped, then removed the need for a restart. The whole application shares one connection pool, so only the inside of the pool had to be rebuilt.",
                        },
                        {
                            label: "Fix",
                            items: [
                                "The steps run in order: change the database account, confirm a connection with the new password, write the configuration file. A failure partway rolls back in reverse.",
                                "The pool object stays in place and only its connections are rebuilt. Connections in use are not cut.",
                                "If the pool cannot be rebuilt, the product falls back to a restart. By then the database and file already hold the new value, so it finishes the change instead of rolling back.",
                            ],
                        },
                        { label: "Result", text: "A new password takes effect without stopping the server." },
                        { label: "Checks", text: "After a change, the pages kept working without a restart. I did not test it under heavy load or while scheduled jobs were running." },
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
                    id: "security",
                    title: "Obtaining the security function verification",
                    lead: "From January to May 2026 I built features to the password management section of the Korean National Intelligence Service's security requirements for government IT products. I also took the main role in the documents and the work with the evaluators. The design direction was agreed as a team, and I did the detailed design and implementation.",
                    rows: [
                        {
                            label: "Encryption keys",
                            text: "Each device needs its own key, and that key must be stored safely. Passwords are encrypted with a key per device (DEK), and each DEK is encrypted with a key derived from administrator input (KEK). The KEK is never stored, and used keys are overwritten in memory. This was the hardest part, and I asked the evaluators about the expected approach before building it.",
                        },
                        {
                            label: "Password changes",
                            text: "Passwords must be unpredictable and changed within 90 days. I moved password generation to a standard random generator (DRBG) and limited the automatic change interval to 90 days.",
                        },
                        {
                            label: "Login and sessions",
                            text: "Login data must not be reusable, and one account must not be used from two places at once. The session ID changes at login, and logged-out or copied sessions and duplicate logins are blocked.",
                        },
                        {
                            label: "Self-tests",
                            text: "The product must check itself at startup and while running. Self-tests run every five minutes, and files whose contents or names have changed are shown to the administrator.",
                        },
                        {
                            label: "Audit records",
                            text: "Key events must be recorded with the time, the actor and the outcome. I added records for failed logins, ended sessions and access attempts from blocked IP addresses.",
                        },
                        {
                            label: "Backup and recovery",
                            text: "The latest passwords must be recoverable after a failure. They are backed up in encrypted form, and I built a standalone Go tool that decrypts the backup even when the product is down.",
                        },
                        {
                            label: "Documents",
                            text: "Wrote the implementation specification, self-test report, product description and vulnerability fix report, and kept them consistent with the code. Of 59 self-test items, 43 passed and none failed. The rest were not applicable or optional.",
                        },
                        {
                            label: "Result",
                            text: "Every finding from the evaluators was resolved, and the security function verification was issued in May 2026.",
                        },
                        {
                            label: "Earlier work",
                            text: "From March 2024 I designed and built integrity checks, self-tests, and signature verification with rollback for update files. An outside body completed its security conformity check in April 2025.",
                        },
                    ],
                    links: [{ label: "Notes on key separation and failure states (Korean)", href: `${BLOG}/note/note-kek-dek-runtime-master-password/` }],
                },
            ],
        },
        {
            slug: "camera-diagnostic",
            title: "Camera password change diagnostics",
            kind: "Diagnostic tool for field installers",
            period: "Sep to Nov 2026",
            role: "Planning, verdict criteria and tests on real devices. Code written with AI",
            summary: "A Windows program that shows whether a password change really took effect and, if not, which step stopped it.",
            stack: ["C#", "WPF", "ONVIF", "SUNAPI"],
            sections: [
                {
                    id: "screens",
                    title: "Screens",
                    figure: "diagnosticScreens",
                    rows: [],
                },
                {
                    id: "design",
                    title: "Design",
                    rows: [
                        { label: "Why I built it", text: "Many installation sites are on closed networks. Log files are hard to take out, phones often cannot be used to photograph a screen, and distant sites are hard to revisit. I built the tool to confirm during the first installation that camera passwords change correctly and, if they do not, to find and fix the cause on the spot." },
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
                        {
                            label: "Checking AI code",
                            text: "I found verdicts the AI had added without evidence and had them removed. When the result cannot be known, the tool says so instead of reporting success or failure.",
                        },
                        { label: "Without devices", text: "A fake camera server lets me check repeatedly that verdicts have not changed." },
                        { label: "Limits", text: "Only I use the tool for now, and I have not measured its effect." },
                    ],
                },
            ],
        },
        {
            slug: "onviprobe",
            title: "OnviProbe",
            kind: "ONVIF camera pre-check tool",
            role: "Planning, design and development",
            summary: "A tool that checks in advance whether PrivKeeper P can change a camera's password. It sends a request that sets the current password again, so the password stays the same.",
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
            slug: "broadcast-checker",
            title: "Broadcast encryption checker",
            kind: "Windows program for on-site checks, in internal use",
            role: "Planning and development",
            summary: "A program for checking on site whether a broadcast stream is encrypted and whether viewing entitlements are arriving.",
            stack: ["Qt", "C++", "MPEG-TS"],
            sections: [
                {
                    id: "screens",
                    title: "Screens",
                    figure: "broadcastScreen",
                    rows: [],
                },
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
            kind: "Personal project",
            period: "Apr to Sep 2025",
            role: "Personal project. Sole developer, from planning to deployment. Code written with the help of AI",
            summary: "A tool that classifies PrivKeeper P customer inquiries, finds similar past cases and drafts a reply.",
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
                        { label: "Status", text: "Built and deployed. It was not adopted for real customer inquiries." },
                    ],
                    links: [{ label: "Changing the vector search (Korean)", href: `${BLOG}/note/note-streamlit-vector-search-faiss/` }],
                },
            ],
        },
    ],
};
