import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, Sparkles } from "lucide-react";
import { useCartStore } from "../../store/cartStore";

export const Header: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getTotalItems, setCartOpen } = useCartStore();

  const navLinks = [
    { name: "Trang Chủ", path: "/" },
    { name: "Menu Món Ngon", path: "/menu" },
    { name: "Khuyến Mãi", path: "/promotions" },
    { name: "Câu Chuyện", path: "/about" },
    { name: "Chi Nhánh", path: "/stores" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b-4 border-nori shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group select-none">
          <div className="w-12 h-12 bg-taco rounded-2xl border-2 border-nori shadow-playful group-hover:rotate-12 transition-all flex items-center justify-center text-2xl font-bold">
            🌮
          </div>
          <div>
            <h1 className="text-2xl font-heading text-nori leading-none tracking-wide flex items-center gap-1">
              SushiTaco
              <span className="text-xs px-2 py-0.5 bg-wasabi border border-nori rounded-full font-heading rotate-[-3deg] hidden sm:inline-block">
                Fusion!
              </span>
            </h1>
            <p className="text-[10px] font-heading text-nori/60 uppercase tracking-widest mt-0.5">
              Cắn là dính mood
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative py-2 px-1 font-heading text-base text-nori hover:text-salmon transition-colors duration-200 ${
                isActive(link.path)
                  ? "text-salmon after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-salmon"
                  : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions (Cart & Order Now) */}
        <div className="flex items-center gap-3">
          {/* Cart Trigger */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-3 border-2 border-nori bg-white text-nori hover:bg-wasabi rounded-2xl shadow-playful hover:shadow-playful-hover active:translate-y-[2px] transition-all"
            aria-label="Xem giỏ hàng"
          >
            <ShoppingBag className="w-5 h-5" />
            {getTotalItems() > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-chili text-white text-xs font-heading border-2 border-nori w-6 h-6 rounded-full flex items-center justify-center animate-bounce-short">
                {getTotalItems()}
              </span>
            )}
          </button>

          {/* CTA Order Now */}
          <Link to="/menu" className="hidden sm:block">
            <button className="px-5 py-2.5 bg-salmon text-white font-heading border-2 border-nori rounded-2xl shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg active:translate-y-0 active:translate-x-0 active:shadow-none transition-all text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Đặt Món Ngay
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-3 border-2 border-nori bg-cream md:hidden rounded-2xl hover:bg-cream-dark transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t-2 border-nori/10 bg-cream p-4 space-y-3 shadow-inner">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-xl border border-transparent font-heading text-base ${
                isActive(link.path)
                  ? "bg-salmon text-white border-nori shadow-playful"
                  : "text-nori hover:bg-white/50"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-nori/10">
            <Link
              to="/menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center block py-3 bg-wasabi text-nori font-heading rounded-xl border-2 border-nori shadow-playful active:translate-y-0 active:shadow-none text-sm"
            >
              🚀 Đặt Giao Tận Nơi
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
