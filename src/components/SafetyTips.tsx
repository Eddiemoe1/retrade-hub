import { Shield, Eye, MapPin, CreditCard, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const safetyTips = [
  {
    icon: Eye,
    title: "Meet in Public",
    description: "Always meet buyers/sellers in safe, public locations during daylight hours."
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "Use secure payment methods. Never share your financial information."
  },
  {
    icon: AlertTriangle,
    title: "Be Cautious",
    description: "If a deal seems too good to be true, it probably is. Trust your instincts."
  },
  {
    icon: CheckCircle2,
    title: "Verify Items",
    description: "Always inspect items thoroughly before making a purchase."
  }
];

const SafetyTips = () => {
  return (
    <section className="py-8 bg-accent/30">
      <div className="container px-4">
        <div className="flex items-center gap-2 mb-6">
          <Shield className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-bold">Safety Tips</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {safetyTips.map((tip) => {
            const Icon = tip.icon;
            return (
              <Card key={tip.title} className="border-primary/20">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    
                    <CardTitle className="text-base">{tip.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{tip.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SafetyTips;
