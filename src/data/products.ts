export type ProductCategory =
  | "signature"
  | "crispy"
  | "fresh"
  | "combo"
  | "side"
  | "drink";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
  image: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  tags: string[];
  spicyLevel: 0 | 1 | 2 | 3;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "salmon-fire-taco",
    name: "Salmon Fire Taco",
    category: "signature",
    price: 69000,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Cá hồi tươi rói, rong biển giòn tan cùng sốt mayo cay bùng nổ vị giác.",
    description: "Sự kết hợp hoàn hảo giữa cá hồi tươi ngon thái hạt lựu, bơ sáp beo béo và cơm sushi dẻo thơm, được gói gọn trong lớp vỏ rong biển chiên tempura siêu giòn. Điểm nhấn là sốt mayo cay độc quyền xịt đẫm lên trên, tạo nên hương vị béo ngậy khó cưỡng.",
    ingredients: ["Cá hồi Na Uy", "Cơm sushi", "Lá rong biển chiên giòn", "Bơ sáp (Avocado)", "Xốt Mayo cay", "Mè rang"],
    tags: ["Best Seller", "Spicy", "Signature"],
    spicyLevel: 2,
    isBestSeller: true,
  },
  {
    id: "p2",
    slug: "crispy-shrimp-taco",
    name: "Crispy Shrimp Taco",
    category: "crispy",
    price: 59000,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Tôm tempura chiên xù giòn rụm, quyện cùng sốt teriyaki đậm vị Nhật Bản.",
    description: "Tôm sú tươi tẩm bột tempura chiên xù giòn tan rôm rốp, đặt trên lớp cơm sushi ấm dẻo, rau xà lách giòn ngọt và sốt teriyaki mặn ngọt đậm đà, rắc thêm mè rang thơm lừng.",
    ingredients: ["Tôm tempura", "Cơm sushi", "Xà lách", "Sốt Teriyaki", "Mè rang", "Hành lá"],
    tags: ["Hot", "Crispy"],
    spicyLevel: 0,
    isBestSeller: true,
  },
  {
    id: "p3",
    slug: "chicken-katsu-taco",
    name: "Chicken Katsu Taco",
    category: "crispy",
    price: 49000,
    image: "https://images.unsplash.com/photo-1625220194771-7ebedd0b4a1b?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Gà rán Katsu kiểu Nhật giòn tan, kết hợp sốt chipotle Mexico cay nồng.",
    description: "Ức gà phi lê tẩm bột chiên xù Katsu kiểu Nhật siêu giòn, kết hợp cùng dưa leo thanh mát, cơm sushi dẻo và sốt Chipotle cay nồng, đậm đà phong vị Mexico đường phố.",
    ingredients: ["Gà chiên xù Katsu", "Cơm sushi", "Dưa leo", "Sốt Chipotle", "Xà lách", "Bắp cải tím"],
    tags: ["New", "Crispy"],
    spicyLevel: 1,
    isNew: true,
  },
  {
    id: "p4",
    slug: "tuna-wasabi-taco",
    name: "Tuna Wasabi Taco",
    category: "signature",
    price: 65000,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Cá ngừ đại dương tươi ngọt kết hợp sốt wasabi mayo cay nồng, tỉnh táo tức thì.",
    description: "Cá ngừ tươi cắt hạt lựu hòa quyện hoàn hảo với sốt Wasabi Mayo cay nồng đặc trưng, cuốn trong vỏ rong biển giòn tan cùng cơm sushi và hành lá thái nhuyễn. Một trải nghiệm đậm chất fusion Nhật Bản.",
    ingredients: ["Cá ngừ đại dương", "Cơm sushi", "Vỏ rong biển giòn", "Sốt Wasabi Mayo", "Hành lá", "Trứng cá chuồn"],
    tags: ["Spicy", "Signature"],
    spicyLevel: 3,
  },
  {
    id: "p5",
    slug: "avocado-fresh-taco",
    name: "Avocado Fresh Taco",
    category: "fresh",
    price: 45000,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Lựa chọn thanh mát, giàu dinh dưỡng với bơ sáp và sốt mè rang béo ngậy.",
    description: "Thích hợp cho team yêu thích sự tươi mát thanh tịnh. Bơ sáp béo dẻo xắt lát dày, ăn cùng salad tươi ngon, dưa leo, bắp cải tím, cơm sushi dẻo thơm và rưới đẫm sốt mè rang Nhật Bản thơm bùi.",
    ingredients: ["Bơ sáp tươi", "Salad tổng hợp", "Dưa leo", "Bắp cải tím", "Cơm sushi", "Sốt mè rang"],
    tags: ["Fresh", "Healthy"],
    spicyLevel: 0,
  },
  {
    id: "p6",
    slug: "spicy-crab-taco",
    name: "Spicy Crab Taco",
    category: "signature",
    price: 55000,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Thanh cua xé sợi trộn sốt mayo cay nồng, rắc trứng cá chuồn giòn sần sật.",
    description: "Thanh cua Nhật Bản cao cấp xé sợi, trộn đều với sốt mayo cay đậm đà, kết hợp cùng lớp trứng cá chuồn (tobiko) đỏ óng ánh giòn sật, vỏ rong biển chiên tempura giòn rụm tạo nên cấu trúc nhai cực vui tai.",
    ingredients: ["Thanh cua Nhật", "Trứng cá chuồn (Tobiko)", "Sốt Mayo cay", "Cơm sushi", "Vỏ rong biển giòn", "Dưa leo"],
    tags: ["Best Seller", "Spicy"],
    spicyLevel: 2,
    isBestSeller: true,
  },
  {
    id: "p7",
    slug: "beef-teriyaki-taco",
    name: "Beef Teriyaki Taco",
    category: "signature",
    price: 69000,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Thịt bò xào sốt teriyaki mặn ngọt đậm đà, rắc thêm hành phi giòn rụm.",
    description: "Thịt bò Mỹ nhập khẩu xắt mỏng, xào nhanh với sốt Teriyaki mặn mặn ngọt ngọt, xếp trên lớp cơm sushi dẻo, dưa chua Mexico, rắc ngập hành phi vàng giòn rụm và sốt mayonnaise béo nhẹ.",
    ingredients: ["Thịt bò Mỹ", "Cơm sushi", "Sốt Teriyaki", "Dưa chua Mexico", "Hành phi", "Sốt Mayonnaise"],
    tags: ["Hot", "New"],
    spicyLevel: 0,
    isNew: true,
  },
  {
    id: "p8",
    slug: "big-mood-combo",
    name: "Big Mood Combo",
    category: "combo",
    price: 189000,
    oldPrice: 220000,
    image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Combo cá nhân no bụng: 3 Taco tự chọn ngẫu nhiên + 1 nước ngọt mát lạnh.",
    description: "Nạp đầy năng lượng với combo Big Mood gồm 3 chiếc Sushi Taco hot nhất (Salmon Fire, Crispy Shrimp, Chicken Katsu) cùng với 1 lon nước ngọt (Yuzu Lime Soda hoặc Coca). Vừa tiết kiệm vừa thỏa mãn khẩu vị.",
    ingredients: ["1 Salmon Fire Taco", "1 Crispy Shrimp Taco", "1 Chicken Katsu Taco", "1 Yuzu Lime Soda / Coca Cola"],
    tags: ["Combo", "Save Money"],
    spicyLevel: 2,
  },
  {
    id: "p9",
    slug: "couple-crunch-combo",
    name: "Couple Crunch Combo",
    category: "combo",
    price: 259000,
    oldPrice: 310000,
    image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Combo hẹn hò giòn rụm: 4 Taco siêu ngon + 2 nước uống mát lành.",
    description: "Kèo thơm cho các cặp đôi hoặc đôi bạn thân. Thưởng thức trọn vẹn vị ngon của 4 chiếc Sushi Taco (Salmon Fire, Tuna Wasabi, Crispy Shrimp, Beef Teriyaki) cùng với 2 ly nước giải nhiệt sảng khoái.",
    ingredients: ["4 Sushi Taco tự chọn", "2 Ly nước uống tùy chọn", "Hộp đựng Couple xinh xắn"],
    tags: ["Combo", "Best Seller"],
    spicyLevel: 2,
    isBestSeller: true,
  },
  {
    id: "p10",
    slug: "gen-z-party-box",
    name: "Gen Z Party Box",
    category: "combo",
    price: 499000,
    oldPrice: 590000,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Hộp tiệc siêu hoành tráng với 8 Sushi Taco mix đủ vị + 2 phần khoai chiên ăn kèm.",
    description: "Mang SushiTaco về nhà, party lên ngay! Hộp tiệc siêu to khổng lồ tập hợp 8 chiếc Sushi Taco đầy ắp topping ngon lành nhất cùng 2 phần Khoai chiên rong biển giòn rụm. Phù hợp cho nhóm bạn từ 3 - 5 người.",
    ingredients: ["8 Sushi Taco mix đủ vị", "2 Phần Khoai chiên rong biển", "Sốt chấm chấm kèm đặc biệt", "Party box thiết kế độc đáo"],
    tags: ["Combo", "Party"],
    spicyLevel: 3,
  },
  {
    id: "p11",
    slug: "seaweed-fries",
    name: "Seaweed Fries",
    category: "side",
    price: 29000,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Khoai tây chiên vàng giòn rắc ngập bột rong biển Nori thơm phức.",
    description: "Khoai tây cọng lớn chiên vàng ươm, giòn rụm bên ngoài và xốp mềm bên trong, rắc thêm bột rong biển Nori Nhật Bản thơm thơm, mằn mặn bùi bùi. Ăn kèm sốt tương cà hoặc sốt mayo cay ngọt.",
    ingredients: ["Khoai tây nhập khẩu", "Bột rong biển Nori", "Muối biển", "Sốt chấm tương cà/mayo"],
    tags: ["Side Dish", "Crispy"],
    spicyLevel: 0,
  },
  {
    id: "p12",
    slug: "yuzu-lime-soda",
    name: "Yuzu Lime Soda",
    category: "drink",
    price: 25000,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80",
    shortDescription: "Sự kết hợp tươi mát từ quả quýt Yuzu Nhật Bản và chanh tươi Mexico.",
    description: "Thức uống giải khát đỉnh cao cho bữa ăn SushiTaco. Sự hòa quyện sảng khoái giữa siro quýt Yuzu Nhật Bản thơm lừng, nước cốt chanh tươi Mexico chua nhẹ và soda ga sủi bọt mát lạnh.",
    ingredients: ["Siro quýt Yuzu Nhật", "Nước cốt chanh tươi", "Soda sủi bọt", "Bạc hà", "Đá viên"],
    tags: ["Drink", "Fresh"],
    spicyLevel: 0,
  },
];
