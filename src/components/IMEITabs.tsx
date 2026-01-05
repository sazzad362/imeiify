import { Smartphone, Calculator, Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import IMEIGeneratorForm from "./IMEIGenerator";
import IMEIChecker from "./IMEIChecker";

const IMEITabs = () => {
  return (
    <div className="w-full max-w-md mx-auto">
      {/* Card */}
      <div className="bg-card border border-border rounded-2xl p-8 glow-border">
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Smartphone className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            IMEI<span className="text-primary">ify</span>
          </h1>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="generator" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 bg-secondary">
            <TabsTrigger 
              value="generator" 
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Calculator className="w-4 h-4" />
              Generator
            </TabsTrigger>
            <TabsTrigger 
              value="checker"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Search className="w-4 h-4" />
              Checker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generator" className="mt-0">
            <p className="text-muted-foreground text-center mb-6 text-sm">
              Enter 14-digit IMEI to generate the check digit
            </p>
            <IMEIGeneratorForm />
          </TabsContent>

          <TabsContent value="checker" className="mt-0">
            <p className="text-muted-foreground text-center mb-6 text-sm">
              Validate and analyze a 15-digit IMEI
            </p>
            <IMEIChecker />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-muted-foreground mt-6">
        Uses the Luhn algorithm for IMEI validation
      </p>
    </div>
  );
};

export default IMEITabs;
