import React from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowLeft, CreditCard } from "lucide-react";
import { useCartStore, SIZE_LABELS, SAUCE_LABELS, TOPPING_LABELS } from "../store/cartStore";

export const CartPage: React.FC = () => {
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const subtotal = getTotalPrice();
  const shippingFee = subtotal >= 150000 ? 0 : subtotal > 0 ? 20000 : 0;
  const total = subtotal + shippingFee;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl sm:text-5xl font-heading text-nori">Chi Tiết Giỏ Hàng</h1>
        <p className="text-sm text-nori/60 mt-1 font-body">Xem lại danh sách món ngon bạn đã chọn trước khi đặt hàng.</p>
      </div>

      {items.length === 0 ? (
        /* Empty Cart State */
        <div className="bg-white border-2 border-nori rounded-[40px] shadow-playful p-10 sm:p-20 text-center space-y-6">
          <div className="text-7xl animate-float">🌮🍍</div>
          <h2 className="text-2xl font-heading text-nori">Giỏ đang đói bụng nè!</h2>
          <p className="text-sm text-nori/60 max-w-sm mx-auto font-body">
            Hình như bạn chưa thêm món sushi taco ngon lành nào vào giỏ cả. Khám phá menu và lựa món ngon thôi nào!
          </p>
          <Link to="/menu">
            <button className="px-8 py-3.5 bg-wasabi text-nori font-heading rounded-full border-2 border-nori shadow-playful hover:translate-y-[-2px] hover:shadow-playful-hover transition-all">
              Đi Chọn Món Ngay Thôi
            </button>
          </Link>
        </div>
      ) : (
        /* Cart List and Summary Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items List (Left) */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white border-2 border-nori rounded-3xl p-5 shadow-playful flex flex-col sm:flex-row items-center gap-4 relative"
              >
                {/* Product Image */}
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-24 h-24 object-cover rounded-2xl border-2 border-nori shrink-0 bg-cream"
                />

                {/* Product details */}
                <div className="flex-1 min-w-0 text-center sm:text-left space-y-1">
                  <h3 className="font-heading text-lg sm:text-xl text-nori truncate">
                    {item.product.name}
                  </h3>

                  {/* Pricing details */}
                  <p className="text-sm text-salmon font-heading">
                    Đơn giá: {formatPrice(item.customPrice)}
                  </p>

                  {/* Customized Options details */}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
                    <span className="text-[10px] font-heading bg-cream border border-nori/30 px-2 py-0.5 rounded-full">
                      Size: {SIZE_LABELS[item.size]}
                    </span>
                    <span className="text-[10px] font-heading bg-cream border border-nori/30 px-2 py-0.5 rounded-full">
                      Sốt: {SAUCE_LABELS[item.sauce]}
                    </span>
                    {item.toppings.map((top) => (
                      <span
                        key={top}
                        className="text-[10px] font-heading bg-wasabi/20 border border-wasabi/60 px-2 py-0.5 rounded-full text-nori"
                      >
                        + {TOPPING_LABELS[top]?.split(" (+")[0] || top}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quantity Control & Total */}
                <div className="flex items-center gap-6 shrink-0 mt-3 sm:mt-0">
                  {/* Quantity */}
                  <div className="flex items-center border-2 border-nori rounded-xl bg-cream overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-nori/5 text-nori"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 font-heading text-base text-nori">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-nori/5 text-nori"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Total price for this line item */}
                  <div className="text-right min-w-[90px] hidden sm:block">
                    <span className="text-xs text-nori/40 font-heading block">Tổng cộng</span>
                    <span className="font-heading text-base text-nori">
                      {formatPrice(item.customPrice * item.quantity)}
                    </span>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute top-4 right-4 sm:static text-nori/30 hover:text-chili p-2 hover:bg-cream rounded-xl border border-transparent hover:border-nori/20 transition-all active:scale-95"
                  title="Xóa sản phẩm"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}

            {/* Back button link */}
            <div className="pt-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-1.5 text-sm font-heading text-nori hover:text-salmon transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Tiếp tục lựa món ngon khác
              </Link>
            </div>
          </div>

          {/* Cart Summary (Right) */}
          <div className="lg:col-span-4 bg-white border-2 border-nori rounded-3xl p-6 shadow-playful space-y-6">
            <h3 className="text-xl font-heading text-nori border-b-2 border-nori/5 pb-3">
              Tóm Tắt Đơn Hàng
            </h3>

            <div className="space-y-3 font-heading text-sm text-nori">
              <div className="flex justify-between">
                <span>Số lượng món:</span>
                <span>{getTotalItems()} sản phẩm</span>
              </div>
              <div className="flex justify-between">
                <span>Tạm tính tiền:</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-nori/60">
                <span>Phí giao hàng:</span>
                <span>{shippingFee === 0 ? "Miễn phí" : formatPrice(shippingFee)}</span>
              </div>

              {subtotal < 150000 && (
                <div className="bg-taco/10 border border-taco p-3 rounded-xl text-xs text-nori/80 font-body leading-relaxed">
                  💡 Bạn chỉ cần mua thêm <strong>{formatPrice(150000 - subtotal)}</strong> nữa là được áp dụng ưu đãi <strong>FREESHIP</strong> giao hàng rồi nha!
                </div>
              )}

              <div className="flex justify-between text-lg border-t-2 border-nori/10 pt-4 font-heading text-nori">
                <span>Tổng tiền thanh toán:</span>
                <span className="text-salmon font-bold">{formatPrice(total)}</span>
              </div>
            </div>

            <Link to="/checkout" className="block w-full pt-2">
              <button className="w-full py-4 bg-salmon text-white font-heading text-base rounded-full border-2 border-nori shadow-playful hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-playful-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2">
                <CreditCard className="w-5 h-5 shrink-0" />
                Tiến Hành Đặt Món
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
