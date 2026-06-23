import { GoogleMapsDataSource } from "./sources/google-maps";
import { InstagramDataSource } from "./sources/instagram";
import { YelpDataSource } from "./sources/yelp";
import { WebsiteAnalyser } from "./analyser";
import { calculateLeadScore, isReadyForOutreach } from "./scorer";
import type {
  LeadSearchConfig,
  LeadSource,
  CapturedLead,
  RawLead,
} from "./types";

/**
 * Lead Generation Agent — the main orchestrator.
 *
 * 1. Discovers businesses from multiple data sources
 * 2. Analyzes their websites for quality
 * 3. Scores them by opportunity
 * 4. Returns enriched, prioritized leads ready for outreach
 */
export class LeadGenerationAgent {
  private sources: Map<LeadSource, GoogleMapsDataSource | InstagramDataSource | YelpDataSource>;
  private analyser: WebsiteAnalyser;

  constructor() {
    this.sources = new Map();
    this.sources.set("google_maps", new GoogleMapsDataSource());
    this.sources.set("instagram", new InstagramDataSource());
    this.sources.set("yelp", new YelpDataSource());
    this.analyser = new WebsiteAnalyser();
  }

  /**
   * Run a full lead generation campaign for the given config.
   */
  async runCampaign(config: LeadSearchConfig): Promise<CapturedLead[]> {
    // Step 1: Discover leads from all enabled sources
    const rawLeads = await this.discoverLeads(config);

    // Step 2: Deduplicate by business name
    const uniqueLeads = this.deduplicate(rawLeads);

    // Step 3: Analyze websites
    const analysed = await this.analyseWebsites(uniqueLeads);

    // Step 4: Score and prioritize
    const scored = this.scoreLeads(analysed);

    // Step 5: Sort by opportunity score (highest first)
    scored.sort((a, b) => (b.score?.overall ?? 0) - (a.score?.overall ?? 0));

    return scored;
  }

  private async discoverLeads(config: LeadSearchConfig): Promise<RawLead[]> {
    const allLeads: RawLead[] = [];
    const sources = config.sources ?? ["google_maps", "instagram", "yelp"];

    for (const sourceName of sources) {
      const source = this.sources.get(sourceName);
      if (!source || !source.isAvailable()) continue;

      try {
        const leads = await source.search(config);
        allLeads.push(...leads);
      } catch (err) {
        console.error(`[LeadGen] Source "${sourceName}" failed:`, err);
      }
    }

    return allLeads;
  }

  private deduplicate(leads: RawLead[]): RawLead[] {
    const seen = new Set<string>();
    return leads.filter((lead) => {
      const key = lead.businessName.toLowerCase().trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  private async analyseWebsites(leads: RawLead[]): Promise<RawLead[]> {
    const batchSize = 5; // Process in parallel batches

    for (let i = 0; i < leads.length; i += batchSize) {
      const batch = leads.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async (lead) => {
          const result = await this.analyser.analyze(
            lead.businessName,
            lead.websiteUrl,
          );

          // We'll convert to CapturedLead later — attach analysis data to the lead
          // by storing it in a temporary WeakMap; for simplicity, we convert here
          Object.assign(lead, { _analysis: result.analysis });
        }),
      );
    }

    return leads;
  }

  private scoreLeads(leads: RawLead[]): CapturedLead[] {
    return leads.map((lead) => {
      const analysis = (lead as unknown as { _analysis?: import("./types").WebsiteAnalysis })._analysis;
      const score = analysis ? calculateLeadScore(analysis) : calculateLeadScore(undefined);

      return {
        businessName: lead.businessName,
        address: lead.address,
        phone: lead.phone,
        email: lead.email,
        websiteUrl: lead.websiteUrl,
        category: lead.category,
        source: lead.source,
        sourceId: lead.sourceId,
        googleMapsUrl: lead.googleMapsUrl,
        instagramHandle: lead.instagramHandle,
        yelpUrl: lead.yelpUrl,
        rating: lead.rating,
        reviewCount: lead.reviewCount,
        websiteAnalysis: analysis,
        score,
        discoveredAt: new Date().toISOString(),
      } satisfies CapturedLead;
    });
  }

  /**
   * Get leads that are ready for immediate outreach (hot/warm).
   */
  getOutreachReady(leads: CapturedLead[]): CapturedLead[] {
    return leads.filter((l) => l.score && isReadyForOutreach(l.score));
  }
}

export { calculateLeadScore, isReadyForOutreach };
export type { CapturedLead, LeadSearchConfig, LeadSource } from "./types";