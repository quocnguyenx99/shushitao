import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCartStore, SIZE_LABELS, SAUCE_LABELS, TOPPING_LABELS } from "../../store/cartStore";

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const {
    items,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
    getTotalPrice,
    getTotalItems,
  } = useCartStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const handleCheckoutClick = () => {
    setCartOpen(false);
    navigate("/checkout");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-nori z-50 cursor-pointer backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-cream border-l-4 border-nori z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-5 border-b-4 border-nori bg-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-taco p-2 rounded-xl border-2 border-nori shadow-playful">
                  <ShoppingBag className="w-5 h-5 text-nori" />
                </div>
                <div>
                  <h2 className="text-xl font-heading text-nori">Giỏ Hàng Của Bạn</h2>
                  <p className="text-xs font-heading text-nori/60">
                    {getTotalItems()} món ngon đang chờ cắn
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 border-2 border-nori bg-salmon text-white hover:bg-salmon-dark active:translate-y-[2px] rounded-xl shadow-playful hover:shadow-playful-hover transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-10">
                  <div className="text-6xl mb-4 animate-float">🌮🌮</div>
                  <h3 className="text-lg font-heading text-nori mb-2">
                    Giỏ đang đói bụng nè!
                  </h3>
                  <p className="text-sm font-body text-nori/60 max-w-xs mb-6">
                    Thêm một chút giòn của Taco, một chút tươi mát của Sushi để lấp đầy chiếc giỏ này nhé.
                  </p>
                  <Link to="/menu" onClick={() => setCartOpen(false)}>
                    <button className="px-6 py-2.5 bg-wasabi text-nori font-heading rounded-full border-2 border-nori shadow-playful hover:shadow-playful-hover hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all active:translate-x-0 active:translate-y-0 active:shadow-none">
                      Đi Chọn Món Ngay
                    </button>
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 bg-white rounded-2xl border-2 border-nori shadow-playful flex gap-3 relative"
                  >
                    {/* Item Image */}
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-xl border-2 border-nori shrink-0 bg-cream"
                    />

                    {/* Item Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-heading text-base text-nori truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-salmon font-heading mt-0.5">
                        {formatPrice(item.customPrice)}
                      </p>

                      {/* Customization Badges */}
                      <div className="mt-1 flex flex-wrap gap-1">
                        <span className="text-[10px] font-heading bg-cream border border-nori/45 px-1.5 py-0.5 rounded-full">
                          {SIZE_LABELS[item.size]}
                        </span>
                        <span className="text-[10px] font-heading bg-cream border border-nori/45 px-1.5 py-0.5 rounded-full">
                          {SAUCE_LABELS[item.sauce]}
                        </span>
                        {item.toppings.map((top) => (
                          <span
                            key={top}
                            className="text-[10px] font-heading bg-wasabi/20 border border-wasabi/70 px-1.5 py-0.5 rounded-full text-nori"
                          >
                            + {TOPPING_LABELS[top]?.replace(/\s\(\+\d+k\)/, "") || top}
                          </span>
                        ))}
                      </div>

                      {/* Quantity Control */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border-2 border-nori rounded-lg bg-cream overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-nori/10 text-nori transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-sm font-heading text-nori">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-nori/10 text-nori transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 right-3 text-nori/40 hover:text-chili transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="p-5 border-t-4 border-nori bg-white space-y-4">
                <div className="space-y-2 text-sm font-heading text-nori">
                  <div className="flex justify-between">
                    <span>Tạm tính:</span>
                    <span>{formatPrice(getTotalPrice())}</span>
                  </div>
                  <div className="flex justify-between text-xs text-nori/60">
                    <span>Phí giao hàng:</span>
                    <span>{getTotalPrice() >= 150000 ? "Miễn phí" : "20.000 đ"}</span>
                  </div>
                  {getTotalPrice() < 150000 && (
                    <div className="bg-taco/20 border border-taco p-2 rounded-xl text-[11px] text-nori/80">
                      💡 Mua thêm <strong>{formatPrice(150000 - getTotalPrice())}</strong> để được FREESHIP nha!
                    </div>
                  )}
                  <div className="flex justify-between text-lg border-t-2 border-nori/10 pt-2 font-heading text-nori">
                    <span>Tổng cộng:</span>
                    <span className="text-salmon">
                      {formatPrice(getTotalPrice() + (getTotalPrice() >= 150000 ? 0 : 20000))}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => setCartOpen(false)}
                    className="py-3 bg-white text-nori font-heading rounded-full border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg active:translate-y-0 active:translate-x-0 active:shadow-none transition-all text-sm"
                  >
                    Xem Chi Tiết Giỏ
                  </button>
                  <button
                    onClick={handleCheckoutClick}
                    className="py-3 bg-salmon text-white font-heading rounded-full border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg active:translate-y-0 active:translate-x-0 active:shadow-none transition-all text-sm"
                  >
                    Đặt Hàng Ngay
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
