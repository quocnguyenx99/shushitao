import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CheckCircle2, ArrowLeft, Truck, Store } from "lucide-react";
import { useCartStore, SIZE_LABELS, SAUCE_LABELS, TOPPING_LABELS } from "../store/cartStore";
import { Input } from "../components/ui/Input";
import { Textarea } from "../components/ui/Textarea";

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCartStore();

  // Redirect if cart is empty and modal is not showing
  useEffect(() => {
    if (items.length === 0 && !orderSuccess) {
      navigate("/menu");
    }
  }, [items, navigate]);

  // Form States
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "transfer">("cod");

  // Error States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState("");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const subtotal = getTotalPrice();
  const shippingFee = deliveryMethod === "delivery" ? (subtotal >= 150000 ? 0 : 20000) : 0;
  const total = subtotal + shippingFee;

  // Validation function
  const validateForm = () => {
    const tempErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      tempErrors.fullName = "Vui lòng nhập họ và tên nha bạn ơi!";
    }

    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/g;
    if (!phoneNumber.trim()) {
      tempErrors.phoneNumber = "Số điện thoại là bắt buộc nè.";
    } else if (!phoneRegex.test(phoneNumber)) {
      tempErrors.phoneNumber = "Số điện thoại không đúng định dạng rồi á.";
    }

    if (deliveryMethod === "delivery" && !address.trim()) {
      tempErrors.address = "Bạn chọn giao tận nơi thì cho tụi mình xin địa chỉ nhé!";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Create random order code ST-XXXXXX
      const orderCode = `ST-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedOrderId(orderCode);
      setOrderSuccess(true);
    }
  };

  const handleCloseSuccessModal = () => {
    clearCart();
    navigate("/");
  };

  const handleOrderMore = () => {
    clearCart();
    navigate("/menu");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back to Cart link */}
      <div className="mb-6">
        <Link
          to="/menu"
          className="inline-flex items-center gap-1.5 text-sm font-heading text-nori/60 hover:text-salmon transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại chọn thêm món ngon
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Checkout Form (Left) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          <div className="bg-white border-2 border-nori rounded-3xl p-6 shadow-playful space-y-6">
            <h2 className="text-2xl font-heading text-nori pb-3 border-b-2 border-nori/5">
              1. Thông Tin Nhận Hàng
            </h2>

            <div className="space-y-4">
              <Input
                label="Họ và Tên người nhận:"
                placeholder="Ví dụ: Nguyễn Văn Taco"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                error={errors.fullName}
              />

              <Input
                label="Số Điện Thoại liên hệ:"
                placeholder="Ví dụ: 0987654321"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                error={errors.phoneNumber}
              />

              {/* Delivery Methods Grid */}
              <div className="space-y-2">
                <span className="font-heading text-sm text-nori block">Hình thức nhận món:</span>
                <div className="grid grid-cols-2 gap-4">
                  <label
                    className={`p-4 rounded-2xl border-2 border-nori font-heading text-sm flex flex-col items-center justify-center gap-2 cursor-pointer transition-all active:translate-y-[1px] ${
                      deliveryMethod === "delivery"
                        ? "bg-wasabi text-nori shadow-playful"
                        : "bg-white text-nori hover:bg-cream/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === "delivery"}
                      onChange={() => setDeliveryMethod("delivery")}
                      className="sr-only"
                    />
                    <Truck className="w-5 h-5 shrink-0" />
                    <span>Giao tận nơi</span>
                  </label>

                  <label
                    className={`p-4 rounded-2xl border-2 border-nori font-heading text-sm flex flex-col items-center justify-center gap-2 cursor-pointer transition-all active:translate-y-[1px] ${
                      deliveryMethod === "pickup"
                        ? "bg-wasabi text-nori shadow-playful"
                        : "bg-white text-nori hover:bg-cream/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === "pickup"}
                      onChange={() => setDeliveryMethod("pickup")}
                      className="sr-only"
                    />
                    <Store className="w-5 h-5 shrink-0" />
                    <span>Đến quán lấy</span>
                  </label>
                </div>
              </div>

              {/* Conditional address field */}
              {deliveryMethod === "delivery" && (
                <Input
                  label="Địa chỉ giao hàng cụ thể:"
                  placeholder="Số nhà, Tên đường, Phường, Quận, TP. Hồ Chí Minh"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  error={errors.address}
                />
              )}

              <Textarea
                label="Ghi chú đơn hàng (Tùy chọn):"
                placeholder="Thêm các dặn dò cho shipper hoặc ghi chú khẩu vị (Ví dụ: Ít mayo cay, nhiều Wasabi mayo...)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="bg-white border-2 border-nori rounded-3xl p-6 shadow-playful space-y-6">
            <h2 className="text-2xl font-heading text-nori pb-3 border-b-2 border-nori/5">
              2. Phương Thức Thanh Toán
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                className={`p-4 rounded-2xl border-2 border-nori font-heading text-sm flex items-center justify-between cursor-pointer transition-all active:translate-y-[1px] ${
                  paymentMethod === "cod"
                    ? "bg-taco text-nori shadow-playful"
                    : "bg-white text-nori hover:bg-cream/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="sr-only"
                  />
                  <span className="text-xl">💵</span>
                  <div className="text-left">
                    <span className="block font-heading text-sm">Thanh toán khi nhận (COD)</span>
                    <span className="text-[10px] font-body text-nori/60">Trả tiền mặt cho Shipper</span>
                  </div>
                </div>
                {paymentMethod === "cod" && <CheckCircle2 className="w-5 h-5 text-nori shrink-0 fill-wasabi" />}
              </label>

              <label
                className={`p-4 rounded-2xl border-2 border-nori font-heading text-sm flex items-center justify-between cursor-pointer transition-all active:translate-y-[1px] ${
                  paymentMethod === "transfer"
                    ? "bg-taco text-nori shadow-playful"
                    : "bg-white text-nori hover:bg-cream/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "transfer"}
                    onChange={() => setPaymentMethod("transfer")}
                    className="sr-only"
                  />
                  <span className="text-xl">🏦</span>
                  <div className="text-left">
                    <span className="block font-heading text-sm">Chuyển khoản Ngân hàng</span>
                    <span className="text-[10px] font-body text-nori/60">Quét mã QR chuyển khoản nhanh</span>
                  </div>
                </div>
                {paymentMethod === "transfer" && <CheckCircle2 className="w-5 h-5 text-nori shrink-0 fill-wasabi" />}
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-salmon hover:bg-salmon-dark text-white font-heading text-lg rounded-full border-2 border-nori shadow-playful hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-playful-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            🚀 Đặt Hàng Ngay ({formatPrice(total)})
          </button>
        </form>

        {/* Order Summary (Right) */}
        <div className="lg:col-span-5 bg-white border-2 border-nori rounded-3xl p-6 shadow-playful space-y-6">
          <h2 className="text-xl font-heading text-nori pb-3 border-b-2 border-nori/5">
            Món Ngon Đã Chọn
          </h2>

          <div className="space-y-4 max-h-[350px] overflow-y-auto no-scrollbar">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3 pb-3 border-b border-nori/5">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-xl border border-nori/20 bg-cream shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading text-sm text-nori truncate">{item.product.name}</h4>
                  <div className="text-[10px] text-nori/50 font-heading">
                    {SIZE_LABELS[item.size]} | {SAUCE_LABELS[item.sauce]}
                    {item.toppings.length > 0 && ` | +${item.toppings.map(t => TOPPING_LABELS[t]?.split(" (+")[0]).join(", ")}`}
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-salmon font-heading">{formatPrice(item.customPrice)}</span>
                    <span className="text-xs text-nori font-heading">x {item.quantity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 font-heading text-sm text-nori border-t border-nori/10 pt-4">
            <div className="flex justify-between">
              <span>Tạm tính món ăn:</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-nori/60">
              <span>Phí vận chuyển:</span>
              <span>{shippingFee === 0 ? "Miễn phí" : formatPrice(shippingFee)}</span>
            </div>
            <div className="flex justify-between text-lg border-t-2 border-nori/10 pt-3 font-heading text-salmon font-bold">
              <span>Tổng cộng thanh toán:</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Success Modal overlay */}
      {orderSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-nori/60 backdrop-blur-sm p-4">
          <div className="bg-cream max-w-md w-full border-4 border-nori rounded-[40px] shadow-2xl p-8 text-center space-y-6 animate-bounce-short">
            <div className="text-6xl animate-float">🎉🥑🌮</div>

            <h3 className="text-3xl font-heading text-nori">Đặt Món Thành Công!</h3>

            <div className="space-y-2 text-sm text-nori/80 font-body leading-relaxed">
              <p>Cảm ơn bạn đã lựa chọn SushiTaco!</p>
              <p className="bg-wasabi/20 border border-wasabi p-3 rounded-2xl font-heading text-nori">
                Mã Đơn Hàng: <strong className="text-salmon text-base">{generatedOrderId}</strong>
              </p>
              <p className="italic text-xs text-nori/60 pt-2">
                &ldquo;Team SushiTaco đang chuẩn bị mood ngon cho bạn. Tài xế sẽ sớm liên hệ giao hàng nhé!&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <button
                onClick={handleCloseSuccessModal}
                className="py-3 bg-white hover:bg-taco text-nori font-heading rounded-full border-2 border-nori shadow-playful active:translate-y-0 active:shadow-none transition-all text-xs"
              >
                Về Trang Chủ
              </button>
              <button
                onClick={handleOrderMore}
                className="py-3 bg-salmon text-white font-heading rounded-full border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-y-0 active:shadow-none transition-all text-xs"
              >
                Đặt Thêm Món
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
