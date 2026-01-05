import { useState } from "react";
import { Search, CheckCircle2, XCircle, Copy, Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateIMEI, parseIMEI, getReportingBody } from "@/lib/imei";
import { useToast } from "@/hooks/use-toast";

const IMEIChecker = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{
    isValid: boolean;
    tac: string;
    serialNumber: string;
    checkDigit: string;
    reportingBody: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 15);
    setInput(value);
    setError("");
    setResult(null);
    setCopied(false);
  };

  const handleCheck = () => {
    if (!input) {
      setError("Please enter a 15-digit IMEI");
      return;
    }

    if (input.length !== 15) {
      setError("IMEI must be exactly 15 digits");
      return;
    }

    const isValid = validateIMEI(input);
    const parsed = parseIMEI(input);
    const reportingBody = getReportingBody(parsed.reportingBodyId);

    setResult({
      isValid,
      tac: parsed.tac,
      serialNumber: parsed.serialNumber,
      checkDigit: parsed.checkDigit,
      reportingBody,
    });
    setError("");
  };

  const handleCopy = async () => {
    if (!input) return;

    try {
      await navigator.clipboard.writeText(input);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "IMEI copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy manually",
        variant: "destructive",
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCheck();
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            15-Digit IMEI
          </label>
          <div className="relative">
            <Input
              type="text"
              inputMode="numeric"
              placeholder="Enter 15 digits..."
              value={input}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className="h-14 text-xl font-mono text-center tracking-widest bg-secondary border-border focus:border-primary focus:ring-primary/20 transition-all pr-12"
              maxLength={15}
            />
            {input && (
              <Button
                onClick={handleCopy}
                size="sm"
                variant="ghost"
                className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-primary/10 hover:text-primary transition-all"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-success" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            )}
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{error && <span className="text-destructive">{error}</span>}</span>
            <span>{input.length}/15 digits</span>
          </div>
        </div>

        {/* Check Button */}
        <Button
          onClick={handleCheck}
          disabled={input.length !== 15}
          className="w-full h-12 text-base font-semibold gap-2 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200"
        >
          <Search className="w-4 h-4" />
          Check IMEI
        </Button>
      </div>

      {/* Result Section */}
      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 space-y-4">
          {/* Validation Status */}
          <div
            className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 ${
              result.isValid
                ? "bg-success/10 border-success/50"
                : "bg-destructive/10 border-destructive/50"
            }`}
          >
            {result.isValid ? (
              <>
                <CheckCircle2 className="w-6 h-6 text-success" />
                <span className="text-lg font-semibold text-success">Valid IMEI</span>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6 text-destructive" />
                <span className="text-lg font-semibold text-destructive">Invalid IMEI</span>
              </>
            )}
          </div>

          {/* IMEI Breakdown */}
          <div className="bg-secondary rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-3">
              <Info className="w-4 h-4" />
              IMEI Structure
            </div>

            <div className="grid gap-3">
              <div className="flex justify-between items-center py-2 px-3 bg-card rounded-lg">
                <span className="text-sm text-muted-foreground">TAC (Type Allocation Code)</span>
                <span className="font-mono text-primary font-semibold">{result.tac}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 px-3 bg-card rounded-lg">
                <span className="text-sm text-muted-foreground">Serial Number</span>
                <span className="font-mono text-foreground font-semibold">{result.serialNumber}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 px-3 bg-card rounded-lg">
                <span className="text-sm text-muted-foreground">Check Digit</span>
                <span className="font-mono text-primary font-semibold">{result.checkDigit}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 px-3 bg-card rounded-lg">
                <span className="text-sm text-muted-foreground">Reporting Body</span>
                <span className="text-sm text-foreground font-medium">{result.reportingBody}</span>
              </div>
            </div>
          </div>

          {/* Device Info Notice */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20">
            <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">Device Information Coming Soon</p>
              <p className="text-xs text-muted-foreground">
                We're building a comprehensive device database to provide detailed manufacturer, model, and specification data based on your IMEI. Stay tuned!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IMEIChecker;
