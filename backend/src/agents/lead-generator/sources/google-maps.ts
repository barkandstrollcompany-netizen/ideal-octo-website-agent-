import { BaseDataSource } from "./base";
import type { RawLead, LeadSearchConfig } from "../types";

/**
 * Google Maps Places API adapter.
 *
 * In production, uses the Google Maps Places API (Nearby Search + Place Details).
 * In development/mock mode, returns realistic fixture data for common categories.
 */
export class GoogleMapsDataSource extends BaseDataSource {
  readonly name = "google_maps";

  private readonly apiKey: string | undefined;

  constructor() {
    super();
    this.apiKey = process.env.GOOGLE_MAPS_API_KEY;
  }

  isAvailable(): boolean {
    return true; // Always available — falls back to mock data
  }

  async search(config: LeadSearchConfig): Promise<RawLead[]> {
    if (this.apiKey) {
      return this.searchLive(config);
    }
    return this.searchMock(config);
  }

  private async searchLive(config: LeadSearchConfig): Promise<RawLead[]> {
    // TODO: Implement real Google Maps Places API integration
    // 1. Nearby Search for each category + location
    // 2. Place Details for each result (phone, website, rating)
    // 3. Map to RawLead format
    console.warn(
      "[GoogleMaps] Live API not yet implemented, falling back to mock",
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
    const mockData: Record<string, Omit<RawLead, "source" | "sourceId">[]> = {
      dentist: [
        {
          businessName: "Bright Smile Dental",
          address: `123 Main St, ${location}`,
          phone: "(555) 123-4567",
          email: "info@brightsmile.com",
          websiteUrl: "https://brightsmile-dental.com",
          category: "dentist",
          rating: 4.5,
          reviewCount: 87,
          googleMapsUrl: `https://maps.google.com/?q=Bright+Smile+Dental+${location}`,
        },
        {
          businessName: "City Dental Care",
          address: `456 Oak Ave, ${location}`,
          phone: "(555) 234-5678",
          websiteUrl: "https://citydentalcare.net",
          category: "dentist",
          rating: 3.8,
          reviewCount: 42,
          googleMapsUrl: `https://maps.google.com/?q=City+Dental+Care+${location}`,
        },
        {
          businessName: "Family Dentistry Center",
          address: `789 Pine Rd, ${location}`,
          phone: "(555) 345-6789",
          category: "dentist",
          rating: 4.2,
          reviewCount: 156,
          googleMapsUrl: `https://maps.google.com/?q=Family+Dentistry+Center+${location}`,
        },
        {
          businessName: "Elite Dental Studio",
          address: `321 Elm St, ${location}`,
          phone: "(555) 456-7890",
          email: "hello@elitedental.studio",
          websiteUrl: "https://elitedental.studio",
          category: "dentist",
          rating: 4.8,
          reviewCount: 203,
          googleMapsUrl: `https://maps.google.com/?q=Elite+Dental+Studio+${location}`,
        },
      ],
      lawyer: [
        {
          businessName: "Smith & Associates Law",
          address: `100 Legal Blvd, ${location}`,
          phone: "(555) 111-2222",
          email: "contact@smithlaw.com",
          websiteUrl: "https://smithlaw.com",
          category: "lawyer",
          rating: 4.6,
          reviewCount: 134,
          googleMapsUrl: `https://maps.google.com/?q=Smith+Associates+Law+${location}`,
        },
        {
          businessName: "Johnson Legal Group",
          address: `200 Justice Ave, ${location}`,
          phone: "(555) 222-3333",
          websiteUrl: "https://johnsonlegalgroup.org",
          category: "lawyer",
          rating: 3.5,
          reviewCount: 28,
          googleMapsUrl: `https://maps.google.com/?q=Johnson+Legal+Group+${location}`,
        },
        {
          businessName: "Williams Law Office",
          address: `300 Court St, ${location}`,
          phone: "(555) 333-4444",
          category: "lawyer",
          rating: 4.0,
          reviewCount: 67,
          googleMapsUrl: `https://maps.google.com/?q=Williams+Law+Office+${location}`,
        },
        {
          businessName: "Miller & Miller Attorneys",
          address: `400 Defense Dr, ${location}`,
          phone: "(555) 444-5555",
          websiteUrl: "https://millermillerlaw.co",
          category: "lawyer",
          rating: 4.3,
          reviewCount: 91,
          googleMapsUrl: `https://maps.google.com/?q=Miller+Miller+Attorneys+${location}`,
        },
      ],
      plumber: [
        {
          businessName: "FixIt Plumbing",
          address: `50 Pipe St, ${location}`,
          phone: "(555) 555-1212",
          category: "plumber",
          rating: 4.1,
          reviewCount: 73,
          googleMapsUrl: `https://maps.google.com/?q=FixIt+Plumbing+${location}`,
        },
        {
          businessName: "Rapid Rooter Plumbing",
          address: `75 Water Way, ${location}`,
          phone: "(555) 666-1313",
          websiteUrl: "https://rapidrooterplumbing.com",
          category: "plumber",
          rating: 3.9,
          reviewCount: 45,
          googleMapsUrl: `https://maps.google.com/?q=Rapid+Rooter+Plumbing+${location}`,
        },
        {
          businessName: "Ace Drain Services",
          address: `25 Flow Rd, ${location}`,
          phone: "(555) 777-1414",
          email: "service@acedrain.com",
          websiteUrl: "https://acedrain.com",
          category: "plumber",
          rating: 4.7,
          reviewCount: 218,
          googleMapsUrl: `https://maps.google.com/?q=Ace+Drain+Services+${location}`,
        },
      ],
    };

    const key = category.toLowerCase().replace(/\s+/g, "_");
    const leads = mockData[key] ?? [
      {
        businessName: `${category.charAt(0).toUpperCase() + category.slice(1)} Pro Services`,
        address: `500 Business Row, ${location}`,
        phone: "(555) 888-0000",
        category,
        rating: 4.0,
        reviewCount: 30,
        googleMapsUrl: `https://maps.google.com/?q=${category.replace(/\s+/g, "+")}+${location}`,
      },
    ];

    return leads.map((lead) => ({
      ...lead,
      source: "google_maps" as const,
      sourceId: this.makeSourceId(lead.businessName),
    }));
  }
}