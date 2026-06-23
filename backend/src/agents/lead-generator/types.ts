// ─── Lead Data Model ─────────────────────────────────────────────────────────

export interface RawLead {
  businessName: string;
  address?: string;
  phone?: string;
  email?: string;
  websiteUrl?: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  googleMapsUrl?: string;
  instagramHandle?: string;
  yelpUrl?: string;
  source: LeadSource;
  sourceId: string; // ID in the third-party system
}

export type LeadSource = "google_maps" | "instagram" | "yelp" | "manual";

// ─── Website Analysis ────────────────────────────────────────────────────────

export interface WebsiteAnalysis {
  url: string;
  hasWebsite: boolean;
  statusCode?: number;
  title?: string;
  description?: string;
  // Design quality
  hasResponsiveDesign: boolean;
  hasModernDesign: boolean; // heuristic: CSS grid/flexbox, modern frameworks
  hasMobileViewport: boolean;
  hasFavicon: boolean;
  // Performance
  loadTimeMs?: number;
  pageSizeKb?: number;
  // SEO
  hasMetaTitle: boolean;
  hasMetaDescription: boolean;
  hasOpenGraph: boolean;
  hasCanonical: boolean;
  hasSitemap: boolean;
  hasRobotsTxt: boolean;
  headingStructure: "good" | "fair" | "poor";
  // Security
  hasSSL: boolean;
  isHTTPS: boolean;
  // Content
  wordCount?: number;
  hasContactPage: boolean;
  hasAboutPage: boolean;
  hasBlog: boolean;
  // Tech stack
  detectedFramework?: string;
  detectedCMS?: string;
  // Analysis metadata
  analyzedAt: string;
  error?: string;
}

// ─── Scoring ─────────────────────────────────────────────────────────────────

export interface LeadScore {
  overall: number; // 0–100
  designScore: number;
  seoScore: number;
  performanceScore: number;
  securityScore: number;
  contentScore: number;
  priority: "cold" | "warm" | "hot";
  summary: string;
}

// ─── Search Configuration ────────────────────────────────────────────────────

export interface LeadSearchConfig {
  categories: string[];
  location: string;
  maxResults?: number;
  sources?: LeadSource[];
  minRating?: number;
}

// ─── Captured Lead (final output) ────────────────────────────────────────────

export interface CapturedLead {
  // Core info
  businessName: string;
  address?: string;
  phone?: string;
  email?: string;
  websiteUrl?: string;
  category?: string;

  // Source metadata
  source: LeadSource;
  sourceId?: string;
  googleMapsUrl?: string;
  instagramHandle?: string;
  yelpUrl?: string;

  // Reviews / reputation
  rating?: number;
  reviewCount?: number;

  // Website analysis
  websiteAnalysis?: WebsiteAnalysis;

  // Scoring
  score?: LeadScore;

  // Timestamps
  discoveredAt: string;
}