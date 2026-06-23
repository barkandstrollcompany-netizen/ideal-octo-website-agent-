import { BaseDataSource } from "./base";
import type { RawLead, LeadSearchConfig } from "../types";

/**
 * Yelp Fusion API adapter.
 *
 * Searches Yelp for businesses matching the given categories and location.
 * In mock mode, returns sample local business profiles.
 */
export class YelpDataSource extends BaseDataSource {
  readonly name = "yelp";

  private readonly apiKey: string | undefined;

  constructor() {
    super();
    this.apiKey = process.env.YELP_API_KEY;
  }

  isAvailable(): boolean {
    return true;
  }

  async search(config: LeadSearchConfig): Promise<RawLead[]> {
    if (this.apiKey) {
      return this.searchLive(config);
    }
    return this.searchMock(config);
  }

  private async searchLive(config: LeadSearchConfig): Promise<RawLead[]> {
    // TODO: Yelp Fusion API — GET /businesses/search
    console.warn("[Yelp] Live API not yet implemented, falling back to mock");
    return this.searchMock(config);
  }

  private async searchMock(config: LeadSearchConfig): Promise<RawLead[]> {
    const businesses: RawLead[] = [];

    for (const category of config.categories) {
      const mockLeads = this.getMockLeads(category, config.location);
      businesses.push(...mockLeads);
    }

    return businesses.slice(0, config.maxResults ?? 50);
  }

  private getMockLeads(category: string, location: string): RawLead[] {
    const data: Record<string, Omit<RawLead, "source" | "sourceId">[]> = {
      dentist: [
        {
          businessName: "Pearl White Dentistry",
          address: `90 Enamel Dr, ${location}`,
          phone: "(555) 111-3333",
          websiteUrl: "https://pearlwhitedentistry.com",
          category: "dentist",
          rating: 4.1,
          reviewCount: 178,
          yelpUrl: `https://yelp.com/biz/pearl-white-dentistry-${location.toLowerCase().replace(/\s+/g, "-")}`,
        },
        {
          businessName: "Gentle Dental Care",
          address: `24 Molar Ln, ${location}`,
          phone: "(555) 222-4444",
          category: "dentist",
          rating: 3.4,
          reviewCount: 19,
          yelpUrl: `https://yelp.com/biz/gentle-dental-care-${location.toLowerCase().replace(/\s+/g, "-")}`,
        },
      ],
      lawyer: [
        {
          businessName: "Baker & Baker Law",
          address: `150 Litigation Ln, ${location}`,
          phone: "(555) 333-5555",
          websiteUrl: "https://bakerbakerlaw.com",
          email: "info@bakerbakerlaw.com",
          category: "lawyer",
          rating: 4.7,
          reviewCount: 245,
          yelpUrl: `https://yelp.com/biz/baker-baker-law-${location.toLowerCase().replace(/\s+/g, "-")}`,
        },
        {
          businessName: "Summit Legal Advisors",
          address: `85 Appeal Ave, ${location}`,
          phone: "(555) 444-6666",
          category: "lawyer",
          rating: 3.9,
          reviewCount: 54,
          yelpUrl: `https://yelp.com/biz/summit-legal-${location.toLowerCase().replace(/\s+/g, "-")}`,
        },
      ],
      plumber: [
        {
          businessName: "Pipe Perfect Plumbing",
          address: `66 Drain Dr, ${location}`,
          phone: "(555) 555-7777",
          websiteUrl: "https://pipeperfect.com",
          category: "plumber",
          rating: 4.3,
          reviewCount: 89,
          yelpUrl: `https://yelp.com/biz/pipe-perfect-plumbing-${location.toLowerCase().replace(/\s+/g, "-")}`,
        },
      ],
    };

    const key = category.toLowerCase().replace(/\s+/g, "_");
    return (data[key] ?? []).map((lead) => ({
      ...lead,
      source: "yelp" as const,
      sourceId: this.makeSourceId(lead.businessName),
    }));
  }
}