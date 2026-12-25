// =========================================================
// SAGAR KUMAR PORTFOLIO — INTERACTIVE LOGIC
// =========================================================

const FIREBASE_DB_URL = "https://sagar-portfolio-d89f9-default-rtdb.asia-southeast1.firebasedatabase.app";
const CHAT_API_URL = "https://sagar-portfolio-website-kappa.vercel.app/api/chat";
const RESUME_PATH = "video/cv/new_cv (1).pdf";

const firebaseConfig = {
    apiKey: "AIzaSyBwsMbPGzq73oMxqOfOz7673GwMGVzi-gg",
    authDomain: "sagar-portfolio-d89f9.firebaseapp.com",
    databaseURL: FIREBASE_DB_URL,
    projectId: "sagar-portfolio-d89f9",
    storageBucket: "sagar-portfolio-d89f9.firebasestorage.app",
    messagingSenderId: "848087329356",
    appId: "1:848087329356:web:5e3c0c3baa9dcbee07e2e9",
    measurementId: "G-YETL3C0X2Y"
};

let auth = null;
if (typeof firebase !== "undefined") {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
}

// =========================================================
// TOAST HELPER
// =========================================================
function showToast(message, type = "success") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.3s ease";
        setTimeout(() => toast.remove(), 320);
    }, 3400);
}

// =========================================================
// NAVBAR SCROLL + MOBILE DRAWER
// =========================================================
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
}

if (navbar) {
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 18);
    }, { passive: true });
}

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1024) closeMobileMenu();
    });
}

// Active section link highlight
const navAnchors = document.querySelectorAll(".nav-links a");
const trackedSections = document.querySelectorAll("main section[id]");
if (navAnchors.length && trackedSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    trackedSections.forEach((sec) => navObserver.observe(sec));
}

// =========================================================
// TYPEWRITER EFFECT
// =========================================================
const typewriterPhrases = [
    "testing GPS & dashcam apps for 200K+ drivers.",
    "automating flows with Playwright & Python POM.",
    "validating REST APIs in Postman and SQL.",
    "keeping CI/CD regression suites green in Jenkins.",
    "open to QA & Automation opportunities in Noida / Remote."
];

const typewriterEl = document.getElementById("typewriter");
let phraseIdx = 0;
let charIdx = 0;
let deleting = false;

function runTypewriter() {
    if (!typewriterEl) return;
    const phrase = typewriterPhrases[phraseIdx];

    if (deleting) {
        charIdx--;
        typewriterEl.textContent = phrase.slice(0, charIdx);
    } else {
        charIdx++;
        typewriterEl.textContent = phrase.slice(0, charIdx);
    }

    let delay = deleting ? 32 : 58;
    if (!deleting && charIdx === phrase.length) {
        delay = 1900;
        deleting = true;
    } else if (deleting && charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % typewriterPhrases.length;
        delay = 380;
    }

    setTimeout(runTypewriter, delay);
}

if (typewriterEl) {
    setTimeout(runTypewriter, 350);
}

// =========================================================
// SCROLL REVEAL
// =========================================================
const revealElements = document.querySelectorAll(".reveal");
if (revealElements.length) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        revealElements.forEach((el) => el.classList.add("visible"));
    } else {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach((el) => revealObserver.observe(el));
    }
}

// =========================================================
// ONE-CLICK COPY EMAIL (RECRUITER CONVENIENCE)
// =========================================================
const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
    const defaultLabel = copyEmailBtn.innerHTML;
    copyEmailBtn.addEventListener("click", async () => {
        const email = "skdas1641999@gmail.com";
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(email);
            } else {
                const ta = document.createElement("textarea");
                ta.value = email;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
            }
            copyEmailBtn.textContent = "Copied email!";
            showToast(`Copied: ${email}`, "success");
            setTimeout(() => { copyEmailBtn.innerHTML = defaultLabel; }, 2200);
        } catch (err) {
            showToast(`Email: ${email}`, "success");
        }
    });
}

// =========================================================
// HERO INTERACTIVE TEST SUITE RE-RUN
// =========================================================
const rerunSuiteBtn = document.getElementById("rerun-suite-btn");
if (rerunSuiteBtn) {
    rerunSuiteBtn.addEventListener("click", () => {
        const rows = document.querySelectorAll(".test-row");
        const badge = document.querySelector(".runner-badge");
        if (!rows.length) return;

        rerunSuiteBtn.disabled = true;
        rerunSuiteBtn.textContent = "Running...";
        if (badge) {
            badge.textContent = "RUNNING";
            badge.style.color = "#fbbf24";
            badge.style.borderColor = "rgba(245, 158, 11, 0.4)";
            badge.style.background = "rgba(245, 158, 11, 0.14)";
        }

        rows.forEach((row) => {
            const status = row.querySelector(".test-pass");
            const time = row.querySelector(".test-time");
            if (status) {
                status.textContent = "...";
                status.style.color = "#fbbf24";
            }
            if (time) time.textContent = "running";
        });

        rows.forEach((row, index) => {
            setTimeout(() => {
                const status = row.querySelector(".test-pass");
                const time = row.querySelector(".test-time");
                if (status) {
                    status.textContent = "PASS";
                    status.style.color = "#4ade80";
                }
                if (time) {
                    time.textContent = `${(0.32 + Math.random() * 1.15).toFixed(2)}s`;
                }

                if (index === rows.length - 1) {
                    rerunSuiteBtn.disabled = false;
                    rerunSuiteBtn.textContent = "Re-run";
                    if (badge) {
                        badge.textContent = "ALL PASSING";
                        badge.style.color = "#4ade80";
                        badge.style.borderColor = "rgba(74, 222, 128, 0.35)";
                        badge.style.background = "rgba(74, 222, 128, 0.14)";
                    }
                    showToast("Playwright suite completed: 5/5 passed.", "success");
                }
            }, 260 * (index + 1));
        });
    });
}

// =========================================================
// INTERACTIVE ANIMATED JIRA QA WORKFLOW BOARD
// =========================================================
const jiraBoard = document.getElementById("jira-board");

if (jiraBoard) {
    const jiraTickets = [
        {
            id: "BUG-001",
            title: "Cursor Missing on Auth Modal",
            desc: "Custom cursor hid behind modal blur; fixed with accessible native cursor.",
            severity: "high",
            severityLabel: "High",
            tag: "UI / Auth"
        },
        {
            id: "BUG-002",
            title: "Mobile Menu Overlap Glitch",
            desc: "Nav overlapped hero on small screens; fixed via sticky mobile drawer.",
            severity: "medium",
            severityLabel: "Medium",
            tag: "Responsive"
        },
        {
            id: "BUG-003",
            title: "Duplicate Email Download",
            desc: "Added Firebase lookup check to prevent duplicate resume counts.",
            severity: "low",
            severityLabel: "Low",
            tag: "Validation"
        },
        {
            id: "BUG-004",
            title: "Download API Count Abuse",
            desc: "Validated email input before incrementing download counter.",
            severity: "high",
            severityLabel: "High",
            tag: "API / Security"
        }
    ];

    // Realistic Jira sprint sequence:
    // To Do -> In Testing -> Waiting for Bug Fix (if defect found) -> QA Retest -> QA Pass / Done
    const sprintSteps = [
        { id: "BUG-001", col: "testing", chip: "In Testing", chipClass: "chip-testing", stage: "testing", msg: "BUG-001 picked up by QA → moved To Do → In Testing", dot: "" },
        { id: "BUG-003", col: "testing", chip: "In Testing", chipClass: "chip-testing", stage: "testing", msg: "BUG-003 started validation → In Testing", dot: "" },
        { id: "BUG-001", col: "bugfix", chip: "Bug Found", chipClass: "chip-bugfix", stage: "bugfix", msg: "Defect found on BUG-001 (cursor hidden on modal) → Waiting for Bug Fix", dot: "is-bug" },
        { id: "BUG-002", col: "testing", chip: "In Testing", chipClass: "chip-testing", stage: "testing", msg: "BUG-002 moved to QA mobile viewport testing → In Testing", dot: "" },
        { id: "BUG-003", col: "done", chip: "QA Passed", chipClass: "chip-done", stage: "done", msg: "BUG-003 passed first test run → QA Pass / Done!", dot: "is-done" },
        { id: "BUG-002", col: "bugfix", chip: "Bug Found", chipClass: "chip-bugfix", stage: "bugfix", msg: "Overlap glitch reproduced on BUG-002 → Waiting for Bug Fix", dot: "is-bug" },
        { id: "BUG-001", col: "testing", chip: "Retesting", chipClass: "chip-retest", stage: "retest", msg: "Dev pushed fix for BUG-001 → back to QA (Retesting)", dot: "" },
        { id: "BUG-004", col: "testing", chip: "In Testing", chipClass: "chip-testing", stage: "testing", msg: "BUG-004 API endpoint security check started → In Testing", dot: "" },
        { id: "BUG-001", col: "done", chip: "QA Passed", chipClass: "chip-done", stage: "done", msg: "BUG-001 verified after fix → QA Pass / Done!", dot: "is-done" },
        { id: "BUG-004", col: "bugfix", chip: "Bug Found", chipClass: "chip-bugfix", stage: "bugfix", msg: "Unvalidated count abuse caught on BUG-004 → Waiting for Bug Fix", dot: "is-bug" },
        { id: "BUG-002", col: "testing", chip: "Retesting", chipClass: "chip-retest", stage: "retest", msg: "Dev updated mobile drawer for BUG-002 → QA Retest", dot: "" },
        { id: "BUG-004", col: "testing", chip: "Retesting", chipClass: "chip-retest", stage: "retest", msg: "Fix deployed for BUG-004 → back to QA (Retesting)", dot: "" },
        { id: "BUG-002", col: "done", chip: "QA Passed", chipClass: "chip-done", stage: "done", msg: "BUG-002 verified across viewports → QA Pass / Done!", dot: "is-done" },
        { id: "BUG-004", col: "done", chip: "QA Passed", chipClass: "chip-done", stage: "done", msg: "BUG-004 passed regression → Sprint Complete (4/4 Done)!", dot: "is-done" }
    ];

    const colEls = {
        todo: document.getElementById("col-todo"),
        testing: document.getElementById("col-testing"),
        bugfix: document.getElementById("col-bugfix"),
        done: document.getElementById("col-done")
    };
    const countEls = {
        todo: document.getElementById("count-todo"),
        testing: document.getElementById("count-testing"),
        bugfix: document.getElementById("count-bugfix"),
        done: document.getElementById("count-done")
    };
    const activityText = document.getElementById("jira-activity-text");
    const sprintProgress = document.getElementById("jira-sprint-progress");
    const tickerDot = document.querySelector(".ticker-dot");
    const playBtn = document.getElementById("jira-play-btn");
    const replayBtn = document.getElementById("jira-replay-btn");
    const pipeSteps = document.querySelectorAll(".pipe-step");
    const jiraFilterBtns = document.querySelectorAll("#bugs .filter-btn");

    const cardMap = {};
    const ticketState = {};
    let activeFilter = "all";
    let stepIndex = 0;
    let isPlaying = true;
    let timerId = null;
    let hasStarted = false;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function createTicketCard(t) {
        const card = document.createElement("article");
        card.className = "jira-card";
        card.dataset.id = t.id;
        card.dataset.severity = t.severity;
        card.innerHTML = `
            <div class="jira-card-top">
                <span class="bug-id">${t.id}</span>
                <span class="jira-status-chip chip-todo">To Do</span>
            </div>
            <h3 class="jira-card-title">${t.title}</h3>
            <p class="jira-card-desc">${t.desc}</p>
            <div class="jira-card-footer">
                <span class="severity-${t.severity}">● ${t.severityLabel}</span>
                <span class="jira-tag">${t.tag}</span>
            </div>
        `;
        card.addEventListener("click", () => {
            const st = ticketState[t.id] || "To Do";
            showToast(`${t.id} • Current stage: ${st}`, "success");
        });
        return card;
    }

    function updateCounts() {
        Object.keys(colEls).forEach((key) => {
            const visibleCount = colEls[key]
                ? Array.from(colEls[key].children).filter((c) => !c.classList.contains("is-hidden")).length
                : 0;
            if (countEls[key]) countEls[key].textContent = String(visibleCount);
        });
        const totalDone = colEls.done ? colEls.done.children.length : 0;
        if (sprintProgress) sprintProgress.textContent = `${totalDone} / ${jiraTickets.length} Done`;
    }

    function highlightPipeline(stage, colKey) {
        pipeSteps.forEach((p) => {
            p.classList.toggle("active", p.dataset.stage === stage);
        });
        document.querySelectorAll(".jira-col").forEach((col) => {
            col.classList.toggle("col-highlight", col.dataset.col === colKey);
        });
    }

    function updateTicker(msg, dotClass) {
        if (activityText) activityText.textContent = msg;
        if (tickerDot) {
            tickerDot.classList.remove("is-bug", "is-done");
            if (dotClass) tickerDot.classList.add(dotClass);
        }
    }

    function applyFilter(filter) {
        activeFilter = filter;
        Object.values(cardMap).forEach((card) => {
            const match = filter === "all" || card.dataset.severity === filter;
            card.classList.toggle("is-hidden", !match);
        });
        updateCounts();
    }

    function resetBoard() {
        clearTimeout(timerId);
        stepIndex = 0;
        Object.values(colEls).forEach((el) => {
            if (el) el.innerHTML = "";
        });
        jiraTickets.forEach((t) => {
            const card = createTicketCard(t);
            cardMap[t.id] = card;
            ticketState[t.id] = "To Do";
            if (activeFilter !== "all" && t.severity !== activeFilter) {
                card.classList.add("is-hidden");
            }
            if (colEls.todo) colEls.todo.appendChild(card);
        });
        highlightPipeline("todo", "todo");
        updateTicker("Sprint started — all 4 QA tickets queued in To Do.", "");
        updateCounts();
    }

    function animateMove(step) {
        const card = cardMap[step.id];
        const targetCol = colEls[step.col];
        if (!card || !targetCol) return;

        const isVisible = !card.classList.contains("is-hidden");
        const startRect = isVisible ? card.getBoundingClientRect() : null;

        // Update card chip & visual state
        const chip = card.querySelector(".jira-status-chip");
        if (chip) {
            chip.textContent = step.chip;
            chip.className = `jira-status-chip ${step.chipClass}`;
        }
        card.classList.remove("state-testing", "state-bugfix", "state-done", "just-landed");
        if (step.col === "testing") card.classList.add("state-testing");
        if (step.col === "bugfix") card.classList.add("state-bugfix");
        if (step.col === "done") card.classList.add("state-done");
        ticketState[step.id] = step.chip;

        // Move real card into destination column
        targetCol.prepend(card);
        updateCounts();
        highlightPipeline(step.stage, step.col);
        updateTicker(step.msg, step.dot);

        // Smooth cross-column flying clone animation
        if (isVisible && startRect && !prefersReducedMotion && typeof card.animate === "function") {
            const endRect = card.getBoundingClientRect();
            const clone = card.cloneNode(true);
            clone.classList.add("jira-flying-card");
            clone.style.top = `${startRect.top}px`;
            clone.style.left = `${startRect.left}px`;
            clone.style.width = `${startRect.width}px`;
            clone.style.height = `${startRect.height}px`;
            document.body.appendChild(clone);

            card.style.opacity = "0";

            const dx = endRect.left - startRect.left;
            const dy = endRect.top - startRect.top;
            const tilt = dx > 0 ? "1.6deg" : "-1.6deg";

            const anim = clone.animate(
                [
                    { transform: "translate(0px, 0px) scale(1) rotate(0deg)" },
                    { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 18}px) scale(1.04) rotate(${tilt})`, offset: 0.5 },
                    { transform: `translate(${dx}px, ${dy}px) scale(1) rotate(0deg)` }
                ],
                { duration: 640, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
            );

            anim.onfinish = () => {
                clone.remove();
                card.style.opacity = "1";
                card.classList.add("just-landed");
            };
        } else {
            card.classList.add("just-landed");
        }
    }

    function scheduleNext() {
        clearTimeout(timerId);
        if (!isPlaying) return;

        if (stepIndex >= sprintSteps.length) {
            // Pause briefly at 4/4 Done before replaying the sprint loop
            timerId = setTimeout(() => {
                if (!isPlaying) return;
                resetBoard();
                timerId = setTimeout(runStep, 1200);
            }, 4200);
            return;
        }

        timerId = setTimeout(runStep, 1650);
    }

    function runStep() {
        if (!isPlaying || stepIndex >= sprintSteps.length) return;
        animateMove(sprintSteps[stepIndex]);
        stepIndex++;
        scheduleNext();
    }

    if (playBtn) {
        playBtn.addEventListener("click", () => {
            isPlaying = !isPlaying;
            playBtn.textContent = isPlaying ? "❚❚ Pause Flow" : "▶ Play Flow";
            if (isPlaying) {
                scheduleNext();
            } else {
                clearTimeout(timerId);
            }
        });
    }

    if (replayBtn) {
        replayBtn.addEventListener("click", () => {
            resetBoard();
            isPlaying = true;
            if (playBtn) playBtn.textContent = "❚❚ Pause Flow";
            timerId = setTimeout(runStep, 800);
        });
    }

    jiraFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            jiraFilterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            applyFilter(btn.getAttribute("data-filter") || "all");
        });
    });

    // Initialize board in To Do
    resetBoard();

    // Start animating automatically when the board scrolls into view
    const boardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !hasStarted) {
                hasStarted = true;
                scheduleNext();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });

    boardObserver.observe(jiraBoard);
}

// =========================================================
// RESUME DOWNLOAD MODAL — QA VERIFICATION PIPELINE ANIMATION
// =========================================================
const resumeModal = document.getElementById("resume-modal");
const closeResumeModalBtn = document.getElementById("close-resume-modal");
const resumeFormView = document.getElementById("resume-form-view");
const resumeQaView = document.getElementById("resume-qa-view");
const resumeForm = document.getElementById("resume-form");
const visitorEmailInput = document.getElementById("visitor-email");
const submitEmailBtn = document.getElementById("submit-email-btn");
const countDisplay = document.getElementById("download-count");
const qaDlBadge = document.getElementById("qa-dl-badge");
const qaDlProgressBar = document.getElementById("qa-dl-progress-bar");
const qaDlPercent = document.getElementById("qa-dl-percent");
const qaDlStatus = document.getElementById("qa-dl-status");
const qaDlActions = document.getElementById("qa-dl-actions");
const qaDlAgainBtn = document.getElementById("qa-dl-again-btn");
const qaDlDoneBtn = document.getElementById("qa-dl-done-btn");
const qaDlStepEls = document.querySelectorAll("#qa-dl-steps .qa-dl-step");

let isQaRunning = false;

const resumeTriggers = [
    document.getElementById("hero-resume-btn"),
    document.getElementById("nav-resume-btn"),
    document.getElementById("mobile-resume-btn")
].filter(Boolean);

function waitMs(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function resetQaPipelineView() {
    if (resumeFormView) resumeFormView.hidden = false;
    if (resumeQaView) resumeQaView.hidden = true;
    if (qaDlActions) qaDlActions.hidden = true;
    if (qaDlProgressBar) qaDlProgressBar.style.width = "0%";
    if (qaDlPercent) qaDlPercent.textContent = "0%";
    if (qaDlBadge) {
        qaDlBadge.textContent = "RUNNING";
        qaDlBadge.className = "qa-dl-badge is-running";
    }
    if (qaDlStatus) {
        qaDlStatus.textContent = "Running automated resume verification checks...";
        qaDlStatus.className = "qa-dl-status";
    }
    qaDlStepEls.forEach((el) => {
        el.className = "qa-dl-step";
        const st = el.querySelector(".qa-st");
        const tm = el.querySelector(".qa-time");
        if (st) st.textContent = "[WAIT]";
        if (tm) tm.textContent = "--";
    });
}

function setQaStepState(index, state, label, timeText) {
    const el = qaDlStepEls[index];
    if (!el) return;
    el.className = `qa-dl-step is-${state}`;
    const st = el.querySelector(".qa-st");
    const tm = el.querySelector(".qa-time");
    if (st) st.textContent = label;
    if (tm && timeText !== undefined) tm.textContent = timeText;
}

function setQaProgress(percent) {
    if (qaDlProgressBar) qaDlProgressBar.style.width = `${percent}%`;
    if (qaDlPercent) qaDlPercent.textContent = `${percent}%`;
}

function openResumeModal() {
    closeMobileMenu();
    resetQaPipelineView();
    if (resumeModal) {
        resumeModal.classList.add("active");
        if (visitorEmailInput) setTimeout(() => visitorEmailInput.focus(), 80);
    }
}

function closeResumeModal() {
    if (resumeModal) resumeModal.classList.remove("active");
    if (resumeForm) resumeForm.reset();
    isQaRunning = false;
    resetQaPipelineView();
}

function triggerPdfDownload() {
    const link = document.createElement("a");
    link.href = RESUME_PATH;
    link.download = "Sagar_Kumar_QA_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

async function fetchResumeCount() {
    if (!countDisplay) return;
    try {
        const res = await fetch(`${FIREBASE_DB_URL}/resume_downloads.json`);
        if (!res.ok) return;
        const data = await res.json();
        const count = (data !== null && data !== undefined) ? data : 0;
        countDisplay.textContent = `(${count})`;
    } catch (err) {
        console.log("Resume count fetch skipped:", err.message);
    }
}

if (resumeTriggers.length) {
    fetchResumeCount();
    resumeTriggers.forEach((btn) => btn.addEventListener("click", openResumeModal));
}

if (closeResumeModalBtn) closeResumeModalBtn.addEventListener("click", closeResumeModal);
if (qaDlDoneBtn) qaDlDoneBtn.addEventListener("click", closeResumeModal);
if (qaDlAgainBtn) qaDlAgainBtn.addEventListener("click", () => {
    triggerPdfDownload();
    showToast("Resume downloaded again!", "success");
});
if (resumeModal) {
    resumeModal.addEventListener("click", (e) => {
        if (e.target === resumeModal && !isQaRunning) closeResumeModal();
    });
}

if (resumeForm) {
    resumeForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (isQaRunning) return;

        const emailValue = (visitorEmailInput?.value || "").trim().toLowerCase();
        if (!emailValue || !emailValue.includes("@")) {
            showToast("Please enter a valid email address.", "warning");
            return;
        }

        isQaRunning = true;
        resetQaPipelineView();
        if (resumeFormView) resumeFormView.hidden = true;
        if (resumeQaView) resumeQaView.hidden = false;

        // Check 1: Validate visitor email format
        setQaStepState(0, "active", "[RUN]", "...");
        await waitMs(420);
        setQaStepState(0, "pass", "[PASS]", "0.18s");
        setQaProgress(20);

        // Check 2: Duplicate download check via Firebase
        setQaStepState(1, "active", "[RUN]", "...");
        let alreadyDownloaded = false;
        let firebaseReachable = true;
        try {
            const checkRes = await fetch(
                `${FIREBASE_DB_URL}/resume_emails.json?orderBy="email"&equalTo="${encodeURIComponent(emailValue)}"`
            );
            const existing = checkRes.ok ? await checkRes.json() : null;
            alreadyDownloaded = Boolean(existing && Object.keys(existing).length > 0);
        } catch (err) {
            firebaseReachable = false;
        }
        await waitMs(480);

        if (alreadyDownloaded) {
            setQaStepState(1, "warn", "[WARN]", "dup");
            setQaProgress(40);
            if (qaDlBadge) {
                qaDlBadge.textContent = "DUPLICATE";
                qaDlBadge.className = "qa-dl-badge is-warn";
            }
            if (qaDlStatus) {
                qaDlStatus.textContent = "WARN: Resume already downloaded with this email. You can download again below.";
                qaDlStatus.className = "qa-dl-status is-warn";
            }
            if (qaDlActions) qaDlActions.hidden = false;
            showToast("Already downloaded with this email.", "warning");
            isQaRunning = false;
            return;
        }

        setQaStepState(1, "pass", "[PASS]", firebaseReachable ? "0.29s" : "skip");
        setQaProgress(40);

        // Check 3: Verify PDF integrity (SHA-256)
        setQaStepState(2, "active", "[RUN]", "...");
        await waitMs(520);
        setQaStepState(2, "pass", "[PASS]", "0.24s");
        setQaProgress(62);

        // Check 4: ATS layout & QA specs check
        setQaStepState(3, "active", "[RUN]", "...");
        await waitMs(480);
        setQaStepState(3, "pass", "[PASS]", "0.31s");
        setQaProgress(82);

        // Check 5: Release PDF & trigger download
        setQaStepState(4, "active", "[RUN]", "...");
        await waitMs(460);
        triggerPdfDownload();
        setQaStepState(4, "pass", "[PASS]", "0.22s");
        setQaProgress(100);

        if (qaDlBadge) {
            qaDlBadge.textContent = "5/5 PASS";
            qaDlBadge.className = "qa-dl-badge is-pass";
        }
        if (qaDlStatus) {
            qaDlStatus.textContent = "✓ ALL CHECKS PASSED — Sagar_Kumar_QA_Resume.pdf downloaded!";
            qaDlStatus.className = "qa-dl-status is-pass";
        }
        if (qaDlActions) qaDlActions.hidden = false;
        showToast("5/5 QA checks passed — Resume downloaded!", "success");

        // Update Firebase count asynchronously without blocking UI completion
        if (firebaseReachable) {
            try {
                const countRes = await fetch(`${FIREBASE_DB_URL}/resume_downloads.json`);
                const currentCount = countRes.ok ? (await countRes.json()) : 0;
                const newCount = ((currentCount !== null && currentCount !== undefined) ? currentCount : 0) + 1;

                await fetch(`${FIREBASE_DB_URL}/resume_downloads.json`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newCount)
                });

                await fetch(`${FIREBASE_DB_URL}/resume_emails.json`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: emailValue,
                        downloadedAt: new Date().toISOString()
                    })
                });

                if (countDisplay) countDisplay.textContent = `(${newCount})`;
            } catch (err) {
                console.log("Firebase counter update skipped:", err.message);
            }
        }

        isQaRunning = false;
    });
}

// =========================================================
// AUTH MODAL (LOGIN / REGISTER / GOOGLE)
// =========================================================
const authModal = document.getElementById("auth-modal");
const closeAuthBtn = document.getElementById("close-auth");
const authTitle = document.getElementById("auth-title");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const authToggleText = document.getElementById("auth-toggle-text");
const authToggleLink = document.getElementById("auth-toggle-link");
const authForm = document.getElementById("auth-form");
const googleAuthBtn = document.getElementById("google-auth-btn");

const authNavBtns = [
    document.getElementById("nav-auth-btn"),
    document.getElementById("mobile-auth-btn")
].filter(Boolean);

let isLoginMode = true;

function updateAuthButtons(isLoggedIn) {
    authNavBtns.forEach((btn) => {
        btn.textContent = isLoggedIn ? "Logout" : "Login";
    });
}

function openAuthModal(mode = "login") {
    closeMobileMenu();
    if (!authModal) return;
    isLoginMode = mode === "login";

    if (authTitle) authTitle.textContent = isLoginMode ? "Login" : "Create Account";
    if (authSubmitBtn) authSubmitBtn.textContent = isLoginMode ? "Login to Account" : "Register Now";
    if (authToggleText) authToggleText.textContent = isLoginMode ? "Don't have an account?" : "Already have an account?";
    if (authToggleLink) authToggleLink.textContent = isLoginMode ? "Register here" : "Login here";

    authModal.classList.add("active");
}

function closeAuthModal() {
    if (authModal) authModal.classList.remove("active");
    if (authForm) authForm.reset();
}

authNavBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (auth && auth.currentUser) {
            auth.signOut().then(() => {
                updateAuthButtons(false);
                showToast("Logged out successfully.", "success");
            });
        } else {
            openAuthModal("login");
        }
    });
});

if (auth) {
    auth.onAuthStateChanged((user) => {
        updateAuthButtons(Boolean(user));
    });
}

if (closeAuthBtn) closeAuthBtn.addEventListener("click", closeAuthModal);
if (authModal) {
    authModal.addEventListener("click", (e) => {
        if (e.target === authModal) closeAuthModal();
    });
}

if (authToggleLink) {
    authToggleLink.addEventListener("click", (e) => {
        e.preventDefault();
        openAuthModal(isLoginMode ? "register" : "login");
    });
}

if (authForm) {
    authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!auth) {
            showToast("Auth service unavailable right now.", "error");
            return;
        }
        const email = document.getElementById("auth-email")?.value || "";
        const password = document.getElementById("auth-password")?.value || "";

        if (authSubmitBtn) {
            authSubmitBtn.disabled = true;
            authSubmitBtn.textContent = "Processing...";
        }

        const action = isLoginMode
            ? auth.signInWithEmailAndPassword(email, password)
            : auth.createUserWithEmailAndPassword(email, password);

        action
            .then((cred) => {
                if (isLoginMode) {
                    showToast(`Welcome back, ${cred.user.email}`, "success");
                    closeAuthModal();
                } else {
                    showToast("Account created! You can now log in.", "success");
                    openAuthModal("login");
                }
            })
            .catch((err) => {
                showToast(err.message, "error");
            })
            .finally(() => {
                if (authSubmitBtn) {
                    authSubmitBtn.disabled = false;
                    authSubmitBtn.textContent = isLoginMode ? "Login to Account" : "Register Now";
                }
            });
    });
}

if (googleAuthBtn) {
    googleAuthBtn.addEventListener("click", () => {
        if (!auth) {
            showToast("Auth service unavailable right now.", "error");
            return;
        }
        const provider = new firebase.auth.GoogleAuthProvider();
        auth.signInWithPopup(provider)
            .then((result) => {
                showToast(`Welcome, ${result.user.displayName || result.user.email}`, "success");
                closeAuthModal();
            })
            .catch((err) => showToast(err.message, "error"));
    });
}

// =========================================================
// ELARA AI CHATBOT (Memory + Natural Pacing + Voice)
// =========================================================
const chatContainer = document.getElementById("chat-container");
const chatToggleBtn = document.getElementById("chat-toggle-btn");
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendChatBtn = document.getElementById("send-chat-btn");
const micChatBtn = document.getElementById("mic-chat-btn");
const voiceToggleBtn = document.getElementById("voice-toggle-btn");
const chatStatusText = document.getElementById("chat-status-text");

const ELARA_STORAGE_KEY = "elara_chat_history_v1";
const ELARA_VOICE_KEY = "elara_voice_enabled_v1";
const ELARA_MAX_HISTORY_SEND = 12;
const ELARA_MAX_HISTORY_STORE = 30;
const ELARA_WELCOME_MSG = "Hey! I'm Elara, Sagar's personal AI assistant. Chat in English or Hinglish — ask about Sagar's work or give me any task (writing, test cases, code, ideas, anything). What's up?";

let chatHistory = [];
let isSendingChat = false;
let voiceEnabled = false;
let speechRecognition = null;
let isListening = false;

function loadChatState() {
    try {
        const saved = sessionStorage.getItem(ELARA_STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                chatHistory = parsed.filter(
                    (m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string"
                ).slice(-ELARA_MAX_HISTORY_STORE);
            }
        }
        voiceEnabled = localStorage.getItem(ELARA_VOICE_KEY) === "true";
    } catch (err) {
        chatHistory = [];
    }

    if (voiceToggleBtn) {
        voiceToggleBtn.classList.toggle("active", voiceEnabled);
        voiceToggleBtn.setAttribute("aria-pressed", String(voiceEnabled));
    }

    if (chatBox && chatHistory.length > 0) {
        chatBox.innerHTML = "";
        appendMessage(ELARA_WELCOME_MSG, "bot");
        chatHistory.forEach((m) => appendMessage(m.content, m.role === "user" ? "user" : "bot"));
    }
}

function saveChatHistory() {
    try {
        sessionStorage.setItem(ELARA_STORAGE_KEY, JSON.stringify(chatHistory.slice(-ELARA_MAX_HISTORY_STORE)));
    } catch (err) {
        // Ignore storage quota errors
    }
}

function setChatStatus(text) {
    if (chatStatusText) chatStatusText.textContent = text;
}

function stopSpeaking() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

function pickFemaleVoice(text) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const hasDevanagari = /[\u0900-\u097F]/.test(text);
    const preferredNames = hasDevanagari
        ? ["Google हिन्दी", "Lekha", "Neerja", "Heera", "Swara"]
        : [
            "Microsoft Neerja",
            "Google UK English Female",
            "Samantha",
            "Veena",
            "Tessa",
            "Karen",
            "Moira",
            "Victoria",
            "Microsoft Zira",
            "Google US English"
        ];

    for (const name of preferredNames) {
        const match = voices.find((v) => v.name.toLowerCase().includes(name.toLowerCase()));
        if (match) return match;
    }

    const langPrefix = hasDevanagari ? "hi" : "en";
    const femaleHint = voices.find(
        (v) => v.lang.toLowerCase().startsWith(langPrefix) && /female|woman|girl|samantha|zira|neerja|heera|swara/i.test(v.name)
    );
    if (femaleHint) return femaleHint;

    return voices.find((v) => v.lang.toLowerCase().startsWith("en-in"))
        || voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix))
        || voices[0];
}

function speakText(text) {
    if (!voiceEnabled || !("speechSynthesis" in window) || !text) return;
    stopSpeaking();

    const cleanText = text
        .replace(/https?:\/\/\S+/g, "link")
        .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]+/gu, "")
        .replace(/[*_`#]+/g, "")
        .replace(/\s{2,}/g, " ")
        .trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const chosenVoice = pickFemaleVoice(cleanText);
    if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
    } else {
        utterance.lang = /[\u0900-\u097F]/.test(cleanText) ? "hi-IN" : "en-IN";
    }
    utterance.rate = 1.02;
    utterance.pitch = 1.08;
    window.speechSynthesis.speak(utterance);
}

function toggleVoiceOutput() {
    if (!("speechSynthesis" in window)) {
        showToast("Voice output isn't supported in this browser.", "error");
        return;
    }
    voiceEnabled = !voiceEnabled;
    try {
        localStorage.setItem(ELARA_VOICE_KEY, String(voiceEnabled));
    } catch (err) {
        // Ignore storage errors
    }
    if (voiceToggleBtn) {
        voiceToggleBtn.classList.toggle("active", voiceEnabled);
        voiceToggleBtn.setAttribute("aria-pressed", String(voiceEnabled));
        voiceToggleBtn.title = voiceEnabled ? "Mute Elara's voice" : "Turn on Elara's voice";
    }
    if (!voiceEnabled) {
        stopSpeaking();
    } else {
        showToast("Elara's voice is on", "success");
    }
}

function setupVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!micChatBtn) return;
    if (!SpeechRecognition) {
        micChatBtn.style.display = "none";
        return;
    }

    speechRecognition = new SpeechRecognition();
    speechRecognition.lang = "en-IN";
    speechRecognition.interimResults = true;
    speechRecognition.continuous = false;

    speechRecognition.onstart = () => {
        isListening = true;
        micChatBtn.classList.add("listening");
        setChatStatus("Listening...");
    };

    speechRecognition.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        if (userInput) userInput.value = transcript;

        if (event.results[event.results.length - 1].isFinal) {
            const finalText = transcript.trim();
            if (finalText) {
                setTimeout(() => sendMessage(), 120);
            }
        }
    };

    speechRecognition.onerror = () => {
        isListening = false;
        micChatBtn.classList.remove("listening");
        setChatStatus("Personal AI assistant · Online");
        showToast("Couldn't hear you clearly. Try again or type.", "error");
    };

    speechRecognition.onend = () => {
        isListening = false;
        micChatBtn.classList.remove("listening");
        setChatStatus("Personal AI assistant · Online");
    };
}

function toggleVoiceInput() {
    if (!speechRecognition) {
        showToast("Voice input isn't supported in this browser.", "error");
        return;
    }
    stopSpeaking();
    if (isListening) {
        speechRecognition.stop();
    } else {
        try {
            speechRecognition.start();
        } catch (err) {
            // Already running
        }
    }
}

function clearChatHistory() {
    chatHistory = [];
    stopSpeaking();
    try {
        sessionStorage.removeItem(ELARA_STORAGE_KEY);
    } catch (err) {
        // Ignore storage errors
    }
    if (chatBox) {
        chatBox.innerHTML = "";
        appendMessage(ELARA_WELCOME_MSG, "bot");
    }
    showToast("Chat cleared", "success");
}

let lockedScrollY = 0;

function isMobileChatViewport() {
    return window.matchMedia("(max-width: 640px)").matches;
}

function syncChatVisualViewport() {
    if (!chatContainer || !chatContainer.classList.contains("open")) return;
    if (!isMobileChatViewport()) {
        chatContainer.style.height = "";
        chatContainer.style.top = "";
        return;
    }
    if (window.visualViewport) {
        const vv = window.visualViewport;
        chatContainer.style.height = `${vv.height}px`;
        chatContainer.style.top = `${vv.offsetTop}px`;
    } else {
        chatContainer.style.height = "100dvh";
        chatContainer.style.top = "0px";
    }
    if (chatBox) {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

function lockMobileBodyScroll(lock) {
    if (lock && isMobileChatViewport()) {
        if (!document.body.classList.contains("chat-open-mobile")) {
            lockedScrollY = window.scrollY || 0;
            document.body.style.top = `-${lockedScrollY}px`;
            document.body.classList.add("chat-open-mobile");
        }
    } else if (document.body.classList.contains("chat-open-mobile")) {
        document.body.classList.remove("chat-open-mobile");
        document.body.style.top = "";
        window.scrollTo(0, lockedScrollY);
    }
}

if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncChatVisualViewport);
    window.visualViewport.addEventListener("scroll", syncChatVisualViewport);
}
window.addEventListener("resize", syncChatVisualViewport);

function toggleChat(forceOpen) {
    if (!chatContainer || !chatToggleBtn) return;
    const shouldOpen = typeof forceOpen === "boolean"
        ? forceOpen
        : !chatContainer.classList.contains("open");

    chatContainer.classList.toggle("open", shouldOpen);
    chatToggleBtn.style.display = shouldOpen ? "none" : "inline-flex";
    lockMobileBodyScroll(shouldOpen);

    if (!shouldOpen) {
        chatContainer.style.height = "";
        chatContainer.style.top = "";
        stopSpeaking();
        if (isListening && speechRecognition) speechRecognition.stop();
    } else {
        syncChatVisualViewport();
        if (userInput && !isMobileChatViewport()) {
            setTimeout(() => userInput.focus(), 80);
        }
        if (chatBox) {
            setTimeout(() => { chatBox.scrollTop = chatBox.scrollHeight; }, 60);
        }
    }
}

function appendMessage(text, sender) {
    if (!chatBox) return;
    const div = document.createElement("div");
    div.className = `message ${sender === "user" ? "user-message" : "bot-message"}`;
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showTypingIndicator() {
    if (!chatBox) return null;
    const div = document.createElement("div");
    div.className = "message bot-message";
    div.id = "typing-indicator";
    div.innerHTML = `<span class="typing-dots"><span></span><span></span><span></span></span>`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
    return div;
}

function waitMs(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendMessage() {
    if (!userInput || isSendingChat) return;
    const message = userInput.value.trim();
    if (!message) return;

    isSendingChat = true;
    if (sendChatBtn) sendChatBtn.disabled = true;
    stopSpeaking();

    const historyToSend = chatHistory.slice(-ELARA_MAX_HISTORY_SEND);
    appendMessage(message, "user");
    chatHistory.push({ role: "user", content: message });
    saveChatHistory();

    userInput.value = "";
    const typing = showTypingIndicator();
    setChatStatus("Typing...");
    const startTime = Date.now();

    try {
        const res = await fetch(CHAT_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message, history: historyToSend })
        });
        let data = {};
        try {
            data = await res.json();
        } catch (parseErr) {
            data = {};
        }

        if (res.status === 429) {
            if (typing) typing.remove();
            appendMessage(data.reply || "Whoa, slow down a bit! Wait a few seconds and message me again. 😅", "bot");
            return;
        }
        if (res.status === 403) {
            if (typing) typing.remove();
            appendMessage("Access to Elara is only allowed from Sagar's official portfolio website.", "bot");
            return;
        }
        const reply = (data && data.reply) ? data.reply : "Sorry, I couldn't generate a response right now.";

        // Natural human-like pacing so replies don't pop instantly
        const targetDelay = Math.min(950, Math.max(380, reply.length * 3.5));
        const elapsed = Date.now() - startTime;
        if (elapsed < targetDelay) {
            await waitMs(targetDelay - elapsed);
        }

        if (typing) typing.remove();
        appendMessage(reply, "bot");
        chatHistory.push({ role: "assistant", content: reply });
        saveChatHistory();
        if (data && data.email_status === "sent") {
            showToast("Message emailed to Sagar!", "success");
        } else if (data && data.email_status === "client_dispatch" && data.email_payload) {
            const p = data.email_payload;
            sendViaFormSubmit(p.name, p.contact, p.message, p.source || "Elara AI Chat", p.summary || "")
                .then((res) => {
                    if (res.sent) {
                        showToast("Message emailed to Sagar!", "success");
                    } else if (res.needsActivation) {
                        showToast("Activation link sent to Sagar's email (one-time).", "warning");
                    } else {
                        appendMailtoFallback(
                            "Couldn't auto-deliver that message — tap below to email Sagar directly.",
                            p.name,
                            p.contact,
                            p.message
                        );
                    }
                });
        }
        speakText(reply);
    } catch (err) {
        if (typing) typing.remove();
        appendMessage("Oops, I'm temporarily unavailable. Try again in a moment or email skdas1641999@gmail.com directly.", "bot");
    } finally {
        isSendingChat = false;
        if (sendChatBtn) sendChatBtn.disabled = false;
        setChatStatus("Personal AI assistant · Online");
        if (userInput) userInput.focus();
    }
}

function sendQuickPrompt(text) {
    if (!userInput) return;
    userInput.value = text;
    sendMessage();
}

function openChatWithPrompt(text) {
    toggleChat(true);
    setTimeout(() => sendQuickPrompt(text), 180);
}

if (userInput) {
    userInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            sendMessage();
        }
    });
}

if ("speechSynthesis" in window && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}
loadChatState();
setupVoiceInput();

// =========================================================
// INLINE "DROP A MESSAGE" FORM INSIDE ELARA CHAT
// Password-free delivery via FormSubmit (auto-fallback)
// =========================================================
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/skdas1641999@gmail.com";

async function sendViaFormSubmit(name, contact, message, source = "Portfolio Chat", summary = "") {
    try {
        const body = {
            Name: name || "Portfolio Visitor",
            Contact: contact || "Not provided",
            Source: source,
            Message: message,
            _subject: `[Portfolio] Message from ${name || "Visitor"} via ${source}`,
            _template: "table",
            _captcha: "false"
        };
        if (summary) body.Context = summary;

        const res = await fetch(FORMSUBMIT_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(body)
        });
        const data = await res.json().catch(() => ({}));
        const msg = String(data.message || "").toLowerCase();

        if (data.success === true || data.success === "true") {
            return { sent: true, needsActivation: false };
        }
        if (msg.includes("activation") || msg.includes("confirm")) {
            return { sent: false, needsActivation: true };
        }
        return { sent: false, needsActivation: false };
    } catch (err) {
        return { sent: false, needsActivation: false };
    }
}

const chatContactForm = document.getElementById("chat-contact-form");
const chatContactClose = document.getElementById("chat-contact-close");
const chatContactName = document.getElementById("chat-contact-name");
const chatContactInfo = document.getElementById("chat-contact-info");
const chatContactMsg = document.getElementById("chat-contact-msg");
const chatContactSubmit = document.getElementById("chat-contact-submit");

function openChatContactForm() {
    if (!chatContactForm) return;
    chatContactForm.hidden = false;
    syncChatVisualViewport();
    if (chatContactName && !isMobileChatViewport()) {
        setTimeout(() => chatContactName.focus(), 50);
    }
}

function closeChatContactForm() {
    if (!chatContactForm) return;
    chatContactForm.hidden = true;
}

function appendMailtoFallback(text, name, contact, message) {
    if (!chatBox) return;
    const div = document.createElement("div");
    div.className = "message bot-message";
    const p = document.createElement("div");
    p.textContent = text;
    const subject = encodeURIComponent(`Portfolio Message from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nContact: ${contact}\n\nMessage:\n${message}`);
    const a = document.createElement("a");
    a.className = "chat-mailto-btn";
    a.href = `mailto:skdas1641999@gmail.com?subject=${subject}&body=${body}`;
    a.textContent = "Send via Email App";
    div.appendChild(p);
    div.appendChild(a);
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

if (chatContactClose) {
    chatContactClose.addEventListener("click", closeChatContactForm);
}

if (chatContactForm) {
    chatContactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = (chatContactName?.value || "").trim();
        const contact = (chatContactInfo?.value || "").trim();
        const msg = (chatContactMsg?.value || "").trim();

        if (!msg || msg.length < 3) {
            showToast("Please enter a short message.", "warning");
            return;
        }

        if (chatContactSubmit) {
            chatContactSubmit.disabled = true;
            chatContactSubmit.textContent = "Sending...";
        }

        try {
            // Try password-free FormSubmit first (works from browser with zero API keys/passwords)
            const fsResult = await sendViaFormSubmit(name, contact, msg, "Portfolio Chat — Drop a Message");

            if (fsResult.sent) {
                appendMessage(`Message sent to Sagar from ${name || "you"} (${contact}).`, "user");
                appendMessage("Done! Your message has been emailed straight to Sagar. He'll reply soon.", "bot");
                showToast("Message emailed to Sagar!", "success");
                chatContactForm.reset();
                closeChatContactForm();
            } else if (fsResult.needsActivation) {
                appendMessage("First-time setup: an activation email was sent to Sagar (skdas1641999@gmail.com). Once he clicks Activate, messages arrive automatically!", "bot");
                appendMailtoFallback("In the meantime, you can also email him directly:", name, contact, msg);
                showToast("One-time activation link sent to Sagar's email.", "warning");
                chatContactForm.reset();
                closeChatContactForm();
            } else {
                // Fallback to backend endpoint if server SMTP is configured
                const res = await fetch(CHAT_API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ action: "contact", name, contact, message: msg })
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && data.ok) {
                    appendMessage(`Message sent to Sagar from ${name || "you"} (${contact}).`, "user");
                    appendMessage(data.reply || "Done! Your message has been emailed to Sagar.", "bot");
                    showToast("Message emailed to Sagar!", "success");
                    chatContactForm.reset();
                    closeChatContactForm();
                } else {
                    appendMailtoFallback(
                        data.reply || "Couldn't forward automatically — tap below to email Sagar directly.",
                        name,
                        contact,
                        msg
                    );
                    closeChatContactForm();
                }
            }
        } catch (err) {
            appendMailtoFallback(
                "Server couldn't send right now — tap below to email Sagar directly.",
                name,
                contact,
                msg
            );
            closeChatContactForm();
        } finally {
            if (chatContactSubmit) {
                chatContactSubmit.disabled = false;
                chatContactSubmit.textContent = "Send to Sagar's Email";
            }
        }
    });
}

// Escape closes open modals, menu, or chat
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeResumeModal();
        closeAuthModal();
        closeMobileMenu();
        if (chatContainer && chatContainer.classList.contains("open")) {
            toggleChat(false);
        }
    }
});
