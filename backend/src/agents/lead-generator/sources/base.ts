import type { RawLead, LeadSearchConfig } from "../types";

/**
 * Abstract interface for a lead data source.
 * Each source adapter (Google Maps, Instagram, Yelp, etc.)
 * implements this interface to provide a consistent way to
 * discover local businesses.
 */
export interface LeadDataSource {
  /** Human-readable name of the source */
  readonly name: string;

  /**
   * Search for businesses matching the given configuration.
   * Returns raw leads that can be enriched and analyzed later.
   */
  search(config: LeadSearchConfig): Promise<RawLead[]>;

  /**
   * Whether this source is available (has valid credentials/config).
   * If false, the orchestrator will skip it.
   */
  isAvailable(): boolean;
}

/**
 * Base class with shared utilities for source adapters.
 */
export abstract class BaseDataSource implements LeadDataSource {
  abstract readonly name: string;

  abstract search(config: LeadSearchConfig): Promise<RawLead[]>;

  isAvailable(): boolean {
    return true;
  }

  /**
   * Generate a deterministic sourceId from business name and category.
   */
  protected makeSourceId(businessName: string): string {
    return businessName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }
}