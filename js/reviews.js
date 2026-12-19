import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
    initializeFirestore, collection, addDoc, getDocs, query, where, serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD1qwUjFCSEeZntKol1psT6fKIoi17Hc0I",
    authDomain: "its-tkc-portfolio.firebaseapp.com",
    projectId: "its-tkc-portfolio",
    storageBucket: "its-tkc-portfolio.firebasestorage.app",
    messagingSenderId: "741440112088",
    appId: "1:741440112088:web:d7050b0143eca3633c9ead"
};

// Matches Firestore ruleset (requires approved == false on create)
const AUTO_APPROVE = false;

const reviewsSection = document.getElementById("reviews");
const PROJECT_ID = (document.body.dataset.projectId || reviewsSection?.dataset.projectId || "").trim();

if (!PROJECT_ID || PROJECT_ID.length > 50) {
    console.error("reviews.js: Missing or invalid data-project-id (1–50 chars).");
} else {
    const app = initializeApp(firebaseConfig);
    const db = initializeFirestore(app, { experimentalForceLongPolling: true }, "default");
    const reviewsRef = collection(db, "reviews");
    const storageKey = `rated_${PROJECT_ID}`;

    const hasAlreadyRated = () => {
        try {
            return Boolean(localStorage.getItem(storageKey));
        } catch {
            return false;
        }
    };

    const markAsRated = () => {
        try {
            localStorage.setItem(storageKey, "true");
        } catch {
            // Ignore storage errors in restricted browsing modes
        }
    };

    const statusEl = document.getElementById("review-status");
    const submitBtn = document.getElementById("submit-review-btn");
    const formEl = document.getElementById("review-form");
    const nameInput = document.getElementById("reviewer-name");
    const roleInput = document.getElementById("reviewer-role");
    const commentInput = document.getElementById("reviewer-comment");
    const heroRatingVal = document.getElementById("hero-rating-value");
    const heroRatingCount = document.getElementById("hero-rating-count");

    const setStatus = (msg, toneClass = "text-slate-400") => {
        if (!statusEl) return;
        statusEl.textContent = msg;
        statusEl.className = `text-xs ${toneClass}`;
    };

    const getInitials = (name) => {
        const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
        if (!parts.length) return "?";
        const first = Array.from(parts[0])[0] || "";
        const second = parts.length > 1 ? Array.from(parts[1])[0] || "" : "";
        return (first + second).toUpperCase();
    };

    const renderStarsHtml = (filledCount) => {
        const clamped = Math.min(5, Math.max(0, Math.round(Number(filledCount) || 0)));
        let html = "";
        for (let i = 1; i <= 5; i++) {
            html += i <= clamped
                ? '<i class="fas fa-star"></i>'
                : '<i class="far fa-star text-slate-600"></i>';
        }
        return html;
    };

    // --- Live Character Counters ---
    const bindCounter = (input, counterId, max) => {
        const counterEl = document.getElementById(counterId);
        if (!input || !counterEl) return () => {};
        const update = () => {
            const len = input.value.length;
            counterEl.textContent = `${len}/${max}`;
            counterEl.classList.toggle("text-amber-400", len >= Math.floor(max * 0.9));
            counterEl.classList.toggle("text-slate-500", len < Math.floor(max * 0.9));
        };
        input.addEventListener("input", update);
        update();
        return update;
    };

    const resetNameCount = bindCounter(nameInput, "name-count", 50);
    const resetRoleCount = bindCounter(roleInput, "role-count", 50);
    const resetCommentCount = bindCounter(commentInput, "comment-count", 500);

    // --- Accessible Interactive Star Picker ---
    let selectedRating = 0;
    const starBtns = Array.from(document.querySelectorAll("#star-picker button[data-value]"));

    const paintStars = (count) => {
        starBtns.forEach((btn) => {
            const val = Number(btn.dataset.value);
            const active = val <= count;
            btn.classList.toggle("text-amber-400", active);
            btn.classList.toggle("text-slate-600", !active);
        });
    };

    const selectRating = (val) => {
        selectedRating = val;
        paintStars(val);
        starBtns.forEach((btn) => {
            btn.setAttribute("aria-pressed", String(Number(btn.dataset.value) === val));
        });
        if (!hasAlreadyRated()) setStatus("");
    };

    const lockFormAsReviewed = () => {
        if (nameInput) nameInput.disabled = true;
        if (roleInput) roleInput.disabled = true;
        if (commentInput) commentInput.disabled = true;
        starBtns.forEach((btn) => { btn.disabled = true; });
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Already Reviewed";
        }
        setStatus("You've already submitted a review for this project from this browser.", "text-slate-400");
    };

    starBtns.forEach((btn, idx) => {
        btn.addEventListener("mouseenter", () => {
            if (!btn.disabled) paintStars(Number(btn.dataset.value));
        });
        btn.addEventListener("mouseleave", () => {
            if (!btn.disabled) paintStars(selectedRating);
        });
        btn.addEventListener("click", () => {
            if (!btn.disabled) selectRating(Number(btn.dataset.value));
        });
        btn.addEventListener("keydown", (e) => {
            if (btn.disabled) return;
            if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                e.preventDefault();
                const next = Math.min(starBtns.length - 1, idx + 1);
                starBtns[next].focus();
                selectRating(next + 1);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                e.preventDefault();
                const prev = Math.max(0, idx - 1);
                starBtns[prev].focus();
                selectRating(prev + 1);
            }
        });
    });

    if (hasAlreadyRated()) {
        lockFormAsReviewed();
    }

    // --- Load & Render Approved Reviews ---
    async function loadReviews() {
        const listEl = document.getElementById("reviews-list");
        try {
            const q = query(
                reviewsRef,
                where("projectId", "==", PROJECT_ID),
                where("approved", "==", true)
            );
            const snapshot = await getDocs(q);

            const reviews = [];
            snapshot.forEach((doc) => reviews.push(doc.data()));
            reviews.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

            const total = reviews.length;
            const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
            let sum = 0;

            reviews.forEach((r) => {
                const rating = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 0)));
                counts[rating] += 1;
                sum += rating;
            });

            const avg = total ? (sum / total).toFixed(1) : "0.0";
            const reviewWord = total === 1 ? "review" : "reviews";

            const avgRatingEl = document.getElementById("avg-rating");
            const totalReviewsEl = document.getElementById("total-reviews");
            const avgStarsEl = document.getElementById("avg-stars");

            if (avgRatingEl) avgRatingEl.textContent = avg;
            if (totalReviewsEl) totalReviewsEl.textContent = `${total} ${reviewWord}`;
            if (avgStarsEl) avgStarsEl.innerHTML = renderStarsHtml(Number(avg));

            // Mirror live score in hero stats strip
            if (heroRatingVal) heroRatingVal.textContent = total ? avg : "—";
            if (heroRatingCount) heroRatingCount.textContent = total ? `${total} ${reviewWord}` : "Be first to rate";

            for (let i = 1; i <= 5; i++) {
                const barEl = document.getElementById(`bar-${i}`);
                if (barEl) {
                    const pct = total ? Math.round((counts[i] / total) * 100) : 0;
                    barEl.style.width = `${pct}%`;
                }
            }

            if (!listEl) return;

            if (total === 0) {
                listEl.innerHTML = '<p class="text-sm text-slate-400">No reviews yet. Be the first to rate this project!</p>';
                return;
            }

            listEl.innerHTML = "";
            reviews.forEach((r) => {
                const dateStr = r.createdAt?.seconds
                    ? new Date(r.createdAt.seconds * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                    : "Just now";

                const card = document.createElement("div");
                card.className = "glass-card rounded-2xl p-5 flex gap-4";

                const avatar = document.createElement("div");
                avatar.className = "w-9 h-9 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary text-slate-950 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5";
                avatar.setAttribute("aria-hidden", "true");
                avatar.textContent = getInitials(r.name);

                const body = document.createElement("div");
                body.className = "flex-1 min-w-0 space-y-1.5";

                const header = document.createElement("div");
                header.className = "flex flex-wrap items-center justify-between gap-2";

                const userWrap = document.createElement("div");
                userWrap.className = "min-w-0";

                const nameEl = document.createElement("span");
                nameEl.className = "font-semibold text-white text-sm";
                nameEl.textContent = r.name;
                userWrap.appendChild(nameEl);

                if (r.role) {
                    const roleEl = document.createElement("span");
                    roleEl.className = "ml-2 text-xs text-brand-primary";
                    roleEl.textContent = `· ${r.role}`;
                    userWrap.appendChild(roleEl);
                }

                const dateEl = document.createElement("span");
                dateEl.className = "text-xs text-slate-500";
                dateEl.textContent = dateStr;

                header.append(userWrap, dateEl);

                const starsRow = document.createElement("div");
                starsRow.className = "flex gap-0.5 text-amber-400 text-xs";
                starsRow.innerHTML = renderStarsHtml(r.rating);

                body.append(header, starsRow);

                if (r.comment) {
                    const commentEl = document.createElement("p");
                    commentEl.className = "text-sm text-slate-300 leading-relaxed pt-1 break-words";
                    commentEl.textContent = r.comment;
                    body.appendChild(commentEl);
                }

                card.append(avatar, body);
                listEl.appendChild(card);
            });
        } catch (err) {
            console.error(err);
            if (heroRatingVal) heroRatingVal.textContent = "—";
            if (heroRatingCount) heroRatingCount.textContent = "Reviews";
            if (listEl) {
                listEl.innerHTML = '<p class="text-sm text-rose-400">Could not load reviews. Make sure your updated Firestore rules are published.</p>';
            }
        }
    }

    // --- Submit Review ---
    formEl?.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (hasAlreadyRated()) {
            lockFormAsReviewed();
            return;
        }

        if (selectedRating === 0) {
            setStatus("Please tap a star rating first.", "text-amber-400");
            return;
        }

        const name = nameInput.value.trim();
        if (!name) {
            setStatus("Please enter your name.", "text-amber-400");
            return;
        }

        const role = roleInput.value.trim();
        const comment = commentInput.value.trim();

        setStatus("");
        submitBtn.disabled = true;
        submitBtn.textContent = "Posting...";

        let succeeded = false;
        try {
            await addDoc(reviewsRef, {
                projectId: PROJECT_ID,
                name,
                role,
                rating: selectedRating,
                comment,
                approved: AUTO_APPROVE,
                createdAt: serverTimestamp()
            });

            succeeded = true;
            markAsRated();
            formEl.reset();
            selectRating(0);
            resetNameCount();
            resetRoleCount();
            resetCommentCount();

            setStatus(
                AUTO_APPROVE
                    ? "Thanks! Your review is live."
                    : "Thanks! Your review is pending approval.",
                "text-emerald-400"
            );

            if (nameInput) nameInput.disabled = true;
            if (roleInput) roleInput.disabled = true;
            if (commentInput) commentInput.disabled = true;
            starBtns.forEach((btn) => { btn.disabled = true; });
            submitBtn.textContent = "Submitted";

            if (AUTO_APPROVE) await loadReviews();
        } catch (err) {
            console.error(err);
            setStatus("Failed to post review. Check Firestore rules and browser console.", "text-rose-400");
        } finally {
            if (!succeeded) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Post Review";
            }
        }
    });

    loadReviews();
}