import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Plus, Minus, Flame, ShoppingBag, ArrowLeft } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useCartStore, calculateItemUnitPrice, SIZE_LABELS, SAUCE_LABELS, TOPPING_LABELS, TOPPING_PRICES } from "../store/cartStore";
import { useToast } from "../components/ui/Toast";
import { ProductCard } from "../components/product/ProductCard";

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const { addItem } = useCartStore();
  const { showToast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState<"regular" | "big_mood">("regular");
  const [sauce, setSauce] = useState<"mayo_cay" | "wasabi_mayo" | "teriyaki" | "chipotle" | "none">("mayo_cay");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);

  // Scroll to top when slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);
    setSize("regular");
    setSauce(product?.category === "drink" ? "none" : "mayo_cay");
    setSelectedToppings([]);
  }, [slug, product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="text-6xl animate-float">🥑🌶️</div>
        <h2 className="text-3xl font-heading text-nori">Không tìm thấy món ăn!</h2>
        <p className="text-sm text-nori/60 max-w-sm mx-auto font-body">
          Món ngon này hình như đã trốn đi đâu mất tiêu rồi. Vui lòng kiểm tra lại đường dẫn nha!
        </p>
        <Link to="/menu">
          <button className="px-6 py-2.5 bg-salmon text-white font-heading rounded-full border-2 border-nori shadow-playful hover:translate-y-[-2px] transition-all">
            Quay lại Menu
          </button>
        </Link>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const handleToppingToggle = (topping: string) => {
    setSelectedToppings((prev) =>
      prev.includes(topping) ? prev.filter((t) => t !== topping) : [...prev, topping]
    );
  };

  const unitPrice = calculateItemUnitPrice(product.price, size, selectedToppings);
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addItem(product, quantity, size, sauce, selectedToppings);
    showToast(`Đã thêm ${quantity} x ${product.name} vào giỏ hàng thành công! 🌮🍣`);
  };

  // Get cross-sell recommendations: filter sides or drinks (max 3 items, excluding current item)
  const recommendations = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === "side" || p.category === "drink")
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Back button */}
      <div>
        <Link
          to="/menu"
          className="inline-flex items-center gap-1.5 text-sm font-heading text-nori/60 hover:text-salmon transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại danh sách món ngon
        </Link>
      </div>

      {/* Product Details Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Image */}
        <div className="lg:col-span-6 relative">
          <div className="aspect-[4/3] rounded-[40px] overflow-hidden border-4 border-nori shadow-playful-lg bg-white">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative stickers */}
          {product.isBestSeller && (
            <div className="absolute top-4 right-4 bg-taco text-nori font-heading text-xs px-3 py-1.5 rounded-xl border-2 border-nori shadow-playful rotate-[15deg] animate-pulse-slow">
              Best Seller 🔥
            </div>
          )}
          {product.isNew && (
            <div className="absolute top-4 left-4 bg-wasabi text-nori font-heading text-xs px-3 py-1.5 rounded-xl border-2 border-nori shadow-playful rotate-[-10deg]">
              Món Mới 🎉
            </div>
          )}
        </div>

        {/* Right Column: Customization Forms */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            {/* Category tag */}
            <span className="text-xs font-heading text-salmon uppercase tracking-widest block mb-1">
              {product.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-heading text-nori">{product.name}</h1>
            <p className="text-xl font-heading text-salmon mt-2">{formatPrice(product.price)}</p>
          </div>

          <div className="border-t-2 border-dashed border-nori/10 pt-4">
            <h3 className="font-heading text-sm text-nori uppercase tracking-wider mb-2">Mô tả món ăn</h3>
            <p className="text-sm font-body text-nori/70 leading-relaxed">{product.description}</p>
          </div>

          {/* Ingredients list */}
          <div className="bg-white p-4 rounded-2xl border-2 border-nori shadow-playful space-y-2">
            <h3 className="font-heading text-sm text-nori uppercase tracking-wider">Thành phần chính</h3>
            <div className="flex flex-wrap gap-2">
              {product.ingredients.map((ing) => (
                <span key={ing} className="bg-cream/50 text-nori font-heading text-xs px-2.5 py-1 rounded-lg border border-nori/20">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Spicy Level indicator */}
          {product.spicyLevel > 0 && (
            <div className="flex items-center gap-2">
              <span className="font-heading text-sm text-nori">Độ cay:</span>
              <div className="flex items-center gap-1">
                {[...Array(3)].map((_, i) => (
                  <Flame
                    key={i}
                    className={`w-5 h-5 ${
                      i < product.spicyLevel ? "text-chili fill-chili" : "text-nori/20"
                    }`}
                  />
                ))}
                <span className="text-xs font-heading text-nori/60 ml-1">
                  {product.spicyLevel === 1 && "(Hơi cay nhẹ thôi)"}
                  {product.spicyLevel === 2 && "(Cay vừa nha, ngon lắm)"}
                  {product.spicyLevel === 3 && "(Cay nồng bốc khói nha!)"}
                </span>
              </div>
            </div>
          )}

          {/* CUSTOMIZATIONS */}
          <div className="space-y-6 pt-4 border-t border-nori/10">
            {/* 1. Size Selection */}
            {product.category !== "drink" && product.category !== "side" && (
              <div className="space-y-2.5">
                <span className="font-heading text-sm text-nori block">1. Chọn Kích Cỡ (Size):</span>
                <div className="grid grid-cols-2 gap-4">
                  {(["regular", "big_mood"] as const).map((sz) => (
                    <label
                      key={sz}
                      className={`px-4 py-3 rounded-2xl border-2 border-nori font-heading text-sm text-center cursor-pointer transition-all active:translate-y-[1px] ${
                        size === sz
                          ? "bg-wasabi text-nori shadow-playful"
                          : "bg-white text-nori hover:bg-cream/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="size"
                        checked={size === sz}
                        onChange={() => setSize(sz)}
                        className="sr-only"
                      />
                      {SIZE_LABELS[sz]}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Sauce Selection */}
            {product.category !== "drink" && product.category !== "side" && (
              <div className="space-y-2.5">
                <span className="font-heading text-sm text-nori block">2. Chọn Sốt Fusion:</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {(["mayo_cay", "wasabi_mayo", "teriyaki", "chipotle", "none"] as const).map((sc) => (
                    <label
                      key={sc}
                      className={`px-3 py-2.5 rounded-xl border-2 border-nori font-heading text-xs text-center cursor-pointer transition-all active:translate-y-[1px] ${
                        sauce === sc
                          ? "bg-taco text-nori shadow-playful"
                          : "bg-white text-nori hover:bg-cream/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="sauce"
                        checked={sauce === sc}
                        onChange={() => setSauce(sc)}
                        className="sr-only"
                      />
                      {SAUCE_LABELS[sc]}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Extra Toppings */}
            {product.category !== "drink" && product.category !== "side" && (
              <div className="space-y-2.5">
                <span className="font-heading text-sm text-nori block">3. Thêm Topping Đầy Ụ (Tùy chọn):</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.keys(TOPPING_PRICES).map((topping) => {
                    const isSelected = selectedToppings.includes(topping);
                    return (
                      <label
                        key={topping}
                        className={`px-4 py-3 rounded-2xl border-2 border-nori font-heading text-xs flex justify-between items-center cursor-pointer transition-all ${
                          isSelected
                            ? "bg-salmon text-white shadow-playful"
                            : "bg-white text-nori hover:bg-cream/40"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToppingToggle(topping)}
                          className="sr-only"
                        />
                        <span>{TOPPING_LABELS[topping]?.split(" (+")[0]}</span>
                        <span className={`font-heading ${isSelected ? "text-white" : "text-salmon"}`}>
                          + {formatPrice(TOPPING_PRICES[topping])}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector & Action Button */}
            <div className="pt-6 border-t border-nori/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-heading text-sm text-nori">Số lượng đặt:</span>
                <div className="flex items-center border-2 border-nori rounded-xl bg-white overflow-hidden shadow-playful">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-nori/5 text-nori transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 font-heading text-lg text-nori">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-nori/5 text-nori transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Total display & Add to Cart button */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4">
                <div className="text-center sm:text-left">
                  <span className="text-xs font-heading text-nori/50 uppercase tracking-widest block">Tổng tiền món này</span>
                  <span className="text-3xl font-heading text-salmon">{formatPrice(totalPrice)}</span>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full sm:w-auto px-8 py-4 bg-wasabi hover:bg-wasabi-dark text-nori font-heading text-base sm:text-lg rounded-full border-2 border-nori shadow-playful hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-playful-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5 shrink-0" />
                  Thêm Vào Giỏ Hàng
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Cross-Sells: Gợi ý món ăn kèm */}
      {recommendations.length > 0 && (
        <div className="border-t-2 border-dashed border-nori/10 pt-16 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-heading text-nori">Ăn ngon hơn khi dùng kèm! 🍟🥤</h2>
            <p className="text-sm text-nori/60 font-body">Mấy món ăn kèm với đồ uống này giải nhiệt siêu tốt á.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {recommendations.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
