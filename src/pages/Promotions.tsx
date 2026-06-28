import React from "react";
import { Link } from "react-router-dom";
import { Copy, Gift, ArrowRight } from "lucide-react";
import { useToast } from "../components/ui/Toast";
import { PRODUCTS } from "../data/products";

export const Promotions: React.FC = () => {
  const { showToast } = useToast();

  const promos = [
    {
      code: "FREESHIP150K",
      title: "Miễn phí vận chuyển",
      description: "Freeship tối đa 20.000đ cho đơn hàng F&B có giá trị từ 150.000đ trở lên.",
      tag: "Áp dụng tự động",
      color: "bg-wasabi/20 border-wasabi/80 text-nori",
    },
    {
      code: "GENZPARTY",
      title: "Tiệc Tùng Thả Ga - Giảm 10%",
      description: "Giảm 10% trực tiếp khi đặt Gen Z Party Box (8 Sushi Taco + 2 Khoai chiên).",
      tag: "Độc quyền Party Box",
      color: "bg-taco/20 border-taco/80 text-nori",
    },
    {
      code: "TACONIGHT",
      title: "Taco Vui Đêm Muộn - Tặng Nước",
      description: "Tặng ngay 1 ly Yuzu Lime Soda mát lạnh cho đơn từ 2 Sushi Taco sau 19h00.",
      tag: "Áp dụng từ 19:00",
      color: "bg-salmon/10 border-salmon/40 text-nori",
    },
  ];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast(`Đã sao chép mã giảm giá ${code}! Dùng ngay thôi bạn ơi 🎟️`);
  };

  const comboItems = PRODUCTS.filter((p) => p.category === "combo");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-5xl font-heading text-nori">
          Khuyến Mãi <span className="text-salmon">Hot Nhất</span>
        </h1>
        <p className="text-sm text-nori/60 max-w-md mx-auto font-body">
          Săn coupon giảm giá xịn sò, gom combo ăn no nê siêu hời cùng SushiTaco nhé.
        </p>
      </div>

      {/* Promos grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-heading text-nori flex items-center gap-1.5">
          🎟️ Săn Mã Giảm Giá
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promos.map((promo, idx) => (
            <div
              key={idx}
              className={`border-2 rounded-3xl p-6 flex flex-col justify-between shadow-playful relative bg-white ${promo.color.split(" ")[1]}`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-heading bg-cream border border-nori/30 px-2 py-0.5 rounded-full">
                    {promo.tag}
                  </span>
                  <Gift className="w-5 h-5 text-salmon shrink-0" />
                </div>
                <h3 className="text-xl font-heading text-nori">{promo.title}</h3>
                <p className="text-xs text-nori/70 font-body leading-relaxed">
                  {promo.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-nori/5 flex items-center justify-between gap-4">
                <div className="bg-cream border-2 border-dashed border-nori px-3 py-1.5 rounded-xl font-heading text-sm text-nori">
                  {promo.code}
                </div>
                <button
                  onClick={() => handleCopyCode(promo.code)}
                  className="px-4 py-2 bg-salmon hover:bg-salmon-dark text-white font-heading text-xs rounded-xl border-2 border-nori shadow-playful active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-1 shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Sao Chép
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Combos section */}
      <div className="space-y-6 pt-8 border-t-2 border-dashed border-nori/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h2 className="text-2xl font-heading text-nori flex items-center gap-1.5">
            🍱 Các Combo Siêu Tiết Kiệm
          </h2>
          <Link to="/menu?category=combo" className="text-sm font-heading text-salmon hover:underline flex items-center gap-1">
            Xem tất cả combo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {comboItems.map((combo) => (
            <div
              key={combo.id}
              className="bg-white border-2 border-nori rounded-3xl p-5 shadow-playful flex flex-col justify-between"
            >
              <div className="space-y-4">
                <img
                  src={combo.image}
                  alt={combo.name}
                  className="w-full h-40 object-cover rounded-2xl border border-nori/10"
                />
                <h3 className="text-lg font-heading text-nori">{combo.name}</h3>
                <p className="text-xs text-nori/60 font-body line-clamp-2">
                  {combo.shortDescription}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-nori/5">
                  {combo.ingredients.map((ing, idx) => (
                    <div key={idx} className="text-[11px] text-nori/80 font-body flex items-center gap-1.5">
                      <span className="text-wasabi-dark font-bold">✔</span> {ing}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-nori/5 flex items-center justify-between">
                <div>
                  {combo.oldPrice && (
                    <span className="text-xs text-nori/45 line-through font-heading block">
                      {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(combo.oldPrice)}
                    </span>
                  )}
                  <span className="font-heading text-lg text-salmon">
                    {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(combo.price)}
                  </span>
                </div>
                <Link to={`/menu/${combo.slug}`}>
                  <button className="px-4 py-2 bg-wasabi hover:bg-wasabi-dark text-nori font-heading text-xs rounded-xl border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all">
                    Đặt Ngay ➔
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
