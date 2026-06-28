import React from "react";
import { Link } from "react-router-dom";
import { Phone, MapPin, Clock, ShieldCheck } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-nori text-cream border-t-4 border-nori pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-cream/10">
          
          {/* Logo Section */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 group select-none">
              <div className="w-10 h-10 bg-taco rounded-xl border-2 border-cream shadow-[3px_3px_0px_0px_#FFF6E5] group-hover:rotate-12 transition-all flex items-center justify-center text-xl">
                🌮
              </div>
              <h2 className="text-xl font-heading text-cream tracking-wide">
                SushiTaco
              </h2>
            </Link>
            <p className="text-sm text-cream/70 font-body leading-relaxed">
              Sự giao thoa đầy cảm hứng giữa ẩm thực Nhật Bản thanh khiết và tinh thần Mexico bùng cháy. Cắn một miếng, ngon hết nấc!
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-cream/10 hover:bg-wasabi hover:text-nori rounded-xl flex items-center justify-center border border-cream/20 transition-all active:scale-95"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cream/10 hover:bg-wasabi hover:text-nori rounded-xl flex items-center justify-center border border-cream/20 transition-all active:scale-95"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cream/10 hover:bg-wasabi hover:text-nori rounded-xl flex items-center justify-center border border-cream/20 transition-all active:scale-95"
                aria-label="TikTok"
              >
                <span className="font-heading text-xs font-bold">TikTok</span>
              </a>
            </div>
          </div>

          {/* Links Section */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg text-taco">Đường dẫn nhanh</h3>
            <ul className="space-y-2.5 font-heading text-sm">
              <li>
                <Link to="/menu" className="text-cream/70 hover:text-wasabi transition-colors">
                  Menu Sushi Taco
                </Link>
              </li>
              <li>
                <Link to="/promotions" className="text-cream/70 hover:text-wasabi transition-colors">
                  Khuyến Mãi & Combos
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream/70 hover:text-wasabi transition-colors">
                  Về Chúng Tôi
                </Link>
              </li>
              <li>
                <Link to="/stores" className="text-cream/70 hover:text-wasabi transition-colors">
                  Hệ Thống Chi Nhánh
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg text-taco">Thông tin liên hệ</h3>
            <ul className="space-y-3.5 text-sm text-cream/70">
              <li className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 shrink-0 text-wasabi mt-0.5" />
                <span>123 Đường Song Hành, Thảo Điền, Quận 2, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="w-4 h-4 shrink-0 text-wasabi" />
                <span>Hotline: 1900 8888 (8:00 - 22:00)</span>
              </li>
              <li className="flex gap-2 items-center">
                <Clock className="w-4 h-4 shrink-0 text-wasabi" />
                <span>Giờ mở cửa: 09:00 - 22:30 hàng ngày</span>
              </li>
            </ul>
          </div>

          {/* Brand Commitment */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg text-taco">Cam kết chất lượng</h3>
            <div className="bg-cream/5 border border-cream/10 p-4 rounded-2xl flex gap-3">
              <ShieldCheck className="w-8 h-8 text-wasabi shrink-0" />
              <div>
                <h4 className="font-heading text-sm text-cream">Sạch & Tươi Mỗi Ngày</h4>
                <p className="text-xs text-cream/60 mt-1">
                  Nguyên liệu hải sản nhập khẩu, rau sạch hữu cơ sơ chế trực tiếp tại quầy bếp mở.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 text-center text-xs text-cream/50 font-heading flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 SushiTaco Việt Nam. Bảo lưu mọi quyền.</p>
          <p className="flex items-center gap-1">
            Made with 🧡 & 🌮🍣 by Gen Z SushiTaco Team
          </p>
        </div>
      </div>
    </footer>
  );
};
