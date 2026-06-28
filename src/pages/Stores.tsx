import React, { useState } from "react";
import { Phone, Clock, Send } from "lucide-react";
import { useToast } from "../components/ui/Toast";
import { Input } from "../components/ui/Input";
import { Textarea } from "../components/ui/Textarea";

export const Stores: React.FC = () => {
  const { showToast } = useToast();

  // Contact Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const storeBranches = [
    {
      name: "SushiTaco Thảo Điền (Quận 2)",
      address: "123 Đường Song Hành, P. Thảo Điền, Quận 2, TP. HCM",
      phone: "028 9999 8888",
      hours: "09:00 - 22:30 hàng ngày",
      mapUrl: "https://maps.google.com",
    },
    {
      name: "SushiTaco Bến Thành (Quận 1)",
      address: "45 Lê Lợi, P. Bến Thành, Quận 1, TP. HCM",
      phone: "028 9999 7777",
      hours: "09:00 - 23:00 hàng ngày",
      mapUrl: "https://maps.google.com",
    },
    {
      name: "SushiTaco Kỳ Đồng (Quận 3)",
      address: "12 Kỳ Đồng, P. 9, Quận 3, TP. HCM",
      phone: "028 9999 6666",
      hours: "09:00 - 22:30 hàng ngày",
      mapUrl: "https://maps.google.com",
    },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = "Họ tên là bắt buộc nha!";
    if (!phone.trim()) tempErrors.phone = "Cho tụi mình xin số điện thoại liên hệ nha!";
    if (!message.trim()) tempErrors.message = "Đừng quên để lại lời nhắn nha!";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setErrors({});
    showToast("Gửi lời nhắn thành công! Team sẽ phản hồi bạn sớm nhất nha. 🧡");
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-5xl font-heading text-nori">
          Hệ Thống <span className="text-salmon">Chi Nhánh</span>
        </h1>
        <p className="text-sm text-nori/60 max-w-md mx-auto font-body">
          Ghé ăn trực tiếp hoặc gọi ship nóng hổi tận nhà, tụi mình luôn sẵn sàng đón chào bạn!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Branches list (Left) */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-2xl font-heading text-nori flex items-center gap-1.5">
            📍 Các Quán Ăn SushiTaco
          </h2>

          <div className="space-y-4">
            {storeBranches.map((branch, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-nori rounded-3xl p-5 shadow-playful space-y-4 hover:border-wasabi transition-colors"
              >
                <div className="flex justify-between items-start gap-4 flex-wrap">
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl text-nori">{branch.name}</h3>
                    <p className="text-xs text-nori/60 font-body mt-0.5">{branch.address}</p>
                  </div>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 bg-cream hover:bg-taco border-2 border-nori rounded-xl font-heading text-xs shadow-playful hover:shadow-playful-hover active:translate-y-[2px] transition-all text-nori inline-block"
                  >
                    Xem Bản Đồ ➔
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-nori/5 text-sm text-nori/80">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-salmon shrink-0" />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-salmon shrink-0" />
                    <span>{branch.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact form (Right) */}
        <div className="lg:col-span-5 bg-white border-2 border-nori rounded-3xl p-6 shadow-playful space-y-6">
          <h2 className="text-2xl font-heading text-nori flex items-center gap-1.5">
            💬 Góp Ý & Liên Hệ
          </h2>
          <p className="text-xs text-nori/60 font-body leading-relaxed">
            Bạn muốn đóng góp ý kiến về dịch vụ, đặt số lượng lớn cho sự kiện, hoặc hợp tác nhượng quyền? Hãy gửi tin nhắn cho tụi mình nha!
          </p>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <Input
              label="Họ và tên của bạn:"
              placeholder="Ví dụ: Nguyễn Văn Taco"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
            />

            <Input
              label="Số điện thoại liên lạc:"
              placeholder="Ví dụ: 0987654321"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={errors.phone}
            />

            <Textarea
              label="Nội dung lời nhắn:"
              placeholder="Để lại lời nhắn, góp ý hoặc nhu cầu của bạn..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              error={errors.message}
            />

            <button
              type="submit"
              className="w-full py-3.5 bg-salmon hover:bg-salmon-dark text-white font-heading text-sm rounded-full border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg active:translate-y-0 active:translate-x-0 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Gửi Tin Nhắn Đi
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
