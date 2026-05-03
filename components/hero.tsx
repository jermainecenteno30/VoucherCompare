import { Badge } from "@/components/ui/badge";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="border-b border-border bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <Badge variant="secondary" className="mb-4">
          <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
          Updated Daily
        </Badge>
        <h1 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Find the Best Food Delivery Vouchers
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Compare vouchers from Grab and Foodpanda to find the lowest final
          price after discounts and delivery fees.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="flex items-center gap-2 rounded-full bg-grab/10 px-4 py-2">
            <div className="h-3 w-3 rounded-full bg-grab" />
            <span className="text-sm font-medium text-foreground">Grab</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-foodpanda/10 px-4 py-2">
            <div className="h-3 w-3 rounded-full bg-foodpanda" />
            <span className="text-sm font-medium text-foreground">
              Foodpanda
            </span>
          </div>
        </div>
        <a
          href="#vouchers"
          className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Scroll to see vouchers
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
