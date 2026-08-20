import { Info } from "lucide-react";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-transparent py-20 px-4">
      <div className="max-w-3xl mx-auto">
        {children}

        <div className="mt-12 border border-[var(--line)] bg-[var(--face)] p-4 flex gap-3">
          <Info className="h-4 w-4 text-[var(--ink-4)] shrink-0 mt-0.5" />
          <p className="text-xs text-[var(--ink-4)] leading-relaxed">
            Individual products and services operated by TabsirCG Web & AI
            Solutions LLC may have their own additional terms, privacy policies,
            and refund policies. Where product-specific policies exist, they
            take precedence over these general policies for that product.
          </p>
        </div>
      </div>
    </div>
  );
}
