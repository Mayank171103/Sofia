import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Search, FileText, HelpCircle, MessageCircle } from "lucide-react";
import { Link } from "wouter";

export default function Support() {
  return (
    <div className="pt-10 pb-24">
      <section className="bg-primary py-20 text-center text-primary-foreground mb-12">
        <div className="container max-w-3xl space-y-6">
          <h1 className="text-3xl md:text-5xl font-serif font-bold">How can we help?</h1>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              className="pl-10 h-12 bg-white text-foreground border-none placeholder:text-muted-foreground/70" 
              placeholder="Search knowledge base..." 
            />
          </div>
        </div>
      </section>

      <section className="container">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer">
            <CardHeader className="text-center">
              <FileText className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle>Documentation</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              Detailed guides on configuring your AI agent, managing users, and reading analytics.
            </CardContent>
          </Card>
          
          <Card className="hover:border-primary/50 transition-colors cursor-pointer">
            <CardHeader className="text-center">
              <HelpCircle className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle>FAQs</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              Answers to common questions about billing, security compliance, and integrations.
            </CardContent>
          </Card>

          <Card className="hover:border-primary/50 transition-colors cursor-pointer">
            <CardHeader className="text-center">
              <MessageCircle className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle>Community</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              Connect with other legal ops professionals using Sofia to share best practices.
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-2xl font-serif font-bold text-primary">Popular Articles</h2>
          <div className="space-y-4">
            {['How to upload new PDF intake forms', 'Connecting your Outlook Calendar', 'Understanding the monthly analytics report', 'Adding a new user to the dashboard'].map((article, i) => (
              <div key={i} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors flex justify-between items-center cursor-pointer group">
                <span className="font-medium group-hover:text-primary transition-colors">{article}</span>
                <span className="text-muted-foreground text-sm">Read More &rarr;</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-muted/30 p-12 rounded-2xl text-center max-w-4xl mx-auto border">
          <h2 className="text-2xl font-serif font-bold text-primary mb-4">Still need help?</h2>
          <p className="text-muted-foreground mb-8">Our support team is available Mon-Fri, 9am-6pm EST.</p>
          <Link href="/contact">
            <Button size="lg">Contact Support Team</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
