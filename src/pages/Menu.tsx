import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Flame, Sparkles } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";

export const Menu: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam);
  const [sortBy, setSortBy] = useState<string>("popular");

  // Keep category in sync with URL search params
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setSearchParams(cat === "all" ? {} : { category: cat });
  };

  // Filter categories list
  const categories = [
    { label: "Tất Cả", value: "all" },
    { label: "Signature", value: "signature" },
    { label: "Bánh Giòn (Crispy)", value: "crispy" },
    { label: "Tươi Mát (Fresh)", value: "fresh" },
    { label: "Combos", value: "combo" },
    { label: "Ăn Kèm (Side)", value: "side" },
    { label: "Nước Uống (Drink)", value: "drink" },
    { label: "Vị Cay (Spicy)", value: "spicy" }, // Custom filter
  ];

  // Filtering Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Search Query filter
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    // 2. Category filter
    let matchesCategory = true;
    if (selectedCategory !== "all") {
      if (selectedCategory === "spicy") {
        matchesCategory = product.spicyLevel > 0;
      } else {
        matchesCategory = product.category === selectedCategory;
      }
    }

    return matchesSearch && matchesCategory;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (sortBy === "price-desc") {
      return b.price - a.price;
    }
    if (sortBy === "newest") {
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    }
    // Default popular: best sellers first
    return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl sm:text-5xl font-heading text-nori">
          Menu <span className="text-salmon">SushiTaco</span>
        </h1>
        <p className="text-sm sm:text-base text-nori/60 max-w-xl mx-auto font-body">
          Chọn vị giòn khoái khẩu, nạp thêm topping cá ngừ, cá hồi ngập sốt và cảm nhận vị ngon bùng nổ!
        </p>
      </div>

      {/* Controls Container (Search, Category Scroll, Sort) */}
      <div className="bg-white p-5 rounded-3xl border-2 border-nori shadow-playful space-y-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          {/* Search Box */}
          <div className="relative w-full lg:flex-1">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-nori/40" />
            <input
              type="text"
              placeholder="Tìm kiếm món sushi taco bạn thèm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-nori bg-cream/30 text-nori placeholder:text-nori/40 focus:outline-none focus:ring-2 focus:ring-taco focus:border-nori transition-all font-body"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full lg:w-64 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-nori/60 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-nori bg-cream/30 text-nori font-heading focus:outline-none focus:ring-2 focus:ring-taco focus:border-nori transition-all text-sm appearance-none cursor-pointer"
            >
              <option value="popular">Bán Chạy Nhất 🔥</option>
              <option value="price-asc">Giá: Thấp đến Cao 📈</option>
              <option value="price-desc">Giá: Cao đến Thấp 📉</option>
              <option value="newest">Món Mới Nhất ✨</option>
            </select>
            <div className="absolute right-4 pointer-events-none text-nori/60 font-body text-xs">
              ▼
            </div>
          </div>
        </div>

        {/* Categories Tab Row (Horizontal Scrollable on Mobile) */}
        <div className="border-t border-nori/10 pt-4 overflow-x-auto no-scrollbar -mx-5 px-5">
          <div className="flex gap-2 min-w-max pb-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                className={`px-5 py-2.5 rounded-full border-2 border-nori font-heading text-sm transition-all flex items-center gap-1.5 active:translate-y-[2px] ${
                  selectedCategory === cat.value
                    ? "bg-salmon text-white shadow-[2px_2px_0px_0px_#132118]"
                    : "bg-cream/40 text-nori hover:bg-taco shadow-none"
                }`}
              >
                {cat.value === "spicy" && <Flame className="w-4 h-4 fill-current text-chili" />}
                {cat.value === "signature" && <Sparkles className="w-4 h-4 text-taco fill-taco" />}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white border-2 border-nori rounded-[40px] shadow-playful space-y-4">
          <div className="text-5xl animate-float">🍋🥑</div>
          <h3 className="text-xl font-heading text-nori">Không tìm thấy món ăn phù hợp!</h3>
          <p className="text-sm text-nori/60 font-body max-w-md mx-auto">
            Hổng thấy món nào tên "<strong>{searchQuery}</strong>" hết trơn á. Bạn thử tìm từ khóa khác xem sao nha!
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              handleCategoryChange("all");
            }}
            className="px-6 py-2.5 bg-wasabi text-nori font-heading rounded-full border-2 border-nori shadow-playful hover:translate-y-[-2px] hover:shadow-playful-hover active:translate-y-0 transition-all text-sm"
          >
            Reset Bộ Lọc
          </button>
        </div>
      )}
    </div>
  );
};
