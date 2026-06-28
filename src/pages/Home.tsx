import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, MapPin } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";

export const Home: React.FC = () => {
  // Filter best sellers (max 4 items)
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  // Combos data with situational description mapping
  const combos = PRODUCTS.filter((p) => p.category === "combo");
  const comboMoods = [
    {
      id: "p8",
      mood: "Combo Tan Ca 💼",
      situation: "Xua tan mệt mỏi sau ngày dài học tập hay làm việc căng thẳng.",
      bg: "bg-wasabi/20",
    },
    {
      id: "p9",
      mood: "Combo Chill Cuối Tuần 🍿",
      situation: "Vừa lướt TikTok vừa nhai rôm rốp cùng bạn thân/crush.",
      bg: "bg-taco/20",
    },
    {
      id: "p10",
      mood: "Combo Team Ăn Chung 🎉",
      situation: "Cả hội tụ tập, quẩy banh nóc nhà với tiệc taco ngập vị.",
      bg: "bg-salmon/10",
    },
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  return (
    <div className="space-y-20 pb-20 overflow-x-hidden">
      {/* SECTION 1: Hero Banner */}
      <section className="relative bg-sticker bg-cream border-b-4 border-nori py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Texts */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-salmon text-white text-xs sm:text-sm font-heading px-4 py-1.5 rounded-full border-2 border-nori shadow-playful rotate-[-2deg]">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>FUSION NHẬT - MEXICO SIÊU ĐỘC LẠ</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading text-nori leading-tight">
              Sushi Taco <br />
              <span className="text-salmon">Cắn là dính mood!</span>
            </h1>

            <p className="text-base sm:text-xl text-nori/80 font-body max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Trải nghiệm ẩm thực tươi ngon từ sushi Nhật Bản kết hợp cùng lớp vỏ giòn rụm đậm vị taco Mexico. Ăn gọn tay, ngon hết nấc, chuẩn gu Gen Z!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/menu" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-4 bg-salmon text-white font-heading text-lg rounded-full border-2 border-nori shadow-playful hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-playful-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2">
                  Đặt Món Ngay
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <Link to="/menu" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-4 bg-white text-nori font-heading text-lg rounded-full border-2 border-nori shadow-playful hover:bg-taco hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-playful-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all">
                  Xem Menu
                </button>
              </Link>
            </div>

            {/* Little tags */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-4 text-xs font-heading">
              <span className="bg-white px-3 py-1 rounded-full border border-nori/30">⚡ Giao siêu tốc 30 phút</span>
              <span className="bg-white px-3 py-1 rounded-full border border-nori/30">🥑 Bơ sáp dẻo ngậy</span>
              <span className="bg-white px-3 py-1 rounded-full border border-nori/30">🐟 Cá hồi tươi rói</span>
            </div>
          </div>

          {/* Hero Right Visuals */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Background decorative circles */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-taco/40 border-4 border-dashed border-nori -z-10 animate-slow-spin" />

            {/* Floating food image mockup */}
            <div className="relative animate-float">
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=80"
                alt="SushiTaco Fusion"
                className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-[40px] border-4 border-nori shadow-playful-lg"
              />

              {/* Decorative Stickers */}
              <div className="absolute -top-6 -left-6 bg-wasabi text-nori font-heading text-xs px-3 py-2 rounded-2xl border-2 border-nori shadow-playful rotate-[-15deg] animate-bounce-short">
                Fresh & Crispy! 🥑
              </div>
              <div className="absolute -bottom-6 -right-6 bg-chili text-white font-heading text-xs px-3 py-2 rounded-2xl border-2 border-nori shadow-playful rotate-[12deg]">
                Sốt Cay Xé Lưỡi 🔥
              </div>
              <div className="absolute top-1/2 -right-12 bg-white text-nori p-2.5 rounded-full border-2 border-nori shadow-playful -translate-y-1/2 rotate-[5deg] hidden sm:block">
                <span className="text-xl font-heading">Only 49k!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Best Seller */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-5xl font-heading text-nori">
            Mấy món đang <span className="text-salmon">HOT</span> rần rần
          </h2>
          <p className="text-sm sm:text-base text-nori/60 max-w-xl mx-auto font-body">
            Không biết chọn gì? Thử ngay những cực phẩm bán chạy nhất được đề cử bởi hội mê ẩm thực nha!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center pt-4">
          <Link to="/menu">
            <button className="px-8 py-3 bg-white text-nori font-heading rounded-full border-2 border-nori shadow-playful hover:bg-wasabi hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all">
              Khám Phá Tất Cả Món Ngon 🌮🍣
            </button>
          </Link>
        </div>
      </section>

      {/* SECTION 3: Combo Mood */}
      <section className="bg-nori text-cream py-20 border-y-4 border-nori relative">
        <div className="absolute top-4 left-4 text-cream/10 text-9xl font-heading pointer-events-none select-none">
          COMBO
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-5xl font-heading text-taco">
              Combo Theo Mood Hôm Nay
            </h2>
            <p className="text-sm sm:text-base text-cream/70 max-w-xl mx-auto font-body">
              Học hành mệt mỏi, chill cuối tuần hay tụ tập quẩy party? Chọn ngay gói trọn niềm vui với giá cực hời!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {combos.map((combo) => {
              const moodInfo = comboMoods.find((c) => c.id === combo.id);
              return (
                <div
                  key={combo.id}
                  className="bg-nori-light border-2 border-cream/20 rounded-3xl p-6 flex flex-col justify-between hover:border-taco/50 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="aspect-video w-full rounded-2xl overflow-hidden border border-cream/10">
                      <img
                        src={combo.image}
                        alt={combo.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {moodInfo && (
                      <span className="inline-block bg-taco text-nori font-heading text-xs px-3 py-1 rounded-full">
                        {moodInfo.mood}
                      </span>
                    )}
                    <h3 className="text-2xl font-heading text-cream">{combo.name}</h3>
                    <p className="text-xs text-cream/60 font-body min-h-[40px]">
                      {moodInfo ? moodInfo.situation : combo.shortDescription}
                    </p>
                    {/* Items List */}
                    <div className="space-y-1 pt-2">
                      {combo.ingredients.map((item, idx) => (
                        <div key={idx} className="text-xs text-cream/80 flex items-center gap-1.5 font-body">
                          <span className="text-wasabi">✔</span> {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-cream/10 flex items-center justify-between">
                    <div>
                      {combo.oldPrice && (
                        <span className="text-xs text-cream/40 line-through font-heading">
                          {formatPrice(combo.oldPrice)}
                        </span>
                      )}
                      <p className="text-xl font-heading text-wasabi">{formatPrice(combo.price)}</p>
                    </div>
                    <Link to={`/menu/${combo.slug}`}>
                      <button className="px-5 py-2 bg-taco hover:bg-taco-dark text-nori font-heading text-sm rounded-xl border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all">
                        Đặt Gói Này
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: Vì sao nên thử SushiTaco? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-5xl font-heading text-nori">
            Vì sao phải thử <span className="text-salmon">SushiTaco</span>?
          </h2>
          <p className="text-sm sm:text-base text-nori/60 max-w-xl mx-auto font-body">
            Điều gì đã làm nên làn sóng ẩm thực fusion khiến giới trẻ ăn hoài không ngán?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-3xl border-2 border-nori shadow-playful text-center space-y-4">
            <div className="w-16 h-16 bg-wasabi rounded-2xl border-2 border-nori mx-auto flex items-center justify-center text-3xl shadow-playful">
              🌮
            </div>
            <h3 className="text-xl font-heading text-nori">Vỏ Rong Biển Giòn</h3>
            <p className="text-xs text-nori/60 font-body leading-relaxed">
              Lá rong biển Nori cao cấp tẩm bột chiên xù Tempura Nhật Bản giòn rụm rôm rốp rộp.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-nori shadow-playful text-center space-y-4">
            <div className="w-16 h-16 bg-taco rounded-2xl border-2 border-nori mx-auto flex items-center justify-center text-3xl shadow-playful">
              🐟
            </div>
            <h3 className="text-xl font-heading text-nori">Topping Tươi Mỗi Ngày</h3>
            <p className="text-xs text-nori/60 font-body leading-relaxed">
              Cá hồi Na Uy phi lê, tôm sú tươi ngon chuẩn sashimi được chuẩn bị mới mỗi buổi sáng.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-nori shadow-playful text-center space-y-4">
            <div className="w-16 h-16 bg-salmon rounded-2xl border-2 border-nori mx-auto flex items-center justify-center text-3xl shadow-playful">
              🥑
            </div>
            <h3 className="text-xl font-heading text-nori">Sốt Fusion Độc Quyền</h3>
            <p className="text-xs text-nori/60 font-body leading-relaxed">
              Sốt Wasabi Mayo cay nồng, Chipotle Mexico, Mayo cay đặc chế quyện ngập từng kẽ răng.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-nori shadow-playful text-center space-y-4">
            <div className="w-16 h-16 bg-avocado rounded-2xl border-2 border-nori mx-auto flex items-center justify-center text-3xl shadow-playful">
              ⚡
            </div>
            <h3 className="text-xl font-heading text-nori">Ăn Nhanh, Gọn, Tiện</h3>
            <p className="text-xs text-nori/60 font-body leading-relaxed">
              Cầm tay gọn tay như taco nhưng thơm ngậy vị sushi, ăn sạch sẽ mà chụp hình lại xinh.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Menu Preview (Categories Slider) */}
      <section className="bg-wasabi/10 border-y-4 border-nori py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading text-nori">
                Muốn Ăn Gì Có Nấy!
              </h2>
              <p className="text-sm text-nori/60 font-body mt-1">
                Lướt sơ các nhóm menu để xem khẩu vị hôm nay của bạn là gì nhé.
              </p>
            </div>
            <Link to="/menu">
              <button className="px-6 py-2.5 bg-salmon text-white font-heading text-sm rounded-full border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all">
                Đến Trang Menu ➔
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "Signature", icon: "✨", cat: "signature" },
              { name: "Bánh Giòn (Crispy)", icon: "🔥", cat: "crispy" },
              { name: "Tươi Mát (Fresh)", icon: "🥗", cat: "fresh" },
              { name: "Tiết Kiệm (Combos)", icon: "🍱", cat: "combo" },
              { name: "Ăn Kèm (Sides)", icon: "🍟", cat: "side" },
              { name: "Nước Uống (Drinks)", icon: "🥤", cat: "drink" },
            ].map((cat, idx) => (
              <Link
                key={idx}
                to={`/menu?category=${cat.cat}`}
                className="bg-white p-5 rounded-2xl border-2 border-nori shadow-playful hover:shadow-playful-hover hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-taco transition-all text-center flex flex-col items-center justify-center gap-2 group"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                <span className="font-heading text-sm text-nori">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Social Proof (Reviews) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-5xl font-heading text-nori">
            Hội Gen Z Nói Gì? 💬
          </h2>
          <p className="text-sm sm:text-base text-nori/60 max-w-xl mx-auto font-body">
            Đánh giá thật, cảm xúc thật từ những tín đồ SushiTaco thứ thiệt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote: "Ăn lạ mà cuốn cực kì mọi người ơi! Vỏ rong biển chiên giòn rụm mà bên trong cơm sushi vẫn dẻo ấm. Nhất là sốt mayo cay xịt ngập, cắn một miếng sướng lây cả người.",
              author: "@linh_nguyen99",
              tag: "Salmon Fire Taco",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
            },
            {
              quote: "Món này chụp hình đăng Story Instagram xinh lung linh xịn sò luôn ấy. Mà không chỉ đẹp nha, tôm tempura to đùng giòn rôm rốp, giá cả lại rất học sinh sinh viên.",
              author: "@viet_anh_taco",
              tag: "Crispy Shrimp Taco",
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
            },
            {
              quote: "Đặt cái Gen Z Party Box về phòng trọ ăn chung với đám bạn đại học mà quất lẹ 5 phút hết sạch. Mấy đứa cứ đòi đặt tiếp. Sốt Wasabi ăn đúng cay phê đã ngứa cổ họng luôn haha.",
              author: "@miu_cooks",
              tag: "Gen Z Party Box",
              avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
            },
          ].map((review, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border-2 border-nori shadow-playful relative flex flex-col justify-between"
            >
              <span className="text-4xl text-taco absolute -top-4 -left-2 pointer-events-none select-none">
                “
              </span>
              <p className="text-sm text-nori/80 font-body italic leading-relaxed pt-2">
                {review.quote}
              </p>
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-nori/10">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="w-10 h-10 rounded-full object-cover border border-nori"
                />
                <div>
                  <h4 className="font-heading text-xs text-nori">{review.author}</h4>
                  <span className="text-[10px] font-heading text-salmon bg-salmon/10 px-2 py-0.5 rounded-full mt-0.5 inline-block">
                    {review.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: Store / Delivery CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-taco p-8 sm:p-16 rounded-[40px] border-4 border-nori shadow-playful-lg text-center space-y-6 relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-24 h-24 bg-wasabi rounded-br-[80px] border-r-2 border-b-2 border-nori -z-10" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-salmon rounded-tl-[80px] border-l-2 border-t-2 border-nori -z-10" />

          <h2 className="text-3xl sm:text-5xl font-heading text-nori max-w-2xl mx-auto leading-tight">
            Ghé quán ăn thử hoặc order online giao tận giường!
          </h2>
          <p className="text-sm sm:text-base text-nori/80 max-w-xl mx-auto font-body">
            Mood ngon đang chờ sẵn, rủ hội cạ cứng quất ngay hôm nay thôi nào bạn ơi.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/menu" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3.5 bg-salmon text-white font-heading rounded-full border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2">
                🛵 Đặt Giao Hàng Ngay
              </button>
            </Link>
            <Link to="/stores" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3.5 bg-white text-nori font-heading rounded-full border-2 border-nori shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                Tìm Chi Nhánh Gần Bạn
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
