import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Globe, ArrowRight, Zap, Shield, Rocket, Search, Mail } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary/30 selection:text-primary">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/5 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
            <Globe className="w-5 h-5" />
          </div>
          <span>AgencyOS</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="#about" className="hover:text-white transition-colors">About</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-sm font-medium hover:bg-white/5">Sign In</Button>
          </Link>
          <Link href="/dashboard">
            <Button className="bg-white text-black hover:bg-white/90 text-sm font-medium rounded-full px-6">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        
        <section className="px-6 pt-24 pb-32 max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Zap className="w-3 h-3 fill-current" />
            <span>Now with GPT-4o Integration</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            Automate Your Agency's <br />
            Outreach with AI Demos
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            Find leads with poor websites, generate high-quality demo websites automatically, and book sales calls on autopilot.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
            <Link href="/dashboard">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg">
                Start Building for Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 text-white rounded-full px-8 h-14 text-lg">
              Watch Demo
            </Button>
          </div>

          <div className="mt-24 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm animate-in fade-in zoom-in duration-1000 delay-500">
            <div className="rounded-xl overflow-hidden border border-white/5 shadow-2xl shadow-primary/10">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80" 
                alt="Dashboard Preview" 
                className="w-full h-auto opacity-90"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="px-6 py-32 border-t border-white/5 relative bg-zinc-950">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Hyper-Personalized Prospecting</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything you need to scale your web design agency to $10k+ MRR without the manual grind.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Smart Lead Scraper",
                  desc: "Automatically find local businesses with outdated, slow, or missing websites using Google Maps.",
                  icon: Search
                },
                {
                  title: "Instant AI Demos",
                  desc: "Generate a fully functional, beautiful website demo for any business in under 60 seconds.",
                  icon: Rocket
                },
                {
                  title: "Warm Email Engine",
                  desc: "Send personalized pitches with their demo link included to boost response rates by 400%.",
                  icon: Mail
                }
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/20 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 py-12 border-t border-white/5 bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 font-bold text-lg opacity-50">
            <Globe className="w-4 h-4" />
            <span>AgencyOS</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2024 AgencyOS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
