import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, Compass, Shield } from "lucide-react";

export const About: React.FC = () => {
  return (
    <div className="space-y-16 pb-20 overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-sticker bg-cream border-b-4 border-nori py-16 px-4 text-center space-y-4">
        <div className="inline-flex items-center gap-1 bg-taco text-nori font-heading text-xs px-3 py-1 rounded-full border border-nori shadow-playful rotate-[-2deg]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CÂU CHUYỆN THƯƠNG HIỆU</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-heading text-nori">
          Sushi Gặp Taco, <br />
          <span className="text-salmon">Ăn Vui Cực Kỳ!</span>
        </h1>
        <p className="text-sm sm:text-base text-nori/70 max-w-2xl mx-auto font-body leading-relaxed">
          SushiTaco ra đời để định nghĩa lại cách chúng ta thưởng thức đồ ăn nhanh. Sự tinh tế, thanh lành của sushi Nhật Bản hòa quyện cùng sự bùng nổ, rực rỡ của taco Mexico.
        </p>
      </section>

      {/* Main Content Details */}
      <section className="max-w-5xl mx-auto px-4 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 relative">
            <img
              src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500&auto=format&fit=crop&q=80"
              alt="SushiTaco Concept"
              className="w-full h-80 object-cover rounded-[30px] border-4 border-nori shadow-playful"
            />
          </div>
          <div className="md:col-span-7 space-y-4 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-heading text-nori">
              1. Ý Tưởng <span className="text-salmon">Fusion</span> Đột Phá
            </h2>
            <p className="text-sm text-nori/70 font-body leading-relaxed">
              Bạn yêu thích hải sản tươi mát của sushi Nhật Bản nhưng thèm cảm giác cắn rôm rốp giòn tan của taco Mexico? Tại sao phải chọn một trong hai khi bạn có thể có cả hai?
            </p>
            <p className="text-sm text-nori/70 font-body leading-relaxed">
              Tụi mình chiên giòn lá rong biển tempura làm vỏ bánh taco, lót lớp cơm sushi dẻo thơm, rồi xếp ngập tràn cá hồi Na Uy tươi, bơ sáp cắt lát, rưới nước sốt mayo cay ngọt hay wasabi nồng nàn. Món ăn vừa thơm, vừa béo, vừa giòn, tiện lợi mang đi bất cứ đâu.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center md:flex-row-reverse">
          <div className="md:col-span-5 md:order-last relative">
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80"
              alt="Fresh Ingredients"
              className="w-full h-80 object-cover rounded-[30px] border-4 border-nori shadow-playful"
            />
          </div>
          <div className="md:col-span-7 space-y-4 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-heading text-nori">
              2. Chất Lượng <span className="text-salmon">Tuyệt Hảo</span>
            </h2>
            <p className="text-sm text-nori/70 font-body leading-relaxed">
              Dù mang phong cách ẩm thực đường phố nhanh gọn, SushiTaco cam kết chuẩn mực nghiêm ngặt nhất về chất lượng.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-2xl border border-nori/10 text-center sm:text-left flex items-start gap-2.5">
                <Shield className="w-5 h-5 text-wasabi shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-xs text-nori">Tươi Ngon Mỗi Ngày</h4>
                  <p className="text-[10px] text-nori/50 font-body mt-0.5">Không dùng hàng đông lạnh cũ, cá hồi chuẩn Sashimi Na Uy.</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-nori/10 text-center sm:text-left flex items-start gap-2.5">
                <Compass className="w-5 h-5 text-wasabi shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-xs text-nori">Sốt Độc Quyền</h4>
                  <p className="text-[10px] text-nori/50 font-body mt-0.5">Hơn 5 công thức sốt pha trộn thủ công độc bản từ đầu bếp.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Value CTA */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-wasabi p-8 sm:p-12 rounded-[45px] border-4 border-nori shadow-playful-lg text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-heading text-nori">
            Cắn một miếng, Mood lên liền! 🍣🌮
          </h2>
          <p className="text-sm text-nori/80 max-w-lg mx-auto font-body">
            Đừng bỏ lỡ cuộc vui ẩm thực đặc biệt này. Hãy rủ cạ cứng đặt ngay một phần Sushi Taco giòn rụm nào.
          </p>
          <Link to="/menu">
            <button className="px-8 py-3 bg-salmon hover:bg-salmon-dark text-white font-heading rounded-full border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg active:translate-y-0 active:translate-x-0 transition-all">
              Đặt Ngon Ngay Đi!
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};
