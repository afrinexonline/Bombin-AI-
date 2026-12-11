"use client";

import { Package, Tag } from "lucide-react";
import { products } from "../lib/dashboardData";
import EmptyState from "./EmptyState";
import { CardHeader } from "./CardHeader";

export default function ProductCatalog() {
  return (
    <div className="glass-card dash-card animate-fade-up delay-3" id="product-catalog">
      <CardHeader icon={Package} title="Product Catalog" subtitle="Inventory pricing sheet" />

      {/* Product List */}
      <div className="flex-1 flex flex-col space-y-1 overflow-y-auto">
        {products.length === 0 && (
          <EmptyState
            title="No products yet"
            icon={Package}
            message="Your products and prices will appear here once catalogue setup is available."
          />
        )}
        {products.map((product, index) => (
          <div
            key={index}
            className="product-row flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-all"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate" style={{ color: "var(--text-primary)" }}>
                {product.name}
              </p>
              <span
                className="glass-pill inline-flex items-center gap-1 px-2 py-0.5 mt-1 text-[10px] font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                <Tag className="w-2.5 h-2.5" />
                {product.category}
              </span>
            </div>
            <p className="text-sm font-semibold text-cyan glow-text-sm whitespace-nowrap">
              {product.price}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        className="mt-4 pt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5"
        style={{ borderTop: "1px solid var(--border-card)" }}
      >
        <span className="text-[11px] font-medium" style={{ color: "var(--text-dimmed)" }}>
          {products.length} items in catalog
        </span>
        <div className="flex items-center gap-1.5">
          <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ background: "var(--text-dimmed)" }} />
          <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
            WhatsApp catalogue sync coming soon
          </span>
        </div>
      </div>
    </div>
  );
}
