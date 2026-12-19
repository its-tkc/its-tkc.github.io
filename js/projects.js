export const SITE_CONFIG = {
    developer: "Tushar · Tsura Games",
    developerUrl: "index.html",
    roleSummary: "Solo Developer · Unity & C#",
    allProjectsUrl: "index.html#games",
    logo: "assets/images/gstore-logo.svg",
    moreHeading: "More by Me😼",
    footerCopy: "© 2026 Tushar",
    homeLabel: "Back to Home🏠",
    contacts: [
        { icon: "fas fa-globe text-brand-primary", label: "Website", href: "https://its-tkc.github.io/" },
        { icon: "fas fa-envelope text-brand-primary", label: "tusharchand2806@gmail.com", href: "mailto:tusharchand2806@gmail.com" },
        { icon: "fab fa-linkedin text-blue-400", label: "linkedin.com/in/its-tkc", href: "https://www.linkedin.com/in/its-tkc/" },
        { icon: "fab fa-github text-slate-200", label: "github.com/its-tkc", href: "https://github.com/its-tkc" }
    ]
};

export const PROJECTS = 
[
    //Cat Defenders
    {
        // --- Core identity (used by More by Me & routing) ---
        id: "cat-defenders",
        title: "Cat Defenders",
        subtitle: "2D Tower Defense · 50 Levels",
        sidebarTag: "WebGL · Android",
        tagClass: "text-brand-secondary",
        thumbnail: "assets/images/thumbnails/catdefenders-thumbnail.png",
        page: "projects/cat-defenders.html",

        // --- Hero visuals & copy ---
        banner: "assets/images/banners/cat-defenders-banner.png",
        iconImage: "assets/images/icons/cat-defenders-icon.png",
        // developer: "Override per project if team/client (optional)",
        // roleSummary: "Senior Project Associate · IIT Kanpur",
        monetization: "Contains no ads · In-game purchases",
        compatibility: "Available for Desktop Browsers (WebGL) and Android devices (API 24+).",
        showReviews: true,
        showShare: true,

        // --- Hero stats strip (rating pill is added automatically when showReviews !== false) ---
        stats: [
            { icon: "fab fa-unity text-brand-primary", value: "Unity 6.3", label: "Engine" },
            { value: "141 MB", label: "Build Size (APK)" },
            { value: "WebGL · APK", label: "Platforms", isPill: true }
        ],

        // --- Action buttons (add, remove, or reorder freely) ---
        // Presets: "play" | "apk" | "primary" | "secondary" | "github"
        buttons: [
            {
                preset: "play",
                label: "Play in Browser",
                href: "https://its-tkc.github.io/CatDefenders/",
                icon: "fas fa-gamepad"
            },
            {
                preset: "apk",
                label: "Download APK",
                href: "https://github.com/its-tkc/MergeCatsDefenderAndroid/releases/download/1.4.3/Cats.Defender.v1.4.3.apk",
                download: true
            },
            {
                preset: "github",
                href: "https://github.com/its-tkc",
                ariaLabel: "Cat Defenders GitHub"
            }
        ],

        // --- Media carousel (mix videos & images in any order, any count) ---
        media: [
            {
                type: "video",
                youtubeId: "bd-6yaeOgww",
                title: "Gameplay Trailer"
                // Optional local cover override if YouTube thumbnail misbehaves:
                // thumbnail: "assets/images/thumbnails/catdefenders-thumbnail.png"
            },
            { type: "image", src: "assets/images/thumbnails/cat-defenders-s1.png", alt: "screenshot-1" },
            { type: "image", src: "assets/images/thumbnails/cat-defenders-s2.png", alt: "screenshot-2" },
            { type: "image", src: "assets/images/thumbnails/cat-defenders-s3.png", alt: "screenshot-3" },
            { type: "image", src: "assets/images/thumbnails/cat-defenders-s4.png", alt: "screenshot-4" },
            { type: "image", src: "assets/images/thumbnails/cat-defenders-s5.png", alt: "screenshot-5" }
        ],

        // --- About section ---
        about: {
            updated: "Updated Aug 2026",

            paragraphs: [
                "Cat Defenders is a cartoon-style base defense game where you command an army of cats to protect your base from waves of invading zombie dogs. Recruit defenders, position them strategically, manage their stamina, deploy powerful traps and explosives, and survive increasingly challenging enemy waves and boss encounters.",
                
                "Built as a solo Unity development project, the game features 50 levels, 15 individually upgradeable cats, multiple enemy types, boss battles, consumable abilities, and a complete progression system. The project focuses on combining reusable gameplay systems, data-driven configuration, and a polished mobile-game experience."
            ],

            highlights: [
                {
                    label: "Core Gameplay:",
                    text: "Recruit and position cats across defensive lanes, manage stamina, repair your wall, and deploy six consumable abilities to stop incoming enemy waves."
                },
                {
                    label: "Content & Progression:",
                    text: "50 levels, 15 unique cats with five upgrade levels each, 8 regular enemy types, 7 bosses, and five distinct battle environments."
                },
                {
                    label: "Combat Systems:",
                    text: "Four-lane defense, coroutine-based enemy waves, cat stamina management, boss encounters, wall health and repair, and six tactical powerups."
                },
                {
                    label: "Economy & Persistence:",
                    text: "In-game currency, cat upgrades, unlockable characters, consumable inventory, rewards, and JSON-based persistent save/load system."
                },
                {
                    label: "Audio & Visual Effects:",
                    text: "Area-specific background music, dedicated boss music, attack muzzle flashes, damage feedback, enemy death effects, and ability-specific VFX."
                },
                {
                    label: "Cross-Platform:",
                    text: "Developed with Unity 6 and C#, tested on Android devices, and additionally deployed as a playable WebGL build."
                }
            ],

            tags: 
            [
                "Unity 6",
                "C#",
                "URP",
                "ScriptableObjects",
                "Singleton Pattern",
                "JSON Serialization",
                "Coroutine Systems",
                "Android",
                "WebGL"
            ]
        },


        // --- Under the hood section (omit to hide) ---
        underTheHood: 
        {
            subtitle: "Key architectural decisions, gameplay systems, technologies, and deployment details behind Cat Defenders.",

            items: [
                {
                    icon: "fas fa-cubes",
                    color: "primary",
                    title: "Architecture & Data Management",
                    text: "Data-driven architecture using ScriptableObjects for cat, enemy, ability, and level definitions. Singleton pattern for centralized game management, with separate runtime gameplay state and persistent player progression managed through custom JSON serialization."
                },
                {
                    icon: "fas fa-gauge-high",
                    color: "secondary",
                    title: "Gameplay Systems & Optimization",
                    text: "Coroutine-driven enemy wave spawning, custom pause/resume management, four-lane combat, runtime cat and enemy management, stamina-based combat, and optimized sprite rendering using URP and the SRP Batcher. Brotli compression configured for WebGL deployment."
                },
                {
                    icon: "fas fa-plug",
                    color: "emerald",
                    title: "SDKs & Packages",
                    text: "Unity Input System, DOTween, TextMeshPro, Universal Render Pipeline (URP), Unity JsonUtility, and Unity WebGL platform support."
                }
            ]
        },


        // --- Case Study & Technical Challenges (omit or [] to hide) ---
        caseStudies: 
        [
            {
                title: "1. Building a Data-Driven Level & Wave System",
                badge: "Architecture",
                accent: "primary",
                challenge: "Managing 50 levels with different environments, enemy combinations, wave counts, rewards, boss encounters, and available cats could become difficult to maintain if level logic and configuration were hardcoded.",
                solution: "Designed a ScriptableObject-based LevelDefinition system to configure level properties, enemy types, wave counts, rewards, area selection, boss encounters, and available cats directly in the Unity Inspector. A shared wave-spawning system reads these definitions at runtime.",
                result: "Separated level configuration from gameplay logic, making level content easier to create, inspect, modify, and maintain without rewriting the core spawning system."
            },
            {
                title: "2. Managing Gameplay State",
                badge: "Gameplay Systems",
                accent: "secondary",
                challenge: "The game needed a pause system that could stop enemy movement and animations while retaining control over gameplay state. Newly spawned enemies also needed to respect the current pause state.",
                solution: "Implemented a custom pause/resume flow that explicitly controls enemy movement and Animator states. The enemy spawning coroutine checks the global pause state and applies the paused state to newly instantiated enemies.",
                result: "Created a centralized pause/resume mechanism that keeps existing and newly spawned enemies consistent with the current gameplay state."
            },
            {
                title: "3. Designing a Modular Cat & Enemy Progression System",
                badge: "System Design",
                accent: "primary",
                challenge: "Each cat has multiple upgrade levels with different combat statistics, while enemies have their own health, damage, movement speed, attack speed, and visual effects. Managing these values independently across multiple characters could lead to tightly coupled gameplay code.",
                solution: "Used ScriptableObject definitions for cats and enemies, keeping their configuration separate from runtime behavior. Cat level data stores upgrade-specific statistics and projectile references, while enemy definitions hold their combat attributes and prefab references.",
                result: "Established reusable, data-driven character and enemy definitions that make balancing, upgrading, and adding new content easier to manage."
            },
            {
                title: "4. Implementing Persistent Progression Across Platforms",
                badge: "Save System",
                accent: "secondary",
                challenge: "Player progression includes currencies, unlocked cats, upgrade levels, power-up inventory, completed levels, and star ratings. This data needed to persist between sessions on both Android and WebGL.",
                solution: "Created a centralized SaveManager with serializable SaveData structures and Unity JsonUtility. Used persistent JSON file storage for supported platforms and PlayerPrefs for WebGL, with platform-specific compilation directives.",
                result: "Implemented a platform-aware persistence system that retains player progression and supports the different storage constraints of Android and WebGL builds."
            }
        ],


        // --- Changelog (omit or [] to hide; supports multiple versions) ---
        changelog: 
        [
            {
                version: "Version 1.4.3",
                date: "Aug 2026",
                notes: [
                    "Completed the core 50-level campaign with multiple environments and boss encounters.",
                    "Added 15 upgradeable cats, 8 regular enemy types, and 7 bosses.",
                    "Implemented cat recruitment, upgrades, stamina management, and wall repair systems.",
                    "Added six tactical power-ups with a gem-based purchase and selection system.",
                    "Implemented player progression, level rewards, and persistent save data.",
                    "Added environment-specific background music, boss music, combat sound effects, and gameplay VFX.",
                    "Configured and tested Brotli compression for the WebGL build to reduce download size.",
                    "Prepared Android and WebGL builds."
                ]
            }
        ],

        // --- Sidebar: Age Rating Card (omit to hide) ---
        ageRating: {
            badgeLabel: "Rated",
            rating: "7+",
            title: "Rated for 7+",
            descriptor: "Cartoon Violence",
            secondary: "Contains Ads, In-Game Purchases",
            learnMore: "Features stylized cartoon combat between cats and zombie dogs, with non-graphic damage effects. Players can purchase virtual gems and watch rewarded advertisements. No online multiplayer, user-generated content, or random-item purchases."
        },

        // --- Sidebar: Project Details (omit or [] to hide) ---
        details: [
            { label: "Role", value: "Solo Developer" },
            { label: "Version", value: "1.4.3" },
            { label: "Engine", value: "Unity 6 (C#)" },
            { label: "Release", value: "24 Aug 2026" },
            { label: "Repository", value: "GitHub", href: "https://github.com/its-tkc" }
        ]
    },
    //Chor-Sipahi
    {
        id: "chor-sipahi",
        title: "Chor Sipahi",
        subtitle: "Digital Chit Deduction Game",
        sidebarTag: "WebGL",
        tagClass: "text-brand-secondary",
        thumbnail: "assets/images/thumbnails/chorsipahi-thumbnail.png",
        page: "projects/chor-sipahi.html",
        
        // --- Hero visuals & copy ---
        banner: "assets/images/banners/chorsipahi-banner.png",
        iconImage: "assets/images/icons/chorsipahi-icon.png",
        // developer: "Override per project if team/client (optional)",
        // roleSummary: "Senior Project Associate · IIT Kanpur",
        monetization: "Contains no ads · No in-app purchases",
        compatibility: "Available for Desktop and Mobile Browsers (WebGL)",
        showReviews: true,
        showShare: true,

        // --- Hero stats strip (rating pill is added automatically when showReviews !== false) ---
        stats: [
            { icon: "fab fa-unity text-brand-primary", value: "Unity 6.3", label: "Engine" },
            { value: "45.3 MB", label: "Build Size (WebGL)" },
            { value: "WebGL", label: "Platforms", isPill: true }
        ],

        // --- Action buttons (add, remove, or reorder freely) ---
        // Presets: "play" | "apk" | "primary" | "secondary" | "github"
        buttons: [
            {
                preset: "play",
                label: "Play in Browser",
                href: "https://its-tkc.github.io/Chor-Sipahi/",
                icon: "fas fa-gamepad"
            },
            {
                preset: "github",
                href: "https://github.com/its-tkc",
                ariaLabel: "Chor Sipahi GitHub"
            }
        ],

        // --- Media carousel (mix videos & images in any order, any count) ---
        media: [
            {
                type: "video",
                youtubeId: "HmHMBF9979Q",
                title: "Gameplay Trailer"
                // Optional local cover override if YouTube thumbnail misbehaves:
                // thumbnail: "assets/images/thumbnails/catdefenders-thumbnail.png"
            },
            { type: "image", src: "assets/images/thumbnails/chor-sipahi-s1.png", alt: "screenshot-1" },
            { type: "image", src: "assets/images/thumbnails/chor-sipahi-s2.png", alt: "screenshot-2" },
            { type: "image", src: "assets/images/thumbnails/chor-sipahi-s3.png", alt: "screenshot-3" },
            { type: "image", src: "assets/images/thumbnails/chor-sipahi-s4.png", alt: "screenshot-4" },
            { type: "image", src: "assets/images/thumbnails/chor-sipahi-s5.png", alt: "screenshot-5" },
            { type: "image", src: "assets/images/thumbnails/chor-sipahi-s6.png", alt: "screenshot-6" },
            { type: "image", src: "assets/images/thumbnails/chor-sipahi-s7.png", alt: "screenshot-7" },
            { type: "image", src: "assets/images/thumbnails/chor-sipahi-s8.png", alt: "screenshot-8" }
        ],

        
        // --- About section ---
        about: {
            updated: "Updated Dec 2026",

            paragraphs: [
                "Chor Sipahi is a casual social deduction game inspired by the traditional Indian childhood game played using four paper chits, each representing a different role: Raja, Mantri, Chor, and Sipahi. The digital adaptation recreates the familiar experience of randomly picking chits, discovering assigned roles, identifying the thief, and competing for the highest score across multiple rounds.",

                "Developed independently using Unity 6.3 and C#, the game features a human player competing against three custom-coded AI opponents, character avatar selection, randomized role assignment, role-based interactions, and a multi-round scoring system. The opponents use custom rule-based decision-making implemented through traditional C# conditional logic rather than machine learning or external AI frameworks. The project also features AI-generated artwork created using ChatGPT, a colorful cartoon-style visual identity, voice-over announcements, interactive UI, and a final leaderboard. The completed game is deployed as a WebGL build for browser-based gameplay."
            ],

            highlights: [
                {
                    label: "Classic Indian Gameplay:",
                    text: "Digital adaptation of the traditional Chor Sipahi game featuring four iconic roles: Raja, Mantri, Chor, and Sipahi."
                },
                {
                    label: "Custom Rule-Based AI:",
                    text: "Three custom-coded AI opponents using C# conditional logic and predefined decision-making rules to simulate player interactions and role-dependent gameplay."
                },
                {
                    label: "Role Assignment & Deduction:",
                    text: "Randomized chit selection, role reveals, Raja-Mantri interactions, and Chor identification through role-based deduction."
                },
                {
                    label: "Character Selection:",
                    text: "Multiple selectable character avatars with colorful cartoon-style character illustrations."
                },
                {
                    label: "Rounds & Scoring:",
                    text: "Multi-round gameplay with role-based outcomes, caught-or-escaped scenarios, score tracking, and a final leaderboard ranking all participants."
                },
                {
                    label: "Audio & Game Interface:",
                    text: "Voice-over role announcements, celebratory effects, pause menu, music and sound controls, and custom-designed game interfaces."
                },
                {
                    label: "AI-Assisted Artwork:",
                    text: "Character illustrations, promotional artwork, and visual assets generated using ChatGPT to establish a consistent cartoon-style art direction."
                },
                {
                    label: "Browser Deployment:",
                    text: "Developed using Unity 6.3 and C#, with a WebGL build allowing players to experience the game directly through a web browser."
                }
            ],

            tags: [
                "Unity 6.3",
                "C#",
                "2D Game Development",
                "Social Deduction",
                "Casual Party Game",
                "Custom Game AI",
                "Rule-Based AI",
                "Conditional Logic",
                "Randomized Gameplay",
                "Score System",
                "AI-Generated Art",
                "WebGL"
            ]
        },


        // --- Under the hood section (omit to hide) ---
        underTheHood: {
            subtitle: "Traditional game mechanics, custom rule-based AI, randomized role assignment, round management, scoring, and AI-assisted visual production.",

            items: [
                {
                    icon: "fas fa-users",
                    color: "primary",
                    title: "Role Assignment & Game Logic",
                    text: "Recreated the traditional four-role chit system using Raja, Mantri, Chor, and Sipahi. Implemented randomized chit selection, role assignment, role reveals, and role-dependent interactions while preserving the central guessing mechanic of the original childhood game."
                },
                {
                    icon: "fas fa-brain",
                    color: "secondary",
                    title: "Custom Rule-Based Opponent AI",
                    text: "Implemented three AI-controlled opponents using traditional C# conditional logic and predefined decision-making rules. Their behaviour is determined by game-state conditions, assigned roles, and available gameplay interactions without relying on machine learning or external AI frameworks."
                },
                {
                    icon: "fas fa-trophy",
                    color: "emerald",
                    title: "Round Management & Scoring",
                    text: "Designed a multi-round gameplay flow with role reveals, Chor identification, caught-or-escaped outcomes, score tracking, and a final leaderboard that ranks all four participants."
                },
                {
                    icon: "fas fa-palette",
                    color: "primary",
                    title: "AI-Assisted Art & Visual Design",
                    text: "Generated character illustrations, promotional artwork, and visual assets using ChatGPT. Established a vibrant cartoon-style art direction with expressive characters, colorful environments, and playful UI elements. Integrated the generated assets into the Unity project."
                },
                {
                    icon: "fas fa-volume-high",
                    color: "secondary",
                    title: "Audio & User Interface",
                    text: "Created interactive interfaces for character selection, role announcements, gameplay, pause settings, results, and scoreboards. Integrated voice-over announcements, background music, sound effects, and visual feedback."
                },
                {
                    icon: "fas fa-globe",
                    color: "emerald",
                    title: "Build & Deployment",
                    text: "Developed using Unity 6.3 and deployed as a WebGL build, making the game accessible directly through supported web browsers without requiring a standalone installation."
                }
            ]
        },


        // --- Case Study & Technical Challenges (omit or [] to hide) ---
        caseStudies: [
            {
                title: "1. Digitizing the Traditional Chit-Based Game",
                badge: "Game Design & Logic",
                accent: "primary",
                challenge: "The original game relies on physical paper chits to randomly distribute four different roles among participants. Translating this familiar experience into a digital game required recreating the role assignment, selection, and interaction flow while preserving the original gameplay rules.",
                solution: "Designed a digital role assignment system around the four traditional roles: Raja, Mantri, Chor, and Sipahi. Implemented randomized chit selection, role reveals, and role-dependent interactions to recreate the familiar gameplay experience.",
                result: "Translated a traditional offline childhood game into an interactive digital experience while retaining its central role-assignment and guessing mechanics."
            },
            {
                title: "2. Developing Custom Rule-Based AI Opponents",
                badge: "Game AI & Decision Logic",
                accent: "secondary",
                challenge: "The original game is designed for multiple human participants, but the digital version needed to provide a complete four-player experience with only one human player. The opponents needed to participate in the game and respond appropriately to different roles and gameplay situations.",
                solution: "Developed three custom AI opponents using C# conditional logic and predefined decision-making rules. Their behaviour is controlled through game-state conditions and role-dependent logic, allowing them to participate in chit selection and other gameplay interactions without requiring external AI frameworks or machine learning models.",
                result: "Created three autonomous rule-based opponents capable of participating in the game's core mechanics, enabling a complete four-player experience with a single human player."
            },
            {
                title: "3. Implementing Role-Based Gameplay & Round Progression",
                badge: "Gameplay Systems",
                accent: "primary",
                challenge: "Each role has a different responsibility, and the outcome of a round depends on the relationship between the Raja, Mantri, Chor, and Sipahi. The game also needed to handle repeated rounds and maintain participant scores.",
                solution: "Designed role-specific gameplay interactions, including Raja and Mantri announcements, Chor identification, caught-or-escaped result handling, and round-based score tracking. Added dedicated result interfaces and a final leaderboard.",
                result: "Established a structured multi-round gameplay flow that preserves the original role-based deduction mechanic and provides an overall competitive scoring experience."
            },
            {
                title: "4. Establishing a Consistent AI-Assisted Art Direction",
                badge: "Art & Visual Design",
                accent: "secondary",
                challenge: "The game needed a cohesive visual identity across character avatars, promotional artwork, gameplay backgrounds, role illustrations, and multiple interface screens.",
                solution: "Used ChatGPT for AI-assisted artwork generation, creating character illustrations and visual assets that follow a consistent colorful cartoon-style direction. Integrated these assets into the character selection, gameplay, and result interfaces.",
                result: "Established a recognizable visual identity across the game while independently handling the art direction, asset selection, and Unity integration."
            }
        ],


        // --- Changelog (omit or [] to hide; supports multiple versions) ---
        changelog: [
            {
                version: "Initial Release",
                date: "Dec 2026",
                notes: [
                    "Developed a digital adaptation of the traditional Indian Chor Sipahi game.",
                    "Implemented four distinct roles: Raja, Mantri, Chor, and Sipahi.",
                    "Added character avatar selection.",
                    "Implemented randomized chit selection and role assignment.",
                    "Developed three custom rule-based AI opponents using C# conditional logic.",
                    "Implemented role announcements and role-dependent interactions.",
                    "Added Mantri's Chor identification mechanic.",
                    "Implemented caught-or-escaped round outcomes and result screens.",
                    "Added multi-round gameplay, score tracking, and final leaderboard.",
                    "Integrated voice-over announcements, background music, and sound effects.",
                    "Generated character artwork and promotional visuals using ChatGPT.",
                    "Implemented pause menu with music and sound controls.",
                    "Prepared and deployed the Unity 6.3 WebGL build."
                ]
            }
        ],


        // --- Sidebar: Age Rating Card (omit to hide) ---
        ageRating: {
            badgeLabel: "Rated",
            rating: "3+",
            title: "Suitable for 3+",
            descriptor: "Mild Cartoon Mischief",
            secondary: "Role-Based Deception; No Graphic Content",
            learnMore: "Inspired by a traditional Indian childhood game involving four fictional roles: Raja, Mantri, Chor, and Sipahi. Features playful character interactions, guessing mechanics, and cartoon-style caught-or-escaped outcomes. Contains no graphic violence, gambling, or mature themes."
        },


        // --- Sidebar: Project Details (omit or [] to hide) ---
        details: [
            { label: "Role", value: "Solo Developer" },
            { label: "Engine", value: "Unity 6.3 (C#)" },
            { label: "Genre", value: "Social Deduction / Party Game" },
            { label: "Players", value: "1 Human + 3 AI Bots" },
            { label: "Game Mode", value: "Single Player vs AI" },
            { label: "AI Implementation", value: "Custom Rule-Based AI" },
            { label: "Art Production", value: "ChatGPT (AI-Assisted)" },
            { label: "Development", value: "2026" },
            { label: "Build Platform", value: "WebGL" },
            { label: "Repository", value: "GitHub", href: "https://github.com/its-tkc" }
        ]

    },
    //Tank 50
    {
        id: "tank-50",
        title: "Tank 50",
        subtitle: "Top-Down Arcade Tank Battle",
        sidebarTag: "WebGL",
        tagClass: "text-brand-secondary",
        thumbnail: "assets/images/thumbnails/tank50-thumbnail.png",
        page: "projects/tank-50.html",
       
        // --- Hero visuals & copy ---
        banner: "assets/images/banners/tank50-banner.png",
        iconImage: "assets/images/icons/tank50-icon.png",
        // developer: "Override per project if team/client (optional)",
        // roleSummary: "Senior Project Associate · IIT Kanpur",
        monetization: "Contains no ads · No In-app purchases",
        compatibility: "Available for Desktop and Mobile Browsers (WebGL)",
        showReviews: true,
        showShare: true,

        // --- Hero stats strip (rating pill is added automatically when showReviews !== false) ---
        stats: [
            { icon: "fab fa-unity text-brand-primary", value: "Unity 6.3", label: "Engine" },
            { value: "20.1 MB", label: "Build Size (WebGL)" },
            { value: "WebGL", label: "Platforms", isPill: true }
        ],

        // --- Action buttons (add, remove, or reorder freely) ---
        // Presets: "play" | "apk" | "primary" | "secondary" | "github"
        buttons: [
            {
                preset: "play",
                label: "Play in Browser",
                href: "https://its-tkc.github.io/Tank50/",
                icon: "fas fa-gamepad"
            },
            {
                preset: "github",
                href: "https://github.com/its-tkc",
                ariaLabel: "Tank 50 GitHub"
            }
        ],

        // --- Media carousel (mix videos & images in any order, any count) ---
        media: [
            {
                type: "video",
                youtubeId: "zEydJUslBIU",
                title: "Gameplay Trailer"
                // Optional local cover override if YouTube thumbnail misbehaves:
                // thumbnail: "assets/images/thumbnails/catdefenders-thumbnail.png"
            },
            { type: "image", src: "assets/images/thumbnails/tank-50-s1.png", alt: "screenshot-1" },
            { type: "image", src: "assets/images/thumbnails/tank-50-s2.png", alt: "screenshot-2" },
            { type: "image", src: "assets/images/thumbnails/tank-50-s3.png", alt: "screenshot-3" },
            { type: "image", src: "assets/images/thumbnails/tank-50-s4.png", alt: "screenshot-4" }
        ],

        
        // --- About section ---
        about: 
        {
            updated: "Updated Dec 2026",

            paragraphs: [
                "Tank 50 is a 2D top-down tank shooter inspired by CS50, Harvard University's Introduction to Computer Science course. Named as a tribute to the course, the game was originally developed as my CS50x final project in October 2024. Players control combat tanks, navigate enclosed battle arenas, engage AI-controlled enemy tanks, and use projectile-based weapons to survive combat.",

                "The game features a tank selection and purchasing system with individual tank statistics, NavMesh-based enemy navigation, dual-joystick controls, and an arena-based combat experience. All game graphics, including tanks, environments, UI elements, icons, and visual assets, were independently designed and created in Adobe Illustrator. Developed using Unity 6.3 and deployed as a WebGL build, the game can be played directly through a web browser without requiring a separate installation."
            ],

            highlights: [
                {
                    label: "Core Gameplay:",
                    text: "2D top-down tank combat featuring player-controlled movement, directional shooting, projectile-based combat, AI-controlled enemies, and arena-based battles."
                },
                {
                    label: "Enemy AI:",
                    text: "NavMesh-based enemy navigation enabling AI-controlled tanks to navigate the battlefield and pursue the player."
                },
                {
                    label: "Tank Selection & Progression:",
                    text: "Tank selection and purchasing system featuring individual tank statistics, in-game currency, and a tank unlock system."
                },
                {
                    label: "Twin-Stick Controls and WASD Support:",
                    text: "Separate virtual joysticks for independent tank movement and directional firing, allowing simultaneous movement and shooting. WASD enabled controls for movement in desktop browsers."
                },
                {
                    label: "Custom Artwork:",
                    text: "Original game graphics independently designed and created in Adobe Illustrator, including tank sprites, environments, UI elements, icons, and other visual assets."
                },
                {
                    label: "Cross-Platform Accessibility:",
                    text: "Developed using Unity 6.3 and deployed as a WebGL build for browser-based gameplay."
                },
                {
                    label: "Project Background:",
                    text: "Originally developed in October 2024 as the final project for CS50's Introduction to Computer Science course. The name Tank 50 is inspired by CS50."
                }
            ],

            tags: [
                "Unity 6.3",
                "C#",
                "2D Game Development",
                "Top-Down Shooter",
                "NavMesh",
                "Enemy AI",
                "Twin-Stick Controls",
                "Adobe Illustrator",
                "WebGL",
                "CS50x"
            ]
        },


        // --- Under the hood section ---
        underTheHood: {
            subtitle: "Enemy navigation, twin-stick controls, custom artwork production, tank progression, and browser-based deployment.",

            items: [
                {
                    icon: "fas fa-brain",
                    color: "primary",
                    title: "Enemy AI & Navigation",
                    text: "Implemented NavMesh-based navigation for AI-controlled enemy tanks, allowing them to navigate the battlefield and pursue the player using calculated navigation paths rather than relying entirely on manually scripted movement directions."
                },
                {
                    icon: "fas fa-gamepad",
                    color: "secondary",
                    title: "Twin-Stick Combat Controls",
                    text: "Designed a dual-joystick control scheme with independent movement and firing inputs. One virtual joystick controls tank movement, while the second determines the firing direction, enabling simultaneous movement and shooting."
                },
                {
                    icon: "fas fa-palette",
                    color: "emerald",
                    title: "Custom 2D Art & Visual Design",
                    text: "Created the game's visual assets independently using Adobe Illustrator. Tank graphics, battlefield environments, UI components, icons, and other graphical elements were custom-designed to maintain a consistent cartoon-style visual identity."
                },
                {
                    icon: "fas fa-coins",
                    color: "primary",
                    title: "Tank Selection & Economy",
                    text: "Developed a tank selection interface featuring individual tank previews, displayed statistics, in-game currency, and purchasing functionality. Players can browse available tanks, inspect their attributes, and purchase tanks using accumulated currency."
                },
                {
                    icon: "fas fa-globe",
                    color: "secondary",
                    title: "Build & Deployment",
                    text: "Developed using Unity 6.3 and deployed as a WebGL build, making the game accessible directly through supported web browsers without requiring a standalone installation."
                }
            ]
        },


        // --- Case Study & Technical Challenges ---
        caseStudies: [
            {
                title: "1. Implementing NavMesh-Based Enemy AI",
                badge: "Artificial Intelligence",
                accent: "primary",
                challenge: "Enemy tanks needed to navigate the arena intelligently and pursue the player without constantly getting stuck against obstacles or relying on manually scripted movement directions.",
                solution: "Integrated NavMesh-based navigation for enemy tanks, allowing the AI to use navigable areas of the battlefield to determine movement paths and pursue the player.",
                result: "Established a navigation-based enemy movement system that makes enemy behaviour more dynamic and reduces the need for manually defining movement paths."
            },
            {
                title: "2. Designing a Dual-Joystick Control System",
                badge: "Input & Gameplay",
                accent: "secondary",
                challenge: "A tank shooter requires players to move and aim independently. Combining movement and shooting into a single directional input would restrict combat flexibility.",
                solution: "Implemented a twin-stick control scheme using two independent virtual joysticks. The movement joystick controls the player's tank movement, while the firing joystick determines the shooting direction.",
                result: "Enabled simultaneous movement and directional shooting, creating a more flexible control experience suited to top-down tank combat."
            },
            {
                title: "3. Creating a Complete Custom 2D Art Pipeline",
                badge: "Art & Visual Design",
                accent: "primary",
                challenge: "The game needed a consistent visual identity across tanks, battlefield environments, UI components, icons, and gameplay elements without depending entirely on third-party asset packs.",
                solution: "Designed and created the game's graphical assets independently using Adobe Illustrator, maintaining a consistent cartoon-style visual direction across gameplay and interface elements.",
                result: "Established a cohesive visual identity with original artwork created specifically for the game, covering both gameplay graphics and user interface assets."
            },
            {
                title: "4. Building a Tank Selection & Purchasing System",
                badge: "Gameplay Systems",
                accent: "secondary",
                challenge: "The game needed a selection interface where players could browse different tanks, inspect their individual statistics, and make purchasing decisions using in-game currency.",
                solution: "Created a tank selection interface with individual tank previews, displayed statistics, currency tracking, and purchasing interactions.",
                result: "Added a tank selection and purchasing experience that introduces an additional progression and decision-making layer beyond the core combat gameplay."
            }
        ],


        // --- Changelog ---
        changelog: [
            {
                version: "Initial Release",
                date: "Oct 2024",
                notes: [
                    "Developed Tank 50 as the final project for CS50's Introduction to Computer Science course.",
                    "Created a 2D top-down tank shooter with player movement and projectile-based combat.",
                    "Implemented NavMesh-based enemy navigation and player pursuit.",
                    "Designed independent movement and firing joysticks for twin-stick controls.",
                    "Created tank selection, statistics, and purchasing interfaces.",
                    "Designed and produced original game graphics using Adobe Illustrator.",
                    "Implemented arena-based gameplay with enemy tanks, health, score, and currency displays."
                ]
            },
            {
                version: "WebGL Build",
                date: "Dec 2026",
                notes: [
                    "Updated the project using Unity 6.3.",
                    "Prepared and deployed a WebGL build for browser-based gameplay."
                ]
            }
        ],

        ageRating: 
        {
            badgeLabel: "Rated",
            rating: "7+",
            title: "Rated for 7+",
            descriptor: "Cartoon Violence",
            secondary: "No In-App Purchases",
            learnMore: "Features stylized tank combat involving cartoon tanks, projectile shooting, and colorful explosions. Contains mild, non-graphic combat with no realistic violence, blood, or graphic injury. Suitable for players aged 7 and above."
        },

        // --- Sidebar: Project Details ---
        details: [
            { label: "Role", value: "Solo Developer & Artist" },
            { label: "Engine", value: "Unity 6.3 (C#)" },
            { label: "Genre", value: "2D Top-Down Shooter" },
            { label: "Release", value: "Oct 2024" },
            { label: "AI Navigation", value: "NavMesh" },
            { label: "Art & Graphics", value: "Adobe Illustrator" },
            { label: "Repository", value: "GitHub", href: "https://github.com/its-tkc" }
        ]

    },
    //Slot Game
    {
        id: "slot-game",
        title: "Slot Game Demo",
        subtitle: "Classic Slot Machine Demo",
        sidebarTag: "WebGL",
        tagClass: "text-brand-secondary",
        thumbnail: "assets/images/thumbnails/slotgame-thumbnail.png",
        page: "projects/slot-game.html",
        
        // --- Hero visuals & copy ---
        banner: "assets/images/banners/slotgame-banner.png",
        iconImage: "assets/images/icons/slotgame-icon.png",
        // developer: "Override per project if team/client (optional)",
        // roleSummary: "Senior Project Associate · IIT Kanpur",
        monetization: "Contains no ads · No in-app purchases",
        compatibility: "Available for Desktop and Mobile Browsers (WebGL)",
        showReviews: true,
        showShare: true,

        // --- Hero stats strip (rating pill is added automatically when showReviews !== false) ---
        stats: [
            { icon: "fab fa-unity text-brand-primary", value: "Unity 6.3", label: "Engine" },
            { value: "38.1 MB", label: "Build Size (WebGL)" },
            { value: "WebGL", label: "Platforms", isPill: true }
        ],

        // --- Action buttons (add, remove, or reorder freely) ---
        // Presets: "play" | "apk" | "primary" | "secondary" | "github"
        buttons: [
            {
                preset: "play",
                label: "Play in Browser",
                href: "https://its-tkc.github.io/Slot-Game-WebGL-Build/",
                icon: "fas fa-gamepad"
            },
            {
                preset: "github",
                href: "https://github.com/its-tkc/Slot-Game",
                ariaLabel: "Slot Game GitHub"
            }
        ],

        // --- Media carousel (mix videos & images in any order, any count) ---
        media: [
            {
                type: "video",
                youtubeId: "2ex0nyQkrCE",
                title: "Gameplay Trailer"
                // Optional local cover override if YouTube thumbnail misbehaves:
                // thumbnail: "assets/images/thumbnails/catdefenders-thumbnail.png"
            },
            { type: "image", src: "assets/images/thumbnails/slot-game-s1.png", alt: "screenshot-1" },
            { type: "image", src: "assets/images/thumbnails/slot-game-s2.png", alt: "screenshot-2" },
            { type: "image", src: "assets/images/thumbnails/slot-game-s3.png", alt: "screenshot-3" },
            { type: "image", src: "assets/images/thumbnails/slot-game-s4.png", alt: "screenshot-4" }
        ],

        
        // --- About section ---
        about: {
            updated: "Updated Dec 2026",

            paragraphs: [
                "Slot Game is a classic casino-inspired slot machine experience developed as a recruitment assignment. The project recreates the familiar three-reel slot machine gameplay, where players place bets using virtual coins, spin the reels, and receive rewards based on the resulting symbol combinations.",

                "Built independently using Unity 6.3 and C#, the game features multiple betting denominations, virtual currency management, bet confirmation dialogs, win/loss detection, reward multipliers, and animated result feedback. The interface follows a vibrant casino-inspired visual direction, featuring a custom slot machine presentation, a hostess character, celebratory effects, and interactive UI elements. The completed project was deployed as a WebGL build for browser-based gameplay."
            ],

            highlights: [
                {
                    label: "Core Gameplay:",
                    text: "Classic three-reel slot machine experience featuring spinning reels, symbol combinations, betting, and reward evaluation."
                },
                {
                    label: "Betting System:",
                    text: "Three betting denominations (10, 50, and 100 virtual coins), bet confirmation dialogs, and configurable betting interactions."
                },
                {
                    label: "Currency & Rewards:",
                    text: "Virtual coin balance management, bet deductions, winning rewards, and multiplier-based payouts."
                },
                {
                    label: "Win/Loss System:",
                    text: "Evaluates slot outcomes and displays dedicated winning and losing result dialogs with appropriate feedback."
                },
                {
                    label: "Visual Feedback:",
                    text: "Casino-inspired interface with animated slot machine presentation, celebratory confetti effects, and a character hostess."
                },
                {
                    label: "Browser Deployment:",
                    text: "Developed using Unity 6.3 and C#, with a WebGL build for direct browser-based gameplay."
                },
                {
                    label: "Project Background:",
                    text: "Developed in December 2026 as a practical game development assignment provided during a recruitment process."
                }
            ],

            tags: [
                "Unity 6.3",
                "C#",
                "2D Game Development",
                "Slot Machine",
                "Casino Game",
                "Randomized Gameplay",
                "Virtual Currency",
                "UI Development",
                "WebGL"
            ]
        },


        // --- Under the hood section (omit to hide) ---
        underTheHood: {
            subtitle: "Slot machine gameplay, betting and reward systems, result evaluation, user interface, and browser-based deployment.",

            items: [
                {
                    icon: "fas fa-dice",
                    color: "primary",
                    title: "Slot Machine Gameplay",
                    text: "Implemented a classic three-reel slot machine experience with recognizable casino symbols, reel spinning, and outcome evaluation based on the resulting symbol combinations."
                },
                {
                    icon: "fas fa-coins",
                    color: "secondary",
                    title: "Betting & Virtual Currency",
                    text: "Implemented a virtual currency-based betting system with three available betting denominations. Players can select their bet, confirm the transaction, and use their available coin balance to participate in subsequent rounds."
                },
                {
                    icon: "fas fa-trophy",
                    color: "emerald",
                    title: "Reward & Result Management",
                    text: "Implemented dedicated win and loss handling with reward calculations, multiplier-based winnings, currency updates, and contextual result dialogs. Winning rounds also feature celebratory visual feedback."
                },
                {
                    icon: "fas fa-desktop",
                    color: "primary",
                    title: "UI & Visual Presentation",
                    text: "Created a casino-inspired game interface featuring the slot machine, virtual currency display, betting controls, confirmation dialogs, result popups, and a character hostess. Incorporated visual effects to improve feedback during winning moments."
                },
                {
                    icon: "fas fa-globe",
                    color: "secondary",
                    title: "Build & Deployment",
                    text: "Developed using Unity 6.3 and deployed as a WebGL build, making the game accessible directly through supported web browsers without requiring a standalone installation."
                }
            ]
        },


        // --- Case Study & Technical Challenges (omit or [] to hide) ---
        caseStudies: [
            {
                title: "1. Implementing the Slot Machine Gameplay Loop",
                badge: "Gameplay Systems",
                accent: "primary",
                challenge: "The game needed to reproduce the familiar slot machine experience, connecting player bets, reel outcomes, symbol evaluation, and reward distribution into a coherent gameplay loop.",
                solution: "Developed the slot machine interaction flow around reel spinning, outcome evaluation, and result handling, connecting the gameplay sequence with the betting and reward systems.",
                result: "Created a complete slot machine gameplay experience where players can place bets, spin the reels, and receive appropriate win or loss feedback."
            },
            {
                title: "2. Designing the Betting & Currency System",
                badge: "Economy System",
                accent: "secondary",
                challenge: "Players needed to select between multiple betting amounts while ensuring that bets were confirmed and accounted for against their available virtual currency.",
                solution: "Implemented three betting denominations with a confirmation interface and virtual currency balance management. Connected bet selection with currency deductions and subsequent gameplay outcomes.",
                result: "Established a straightforward betting flow that connects player decisions, available currency, and individual game rounds."
            },
            {
                title: "3. Implementing Reward Multipliers & Result Feedback",
                badge: "Game Logic",
                accent: "primary",
                challenge: "The game needed to communicate winning and losing outcomes clearly while providing appropriate reward feedback for successful combinations.",
                solution: "Implemented outcome-based result handling with dedicated win and loss dialogs, reward multiplier feedback, and corresponding currency updates. Added celebratory confetti effects to winning outcomes.",
                result: "Created clear gameplay feedback for both successful and unsuccessful bets, making rewards and round outcomes immediately understandable."
            },
            {
                title: "4. Building a Casino-Inspired User Experience",
                badge: "UI & UX",
                accent: "secondary",
                challenge: "The game needed a recognizable casino-style presentation with clear betting controls, readable currency information, and intuitive confirmation and result interfaces.",
                solution: "Designed a casino-inspired interface around the slot machine, incorporating betting buttons, currency indicators, confirmation dialogs, result popups, and a character hostess.",
                result: "Delivered a cohesive slot machine interface that combines gameplay interactions with recognizable casino-style visual presentation."
            }
        ],


        // --- Changelog (omit or [] to hide; supports multiple versions) ---
        changelog: [
            {
                version: "Initial Release",
                date: "Dec 2026",
                notes: [
                    "Developed a classic casino-inspired three-reel slot machine game.",
                    "Implemented reel spinning and symbol-based outcome evaluation.",
                    "Added three betting denominations: 10, 50, and 100 virtual coins.",
                    "Implemented bet confirmation and virtual currency management.",
                    "Added win/loss detection and multiplier-based reward feedback.",
                    "Created dedicated winning and losing result dialogs.",
                    "Added celebratory confetti effects for winning outcomes.",
                    "Designed a casino-inspired interface featuring a character hostess.",
                    "Prepared and deployed the Unity 6.3 WebGL build."
                ]
            }
        ],


        // --- Sidebar: Age Rating Card (omit to hide) ---
        ageRating: {
            badgeLabel: "Rated",
            rating: "18+",
            title: "Suggested for 18+",
            descriptor: "Simulated Gambling",
            secondary: "Virtual Currency; No Real-Money Wagering Shown",
            learnMore: "Features a casino-style slot machine that simulates gambling through virtual coin betting, spinning reels, winning combinations, and reward multipliers. Although the demonstrated gameplay uses virtual currency rather than real-money wagers, the simulated gambling theme makes an 18+ suggested portfolio rating appropriate. This is not an officially certified age classification."
        },


        // --- Sidebar: Project Details (omit or [] to hide) ---
        details: [
            { label: "Role", value: "Solo Developer" },
            { label: "Engine", value: "Unity 6.3 (C#)" },
            { label: "Genre", value: "Casino-Style Slot Game" },
            { label: "Assignment", value: "Recruitment Task" },
            { label: "Development", value: "Dec 2026" },
            { label: "Build Platform", value: "WebGL" },
            { label: "Repository", value: "GitHub", href: "https://github.com/its-tkc/Slot-Game/" }
        ]

    },
    //Virtual Labs 2
    {
        id: "virtual-labs-2",
        title: "Virtual Labs II",
        subtitle: "Optical Microscopy in VR",
        sidebarTag: "Meta Quest 2",
        tagClass: "text-brand-primary",
        thumbnail: "assets/images/thumbnails/virtual-labs-2-s1.jpg",
        page: "projects/virtual-labs-2.html",

        // --- Hero visuals & copy ---
        banner: "assets/images/banners/virtuallabs-micro-banner.png",
        iconImage: "assets/images/icons/virtuallabs-2-icon.png",
        developer: "Tushar · IIT Kanpur",
        roleSummary: "Senior Project Associate · IIT Kanpur",
        monetization: "Contains no ads · No in-app purchases",
        compatibility: "Available for HMD devices compatible with OpenXR running on Android(API 24+).",
        showReviews: true,
        showShare: true,

        // --- Hero stats strip (rating pill is added automatically when showReviews !== false) ---
        stats: [
            { icon: "fab fa-unity text-brand-primary", value: "Unity 6.3", label: "Engine" },
            { value: "158 MB", label: "Build Size (APK)" },
            { value: "MetaQuest · APK", label: "Platforms", isPill: true }
        ],

        // --- Action buttons (add, remove, or reorder freely) ---
        // Presets: "play" | "apk" | "primary" | "secondary" | "github"
        buttons: [
            {
                preset: "play",
                label: "Visit IITK",
                href: "http://vr2-iitk.vlabs.ac.in/",
                icon: "fas fa-globe"
            },
            {
                preset: "apk",
                label: "Download APK",
                href: "https://github.com/its-tkc/VirtualLabsAPKs/releases/download/v0.0.2/Virtual.Labs.Micro_v1.apk",
                download: true
            },
            {
                preset: "github",
                href: "https://github.com/its-tkc",
                ariaLabel: "VR 2 GitHub"
            }
        ],

        // --- Media carousel (mix videos & images in any order, any count) ---
        media: [
            {
                type: "video",
                youtubeId: "Ob8StU8mNZs",
                title: "Simulation Trailer"
                // Optional local cover override if YouTube thumbnail misbehaves:
                // thumbnail: "assets/images/thumbnails/catdefenders-thumbnail.png"
            },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s1.jpg", alt: "screenshot-1" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s2.jpg", alt: "screenshot-2" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s3.jpg", alt: "screenshot-3" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s4.jpg", alt: "screenshot-4" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s5.jpg", alt: "screenshot-5" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s6.jpg", alt: "screenshot-6" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s7.jpg", alt: "screenshot-7" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s8.jpg", alt: "screenshot-8" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s9.jpg", alt: "screenshot-9" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-2-s10.jpg", alt: "screenshot-10" }
        ],

        
        
        // --- About section ---
        about: {
            updated: "Updated Mar 2026",

            paragraphs: [
                "Virtual Labs II (Microscopy) is an immersive educational application developed under the Virtual Labs initiative at IIT Kanpur. It features 9 VR experiments covering virtual reality fundamentals, optical microscopy, material characterization, sample preparation, microstructure observation, and quantitative microscopy.",
                "My contribution involved developing Experiments 5–9, covering material characterization, sample preparation, etching, microstructure observation, and quantitative microscopy techniques. Experiments 1–4 were pre-existing modules developed separately."
            ],

            highlights: [
                {
                    label: "Project Content:",
                    text: "9 VR experiments covering VR fundamentals, microscope systems, material characterization, sample preparation, microstructure observation, and quantitative analysis."
                },
                {
                    label: "My Contribution:",
                    text: "Developed 5 experiments (Experiments 5–9), covering material characterization, sample preparation, etching, microstructure observation, volume fraction analysis, and grain analysis."
                },
                {
                    label: "VR Experience:",
                    text: "Standalone VR application featuring 6DoF tracking and motion-controller interactions, primarily targeting Meta Quest 2."
                }
            ],

            tags: [
                "Unity 6",
                "C#",
                "URP",
                "OpenXR",
                "Meta Quest 2",
                "XR Interaction Toolkit",
                "XR Hands",
                "Virtual Labs"
            ]
        },

        // --- Under the hood section ---
        underTheHood: {
            subtitle: "Development environment, XR frameworks, hardware platform, and technologies powering the virtual laboratory.",

            items: [
                {
                    icon: "fas fa-vr-cardboard",
                    color: "primary",
                    title: "VR Platform & Hardware",
                    text: "Developed primarily for Meta Quest 2 standalone VR. Uses 6DoF head and controller tracking for spatial interaction within virtual laboratory environments."
                },
                {
                    icon: "fas fa-cubes",
                    color: "secondary",
                    title: "Unity Development Environment",
                    text: "Built using Unity 6000.3.8f1 with Universal Render Pipeline (URP) and Android Build Support modules, targeting standalone Android-based VR headsets."
                },
                {
                    icon: "fas fa-hand",
                    color: "emerald",
                    title: "XR Interaction Framework",
                    text: "Uses OpenXR 1.16.1, XR Interaction Toolkit 3.3.1, XR Hands 1.7.3, and XR Plugin Management 4.5.3 for XR device integration and interaction support."
                }
            ]
        },

        // --- Case Study & Technical Contributions ---
        caseStudies: [
            {
                title: "1. VR Fundamentals & Microscope Systems",
                badge: "Existing Experiments · 1–4",
                accent: "secondary",

                challenge: "Learners need foundational knowledge of virtual reality technology and microscopy systems before exploring practical material characterization experiments.",

                solution: "The application includes four introductory experiments covering VR frameworks and development tools, VR principles and applications, microscope types, and optical microscope components and working principles.",

                result: "Provides the theoretical and conceptual foundation for the subsequent microscopy experiments."
            },
            {
                title: "2. Material Characterization & Sample Preparation",
                badge: "My Contribution · Exp 5–6",
                accent: "primary",

                challenge: "Understanding material characterization requires familiarity with optical microscopy and the procedures involved in preparing samples for examination.",

                solution: "Developed VR experiments covering the characterization of metals and ceramics using optical microscopy, along with the sample preparation process for microscopic examination.",

                result: "Enables learners to explore material characterization concepts and understand the sample preparation workflow in a virtual laboratory."
            },
            {
                title: "3. Etching & Microstructure Observation",
                badge: "My Contribution · Exp 7",
                accent: "secondary",

                challenge: "Understanding material microstructures requires observing microscopic features and learning how etching helps reveal them under a light-optical microscope.",

                solution: "Developed an interactive experiment covering the etching process and observation of etched and unetched samples using a light-optical microscope.",

                result: "Helps learners understand the role of etching in revealing material microstructures and observing microscopic features."
            },
            {
                title: "4. Quantitative Microscopy – Volume Fraction Analysis",
                badge: "My Contribution · Exp 8",
                accent: "emerald",

                challenge: "Quantitative microscopy involves extracting meaningful measurements from material samples through systematic observation and manual analysis.",

                solution: "Developed an interactive experiment focused on manually performing volume fraction analysis on a multi-phase material sample.",

                result: "Introduces learners to quantitative microstructural analysis through manual volume fraction estimation."
            },
            {
                title: "5. Quantitative Microscopy – Grain Analysis",
                badge: "My Contribution · Exp 9",
                accent: "primary",

                challenge: "Characterizing single-phase polycrystalline materials requires estimating grain size and grain boundary surface area per unit volume.",

                solution: "Developed an interactive experiment demonstrating the manual estimation of grain size and grain boundary surface area per unit volume of a single-phase polycrystal.",

                result: "Provides practical exposure to grain-level quantitative microscopy and microstructural characterization."
            }
        ],

        // --- Changelog ---
        changelog: [
            {
                version: "Version 1.0.0",
                date: "Mar 2026",
                notes: [
                    "Initial release of Virtual Labs Microscopy VR.",
                    "Application includes 9 VR experiments.",
                    "Developed Experiments 5–9 covering material characterization, sample preparation, etching, microstructure observation, and quantitative microscopy.",
                    "Includes 4 pre-existing introductory VR and microscopy experiments.",
                    "Targeted primarily at Meta Quest 2 standalone VR."
                ]
            }
        ],



        // --- Sidebar: Age Rating Card (omit to hide) ---
        ageRating: {
            badgeLabel: "Rated",
            rating: "12+",
            title: "Rated for 12+",
            descriptor: "Simulation Experiments",
            secondary: "No ads, No in-app purchases",
            learnMore: "Features simulation experiments on microstructures of materials using optical microscopy"
        },

        // --- Sidebar: Project Details (omit or [] to hide) ---
        details: [
            { label: "Role", value: "Senior Project Assosiate" },
            { label: "Version", value: "0.0.1" },
            { label: "Engine", value: "Unity 6.3 (C#)" },
            { label: "Release", value: "30 Mar 2026" },
            { label: "Repository", value: "GitHub", href: "https://github.com/its-tkc" }
        ]
    },
    //Virtual Labs 1
    {
        id: "virtual-labs-1",
        title: "Virtual Labs I",
        subtitle: "Virtual Reality Experiments",
        sidebarTag: "Meta Quest 2",
        tagClass: "text-brand-primary",
        thumbnail: "assets/images/thumbnails/virtual-labs-1-s1.jpg",
        page: "projects/virtual-labs-1.html",

        // --- Hero visuals & copy ---
        banner: "assets/images/banners/virtual-labs-1-banner.jpg",
        iconImage: "assets/images/icons/virtual-labs-1-icon.png",
        developer: "Tushar · IIT Kanpur",
        roleSummary: "Senior Project Associate · IIT Kanpur",
        monetization: "Contains no ads · No in-app purchases",
        compatibility: "Available for HMD devices compatible with OpenXR running on Android(API 24+).",
        showReviews: true,
        showShare: true,

        // --- Hero stats strip (rating pill is added automatically when showReviews !== false) ---
        stats: [
            { icon: "fab fa-unity text-brand-primary", value: "Unity 6.3", label: "Engine" },
            { value: "240 MB", label: "Build Size (APK)" },
            { value: "MetaQuest · APK", label: "Platforms", isPill: true }
        ],

        // --- Action buttons (add, remove, or reorder freely) ---
        // Presets: "play" | "apk" | "primary" | "secondary" | "github"
        buttons: [
            {
                preset: "play",
                label: "Visit IITK",
                href: "http://vr1-iitk.vlabs.ac.in/",
                icon: "fas fa-globe"
            },
            {
                preset: "apk",
                label: "Download APK",
                href: "https://github.com/its-tkc/VirtualLabsAPKs/releases/download/v0.0.2/VirtualLabs_v5.apk",
                download: true
            },
            {
                preset: "github",
                href: "https://github.com/its-tkc",
                ariaLabel: "VR 1 GitHub"
            }
        ],

        // --- Media carousel (mix videos & images in any order, any count) ---
        media: [
            {
                type: "video",
                youtubeId: "FoU--NkbmQ4",
                title: "Simulation Trailer"
                // Optional local cover override if YouTube thumbnail misbehaves:
                // thumbnail: "assets/images/thumbnails/catdefenders-thumbnail.png"
            },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-1-s1.jpg", alt: "screenshot-1" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-1-s2.jpg", alt: "screenshot-2" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-1-s3.jpg", alt: "screenshot-3" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-1-s4.jpg", alt: "screenshot-4" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-1-s5.jpg", alt: "screenshot-5" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-1-s6.jpg", alt: "screenshot-6" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-1-s7.jpg", alt: "screenshot-7" },
            { type: "image", src: "assets/images/thumbnails/virtual-labs-1-s8.jpg", alt: "screenshot-8" }
        ],

        
        
        
        // --- About section ---
        about: {
            updated: "Updated Dec 2026",

            paragraphs: [
                "Virtual Labs I is an immersive educational VR application developed under the Virtual Labs initiative at IIT Kanpur. It brings together 8 multidisciplinary virtual laboratory experiments spanning virtual reality, architecture, electronics, chemistry, mechanical engineering, vehicle simulation, and collaborative learning.",
                "My primary responsibility was consolidating 8 independently developed Unity projects into a single unified application and build. This involved resolving integration issues, debugging and improving existing experiments, rebuilding 3–4 experiments from scratch due to lost source projects, and subsequently taking ownership of the application's development and maintenance."
            ],

            highlights: [
                {
                    label: "Project Integration:",
                    text: "Consolidated 8 independent Unity projects into one unified application, resolving compatibility issues and creating a single deployable VR build."
                },
                {
                    label: "Development & Recovery:",
                    text: "Rebuilt 3–4 experiments from scratch after their original source projects were lost. Integrated, debugged, and improved the remaining experiments originally developed by interns."
                },
                {
                    label: "Project Ownership:",
                    text: "Handled subsequent development, bug fixing, integration, improvements, and overall maintenance of the application."
                }
            ],

            tags: [
                "Unity",
                "C#",
                "Virtual Reality",
                "XR Development",
                "Meta Quest 2",
                "Project Integration",
                "Simulation",
                "Virtual Labs"
            ]
        },

        // --- Under the hood section ---
        underTheHood: {
            subtitle: "Project consolidation, Unity architecture, XR integration, and engineering decisions behind a unified multi-experiment VR application.",

            items: [
                {
                    icon: "fas fa-layer-group",
                    color: "primary",
                    title: "Multi-Project Consolidation",
                    text: "Integrated 8 independently developed Unity projects into a single Unity application. Resolved project-level integration issues, consolidated assets and functionality, and established a unified build and deployment pipeline."
                },
                {
                    icon: "fas fa-code",
                    color: "secondary",
                    title: "Legacy Project Recovery",
                    text: "Recovered incomplete development work and recreated 3–4 experiments from scratch when their original Unity source projects were unavailable. Reconstructed missing functionality and integrated the rebuilt experiments into the consolidated application."
                },
                {
                    icon: "fas fa-bug",
                    color: "emerald",
                    title: "Debugging & Application Maintenance",
                    text: "Resolved issues across existing and rebuilt experiments, addressed integration conflicts, improved functionality, and handled subsequent development and maintenance of the unified VR application."
                }
            ]
        },

        // --- Case Study & Technical Contributions ---
        caseStudies: [
            {
                title: "1. Consolidating 8 Independent Unity Projects",
                badge: "Architecture & Integration",
                accent: "primary",

                challenge: "The application consisted of 8 separately developed Unity projects created by different interns. Delivering them independently made it difficult to provide a unified application and maintain a consistent user experience.",

                solution: "Created a new Unity project and integrated all 8 experiment projects into a single application. Handled project migration, asset integration, compatibility issues, and debugging required to bring the individual experiments together.",

                result: "Delivered a unified VR application containing all 8 experiments in a single build instead of maintaining separate Unity projects."
            },
            {
                title: "2. Rebuilding Experiments from Lost Source Projects",
                badge: "Independent Development",
                accent: "secondary",

                challenge: "Some experiments had lost their original Unity source projects, making it impossible to continue development or integrate the original implementations directly.",

                solution: "Recreated 3–4 experiments independently from scratch, rebuilding their functionality and integrating them into the consolidated Unity application.",

                result: "Recovered missing experiment functionality and made previously unavailable development work part of the unified application."
            },
            {
                title: "3. Debugging & Stabilizing Existing Experiments",
                badge: "Problem Solving",
                accent: "emerald",

                challenge: "Several inherited experiments contained functional issues and integration problems, requiring additional work before they could be delivered as part of a unified application.",

                solution: "Reviewed and debugged the existing implementations, resolved issues encountered during integration, and improved the functionality of experiments originally developed by interns.",

                result: "Brought the individual experiments together into a more consistent and functional application."
            },
            {
                title: "4. Multidisciplinary Virtual Laboratory",
                badge: "VR Simulation",
                accent: "primary",

                challenge: "The application needed to bring together diverse educational domains, each with different simulation requirements and interaction workflows.",

                solution: "Integrated VR experiments covering virtual reality fundamentals, architectural design, Cathode Ray Oscilloscope operation, qualitative chemical analysis, IC engine components, vehicle simulation, electronic circuit construction, and multiplayer virtual classrooms.",

                result: "Delivered an educational VR application spanning multiple engineering and science disciplines through 8 virtual laboratory experiments."
            },
            {
                title: "5. End-to-End Project Ownership",
                badge: "Development & Maintenance",
                accent: "secondary",

                challenge: "After the initial consolidation and recovery work, the application required continued development, maintenance, debugging, and improvements.",

                solution: "Took responsibility for subsequent application development, issue resolution, experiment improvements, integration, and maintenance.",

                result: "Maintained continuity of development and took ownership of the unified Virtual Labs 1 application."
            }
        ],

        // --- Changelog ---
        changelog: [
            {
                version: "Version 1.0.0",
                date: "Initial Consolidated Release",
                notes: [
                    "Consolidated 8 independent Unity projects into one application.",
                    "Integrated experiments across multiple engineering and science disciplines.",
                    "Rebuilt 3–4 experiments from scratch due to unavailable original source projects.",
                    "Resolved inherited experiment issues and project integration problems.",
                    "Delivered a unified VR application for all 8 experiments."
                ]
            }
        ],


        // --- Sidebar: Age Rating Card (omit to hide) ---
        ageRating: {
            badgeLabel: "Rated",
            rating: "12+",
            title: "Rated for 12+",
            descriptor: "Simulation Experiments",
            secondary: "No ads, No in-app purchases",
            learnMore: "Features simulation experiments on microstructures of materials using optical microscopy"
        },

        // --- Sidebar: Project Details (omit or [] to hide) ---
        details: [
            { label: "Role", value: "Senior Project Assosiate" },
            { label: "Version", value: "0.0.1" },
            { label: "Engine", value: "Unity 6.3 (C#)" },
            { label: "Release", value: "30 Mar 2026" },
            { label: "Repository", value: "GitHub", href: "https://github.com/its-tkc" }
        ]
    }
];