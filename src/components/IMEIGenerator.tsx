import { useState } from "react";
import { Copy, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { generateFullIMEI, isValidInput } from "@/lib/imei";
import { useToast } from "@/hooks/use-toast";

const IMEIGeneratorForm = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 14);
    setInput(value);
    setError("");
    setResult("");
    setCopied(false);
  };

  const handleGenerate = () => {
    if (!input) {
      setError("Please enter a 14-digit IMEI");
      return;
    }

    if (!isValidInput(input)) {
      setError("IMEI must be exactly 14 digits");
      return;
    }

    try {
      const fullIMEI = generateFullIMEI(input);
      setResult(fullIMEI);
      setError("");
    } catch (err) {
      setError("Invalid IMEI format");
    }
  };

  const handleCopy = async () => {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result);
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
      handleGenerate();
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            14-Digit IMEI
          </label>
          <Input
            type="text"
            inputMode="numeric"
            placeholder="Enter 14 digits..."
            value={input}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            className="h-14 text-xl font-mono text-center tracking-widest bg-secondary border-border focus:border-primary focus:ring-primary/20 transition-all"
            maxLength={14}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{error && <span className="text-destructive">{error}</span>}</span>
            <span>{input.length}/14 digits</span>
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={input.length !== 14}
          className="w-full h-12 text-base font-semibold gap-2 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200"
        >
          Generate Check Digit
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Result Section */}
      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Complete 15-Digit IMEI
            </label>
            <div className="relative group">
              <div className="h-16 bg-secondary rounded-xl border-2 border-primary/50 flex items-center justify-center glow-border">
                <span className="font-mono text-2xl tracking-[0.2em] text-foreground">
                  {result.slice(0, 14)}
                  <span className="text-primary font-bold">{result.slice(14)}</span>
                </span>
              </div>
              
              {/* Copy Button */}
              <Button
                onClick={handleCopy}
                size="sm"
                variant="ghost"
                className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-primary/10 hover:text-primary transition-all"
              >
                {copied ? (
                  <Check className="w-5 h-5 text-success" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </Button>
            </div>
            <p className="text-xs text-center text-muted-foreground">
              Check digit: <span className="text-primary font-bold">{result.slice(14)}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default IMEIGeneratorForm;
