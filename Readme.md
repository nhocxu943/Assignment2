# Assignment Lập Trình Javascript Nâng Cao - Sussan Shop

Đây là dự án website bán hàng thời trang Sussan Shop, được xây dựng hoàn toàn bằng Javascript thuần (Vanilla JS), HTML và CSS theo yêu cầu của assignment môn Lập trình Javascript Nâng cao.

## ✅ Các tính năng nổi bật (Y2)

Dự án đã hoàn thành đầy đủ các chức năng được yêu cầu cho cả người dùng và quản trị viên.

### Chức năng cho Member (Người dùng)
- **Xem và lọc sản phẩm:** Hiển thị sản phẩm trên trang chủ với bộ lọc theo danh mục và khoảng giá.
- **Xem chi tiết sản phẩm:** Click vào một sản phẩm để xem thông tin chi tiết.
- **Quản lý tài khoản:** Đăng ký tài khoản mới và đăng nhập. Hệ thống phân quyền giữa `member` và `admin`.
- **Quản lý giỏ hàng:** Thêm sản phẩm vào giỏ hàng, xem giỏ hàng, xóa sản phẩm khỏi giỏ. Dữ liệu giỏ hàng được lưu vào Local Storage.
- **Thanh toán:** Người dùng đăng nhập có thể tiến hành thanh toán, tạo một đơn hàng mới trong hệ thống.
- **Trang cảm ơn:** Hiển thị sau khi người dùng thanh toán thành công.

### Ch-ức năng cho Trang Quản trị (Admin)
- **Dashboard Thống kê:**
    - Thống kê tổng quan về **Doanh thu**, **Tổng sản phẩm đã bán**, và **Tổng số đơn hàng**.
    - Cho phép **lọc thống kê theo từng tháng** hoặc xem toàn bộ thời gian.
    - Bảng thống kê **hàng tồn kho** chi tiết (tồn ban đầu, đã bán, còn lại).
    - Chức năng **nhập thêm hàng vào kho** trực tiếp từ trang thống kê.
- **Quản lý Sản phẩm:** Giao diện đầy đủ chức năng **Thêm / Sửa / Xóa** sản phẩm, cho phép chọn danh mục cho sản phẩm.
- **Quản lý Danh mục:** Giao diện đầy đủ chức năng **Thêm / Sửa / Xóa** danh mục sản phẩm.
- **Quản lý Khách hàng:** Xem danh sách tất cả người dùng đã đăng ký.
- **Quản lý Đơn hàng:** Xem danh sách tất cả đơn hàng đã được tạo trong hệ thống.

## Thư viện sử dụng
- **Bootstrap 5:** Dùng để xây dựng giao diện nhanh chóng và responsive.
- **Font Awesome:** Dùng cho các icon trên toàn bộ trang web.
- **json-server:** Dùng để tạo một Mock API RESTful từ file `db.json`, giả lập một backend hoàn chỉnh.

## Tổ chức mã (Y3)
- **Cấu trúc thư mục rõ ràng:**
    - `admin/`: Chứa các file HTML và JS cho trang quản trị.
    - `js/`: Chứa các file Javascript, được chia thành các module (`api.js`, `auth.js`, `main.js`...) theo chức năng.
    - `pages/`: Chứa các trang con như chi tiết sản phẩm, giỏ hàng, đăng nhập...
    - `styles/`: Chứa file CSS tùy chỉnh.
    - `db.json`: File dữ liệu đóng vai trò là cơ sở dữ liệu cho `json-server`.
- **ES6 Modules:** Sử dụng `import`/`export` để quản lý code Javascript một cách có tổ chức, dễ bảo trì và mở rộng.

## Hướng dẫn cài đặt và chạy dự án

### Yêu cầu
- [Node.js](https://nodejs.org/) (phiên bản 14 trở lên)
- Trình duyệt web (Chrome, Firefox,...)
- Extension **Live Server** trên Visual Studio Code.

### Các bước cài đặt

1.  **Clone repository về máy của bạn:**
    ```bash
    git clone <your-repository-link>
    ```

2.  **Di chuyển vào thư mục dự án:**
    ```bash
    cd As1
    ```

3.  **Cài đặt `json-server` (nếu chưa có):**
    Mở terminal và chạy lệnh sau:
    ```bash
    npm install -g json-server
    ```

4.  **Khởi động API Server:**
    Vẫn ở trong terminal tại thư mục `As1`, chạy lệnh:
    ```bash
    json-server --watch db.json
    ```
    Server sẽ khởi động và lắng nghe tại `http://localhost:3000`. **Giữ cho terminal này luôn chạy.**

5.  **Chạy giao diện người dùng (Frontend):**
    - Mở Visual Studio Code.
    - Click chuột phải vào file `index.html` ở thư mục gốc `As1`.
    - Chọn **"Open with Live Server"**.
    - Trình duyệt sẽ tự động mở trang web.

6.  **Tài khoản Admin mặc định:**
    - **Email:** `admin@sussan.com`
    - **Password:** `123`

