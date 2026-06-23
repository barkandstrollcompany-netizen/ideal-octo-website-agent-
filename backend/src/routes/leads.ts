import { Router, type Request, type Response } from "express";
import { LeadGenerationAgent } from "../agents";
import { leadSearchSchema, manualLeadSchema } from "./schemas";
import type { CapturedLead, LeadSource } from "../agents/lead-generator/types";

const router = Router();

// ─── POST /api/leads/search ──────────────────────────────────────────────────
// Run a lead generation campaign to discover and analyze businesses
router.post("/search", async (req: Request, res: Response) => {
  try {
    const parsed = leadSearchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid request body",
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const config = parsed.data;
    const agent = new LeadGenerationAgent();

    // Start the search (could take a while)
    const leads = await agent.runCampaign({
      categories: config.categories,
      location: config.location,
      maxResults: config.maxResults,
      sources: config.sources as LeadSource[],
      minRating: config.minRating,
    });

    // Filter by min rating if specified
    let filtered = leads;
    if (config.minRating) {
      filtered = leads.filter(
        (l) => l.rating !== undefined && l.rating >= (config.minRating ?? 0),
      );
    }

    const outreachReady = agent.getOutreachReady(filtered);

    res.json({
      total: filtered.length,
      outreachReady: outreachReady.length,
      leads: filtered,
    });
  } catch (err) {
    console.error("[Leads] Search error:", err);
    res.status(500).json({
      error: "Failed to run lead search",
      details: err instanceof Error ? err.message : String(err),
    });
  }
});

// ─── POST /api/leads/analyse-website ─────────────────────────────────────────
// Analyze a single website
router.post("/analyse-website", async (req: Request, res: Response) => {
  try {
    const { url, businessName } = req.body as {
      url?: string;
      businessName?: string;
    };

    if (!url && !businessName) {
      res.status(400).json({
        error: "Either url or businessName is required",
      });
      return;
    }

    const { WebsiteAnalyser } = await import(
      "../agents/lead-generator/analyser"
    );
    const analyser = new WebsiteAnalyser();
    const result = await analyser.analyze(
      businessName ?? "Unknown",
      url ?? undefined,
    );

    if (result.analysis) {
      const { calculateLeadScore } = await import(
        "../agents/lead-generator/scorer"
      );
      const score = calculateLeadScore(result.analysis);

      res.json({
        analysis: result.analysis,
        score,
      });
    } else {
      res.json({
        analysis: null,
        error: result.error ?? "Analysis failed",
      });
    }
  } catch (err) {
    console.error("[Leads] Analysis error:", err);
    res.status(500).json({
      error: "Failed to analyse website",
      details: err instanceof Error ? err.message : String(err),
    });
  }
});

// ─── POST /api/leads/manual ──────────────────────────────────────────────────
// Add a single manual lead entry
router.post("/manual", async (req: Request, res: Response) => {
  try {
    const parsed = manualLeadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid lead data",
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const data = parsed.data;

    // Analyze website if URL provided
    let analysis = undefined;
    let score = undefined;
    if (data.websiteUrl) {
      const { WebsiteAnalyser } = await import(
        "../agents/lead-generator/analyser"
      );
      const analyser = new WebsiteAnalyser();
      const result = await analyser.analyze(data.businessName, data.websiteUrl);
      analysis = result.analysis;

      if (result.analysis) {
        const { calculateLeadScore } = await import(
          "../agents/lead-generator/scorer"
        );
        score = calculateLeadScore(result.analysis);
      }
    }

    const lead: CapturedLead = {
      businessName: data.businessName,
      address: data.address,
      phone: data.phone,
      email: data.email || undefined,
      websiteUrl: data.websiteUrl || undefined,
      category: data.category,
      source: "manual",
      rating: data.rating,
      websiteAnalysis: analysis,
      score,
      discoveredAt: new Date().toISOString(),
    };

    res.status(201).json({ lead });
  } catch (err) {
    console.error("[Leads] Manual add error:", err);
    res.status(500).json({
      error: "Failed to add lead",
      details: err instanceof Error ? err.message : String(err),
    });
  }
});

// ─── GET /api/leads/categories ──────────────────────────────────────────────
// Get available search categories
router.get("/categories", (_req: Request, res: Response) => {
  const categories = [
    { id: "dentist", label: "Dentists & Orthodontists" },
    { id: "lawyer", label: "Lawyers & Attorneys" },
    { id: "plumber", label: "Plumbers" },
    { id: "electrician", label: "Electricians" },
    { id: "hvac", label: "HVAC Services" },
    { id: "roofer", label: "Roofers" },
    { id: "landscaper", label: "Landscapers" },
    { id: "cleaner", label: "Cleaning Services" },
    { id: "painter", label: "Painters" },
    { id: "contractor", label: "General Contractors" },
    { id: "mechanic", label: "Auto Mechanics" },
    { id: "chiropractor", label: "Chiropractors" },
    { id: "veterinarian", label: "Veterinarians" },
    { id: "optician", label: "Opticians" },
    { id: "pharmacy", label: "Pharmacies" },
    { id: "gym", label: "Gyms & Fitness" },
    { id: "spa", label: "Spas & Salons" },
    { id: "restaurant", label: "Restaurants" },
    { id: "cafe", label: "Cafes & Bakeries" },
    { id: "pizza", label: "Pizza Places" },
  ];

  res.json({ categories });
});

export default router;