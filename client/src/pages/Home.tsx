import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { CheckCircle2, Shield, MessageSquare, Clock, ArrowRight, BrainCircuit } from "lucide-react";
import heroImage from "@assets/generated_images/abstract_digital_scales_of_justice_for_ai_law_firm_site.png";
import { Link } from "wouter";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-muted/10 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center py-20">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={stagger}
            className="space-y-8"
          >
            <motion.h1 
              variants={fadeInUp}
              className="font-serif text-5xl md:text-6xl font-bold leading-tight tracking-tight text-primary"
            >
              AI Agents Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Modern Law Firms</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-muted-foreground leading-relaxed max-w-lg"
            >
              Automate client intake, answer FAQs instantly, and convert visitors into consultations—all with bank-grade security and strict confidentiality.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="h-12 px-8 text-lg shadow-lg shadow-primary/20">
                  Book a Free Consultation
                </Button>
              </Link>
              <Link href="/how-it-works">
                <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-primary/20 hover:bg-primary/5">
                  See How It Works
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={fadeInUp} className="pt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> SOC2 Compliant
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Ethical Wall
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Firm-Specific Data
              </span>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/50 aspect-video md:aspect-square lg:aspect-video"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay z-10"></div>
            <img 
              src={heroImage} 
              alt="AI Law Technology" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-serif font-bold text-primary">Why Leading Firms Choose Sofia</h2>
            <p className="text-muted-foreground text-lg">We bridge the gap between cutting-edge AI and the rigorous standards of the legal profession.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg bg-muted/5">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-serif text-xl">Intelligent Intake</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Our agents engage visitors 24/7, qualifying leads and collecting case details before they ever reach your desk.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-muted/5">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-serif text-xl">Ironclad Security</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Built with a multi-tenant architecture that ensures your firm's data never leaks. Full ethical wall implementation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-muted/5">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-serif text-xl">Instant ROI</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Reduce non-billable hours spent on basic inquiries. Let your attorneys focus on high-value legal work.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold">Seamless Integration Into Your Practice</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-none w-8 h-8 rounded-full bg-blue-400/20 flex items-center justify-center font-bold border border-blue-400/40">1</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Upload Your Knowledge</h3>
                    <p className="text-blue-100/80">Securely ingest your FAQs, intake forms, and practice area guidelines.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-none w-8 h-8 rounded-full bg-blue-400/20 flex items-center justify-center font-bold border border-blue-400/40">2</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Configure Your Agent</h3>
                    <p className="text-blue-100/80">Set tone, boundaries, and escalation protocols tailored to your firm.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-none w-8 h-8 rounded-full bg-blue-400/20 flex items-center justify-center font-bold border border-blue-400/40">3</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Automate & Scale</h3>
                    <p className="text-blue-100/80">Embed the widget on your site and watch qualified appointments fill your calendar.</p>
                  </div>
                </div>
              </div>
              <Link href="/how-it-works">
                <Button variant="secondary" size="lg" className="mt-4">
                  View Full Process <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
              <BrainCircuit className="w-16 h-16 text-blue-300 mb-6" />
              <h3 className="text-2xl font-serif mb-4">"The most sophisticated legal AI we've tested."</h3>
              <p className="text-blue-100/80 italic mb-6">
                "Sofia AI understands the nuance of attorney-client privilege and never oversteps. It's like having a senior paralegal online 24/7."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-300/20"></div>
                <div>
                  <p className="font-bold">Partner, Corporate Law</p>
                  <p className="text-sm text-blue-200">Mid-sized NY Firm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-primary mb-6">Ready to Modernize Your Intake?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Join the forward-thinking firms using Sofia to deliver exceptional client experiences around the clock.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link href="/contact">
              <Button size="lg" className="h-14 px-8 text-lg">
                Schedule a Demo
              </Button>
            </Link>
            <Link href="/solutions">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
                Explore Solutions
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
