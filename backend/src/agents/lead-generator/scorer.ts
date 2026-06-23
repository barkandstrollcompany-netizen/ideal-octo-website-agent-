import type { LeadScore, WebsiteAnalysis } from "./types";

/**
 * Lead Opportunity Scoring Algorithm.
 *
 * Calculates a 0-100 Opportunity Score based on multiple dimensions:
 * - Design quality (25 pts max) — missing modern design = high opportunity
 * - SEO (25 pts max) — missing metadata = high opportunity
 * - Performance (15 pts max) — slow/broken = high opportunity
 * - Security (15 pts max) — no HTTPS/SSL = high opportunity
 * - Content (20 pts max) — missing pages = high opportunity
 *
 * Businesses with the LOWEST current scores have the HIGHEST opportunity.
 */

const WEIGHTS = {
  design: 25,
  seo: 25,
  performance: 15,
  security: 15,
  content: 20,
} as const;

interface DimensionScore {
  score: number; // 0-100 for this dimension
  maxWeight: number; // max contribution to overall
  details: string[];
}

export function calculateLeadScore(analysis?: WebsiteAnalysis): LeadScore {
  if (!analysis || !analysis.hasWebsite) {
    // No website = maximum opportunity
    return {
      overall: 95,
      designScore: 100,
      seoScore: 100,
      performanceScore: 80,
      securityScore: 100,
      contentScore: 90,
      priority: "hot",
      summary: "No website detected — immediate opportunity for a new site build.",
    };
  }

  const design = scoreDesign(analysis);
  const seo = scoreSEO(analysis);
  const performance = scorePerformance(analysis);
  const security = scoreSecurity(analysis);
  const content = scoreContent(analysis);

  // Weighted overall score
  const totalWeight = WEIGHTS.design + WEIGHTS.seo + WEIGHTS.performance + WEIGHTS.security + WEIGHTS.content;
  const overall = Math.round(
    (design.score * WEIGHTS.design +
      seo.score * WEIGHTS.seo +
      performance.score * WEIGHTS.performance +
      security.score * WEIGHTS.security +
      content.score * WEIGHTS.content) /
      totalWeight,
  );

  // Priority level
  let priority: "cold" | "warm" | "hot";
  if (overall >= 70) {
    priority = "hot";
  } else if (overall >= 40) {
    priority = "warm";
  } else {
    priority = "cold";
  }

  // Summary
  const issues: string[] = [];
  if (design.score >= 60) issues.push("poor design");
  if (seo.score >= 60) issues.push("weak SEO");
  if (!analysis.hasSSL) issues.push("no SSL");
  if (!analysis.hasContactPage) issues.push("missing contact page");

  const summary =
    issues.length > 0
      ? `Opportunity: ${issues.join(", ")}. Score: ${overall}/100 (${priority}).`
      : `Moderate opportunity. Score: ${overall}/100 (${priority}).`;

  return {
    overall,
    designScore: Math.round(design.score),
    seoScore: Math.round(seo.score),
    performanceScore: Math.round(performance.score),
    securityScore: Math.round(security.score),
    contentScore: Math.round(content.score),
    priority,
    summary,
  };
}

function scoreDesign(analysis: WebsiteAnalysis): DimensionScore {
  const details: string[] = [];
  let missing = 0;
  const checks = 4;

  if (!analysis.hasResponsiveDesign) {
    missing++;
    details.push("Not responsive");
  }
  if (!analysis.hasModernDesign) {
    missing++;
    details.push("Outdated design patterns");
  }
  if (!analysis.hasMobileViewport) {
    missing++;
    details.push("No mobile viewport meta tag");
  }
  if (!analysis.hasFavicon) {
    missing++;
    details.push("No favicon");
  }

  const score = (missing / checks) * 100;
  return { score, maxWeight: WEIGHTS.design, details };
}

function scoreSEO(analysis: WebsiteAnalysis): DimensionScore {
  const details: string[] = [];
  let missing = 0;
  const checks = 6;

  if (!analysis.hasMetaTitle) {
    missing++;
    details.push("Missing meta title");
  }
  if (!analysis.hasMetaDescription) {
    missing++;
    details.push("Missing meta description");
  }
  if (!analysis.hasOpenGraph) {
    missing++;
    details.push("No Open Graph tags");
  }
  if (!analysis.hasCanonical) {
    missing++;
    details.push("No canonical URL");
  }
  if (!analysis.hasSitemap) {
    missing++;
    details.push("No sitemap.xml");
  }
  if (!analysis.hasRobotsTxt) {
    missing++;
    details.push("No robots.txt");
  }

  const score = (missing / checks) * 100;
  return { score, maxWeight: WEIGHTS.seo, details };
}

function scorePerformance(analysis: WebsiteAnalysis): DimensionScore {
  const details: string[] = [];
  let score = 0;

  // If page size is very large
  if (analysis.pageSizeKb && analysis.pageSizeKb > 1000) {
    score += 40;
    details.push(`Large page size: ${analysis.pageSizeKb}KB`);
  } else if (analysis.pageSizeKb && analysis.pageSizeKb > 500) {
    score += 20;
    details.push(`Moderate page size: ${analysis.pageSizeKb}KB`);
  }

  // If we couldn't load the page
  if (analysis.error) {
    score += 60;
    details.push(`Load error: ${analysis.error}`);
  }

  // Status code issues
  if (analysis.statusCode && analysis.statusCode >= 400) {
    score += 60;
    details.push(`HTTP ${analysis.statusCode} error`);
  }

  // Poor heading structure suggests poor performance optimization
  if (analysis.headingStructure === "poor") {
    score += 20;
    details.push("Poor HTML structure");
  }

  return { score: Math.min(score, 100), maxWeight: WEIGHTS.performance, details };
}

function scoreSecurity(analysis: WebsiteAnalysis): DimensionScore {
  const details: string[] = [];
  let missing = 0;
  const checks = 2;

  if (!analysis.hasSSL) {
    missing++;
    details.push("No SSL certificate");
  }
  if (!analysis.isHTTPS) {
    missing++;
    details.push("Not served over HTTPS");
  }

  const score = (missing / checks) * 100;
  return { score, maxWeight: WEIGHTS.security, details };
}

function scoreContent(analysis: WebsiteAnalysis): DimensionScore {
  const details: string[] = [];
  let missing = 0;
  const checks = 4;

  if (!analysis.hasContactPage) {
    missing++;
    details.push("No contact page");
  }
  if (!analysis.hasAboutPage) {
    missing++;
    details.push("No about page");
  }
  if (!analysis.hasBlog) {
    missing++;
    details.push("No blog/news section");
  }
  if (analysis.wordCount && analysis.wordCount < 100) {
    missing++;
    details.push(`Very thin content (~${analysis.wordCount} words)`);
  } else if (!analysis.wordCount) {
    missing++;
    details.push("No readable content detected");
  }

  const score = (missing / checks) * 100;
  return { score, maxWeight: WEIGHTS.content, details };
}

/**
 * Determines if a lead is ready for outreach based on score.
 */
export function isReadyForOutreach(score: LeadScore): boolean {
  return score.priority === "hot" || (score.priority === "warm" && score.overall >= 50);
}