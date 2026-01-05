import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Upload, Settings, Rocket, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  return (
    <div className="pt-10 pb-24">
      <section className="container py-16 space-y-6 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">Implementation Process</h1>
        <p className="text-xl text-muted-foreground">
          We’ve streamlined onboarding to get your firm AI-ready in days, not months. 
          No technical expertise required from your team.
        </p>
      </section>

      <section className="container relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -z-10 transform -translate-x-1/2"></div>

        <div className="space-y-24">
          {/* Step 1 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="md:text-right space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white text-2xl font-bold md:hidden mb-4">1</div>
              <h2 className="text-3xl font-serif font-bold text-primary">Data Ingestion</h2>
              <p className="text-lg text-muted-foreground">
                We securely upload your firm's existing documentation: intake forms, fee structures, FAQ documents, and attorney bios. 
                Our system indexes this data to create your firm's unique "Knowledge Brain."
              </p>
              <ul className="text-sm text-muted-foreground space-y-2 inline-block text-left md:text-right">
                <li className="flex items-center gap-2 md:justify-end">Secure PDF/Docx Parsing <Upload className="w-4 h-4" /></li>
                <li className="flex items-center gap-2 md:justify-end">Website Scraping <Upload className="w-4 h-4" /></li>
              </ul>
            </div>
            <div className="hidden md:flex justify-start pl-12 relative">
               <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary border-4 border-white flex items-center justify-center text-white font-bold z-10">1</div>
               <div className="bg-muted h-64 w-full rounded-xl flex items-center justify-center border border-dashed border-primary/20">
                 <Upload className="w-16 h-16 text-primary/20" />
               </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="hidden md:flex justify-end pr-12 relative">
               <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary border-4 border-white flex items-center justify-center text-white font-bold z-10">2</div>
               <div className="bg-muted h-64 w-full rounded-xl flex items-center justify-center border border-dashed border-primary/20">
                 <Settings className="w-16 h-16 text-primary/20" />
               </div>
            </div>
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white text-2xl font-bold md:hidden mb-4">2</div>
              <h2 className="text-3xl font-serif font-bold text-primary">Configuration & Guardrails</h2>
              <p className="text-lg text-muted-foreground">
                We define the strict boundaries for your AI agent. You control the tone, the types of cases you accept, and exactly when the AI should escalate to a human staff member.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><Settings className="w-4 h-4" /> Custom Escalation Triggers</li>
                <li className="flex items-center gap-2"><Settings className="w-4 h-4" /> Brand Voice Calibration</li>
              </ul>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="md:text-right space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white text-2xl font-bold md:hidden mb-4">3</div>
              <h2 className="text-3xl font-serif font-bold text-primary">Launch & Optimize</h2>
              <p className="text-lg text-muted-foreground">
                We provide a simple snippet of code to add to your website. Once live, we monitor performance and fine-tune the answers based on real user interactions.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2 inline-block text-left md:text-right">
                <li className="flex items-center gap-2 md:justify-end">One-line Embed Code <Rocket className="w-4 h-4" /></li>
                <li className="flex items-center gap-2 md:justify-end">Weekly Performance Reports <Rocket className="w-4 h-4" /></li>
              </ul>
            </div>
            <div className="hidden md:flex justify-start pl-12 relative">
               <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary border-4 border-white flex items-center justify-center text-white font-bold z-10">3</div>
               <div className="bg-muted h-64 w-full rounded-xl flex items-center justify-center border border-dashed border-primary/20">
                 <Rocket className="w-16 h-16 text-primary/20" />
               </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-24 text-center mt-12">
        <div className="bg-primary/5 rounded-2xl p-12 border border-primary/10">
          <h2 className="text-3xl font-serif font-bold text-primary mb-6">Ready to get started?</h2>
          <Link href="/contact">
            <Button size="lg" className="h-12 px-8">
              Book Your Onboarding Call <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
