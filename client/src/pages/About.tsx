import { Card, CardContent } from "@/components/ui/card";
import abstractBg from "@assets/generated_images/subtle_tech_abstract_background.png";

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img src={abstractBg} alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our Mission</h1>
          <p className="text-xl md:text-2xl font-light leading-relaxed text-blue-100">
            To empower legal professionals with secure AI technology that enhances client relationships, protects confidentiality, and drives practice growth.
          </p>
        </div>
      </section>

      {/* Story / Context */}
      <section className="py-24 container">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-primary">Why Sofia?</h2>
            <div className="w-20 h-1 bg-primary/20"></div>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We started Sofia AI Consulting because we saw a dangerous gap in the market. Law firms were being sold generic, insecure chatbots that hallucinated legal advice and put attorney-client privilege at risk.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We built Sofia differently. We combined deep legal tech expertise with state-of-the-art AI engineering to create a solution that puts <strong className="text-primary font-medium">security and accuracy first</strong>.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-muted/20 p-6 rounded-xl border">
              <h3 className="text-4xl font-bold text-primary mb-2">100%</h3>
              <p className="text-sm text-muted-foreground">Focused on Legal</p>
            </div>
            <div className="bg-muted/20 p-6 rounded-xl border">
              <h3 className="text-4xl font-bold text-primary mb-2">SOC2</h3>
              <p className="text-sm text-muted-foreground">Type II Compliant</p>
            </div>
             <div className="bg-muted/20 p-6 rounded-xl border">
              <h3 className="text-4xl font-bold text-primary mb-2">24/7</h3>
              <p className="text-sm text-muted-foreground">Support & Uptime</p>
            </div>
             <div className="bg-muted/20 p-6 rounded-xl border">
              <h3 className="text-4xl font-bold text-primary mb-2">50+</h3>
              <p className="text-sm text-muted-foreground">Firms Automated</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted/20">
        <div className="container">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-16">Core Principles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard 
              title="Privacy First"
              text="We believe client data is sacred. Our architecture is designed with 'privacy by default', ensuring data isolation and strict access controls."
            />
            <ValueCard 
              title="Accuracy Over Speed"
              text="In law, 'mostly right' is wrong. We tune our models to prioritize accuracy and to admit when they don't know an answer rather than guessing."
            />
            <ValueCard 
              title="Human-Centric AI"
              text="Technology should amplify human expertise, not replace it. Our tools are designed to handle the mundane so attorneys can focus on the complex."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({ title, text }: { title: string, text: string }) {
  return (
    <Card className="border-none shadow-md bg-background">
      <CardContent className="pt-8 px-8 pb-8 text-center space-y-4">
        <h3 className="font-serif font-bold text-xl text-primary">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{text}</p>
      </CardContent>
    </Card>
  );
}
