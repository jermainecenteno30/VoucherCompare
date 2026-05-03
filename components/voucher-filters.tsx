"use client";

import { Button } from "@/components/ui/button";
import { Platform } from "@/lib/types";
import { cn } from "@/lib/utils";

interface VoucherFiltersProps {
  selectedPlatform: Platform | "all";
  onPlatformChange: (platform: Platform | "all") => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
}

export function VoucherFilters({
  selectedPlatform,
  onPlatformChange,
  selectedCategory,
  onCategoryChange,
  categories,
}: VoucherFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Platform Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground mr-2">
          Platform:
        </span>
        <Button
          variant={selectedPlatform === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => onPlatformChange("all")}
          className="rounded-full"
        >
          All
        </Button>
        <Button
          variant={selectedPlatform === "grab" ? "default" : "outline"}
          size="sm"
          onClick={() => onPlatformChange("grab")}
          className={cn(
            "rounded-full",
            selectedPlatform === "grab" && "bg-grab hover:bg-grab/90"
          )}
        >
          Grab
        </Button>
        <Button
          variant={selectedPlatform === "foodpanda" ? "default" : "outline"}
          size="sm"
          onClick={() => onPlatformChange("foodpanda")}
          className={cn(
            "rounded-full",
            selectedPlatform === "foodpanda" && "bg-foodpanda hover:bg-foodpanda/90"
          )}
        >
          Foodpanda
        </Button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground mr-2">
          Category:
        </span>
        <Button
          variant={selectedCategory === "all" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onCategoryChange("all")}
          className="rounded-full"
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onCategoryChange(category)}
            className="rounded-full"
          >
            {category}
          </Button>
        ))}
      </div>
    </div>
  );
}
