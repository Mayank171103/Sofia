import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ShieldCheck, Zap, Users, Lock, BarChart3 } from "lucide-react";
import { Link } from "wouter";

export default function Solutions() {
  return (
    <div className="pt-10">
      {/* Header */}
      <section className="container py-16 md:py-24 space-y-8 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">AI Agent for Law Firms</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A dedicated, secure digital assistant that lives on your website. 
          It answers questions, qualifies leads, and books consultations—without ever dispensing legal advice.
        </p>
      </section>

      {/* Core Features Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Users className="w-6 h-6" />}
              title="Multi-Tenant Architecture"
              description="Your firm gets its own isolated AI instance. Your data never mixes with other clients. Complete data sovereignty."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Legal Guardrails"
              description="Pre-trained to avoid unauthorized practice of law. It provides information, not advice, keeping you compliant."
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6" />}
              title="Instant FAQ Answers"
              description="Upload your documents and policies. The agent instantly learns how to answer common client questions accurately."
            />
            <FeatureCard 
              icon={<BarChart3 className="w-6 h-6" />}
              title="Lead Qualification"
              description="Intelligent logic flows that screen potential clients based on your criteria before they book time."
            />
            <FeatureCard 
              icon={<Lock className="w-6 h-6" />}
              title="Secure Data Handling"
              description="Bank-level encryption for all conversations. SOC2 compliant infrastructure designed for sensitive legal data."
            />
            <FeatureCard 
              icon={<Check className="w-6 h-6" />}
              title="Seamless Booking"
              description="Integrates with your existing calendar (Calendly, Clio, etc.) to book appointments directly from the chat."
            />
          </div>
        </div>
      </section>

      {/* Product Deep Dive */}
      <section className="py-24 container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 h-[400px] flex items-center justify-center border shadow-inner">
             <div className="w-full max-w-sm bg-white rounded-xl shadow-xl overflow-hidden border">
                <div className="bg-primary p-4 text-white flex justify-between items-center">
                  <span className="font-medium">Sofia Agent</span>
                  <span className="text-xs bg-white/20 px-2 py-1 rounded">Online</span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex-shrink-0"></div>
                    <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm">
                      Hi there. I can help with intake for Smith & Associates. What brings you here today?
                    </div>
                  </div>
                   <div className="flex gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0"></div>
                    <div className="bg-primary text-white p-3 rounded-lg rounded-tr-none text-sm">
                      I need to speak with a divorce attorney.
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex-shrink-0"></div>
                    <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm">
                      I understand. To ensure we're the right fit, are there any minor children involved in the marriage?
                    </div>
                  </div>
                </div>
             </div>
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-3xl font-serif font-bold text-primary">Intelligent Conversations, Not Scripts</h2>
            <p className="text-muted-foreground text-lg">
              Unlike rigid button-based chatbots, Sofia uses advanced Natural Language Processing to understand intent and context.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span>Understands complex legal terminology and practice areas</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span>Polite, empathetic tone appropriate for distressed clients</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span>Hand-off to human staff when complexity exceeds thresholds</span>
              </li>
            </ul>
             <Link href="/contact">
              <Button size="lg" className="mt-4">
                Request a Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Future Roadmap */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container">
          <h2 className="text-3xl font-serif font-bold mb-12">Omnichannel Capabilities</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6 rounded-lg bg-white/10 backdrop-blur border border-white/20">
              <h3 className="font-bold text-xl mb-2">Email Automation</h3>
              <p className="text-blue-100 text-sm">Draft responses to incoming email inquiries automatically.</p>
            </div>
            <div className="p-6 rounded-lg bg-white/10 backdrop-blur border border-white/20">
              <h3 className="font-bold text-xl mb-2">WhatsApp / SMS</h3>
              <p className="text-blue-100 text-sm">Meet clients where they are with secure text messaging integration.</p>
            </div>
            <div className="p-6 rounded-lg bg-white/10 backdrop-blur border border-white/20">
              <h3 className="font-bold text-xl mb-2">Client Portals</h3>
              <p className="text-blue-100 text-sm">Provide case status updates securely through a unified portal.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="border-t-4 border-t-primary shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-2 text-primary">
          {icon}
        </div>
        <CardTitle className="font-serif text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
