// As1/js/ui.js

// HÀM MỚI: Xử lý đường dẫn ảnh để tương thích với trang chủ và trang con
function getCorrectImagePath(path) {
    if (!path || path.startsWith('http')) {
        return path; // Trả về nếu là link online hoặc không có đường dẫn
    }
    // Nếu đang ở trang con (trong thư mục /pages/), thêm ../ vào đầu để lùi ra
    if (window.location.pathname.includes('/pages/')) {
        return `../${path}`;
    }
    // Nếu ở trang chủ, giữ nguyên đường dẫn
    return path;
}

export const renderProducts = (products, container) => {
    container.innerHTML = products.map(product => `
        <div class="col-md-6 col-lg-4">
            <div class="card h-100 product-card" data-id="${product.id}">
                <div class="product-card-img-container">
                    <img src="${getCorrectImagePath(product.image)}" class="card-img-top" alt="${product.name}">
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text mt-auto text-primary fw-bold">${product.price.toLocaleString('vi-VN')} VND</p>
                </div>
            </div>
        </div>
    `).join('');
};

export const renderProductDetail = (product, container) => {
    container.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${getCorrectImagePath(product.image)}" class="img-fluid rounded shadow-sm" alt="${product.name}">
            </div>
            <div class="col-md-6">
                <h2 class="display-5">${product.name}</h2>
                <p class="fs-5 text-muted">${product.detail}</p>
                <h3 class="text-danger my-3 fw-bold">${product.price.toLocaleString('vi-VN')} VND</h3>
                <div class="d-flex align-items-center mb-3">
                    <label for="quantity" class="me-3 fs-5">Số lượng:</label>
                    <input type="number" id="quantity" value="1" min="1" class="form-control" style="width: 80px;">
                </div>
                <button id="add-to-cart-btn" class="btn btn-primary btn-lg" data-id="${product.id}">
                    <i class="fas fa-cart-plus me-2"></i>Thêm vào giỏ hàng
                </button>
            </div>
        </div>
    `;
};

export const renderCartItems = (cart, container) => {
    if (!container) return; 
    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center fs-4">Giỏ hàng của bạn đang trống.</p>';
        return;
    }
    container.innerHTML = `
        <table class="table align-middle">
            <thead><tr><th>Sản phẩm</th><th>Tên</th><th>Giá</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr></thead>
            <tbody>
                ${cart.map(item => `
                    <tr>
                        <td><img src="${getCorrectImagePath(item.image)}" width="70" class="rounded" alt="${item.name}"></td>
                        <td>${item.name}</td>
                        <td>${item.price.toLocaleString('vi-VN')}</td>
                        <td>${item.quantity}</td>
                        <td>${(item.price * item.quantity).toLocaleString('vi-VN')}</td>
                        <td><button class="btn btn-outline-danger btn-sm remove-from-cart" data-id="${item.id}"><i class="fas fa-trash"></i></button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
};

// --- Các hàm không thay đổi ---
export const renderCategories = (categories, selectElement) => {
    selectElement.innerHTML = '<option value="">Tất cả danh mục</option>' + 
        categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('');
};

export const renderUserNav = (user, navElement, path = '') => {
    const isSubPage = path.includes('/pages/');
    if (user) {
        const adminPath = isSubPage ? '../admin/' : 'admin/';
        navElement.innerHTML = `<span class="navbar-text me-3">Chào, ${user.name}</span>
            ${user.role === 'admin' ? `<a href="${adminPath}" class="btn btn-secondary me-2">Trang Admin</a>` : ''}
            <button id="logout-btn" class="btn btn-outline-danger">Đăng xuất</button>`;
    } else {
        const authPathPrefix = isSubPage ? '' : 'pages/';
        navElement.innerHTML = `<a href="${authPathPrefix}login.html" class="btn btn-outline-primary me-2">Đăng nhập</a>
            <a href="${authPathPrefix}register.html" class="btn btn-primary">Đăng ký</a>`;
    }
};