import { SITE_CONFIG, PROJECTS } from "./projects.js";

const rawBase = (document.body.dataset.basePath || "").trim().replace(/\/+$/, "");
const BASE = rawBase ? `${rawBase}/` : "";
const queryId = new URLSearchParams(window.location.search).get("id") || "";
const PROJECT_ID = (document.body.dataset.projectId || queryId).trim();

function resolveUrl(url) {
    if (!url) return "";
    if (/^(https?:|mailto:|tel:|data:|#)/i.test(url)) return url;
    return `${BASE}${String(url).replace(/^\.?\//, "")}`;
}

function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    if (props.className) node.className = props.className;
    if (props.text !== undefined && props.text !== null) node.textContent = props.text;
    if (props.attrs) {
        Object.entries(props.attrs).forEach(([k, v]) => {
            if (v !== undefined && v !== null && v !== false) {
                node.setAttribute(k, v === true ? "" : String(v));
            }
        });
    }
    if (props.dataset) {
        Object.entries(props.dataset).forEach(([k, v]) => {
            if (v !== undefined && v !== null) node.dataset[k] = String(v);
        });
    }
    children.flat().forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
}

const BUTTON_PRESETS = {
    play: {
        className: "px-8 py-3 rounded-xl bg-brand-secondary hover:bg-brand-primary text-purple-950 hover:text-cyan-950 font-bold text-sm md:text-base transition-all shadow-lg shadow-purple-500/25 hover:shadow-cyan-500/25 flex items-center gap-2",
        defaultIcon: "fas fa-gamepad"
    },
    apk: {
        className: "px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/25 flex items-center gap-2",
        defaultIcon: "fab fa-android"
    },
    primary: {
        className: "px-7 py-3 rounded-xl bg-brand-primary hover:bg-cyan-400 text-slate-950 font-bold text-sm md:text-base transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2",
        defaultIcon: "fas fa-play"
    },
    secondary: {
        className: "px-5 py-3 rounded-xl glass-card hover:bg-white/10 text-white font-semibold text-sm transition-all flex items-center gap-2",
        defaultIcon: "fas fa-arrow-up-right-from-square"
    },
    github: {
        className: "px-5 py-3 rounded-xl glass-card hover:bg-white/10 text-slate-200 font-semibold text-sm transition-all flex items-center gap-2",
        defaultIcon: "fab fa-github"
    }
};

const HOOD_COLORS = {
    primary: "bg-brand-primary/15 text-brand-primary",
    secondary: "bg-brand-secondary/15 text-brand-secondary",
    emerald: "bg-emerald-500/15 text-emerald-400",
    amber: "bg-amber-500/15 text-amber-400",
    rose: "bg-rose-500/15 text-rose-400"
};

function renderImageGrid(images) {
    if (!Array.isArray(images) || !images.length) return null;
    const colsClass = images.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2";
    const grid = el("div", { className: `grid ${colsClass} gap-4 mt-5` });

    images.forEach((imgObj) => {
        const img = el("img", {
            className: "lightbox-trigger w-full rounded-xl object-cover border border-white/10 shadow-lg cursor-pointer hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all",
            attrs: {
                src: resolveUrl(imgObj.src),
                alt: imgObj.alt || imgObj.caption || "",
                loading: "lazy"
            },
            dataset: imgObj.caption ? { caption: imgObj.caption } : {}
        });
        const figure = el("figure", { className: "space-y-1.5" }, img);
        if (imgObj.caption) {
            figure.appendChild(el("figcaption", { className: "text-xs text-slate-400", text: imgObj.caption }));
        }
        grid.appendChild(figure);
    });
    return grid;
}

function renderHero(project) {
    const heroEl = document.getElementById("project-hero");
    if (!heroEl) return;

    const showReviews = project.showReviews !== false;
    const showShare = project.showShare !== false;
    const stats = Array.isArray(project.stats) ? project.stats : [];
    const totalStats = (showReviews ? 1 : 0) + stats.length;

    const inner = el("div", { className: "relative z-10 max-w-7xl mx-auto px-6 md:px-12" });
    const row = el("div", { className: "flex flex-col-reverse md:flex-row justify-between items-start md:items-center gap-8" });
    const left = el("div", { className: "flex-1 max-w-2xl" });

    // Title
    left.appendChild(el("h1", {
        className: "text-4xl md:text-6xl font-display font-bold text-white tracking-tight mb-2",
        text: project.title
    }));

    // Developer & role line
    const devRow = el("div", { className: `flex flex-wrap items-center gap-x-3 gap-y-1 ${project.monetization ? "mb-1.5" : "mb-6"}` },
        el("a", {
            className: "text-brand-primary font-semibold hover:underline",
            attrs: { href: resolveUrl(project.developerUrl || SITE_CONFIG.developerUrl) },
            text: project.developer || SITE_CONFIG.developer
        }),
        el("span", { className: "text-slate-600", text: "•" }),
        el("span", { className: "text-sm text-slate-400", text: project.roleSummary || SITE_CONFIG.roleSummary })
    );
    left.appendChild(devRow);

    // Optional monetization / ads line
    if (project.monetization) {
        left.appendChild(el("p", {
            className: "text-xs text-slate-400 mb-6",
            text: project.monetization
        }));
    }

    // Stats strip
    if (totalStats > 0) {
        const strip = el("div", { className: "flex flex-wrap items-center gap-y-4 mb-8" });
        let idx = 0;

        const statPadClass = (i) => {
            if (totalStats === 1) return "";
            if (i === 0) return "pr-5 sm:pr-6 border-r border-slate-700/80";
            if (i === totalStats - 1) return "pl-5 sm:pl-6";
            return "px-5 sm:px-6 border-r border-slate-700/80";
        };

        if (showReviews) {
            strip.appendChild(el("a", {
                className: `group block hover:opacity-90 transition-opacity ${statPadClass(idx)}`,
                attrs: { href: "#reviews" }
            },
                el("div", { className: "font-bold text-white text-sm md:text-base flex items-center gap-1.5 group-hover:text-brand-primary transition-colors" },
                    el("span", { attrs: { id: "hero-rating-value" }, text: "—" }),
                    el("i", { className: "fas fa-star text-amber-400 text-xs" })
                ),
                el("div", { className: "text-xs text-slate-400 mt-0.5", attrs: { id: "hero-rating-count" }, text: "Loading ratings…" })
            ));
            idx += 1;
        }

        stats.forEach((s) => {
            const top = el("div", { className: "font-bold text-white text-sm md:text-base flex items-center gap-1.5" });
            if (s.icon) top.appendChild(el("i", { className: s.icon }));
            if (s.isPill) {
                top.appendChild(el("span", {
                    className: "px-2 py-0.5 bg-slate-800 border border-slate-600 rounded text-xs",
                    text: s.value
                }));
            } else {
                top.appendChild(document.createTextNode(s.value));
            }

            strip.appendChild(el("div", { className: statPadClass(idx) },
                top,
                el("div", { className: "text-xs text-slate-400 mt-0.5", text: s.label })
            ));
            idx += 1;
        });

        left.appendChild(strip);
    }

    // Action buttons
    const btnRow = el("div", { className: "flex flex-wrap items-center gap-3" });
    (project.buttons || []).forEach((btn) => {
        const preset = BUTTON_PRESETS[btn.preset] || BUTTON_PRESETS.secondary;
        const isExternal = /^https?:/i.test(btn.href || "") || btn.newTab === true;
        const attrs = {
            href: resolveUrl(btn.href || "#"),
            "aria-label": btn.ariaLabel || btn.label || project.title
        };
        if (btn.download) {
            attrs.download = true;
        } else if (isExternal) {
            attrs.target = "_blank";
            attrs.rel = "noopener noreferrer";
        }

        const iconClass = btn.icon || preset.defaultIcon;
        const link = el("a", { className: btn.className || preset.className, attrs });
        if (iconClass) link.appendChild(el("i", { className: iconClass }));
        if (btn.label) link.appendChild(document.createTextNode(btn.label));
        btnRow.appendChild(link);
    });

    if (showShare) {
        const shareBtn = el("button", {
            className: "px-4 py-3 rounded-xl text-brand-primary hover:bg-brand-primary/10 font-semibold text-sm transition-all flex items-center gap-2",
            attrs: { type: "button", id: "share-btn" }
        },
            el("i", { className: "fas fa-share-nodes" }),
            el("span", { attrs: { id: "share-text" }, text: "Share" })
        );
        shareBtn.addEventListener("click", copyProjectLink);
        btnRow.appendChild(shareBtn);
    }
    left.appendChild(btnRow);

    // Compatibility note
    if (project.compatibility) {
        left.appendChild(el("p", { className: "mt-4 text-xs text-slate-400 flex items-center gap-2" },
            el("i", { className: "fas fa-laptop-mobile text-slate-500" }),
            project.compatibility
        ));
    }

    // Right App Icon (image or styled icon fallback)
    const iconWrap = el("div", { className: "shrink-0" });
    if (project.iconImage) {
        iconWrap.appendChild(el("img", {
            className: "w-32 h-32 md:w-56 md:h-56 rounded-[2rem] object-cover shadow-2xl border border-white/15 bg-slate-800",
            attrs: { src: resolveUrl(project.iconImage), alt: `${project.title} App Icon` }
        }));
    } else {
        iconWrap.appendChild(el("div", {
            className: `w-32 h-32 md:w-56 md:h-56 rounded-[2rem] border shadow-2xl flex items-center justify-center text-5xl md:text-7xl ${project.iconBoxClass || "bg-slate-800 border-white/15 text-brand-primary"}`
        },
            el("i", { className: project.icon || "fas fa-gamepad" })
        ));
    }

    row.append(left, iconWrap);
    inner.appendChild(row);

    // Optional blurred feature banner backdrop
    const children = [];
    if (project.banner) {
        children.push(el("div", { className: "absolute inset-0 z-0 pointer-events-none" },
            el("img", {
                className: "w-full h-full object-cover opacity-100 blur-sm scale-105",
                attrs: { src: resolveUrl(project.banner), alt: "" }
            }),
            el("div", { className: "absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-dark/60" }),
            el("div", { className: "absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/70" })
        ));
    }
    children.push(inner);
    heroEl.replaceChildren(...children);
}

function renderMedia(project) {
    const section = document.getElementById("section-media");
    const carousel = document.getElementById("media-carousel");
    if (!section || !carousel) return;

    const items = Array.isArray(project.media) ? project.media : [];
    if (!items.length) {
        section.classList.add("hidden");
        return;
    }

    carousel.replaceChildren(...items.map((item) => {
        if (item.type === "video" && item.youtubeId) {
            const thumbSrc = item.thumbnail
                ? resolveUrl(item.thumbnail)
                : `https://i.ytimg.com/vi/${encodeURIComponent(item.youtubeId)}/hqdefault.jpg`;

            return el("div", {
                className: "yt-facade snap-start shrink-0 w-[300px] sm:w-[440px] aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shadow-lg relative group/yt cursor-pointer",
                dataset: { youtubeId: item.youtubeId, youtubeTitle: item.title || "Gameplay Trailer" },
                attrs: { role: "button", tabindex: "0", "aria-label": `Play ${item.title || "Gameplay Trailer"} video` }
            },
                el("img", {
                    className: "w-full h-full object-cover opacity-85 group-hover/yt:opacity-100 group-hover/yt:scale-105 transition-all duration-300",
                    attrs: { src: thumbSrc, alt: `${item.title || "Video"} thumbnail`, loading: "lazy" }
                }),
                el("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" }),
                el("div", { className: "absolute inset-0 flex items-center justify-center" },
                    el("span", { className: "w-16 h-11 rounded-xl bg-red-600/95 group-hover/yt:bg-red-500 text-white flex items-center justify-center shadow-2xl transition-all group-hover/yt:scale-110" },
                        el("i", { className: "fas fa-play text-lg ml-0.5" })
                    )
                ),
                el("span", { className: "absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 text-[11px] font-semibold text-slate-200 backdrop-blur-sm" },
                    el("i", { className: "fab fa-youtube text-red-500 mr-1" }),
                    item.badge || "Watch Trailer"
                )
            );
        }

        return el("img", {
            className: "lightbox-trigger snap-start shrink-0 h-[180px] sm:h-[248px] w-auto rounded-2xl object-cover border border-white/10 shadow-lg cursor-pointer hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all",
            attrs: { src: resolveUrl(item.src), alt: item.alt || project.title, loading: "lazy" },
            dataset: item.caption ? { caption: item.caption } : {}
        });
    }));

    document.getElementById("carousel-prev")?.addEventListener("click", () => {
        carousel.scrollBy({ left: -420, behavior: "smooth" });
    });
    document.getElementById("carousel-next")?.addEventListener("click", () => {
        carousel.scrollBy({ left: 420, behavior: "smooth" });
    });
}

function renderAbout(project) {
    const section = document.getElementById("section-about");
    if (!section) return;
    if (!project.about) {
        section.classList.add("hidden");
        return;
    }

    const { updated, paragraphs = [], highlights = [], tags = [], images = [] } = project.about;
    const header = el("div", { className: "flex items-center justify-between mb-4" },
        el("h2", { className: "text-2xl font-display font-bold text-white", text: "About this project" }),
        updated ? el("span", { className: "text-xs text-slate-400", text: updated }) : null
    );

    const body = el("div", { className: "text-slate-300 text-sm md:text-base leading-relaxed space-y-4" });
    paragraphs.forEach((p) => body.appendChild(el("p", { text: p })));

    if (highlights.length) {
        const list = el("ul", { className: "space-y-2 text-slate-300" });
        highlights.forEach((h) => {
            const span = el("span");
            if (h.label) span.appendChild(el("strong", { text: `${h.label} ` }));
            span.appendChild(document.createTextNode(h.text || ""));
            list.appendChild(el("li", { className: "flex items-start gap-2.5" },
                el("i", { className: "fas fa-check text-brand-primary mt-1 text-xs" }),
                span
            ));
        });
        body.appendChild(list);
    }

    const parts = [header, body];
    const imgGrid = renderImageGrid(images);
    if (imgGrid) parts.push(imgGrid);

    if (tags.length) {
        parts.push(el("div", { className: "flex flex-wrap gap-2 mt-6" },
            tags.map((t) => el("span", {
                className: "px-3.5 py-1.5 rounded-full border border-slate-700 bg-slate-800/60 text-xs font-medium text-slate-300",
                text: t
            }))
        ));
    }

    section.replaceChildren(...parts);
}

function renderUnderTheHood(project) {
    const section = document.getElementById("section-hood");
    if (!section) return;
    const hood = project.underTheHood;
    if (!hood || !Array.isArray(hood.items) || !hood.items.length) {
        section.classList.add("hidden");
        return;
    }

    const card = el("div", { className: "rounded-2xl border border-slate-700/80 bg-slate-900/50 p-6 space-y-5" });
    hood.items.forEach((item) => {
        const colorClass = HOOD_COLORS[item.color] || HOOD_COLORS.primary;
        card.appendChild(el("div", { className: "flex items-start gap-4" },
            el("div", { className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${colorClass}` },
                el("i", { className: item.icon || "fas fa-code" })
            ),
            el("div", {},
                el("h3", { className: "text-sm font-semibold text-white", text: item.title }),
                el("p", { className: "text-xs md:text-sm text-slate-400 mt-0.5", text: item.text })
            )
        ));
    });

    const parts = [
        el("h2", { className: "text-2xl font-display font-bold text-white mb-2", text: "Under the hood" })
    ];
    if (hood.subtitle) {
        parts.push(el("p", { className: "text-sm text-slate-400 mb-5", text: hood.subtitle }));
    }
    parts.push(card);
    const imgGrid = renderImageGrid(hood.images);
    if (imgGrid) parts.push(imgGrid);

    section.replaceChildren(...parts);
}

function renderCaseStudies(project) {
    const section = document.getElementById("case-study");
    if (!section) return;
    const list = Array.isArray(project.caseStudies) ? project.caseStudies : [];
    if (!list.length) {
        section.classList.add("hidden");
        return;
    }

    const header = el("div", { className: "flex items-center gap-3 mb-6" },
        el("h2", { className: "text-2xl font-display font-bold text-white" },
            "Case Study & ",
            el("span", { className: "gradient-text", text: "Technical Challenges" })
        )
    );

    const wrap = el("div", { className: "space-y-6" });
    list.forEach((cs) => {
        const isSecondary = cs.accent === "secondary";
        const borderClass = isSecondary ? "border-l-brand-secondary" : "border-l-brand-primary";
        const badgeClass = isSecondary
            ? "bg-brand-secondary/15 text-brand-secondary"
            : "bg-brand-primary/15 text-brand-primary";

        const topRow = el("div", { className: "flex flex-wrap items-center justify-between gap-2 mb-3" },
            el("h3", { className: "text-lg font-bold text-white", text: cs.title }),
            cs.badge ? el("span", { className: `px-2.5 py-0.5 rounded-full text-xs font-mono ${badgeClass}`, text: cs.badge }) : null
        );

        const body = el("div", { className: "space-y-3 text-sm leading-relaxed" });
        const addLine = (label, colorClass, text) => {
            if (!text) return;
            body.appendChild(el("p", { className: "text-slate-300" },
                el("strong", { className: colorClass, text: `${label} ` }),
                text
            ));
        };
        addLine("The Challenge:", "text-rose-400", cs.challenge);
        addLine("The Solution:", "text-brand-primary", cs.solution);
        addLine("The Result:", "text-emerald-400", cs.result);

        const card = el("div", { className: `glass-card rounded-2xl p-6 border-l-4 ${borderClass}` }, topRow, body);
        const imgGrid = renderImageGrid(cs.images);
        if (imgGrid) card.appendChild(imgGrid);

        wrap.appendChild(card);
    });

    section.replaceChildren(header, wrap);
}

function renderChangelog(project) {
    const section = document.getElementById("section-changelog");
    if (!section) return;
    const entries = Array.isArray(project.changelog) ? project.changelog : [];
    if (!entries.length) {
        section.classList.add("hidden");
        return;
    }

    const parts = [el("h2", { className: "text-2xl font-display font-bold text-white mb-4", text: "What's new" })];
    const stack = el("div", { className: "space-y-4" });

    entries.forEach((entry) => {
        const card = el("div", { className: "glass-card rounded-2xl p-6 text-sm text-slate-300 space-y-2" },
            el("div", { className: "flex items-center justify-between mb-2" },
                el("span", { className: "font-bold text-white", text: entry.version }),
                entry.date ? el("span", { className: "text-xs text-slate-400", text: entry.date }) : null
            )
        );
        (entry.notes || []).forEach((n) => card.appendChild(el("p", { text: `• ${n}` })));
        stack.appendChild(card);
    });

    parts.push(stack);
    section.replaceChildren(...parts);
}

function renderSidebar(project) {
    // 0. Age Rating Card
    const ratingEl = document.getElementById("sidebar-rating");
    if (ratingEl) {
        if (!project.ageRating) {
            ratingEl.classList.add("hidden");
        } else {
            const ar = project.ageRating;
            const badge = el("div", {
                className: "w-12 h-12 rounded bg-white text-slate-950 border border-white/30 overflow-hidden flex flex-col shrink-0 shadow-sm select-none",
                attrs: { "aria-hidden": "true" }
            },
                el("span", {
                    className: "bg-slate-950 text-white text-[9px] font-bold tracking-wider uppercase text-center py-0.5 leading-none",
                    text: ar.badgeLabel || "Rated"
                }),
                el("span", {
                    className: "flex-1 flex items-center justify-center text-base font-extrabold leading-none",
                    text: ar.rating
                })
            );

            const info = el("div", { className: "min-w-0" },
                el("h3", { className: "text-base font-display font-semibold text-white leading-snug", text: ar.title || `Rated for ${ar.rating}` }),
                ar.descriptor ? el("p", { className: "text-xs text-slate-300 mt-1", text: ar.descriptor }) : null,
                ar.secondary ? el("p", { className: "text-xs text-slate-400 mt-2 leading-relaxed", text: ar.secondary }) : null
            );

            if (ar.learnMore) {
                info.appendChild(el("details", { className: "mt-2.5" },
                    el("summary", {
                        className: "text-xs font-medium text-brand-primary hover:underline cursor-pointer list-none [&::-webkit-details-marker]:hidden w-fit",
                        text: "Learn more"
                    }),
                    el("p", { className: "mt-2 text-xs text-slate-400 leading-relaxed", text: ar.learnMore })
                ));
            }

            ratingEl.replaceChildren(el("div", { className: "flex items-start gap-4" }, badge, info));
        }
    }

    // 1. Project Details Card
    const detailsEl = document.getElementById("sidebar-details");
    if (detailsEl) {
        const rows = Array.isArray(project.details) ? project.details : [];
        if (!rows.length) {
            detailsEl.classList.add("hidden");
        } else {
            const dl = el("dl", { className: "space-y-3 text-sm" });
            rows.forEach((r, i) => {
                const isLast = i === rows.length - 1;
                const dd = r.href
                    ? el("dd", {}, el("a", {
                        className: "text-brand-primary hover:underline font-medium",
                        attrs: { href: resolveUrl(r.href), target: "_blank", rel: "noopener noreferrer" }
                    }, r.value, " ", el("i", { className: "fas fa-arrow-up-right-from-square text-xs ml-1" })))
                    : el("dd", { className: "font-medium text-white", text: r.value });

                dl.appendChild(el("div", { className: `flex justify-between py-2 ${isLast ? "" : "border-b border-white/5"}` },
                    el("dt", { className: "text-slate-400", text: r.label }),
                    dd
                ));
            });

            detailsEl.replaceChildren(
                el("h3", { className: "text-lg font-display font-bold text-white mb-4", text: "Project Details" }),
                dl
            );
        }
    }

    // 2. More by Me
    const moreHeading = document.getElementById("more-projects-heading");
    if (moreHeading) moreHeading.textContent = SITE_CONFIG.moreHeading;

    const moreContainer = document.getElementById("more-projects-list");
    if (moreContainer) {
        const limit = Number(moreContainer.dataset.limit) || 4;

        const pool = PROJECTS.filter((p) => p.id !== project.id);
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        const others = pool.slice(0, limit);
        //const others = PROJECTS.filter((p) => p.id !== project.id).slice(0, limit);

        moreContainer.replaceChildren(...others.map((p) => {
            const visual = p.thumbnail
                ? el("img", {
                    className: "w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0 bg-slate-800",
                    attrs: { src: resolveUrl(p.thumbnail), alt: p.title, loading: "lazy" }
                })
                : el("div", {
                    className: `w-14 h-14 rounded-xl border flex items-center justify-center text-xl shrink-0 ${p.iconBoxClass || "bg-slate-800 border-white/10 text-brand-primary"}`
                }, el("i", { className: p.icon || "fas fa-gamepad" }));

            return el("a", {
                className: "flex items-center gap-4 p-2 -mx-2 rounded-xl hover:bg-white/5 transition-colors group",
                attrs: { href: resolveUrl(p.page) }
            },
                visual,
                el("div", { className: "min-w-0" },
                    el("h4", { className: "font-semibold text-white text-sm group-hover:text-brand-primary transition-colors truncate", text: p.title }),
                    el("p", { className: "text-xs text-slate-400 truncate", text: p.subtitle || "" }),
                    el("span", { className: `text-[11px] font-medium ${p.tagClass || "text-brand-secondary"}`, text: p.sidebarTag || "" })
                )
            );
        }));
    }

    // 3. Developer Contact
    const contactEl = document.getElementById("sidebar-contact");
    if (contactEl) {
        const contacts = Array.isArray(project.contacts) ? project.contacts : SITE_CONFIG.contacts;
        const list = el("div", { className: "space-y-3 text-sm" });
        contacts.forEach((c) => {
            const isWeb = /^https?:/i.test(c.href || "");
            list.appendChild(el("a", {
                className: "flex items-center gap-3 text-slate-300 hover:text-brand-primary transition-colors",
                attrs: {
                    href: c.href,
                    target: isWeb ? "_blank" : undefined,
                    rel: isWeb ? "noopener noreferrer" : undefined
                }
            },
                el("i", { className: `${c.icon} w-5 text-center` }),
                el("span", { text: c.label })
            ));
        });

        contactEl.replaceChildren(
            el("h3", { className: "text-lg font-display font-bold text-white mb-4", text: "Developer Contact" }),
            list
        );
    }
}

function setShareLabel(label) {
    const textEl = document.getElementById("share-text");
    if (!textEl) return;
    textEl.textContent = label;
    setTimeout(() => { textEl.textContent = "Share"; }, 2000);
}

function copyProjectLink() {
    const url = window.location.href;
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url)
            .then(() => setShareLabel("Copied!"))
            .catch(() => fallbackCopy(url));
    } else {
        fallbackCopy(url);
    }
}

function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
        setShareLabel(document.execCommand("copy") ? "Copied!" : "Copy failed");
    } catch {
        setShareLabel("Copy failed");
    } finally {
        document.body.removeChild(temp);
    }
}

function bindInteractiveMedia() {
    // Click-to-load YouTube facades
    document.querySelectorAll(".yt-facade").forEach((facade) => {
        const loadVideo = () => {
            if (facade.querySelector("iframe")) return;
            const videoId = facade.dataset.youtubeId;
            if (!videoId) return;

            const iframe = document.createElement("iframe");
            iframe.className = "w-full h-full";
            iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
            iframe.title = facade.dataset.youtubeTitle || "Project Video";
            iframe.frameBorder = "0";
            iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
            iframe.allowFullscreen = true;
            iframe.referrerPolicy = "strict-origin-when-cross-origin";

            facade.replaceChildren(iframe);
            facade.classList.remove("cursor-pointer");
            facade.removeAttribute("role");
            facade.removeAttribute("tabindex");
        };

        facade.addEventListener("click", loadVideo);
        facade.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                loadVideo();
            }
        });
    });

    // Dynamic Lightbox across carousel screenshots + optional inline section images
    const images = Array.from(document.querySelectorAll(".lightbox-trigger"));
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxCounter = document.getElementById("lightbox-counter");
    if (!lightbox || !lightboxImg) return;

    let currentIdx = 0;

    const updateLightbox = () => {
        const img = images[currentIdx];
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption) lightboxCaption.textContent = img.dataset.caption || img.alt || "";
        if (lightboxCounter) lightboxCounter.textContent = `${currentIdx + 1} / ${images.length}`;
    };

    const openLightbox = (index) => {
        if (!images.length) return;
        currentIdx = index;
        updateLightbox();
        lightbox.classList.remove("hidden");
        lightbox.classList.add("flex");
        document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
        lightbox.classList.add("hidden");
        lightbox.classList.remove("flex");
        document.body.style.overflow = "";
    };

    const stepLightbox = (step, e) => {
        e?.stopPropagation();
        if (!images.length) return;
        currentIdx = (currentIdx + step + images.length) % images.length;
        updateLightbox();
    };

    images.forEach((img, index) => {
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.addEventListener("click", () => openLightbox(index));
        img.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(index);
            }
        });
    });

    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", (e) => stepLightbox(-1, e));
    document.getElementById("lightbox-next")?.addEventListener("click", (e) => stepLightbox(1, e));

    document.addEventListener("keydown", (e) => {
        if (lightbox.classList.contains("hidden")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") stepLightbox(1, e);
        if (e.key === "ArrowLeft") stepLightbox(-1, e);
    });
}

function initPage() {
    // Shared logo & nav link
    const logoImg = document.getElementById("nav-logo-img");
    if (logoImg) logoImg.src = resolveUrl(SITE_CONFIG.logo);

    const project = PROJECTS.find((p) => p.id === PROJECT_ID);
    if (!project) {
        const heroEl = document.getElementById("project-hero");
        if (heroEl) {
            heroEl.replaceChildren(
                el("div", { className: "max-w-3xl mx-auto px-6 py-16 text-center" },
                    el("h1", { className: "text-3xl font-display font-bold text-white mb-3", text: "Project not found" }),
                    el("p", { className: "text-slate-400 text-sm", text: `No entry with id "${PROJECT_ID}" exists in js/projects.js.` })
                )
            );
        }
        return;
    }

    document.title = project.title;
    renderHero(project);
    renderMedia(project);
    renderAbout(project);
    renderUnderTheHood(project);
    renderCaseStudies(project);
    renderChangelog(project);
    renderSidebar(project);

    const reviewsSection = document.getElementById("reviews");
    if (reviewsSection && project.showReviews === false) {
        reviewsSection.classList.add("hidden");
    }

    bindInteractiveMedia();
}

initPage();