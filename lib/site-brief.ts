import type { DesignBrief } from "./design-brief-types";

export const siteBrief: DesignBrief = {
  "stack": "next",
  "intake": {
    "tagline": "Generate qualified leads for web development projects",
    "industry": "hospitality",
    "audienceAge": "all-ages",
    "description": "SQYID is a web development and design agency serving small to mid-sized businesses with annual revenues up to $15M. We deliver quality websites at discounted rates by maintaining minimal overhead costs, making professional web presence accessible to growing businesses.",
    "primaryGoal": "leads",
    "businessName": "Austin",
    "personalities": [
      "modern",
      "trustworthy"
    ],
    "hasBrandColors": false,
    "targetAudience": "Small to mid-sized business owners and decision-makers at companies with annual revenues up to $15M who need professional websites but are cost-conscious and may have been priced out by larger agencies"
  },
  "palette": {
    "bg": "#07090f",
    "cta": "#4f8ef7",
    "mode": "dark",
    "error": "#ef4444",
    "accent": "#4f8ef7",
    "border": "#1e2a42",
    "ctaText": "#0a0a0a",
    "primary": "#e8edf5",
    "success": "#22c55e",
    "surface": "#0f1420",
    "warning": "#f59e0b",
    "secondary": "#6b7a99",
    "accentGlow": "#4f8ef740",
    "surfaceAlt": "#171c28",
    "accentLight": "#4f8ef71f",
    "gradientMesh": "radial-gradient(ellipse 80% 60% at 20% 10%, #4f8ef714 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, #1e2a424d 0%, transparent 60%), #07090f"
  },
  "clientId": "cmopbvf100000exwfjj8hjaxz",
  "fontPair": {
    "id": "friendly-professional",
    "bodyFont": {
      "family": "Outfit",
      "weights": [
        "400",
        "500"
      ],
      "variable": "--font-body",
      "googleImport": "Outfit"
    },
    "displayFont": {
      "family": "Plus Jakarta Sans",
      "weights": [
        "700",
        "800"
      ],
      "variable": "--font-display",
      "googleImport": "Plus_Jakarta_Sans"
    },
    "personality": [
      "friendly",
      "modern",
      "trustworthy",
      "consulting",
      "education",
      "tech-startup"
    ],
    "sampleHeadline": "Smart Solutions. Real Results."
  },
  "siteType": "marketing",
  "colorMode": "dark",
  "mustHaves": [
    "pricing comparison table with three tiers showing cost savings",
    "overhead cost breakdown section explaining the discount model",
    "client revenue range filter on portfolio grid",
    "before/after website performance metrics display",
    "quick quote calculator with project scope inputs"
  ],
  "avoidances": [
    "do not use generic agency hero copy like 'we build websites'",
    "do not center-align service descriptions — use left-aligned blocks",
    "do not use blue backgrounds for large sections — keep blue for accents only",
    "do not stack testimonials in a carousel — show them in a static grid"
  ],
  "generatedAt": "2026-05-03T05:35:35.581Z",
  "businessName": "Austin",
  "cssVariables": ":root {\n  /* Palette */\n  --color-bg: #07090f;\n  --color-surface: #0f1420;\n  --color-surface-alt: #171c28;\n  --color-border: #1e2a42;\n  --color-primary: #e8edf5;\n  --color-secondary: #6b7a99;\n  --color-accent: #4f8ef7;\n  --color-accent-light: #4f8ef71f;\n  --color-accent-glow: #4f8ef740;\n  --color-cta: #4f8ef7;\n  --color-cta-text: #0a0a0a;\n  --color-success: #22c55e;\n  --color-warning: #f59e0b;\n  --color-error: #ef4444;\n\n  /* Gradient mesh (used as the hero background) */\n  --gradient-mesh: radial-gradient(ellipse 80% 60% at 20% 10%, #4f8ef714 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, #1e2a424d 0%, transparent 60%), #07090f;\n\n  /* Typography */\n  --font-display: \"Plus Jakarta Sans\", serif;\n  --font-body: \"Outfit\", sans-serif;\n\n  /* Spacing scale */\n  --space-xs: 0.5rem;\n  --space-sm: 1rem;\n  --space-md: 1.5rem;\n  --space-lg: 2.5rem;\n  --space-xl: 4rem;\n  --space-2xl: 6rem;\n  --space-3xl: 8rem;\n\n  /* Border radius */\n  --radius-sm: 0.375rem;\n  --radius-md: 0.625rem;\n  --radius-lg: 1rem;\n  --radius-xl: 1.5rem;\n  --radius-full: 9999px;\n\n  /* Shadows */\n  --shadow-card: 0 4px 24px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.08);\n  --shadow-elevated: 0 12px 48px rgba(0,0,0,0.2), 0 4px 16px rgba(0,0,0,0.12);\n  --shadow-glow: 0 0 32px #4f8ef740;\n\n  /* Transitions */\n  --transition-fast: 0.15s ease;\n  --transition-base: 0.25s ease;\n  --transition-slow: 0.4s ease;\n}",
  "layoutProfile": {
    "cardStyle": "magazine",
    "ctaVariant": "split",
    "heroVariant": "full-bleed",
    "useAsymmetry": false,
    "footerColumns": 3,
    "sectionSpacing": "generous",
    "useDiagonalDividers": false,
    "useBackgroundTexture": true
  },
  "visionAnalysis": {
    "logoHasText": false,
    "moodSignals": [],
    "styleSignals": [],
    "contrastLevel": "medium",
    "backgroundType": "light",
    "dominantColors": [],
    "confidenceScore": 0,
    "logoDescription": "No logo provided",
    "colorTemperature": "neutral",
    "suggestedColorMode": "auto"
  },
  "designNarrative": "Dark-mode interface with angular card layouts and structured data presentation that mirrors the systematic approach SQYID takes to web development. Blue accent highlights create clear information hierarchy across pricing tiers and service breakdowns, while Plus Jakarta Sans headlines establish technical authority without corporate stuffiness.",
  "animationProfile": {
    "marquee": true,
    "hoverGlow": true,
    "intensity": "expressive",
    "cursorCustom": false,
    "scrollReveal": true,
    "hoverElevation": true,
    "pageLoadReveal": true,
    "counterAnimation": true,
    "transitionDuration": "0.3s"
  },
  "componentVariants": {
    "cta": "split",
    "hero": "full-bleed",
    "featureGrid": "magazine",
    "testimonial": "quote-card",
    "processTimeline": "numbered-vertical"
  },
  "tailwindExtension": {
    "colors": {
      "sqyid-bg": "#07090f",
      "sqyid-cta": "#4f8ef7",
      "sqyid-accent": "#4f8ef7",
      "sqyid-border": "#1e2a42",
      "sqyid-primary": "#e8edf5",
      "sqyid-surface": "#0f1420",
      "sqyid-cta-text": "#0a0a0a",
      "sqyid-secondary": "#6b7a99",
      "sqyid-surface-alt": "#171c28",
      "sqyid-accent-light": "#4f8ef71f"
    },
    "fontFamily": {
      "body": "var(--font-body)",
      "display": "var(--font-display)"
    }
  },
  "accentUsageGuidance": "Blue accent appears on primary CTAs, pricing highlights, and interactive elements like form field focus states. Never fill entire sections or cards with blue — use it sparingly for emphasis and navigation states. For secondary emphasis that isn't actionable, use lighter text colors or subtle surface elevation instead of blue."
};
