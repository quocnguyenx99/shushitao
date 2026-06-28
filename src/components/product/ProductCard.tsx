import React from "react";
import { Link } from "react-router-dom";
import { Plus, Flame, Sparkles } from "lucide-react";
import type { Product } from "../../data/products";
import { useCartStore } from "../../store/cartStore";
import { useToast } from "../ui/Toast";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCartStore();
  const { showToast } = useToast();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Default choices for quick add: regular size, mayo_cay sauce, no extra toppings
    const defaultSauce = product.category === "drink" ? "none" : "mayo_cay";
    addItem(product, 1, "regular", defaultSauce, []);
    showToast(`Đã thêm ${product.name} vào giỏ hàng nha! 🍣🌮`);
  };

  // Render Spicy Level flames
  const renderSpicyLevel = (level: number) => {
    if (level === 0) return null;
    return (
      <div className="flex items-center gap-0.5 text-chili bg-chili/10 px-2 py-0.5 rounded-full border border-chili/25">
        <Flame className="w-3.5 h-3.5 fill-chili" />
        <span className="text-[10px] font-heading">Cay Lvl {level}</span>
      </div>
    );
  };

  // Get tag color variant
  const getTagColor = (tag: string) => {
    const t = tag.toLowerCase();
    if (t.includes("best") || t.includes("bán chạy")) return "bg-taco border-nori text-nori";
    if (t.includes("spicy") || t.includes("cay")) return "bg-chili text-white border-nori";
    if (t.includes("new") || t.includes("mới")) return "bg-wasabi text-nori border-nori";
    if (t.includes("combo")) return "bg-salmon text-white border-nori";
    return "bg-white text-nori border-nori";
  };

  return (
    <Link
      to={`/menu/${product.slug}`}
      className="group bg-white rounded-3xl border-2 border-nori shadow-playful hover:shadow-playful-lg hover:translate-x-[-4px] hover:translate-y-[-4px] active:translate-x-0 active:translate-y-0 active:shadow-playful transition-all duration-300 flex flex-col overflow-hidden h-full"
    >
      {/* Image and Badges */}
      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-nori bg-cream">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Floating Tags */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className={`px-2.5 py-1 text-[10px] font-heading border border-nori rounded-full uppercase tracking-wider shadow-[1px_1px_0px_0px_#132118] ${getTagColor(
                tag
              )}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Best seller sticker overlay */}
        {product.isBestSeller && (
          <div className="absolute top-3 right-3 bg-salmon text-white p-1.5 rounded-full border border-nori shadow-[2px_2px_0px_0px_#132118] rotate-[10deg] animate-pulse-slow">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
        )}
      </div>

      {/* Product info */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Category & Spicy */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-heading text-nori/50 uppercase tracking-widest">
            {product.category}
          </span>
          {renderSpicyLevel(product.spicyLevel)}
        </div>

        {/* Name */}
        <h3 className="font-heading text-lg sm:text-xl text-nori group-hover:text-salmon transition-colors mb-1 truncate">
          {product.name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-nori/60 font-body line-clamp-2 mb-4 flex-1">
          {product.shortDescription}
        </p>

        {/* Footer Area: Price & Action */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-nori/5">
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-xs text-nori/40 line-through font-heading">
                {formatPrice(product.oldPrice)}
              </span>
            )}
            <span className="text-base sm:text-lg font-heading text-salmon">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            onClick={handleQuickAdd}
            className="w-10 h-10 bg-wasabi hover:bg-wasabi-dark text-nori rounded-xl border-2 border-nori shadow-playful hover:shadow-playful-hover active:translate-y-[2px] transition-all flex items-center justify-center shrink-0"
            title="Thêm nhanh vào giỏ hàng"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </Link>
  );
};
