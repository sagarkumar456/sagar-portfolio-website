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
    "Hunting bugs before they reach users.",
    "Building scalable Playwright + Python POM suites.",
    "Validating REST APIs with Postman & SQL.",
    "Automating regression runs via Jenkins CI/CD.",
    "Have questions? Ask Elara AI!"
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
                    status.style.color = "#10b981";
                }
                if (time) {
                    time.textContent = `${(0.32 + Math.random() * 1.15).toFixed(2)}s`;
                }

                if (index === rows.length - 1) {
                    rerunSuiteBtn.disabled = false;
                    rerunSuiteBtn.textContent = "Re-run";
                    if (badge) {
                        badge.textContent = "ALL PASSING";
                        badge.style.color = "#34d399";
                        badge.style.borderColor = "rgba(16, 185, 129, 0.35)";
                        badge.style.background = "rgba(16, 185, 129, 0.14)";
                    }
                    showToast("Playwright suite completed: 5/5 passed.", "success");
                }
            }, 260 * (index + 1));
        });
    });
}

// =========================================================
// INTERACTIVE BUG TRACKER FILTERS
// =========================================================
const filterButtons = document.querySelectorAll(".filter-btn");
const bugCards = document.querySelectorAll(".bug-card");

if (filterButtons.length && bugCards.length) {
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter");
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            bugCards.forEach((card) => {
                const status = card.getAttribute("data-status");
                const severity = card.getAttribute("data-severity");
                const show =
                    filter === "all" ||
                    filter === status ||
                    filter === severity;
                card.classList.toggle("is-hidden", !show);
            });
        });
    });
}

// =========================================================
// RESUME DOWNLOAD MODAL & FIREBASE TRACKER
// =========================================================
const resumeModal = document.getElementById("resume-modal");
const closeResumeModalBtn = document.getElementById("close-resume-modal");
const resumeForm = document.getElementById("resume-form");
const visitorEmailInput = document.getElementById("visitor-email");
const submitEmailBtn = document.getElementById("submit-email-btn");
const countDisplay = document.getElementById("download-count");

const resumeTriggers = [
    document.getElementById("hero-resume-btn"),
    document.getElementById("nav-resume-btn"),
    document.getElementById("mobile-resume-btn")
].filter(Boolean);

function openResumeModal() {
    closeMobileMenu();
    if (resumeModal) {
        resumeModal.classList.add("active");
        if (visitorEmailInput) setTimeout(() => visitorEmailInput.focus(), 80);
    }
}

function closeResumeModal() {
    if (resumeModal) resumeModal.classList.remove("active");
    if (resumeForm) resumeForm.reset();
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
if (resumeModal) {
    resumeModal.addEventListener("click", (e) => {
        if (e.target === resumeModal) closeResumeModal();
    });
}

if (resumeForm) {
    resumeForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const emailValue = (visitorEmailInput?.value || "").trim().toLowerCase();
        if (!emailValue || !emailValue.includes("@")) {
            showToast("Please enter a valid email address.", "warning");
            return;
        }

        if (submitEmailBtn) {
            submitEmailBtn.disabled = true;
            submitEmailBtn.textContent = "Preparing PDF...";
        }

        try {
            const checkRes = await fetch(
                `${FIREBASE_DB_URL}/resume_emails.json?orderBy="email"&equalTo="${encodeURIComponent(emailValue)}"`
            );
            const existing = checkRes.ok ? await checkRes.json() : null;
            const alreadyDownloaded = existing && Object.keys(existing).length > 0;

            if (alreadyDownloaded) {
                showToast("Resume was already downloaded with this email.", "warning");
                closeResumeModal();
                return;
            }

            triggerPdfDownload();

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
            showToast("Resume downloaded successfully!", "success");
            closeResumeModal();
        } catch (err) {
            // Always allow recruiter to get the resume even if tracking endpoint is unreachable
            triggerPdfDownload();
            showToast("Resume download started.", "success");
            closeResumeModal();
        } finally {
            if (submitEmailBtn) {
                submitEmailBtn.disabled = false;
                submitEmailBtn.textContent = "Download PDF";
            }
        }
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
// ELARA AI CHATBOT
// =========================================================
const chatContainer = document.getElementById("chat-container");
const chatToggleBtn = document.getElementById("chat-toggle-btn");
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

function toggleChat(forceOpen) {
    if (!chatContainer || !chatToggleBtn) return;
    const shouldOpen = typeof forceOpen === "boolean"
        ? forceOpen
        : !chatContainer.classList.contains("open");

    chatContainer.classList.toggle("open", shouldOpen);
    chatToggleBtn.style.display = shouldOpen ? "none" : "inline-flex";

    if (shouldOpen && userInput) {
        setTimeout(() => userInput.focus(), 80);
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

async function sendMessage() {
    if (!userInput) return;
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage(message, "user");
    userInput.value = "";
    const typing = showTypingIndicator();

    try {
        const res = await fetch(CHAT_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });
        const data = await res.json();
        if (typing) typing.remove();
        appendMessage(data.reply || "Sorry, I couldn't generate a response.", "bot");
    } catch (err) {
        if (typing) typing.remove();
        appendMessage("Elara is temporarily unavailable. Please email skdas1641999@gmail.com directly.", "bot");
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
