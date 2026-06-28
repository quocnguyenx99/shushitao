# SushiTaco Fusion Web App 🌮🍣

> **Cắn một miếng, Mood lên liền!** - Dự án website bán hàng của thương hiệu SushiTaco, sự giao thoa ẩm thực độc đáo giữa sự tươi mát của Sushi Nhật Bản và năng lượng bùng nổ từ Taco Mexico. Thiết kế đậm vibe Gen Z với gam màu nổi bật, sticker vui tươi và tương tác mượt mà.

---

## 🚀 Tính năng nổi bật (MVP)

- **Trang chủ đầy năng lượng**: Banner Hero nổi bật, sticker phong cách Gen Z, danh mục Best Seller, Combo theo tình huống, đánh giá khách hàng (Social Proof) sinh động.
- **Menu món ngon thông minh**: Tìm kiếm món ăn theo thời gian thực, lọc nhanh theo nhóm món (Signature, Bánh Giòn, Tươi Mát, Drinks...), lọc theo cấp độ cay (Spicy) và sắp xếp linh hoạt (Bán chạy, Giá tăng/giảm, Món mới).
- **Tùy chỉnh món ăn chi tiết (Product Detail)**: Hỗ trợ chọn Size (Regular / Big Mood), chọn Sốt (Mayo cay, Wasabi mayo, Teriyaki...), và thêm các Topping cao cấp (Bơ tươi, Phô mai sợi, Trứng cá chuồn...) với tổng tiền cập nhật trực tiếp.
- **Quản lý giỏ hàng mượt mà (Zustand + LocalStorage)**: 
  - Cart drawer lướt từ bên phải màn hình khi click thêm món mà không tải lại trang.
  - Cart page chi tiết hiển thị đầy đủ thông tin tùy chọn topping/sốt của từng món.
  - Tự động gộp sản phẩm trùng tùy chọn và lưu trữ giỏ hàng khi tải lại trang.
- **Thanh toán nhanh gọn (Checkout)**: Form đặt món xác thực họ tên, định dạng số điện thoại Việt Nam, tự động tính phí ship (Freeship cho đơn trên 150k), ghi chú đơn hàng và trả về Modal Đặt Hàng Thành Công kèm mã đơn giả lập `ST-XXXXXX`.
- **Câu chuyện thương hiệu (About) & Chi nhánh (Stores)**: Trang giới thiệu nguyên liệu tươi ngon và form góp ý/hợp tác tiện lợi.

---

## 🛠️ Công nghệ sử dụng

- **Core**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v3 (với bảng màu thương hiệu tùy chỉnh: Wasabi Green, Taco Yellow, Salmon Orange, Nori Dark)
- **State Management**: Zustand (kèm `persist` middleware lưu trữ `localStorage`)
- **Animation**: Framer Motion (hiệu ứng trượt, nhấc card, nút bấm đàn hồi, món ăn nổi nhẹ)
- **Icons**: Lucide React + Custom Inline SVGs
- **Typography**: Google Fonts (`Fredoka` cho tiêu đề vui nhộn, `Nunito` cho nội dung dễ đọc)

---

## 📁 Cấu trúc thư mục

```text
/src
  ├── components/
  │    ├── layout/           # Các component bố cục (Header, Footer, CartDrawer)
  │    ├── product/          # Component liên quan sản phẩm (ProductCard)
  │    └── ui/               # Component giao diện tái sử dụng (Button, Input, Textarea, Toast)
  ├── data/
  │    └── products.ts       # Dữ liệu 12+ món ăn mẫu chuẩn tiếng Việt sinh động
  ├── store/
  │    └── cartStore.ts      # Zustand store quản lý giỏ hàng và tùy chọn món ăn
  ├── pages/
  │    ├── Home.tsx          # Trang chủ
  │    ├── Menu.tsx          # Trang danh sách sản phẩm
  │    ├── ProductDetail.tsx # Trang chi tiết và tùy chọn món ăn
  │    ├── CartPage.tsx      # Trang giỏ hàng chi tiết
  │    ├── Checkout.tsx      # Trang đặt hàng và modal thành công
  │    ├── About.tsx         # Câu chuyện thương hiệu
  │    ├── Stores.tsx        # Hệ thống chi nhánh & form liên hệ
  │    └── Promotions.tsx    # Các mã giảm giá & combo nổi bật
  ├── App.tsx                # Routing và phân phối layout
  ├── index.css              # Tệp cấu hình CSS chính & keyframe animations
  └── main.tsx               # Điểm khởi chạy chính
```

---

## 💻 Hướng dẫn chạy dự án

### 1. Cài đặt các gói phụ thuộc

Chạy lệnh sau tại thư mục gốc để tải về toàn bộ package cần thiết:

```bash
npm install
```

### 2. Chạy môi trường phát triển (Local Dev)

Khởi động dự án trên môi trường local:

```bash
npm run dev
```

Truy cập địa chỉ local (thường là `http://localhost:5173`) hiển thị trên terminal để trải nghiệm sản phẩm.

### 3. Biên dịch cho production

Xây dựng bản build tối ưu hóa cho môi trường production:

```bash
npm run build
```

### 4. Xem trước bản build

Chạy thử tệp build production tại local:

```bash
npm run preview
```

---

## 🎨 Hướng dẫn Style Guide

- **Primary Colors**:
  - Wasabi Green: `#A7E92F` (Nền nút phụ, nhãn tươi ngon)
  - Taco Yellow: `#FFD43B` (Vỏ bánh, nền combo, thẻ sticker)
  - Salmon Orange: `#FF7A3D` (Nút CTA chính, giá tiền, nhãn Best Seller)
  - Nori Dark: `#132118` (Màu chữ chính, viền đậm phong cách Gen Z)
- **Secondary Colors**:
  - Chili Red: `#FF3B30` (Tag cay nồng, thông báo lỗi nhập liệu)
  - Avocado Green: `#5EC85E` (Nhãn organic sạch)
  - Cream Background: `#FFF6E5` (Nền chủ đạo tạo cảm giác ấm cúng, thèm ăn)
- **Typography Rules**:
  - Heading: Sử dụng font `Fredoka` với độ dày vừa phải, bo tròn mềm mại tạo cảm giác gần gũi.
  - Body: Sử dụng font `Nunito` dễ đọc trên màn hình di động, cỡ chữ linh hoạt từ `12px` đến `16px`.
