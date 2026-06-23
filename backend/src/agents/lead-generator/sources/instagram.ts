import { BaseDataSource } from "./base";
import type { RawLead, LeadSearchConfig } from "../types";

/**
 * Instagram business search adapter.
 *
 * Searches Instagram for business accounts in a given location/category.
 * In mock mode, returns sample local business profiles.
 */
export class InstagramDataSource extends BaseDataSource {
  readonly name = "instagram";

  private readonly accessToken: string | undefined;

  constructor() {
    super();
    this.accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  }

  isAvailable(): boolean {
    return true;
  }

  async search(config: LeadSearchConfig): Promise<RawLead[]> {
    if (this.accessToken) {
      return this.searchLive(config);
    }
    return this.searchMock(config);
  }

  private async searchLive(config: LeadSearchConfig): Promise<RawLead[]> {
    // TODO: Instagram Graph API — search hashtags and locations
    console.warn(
      "[Instagram] Live API not yet implemented, falling back to mock",
    );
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
          businessName: "SmileDesign Studio",
          address: `12 Dental Row, ${location}`,
          phone: "(555) 901-2345",
          websiteUrl: "https://smiledesignstudio.io",
          category: "dentist",
          rating: 4.3,
          reviewCount: 65,
          instagramHandle: "@smiledesign.studio",
        },
        {
          businessName: "FreshBite Dental",
          address: `34 Tooth Ave, ${location}`,
          phone: "(555) 902-3456",
          category: "dentist",
          rating: 4.0,
          reviewCount: 38,
          instagramHandle: "@freshbite.dental",
        },
      ],
      lawyer: [
        {
          businessName: "Justice First Law",
          address: `56 Court Ave, ${location}`,
          phone: "(555) 903-4567",
          websiteUrl: "https://justicefirstlaw.com",
          category: "lawyer",
          rating: 4.4,
          reviewCount: 112,
          instagramHandle: "@justicefirst.law",
        },
      ],
      plumber: [
        {
          businessName: "DripFix Plumbing Co",
          address: `78 Water St, ${location}`,
          phone: "(555) 904-5678",
          category: "plumber",
          rating: 3.7,
          reviewCount: 22,
          instagramHandle: "@dripfix.plumbing",
        },
      ],
    };

    const key = category.toLowerCase().replace(/\s+/g, "_");
    return (data[key] ?? []).map((lead) => ({
      ...lead,
      source: "instagram" as const,
      sourceId: this.makeSourceId(lead.businessName),
    }));
  }
}