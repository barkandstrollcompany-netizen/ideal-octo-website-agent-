import type { WebsiteAnalysis } from "../types";

export interface WebsiteAnalysisResult {
  success: boolean;
  analysis?: WebsiteAnalysis;
  error?: string;
}

/**
 * Website Analysis Engine.
 *
 * Analyzes a business's website for design quality, performance,
 * SEO, security, and content metrics.
 *
 * Uses a combination of HTTP client checks (headers, HTML parsing)
 * and optionally Playwright for full page analysis.
 */
export class WebsiteAnalyser {
  /**
   * Analyze a single website URL.
   * Returns a comprehensive analysis result.
   */
  async analyze(businessName: string, url?: string): Promise<WebsiteAnalysisResult> {
    if (!url) {
      return {
        success: true,
        analysis: this.createEmptyAnalysis(businessName),
      };
    }

    try {
      const normalizedUrl = this.normalizeUrl(url);
      const analysis = await this.performAnalysis(normalizedUrl, businessName);
      return { success: true, analysis };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        success: false,
        analysis: {
          ...this.createEmptyAnalysis(businessName),
          url,
          hasWebsite: true,
          error: message,
          analyzedAt: new Date().toISOString(),
        },
        error: message,
      };
    }
  }

  private createEmptyAnalysis(businessName: string): WebsiteAnalysis {
    return {
      url: "",
      hasWebsite: false,
      hasResponsiveDesign: false,
      hasModernDesign: false,
      hasMobileViewport: false,
      hasFavicon: false,
      hasMetaTitle: false,
      hasMetaDescription: false,
      hasOpenGraph: false,
      hasCanonical: false,
      hasSitemap: false,
      hasRobotsTxt: false,
      headingStructure: "poor",
      hasSSL: false,
      isHTTPS: false,
      hasContactPage: false,
      hasAboutPage: false,
      hasBlog: false,
      analyzedAt: new Date().toISOString(),
    };
  }

  private normalizeUrl(url: string): string {
    url = url.trim();
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = `https://${url}`;
    }
    return url;
  }

  private async performAnalysis(
    url: string,
    _businessName: string,
  ): Promise<WebsiteAnalysis> {
    const analysis: WebsiteAnalysis = {
      url,
      hasWebsite: true,
      hasResponsiveDesign: false,
      hasModernDesign: false,
      hasMobileViewport: false,
      hasFavicon: false,
      hasMetaTitle: false,
      hasMetaDescription: false,
      hasOpenGraph: false,
      hasCanonical: false,
      hasSitemap: false,
      hasRobotsTxt: false,
      headingStructure: "poor",
      hasSSL: false,
      isHTTPS: false,
      hasContactPage: false,
      hasAboutPage: false,
      hasBlog: false,
      analyzedAt: new Date().toISOString(),
    };

    // Phase 1: Basic HTTP + HTML analysis
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(15000),
        redirect: "follow",
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; InstantWebsiteAgency/1.0; +https://instantwebsiteagency.com)",
        },
      });

      analysis.statusCode = response.status;
      analysis.isHTTPS = url.startsWith("https://");

      // Check SSL (if HTTPS, has SSL)
      if (analysis.isHTTPS) {
        analysis.hasSSL = true;
      }

      const html = await response.text();
      analysis.pageSizeKb = Math.round(new TextEncoder().encode(html).length / 1024);

      // Phase 2: HTML parsing
      this.analyzeHTML(html, url, analysis);
    } catch (err) {
      // If basic fetch fails, try a lighter approach
      analysis.error = `Basic fetch failed: ${err instanceof Error ? err.message : String(err)}`;

      // Still try to check SSL/HTTPS
      analysis.isHTTPS = url.startsWith("https://");
      if (analysis.isHTTPS) analysis.hasSSL = true;
    }

    // Phase 3: Check sitemap and robots.txt
    await this.checkSiteFiles(url, analysis);

    return analysis;
  }

  private analyzeHTML(html: string, url: string, analysis: WebsiteAnalysis): void {
    const lower = html.toLowerCase();

    // ── Title & Meta ──
    const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
    analysis.title = titleMatch?.[1]?.trim() ?? undefined;
    analysis.hasMetaTitle = !!titleMatch && titleMatch[1].trim().length > 0;

    const descMatch = html.match(
      /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i,
    );
    analysis.hasMetaDescription = !!descMatch && descMatch[1].trim().length > 0;
    analysis.description = descMatch?.[1]?.trim() ?? undefined;

    // ── Open Graph ──
    analysis.hasOpenGraph =
      lower.includes('property="og:title"') ||
      lower.includes("property='og:title'") ||
      lower.includes('name="og:title"');

    // ── Canonical ──
    analysis.hasCanonical = lower.includes('rel="canonical"') || lower.includes("rel='canonical'");

    // ── Favicon ──
    analysis.hasFavicon =
      lower.includes('rel="icon"') ||
      lower.includes("rel='icon'") ||
      lower.includes('rel="shortcut icon"');

    // ── Viewport / Responsive ──
    analysis.hasMobileViewport =
      lower.includes('name="viewport"') || lower.includes("name='viewport'");
    analysis.hasResponsiveDesign =
      analysis.hasMobileViewport &&
      (lower.includes("max-width") ||
        lower.includes("@media") ||
        lower.includes("flex") ||
        lower.includes("grid"));

    // ── Modern design ──
    analysis.hasModernDesign =
      lower.includes("display:flex") ||
      lower.includes("display:grid") ||
      lower.includes("flex:") ||
      lower.includes("gap:") ||
      lower.includes("@media") ||
      lower.includes("--") || // CSS custom properties
      html.includes("tailwind") ||
      html.includes("bootstrap") ||
      html.includes("framework");

    // ── Heading structure ──
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    const h2Count = (html.match(/<h2[\s>]/gi) || []).length;
    if (h1Count === 1 && h2Count >= 2) {
      analysis.headingStructure = "good";
    } else if (h1Count >= 1 && h2Count >= 1) {
      analysis.headingStructure = "fair";
    } else {
      analysis.headingStructure = "poor";
    }

    // ── Word count (estimate) ──
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    if (bodyMatch) {
      const text = bodyMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      analysis.wordCount = text.split(" ").length;
    }

    // ── Content pages detection ──
    analysis.hasContactPage =
      lower.includes("contact") ||
      lower.includes("get in touch") ||
      lower.includes("reach us");
    analysis.hasAboutPage =
      lower.includes("about us") || lower.includes("our story") || lower.includes("who we are");
    analysis.hasBlog =
      lower.includes("/blog") ||
      lower.includes("/news") ||
      lower.includes("category") ||
      lower.includes("archive");

    // ── Tech stack detection ──
    if (html.includes("wp-content") || html.includes("wp-json")) {
      analysis.detectedCMS = "WordPress";
    } else if (html.includes("shopify")) {
      analysis.detectedCMS = "Shopify";
    } else if (html.includes("squarespace")) {
      analysis.detectedCMS = "Squarespace";
    } else if (html.includes("wix")) {
      analysis.detectedCMS = "Wix";
    }

    if (html.includes("next-") || html.includes("__NEXT_DATA__")) {
      analysis.detectedFramework = "Next.js";
    } else if (html.includes("react") || html.includes("reactroot")) {
      analysis.detectedFramework = "React";
    } else if (html.includes("vue")) {
      analysis.detectedFramework = "Vue.js";
    }
  }

  private async checkSiteFiles(
    url: string,
    analysis: WebsiteAnalysis,
  ): Promise<void> {
    const baseUrl = new URL(url).origin;

    try {
      const robotsRes = await fetch(`${baseUrl}/robots.txt`, {
        signal: AbortSignal.timeout(5000),
      });
      analysis.hasRobotsTxt = robotsRes.ok;
    } catch {
      analysis.hasRobotsTxt = false;
    }

    try {
      const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`, {
        signal: AbortSignal.timeout(5000),
      });
      analysis.hasSitemap = sitemapRes.ok;
    } catch {
      // Also try /sitemap_index.xml
      try {
        const sitemapRes = await fetch(`${baseUrl}/sitemap_index.xml`, {
          signal: AbortSignal.timeout(5000),
        });
        analysis.hasSitemap = sitemapRes.ok;
      } catch {
        analysis.hasSitemap = false;
      }
    }
  }
}