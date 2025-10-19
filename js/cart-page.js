// As1/js/cart-page.js (Phiên bản nâng cấp cuối cùng)

// THÊM MỚI: Import hàm createOrder từ api.js
import { createOrder } from './api.js';

// === CÁC HÀM TIỆN ÍCH CHUNG ===
const getCurrentUser = () => JSON.parse(sessionStorage.getItem('currentUser'));
const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
const saveCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCountOnIcon();
};
const updateCartCountOnIcon = () => {
    const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) cartCountEl.textContent = count;
};

// === HÀM CHÍNH ĐỂ VẼ GIAO DIỆN ===
function renderCartPage() {
    // ... (Toàn bộ hàm này không có gì thay đổi, giữ nguyên như cũ)
    const cart = getCart();
    const user = getCurrentUser();
    const userNav = document.getElementById('user-nav');
    if (userNav) {
        if (user) { userNav.innerHTML = `<span class="navbar-text me-3">Chào, ${user.name}</span><button id="logout-btn" class="btn btn-outline-danger">Đăng xuất</button>`; } 
        else { userNav.innerHTML = `<a href="login.html" class="btn btn-outline-primary me-2">Đăng nhập</a>`; }
    }
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center fs-4">Giỏ hàng của bạn đang trống.</p>';
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }
    if (cartSummary) cartSummary.style.display = 'block';
    cartItemsContainer.innerHTML = `<table class="table align-middle"><thead><tr><th>Sản phẩm</th><th>Tên</th><th>Giá</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr></thead><tbody>${cart.map(item => `<tr><td><img src="../${item.image}" width="70" class="rounded" alt="${item.name}"></td><td>${item.name}</td><td>${item.price.toLocaleString('vi-VN')}</td><td>${item.quantity}</td><td>${(item.price * item.quantity).toLocaleString('vi-VN')}</td><td><button class="btn btn-outline-danger btn-sm remove-from-cart" data-id="${item.id}"><i class="fas fa-trash"></i></button></td></tr>`).join('')}</tbody></table>`;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const cartTotalEl = document.getElementById('cart-total');
    if (cartTotalEl) cartTotalEl.textContent = total.toLocaleString('vi-VN') + ' VND';
}

// === LẮNG NGHE SỰ KIỆN CLICK ===
document.body.addEventListener('click', async (event) => {
    // Xử lý nút xóa (không đổi)
    const removeButton = event.target.closest('.remove-from-cart');
    if (removeButton) {
        const productIdToRemove = parseInt(removeButton.dataset.id, 10);
        let cart = getCart().filter(item => Number(item.id) !== productIdToRemove);
        saveCart(cart);
        renderCartPage();
        return;
    }

    // NÂNG CẤP: Xử lý nút thanh toán
    if (event.target.closest('#checkout-btn')) {
        const user = getCurrentUser();
        if (!user) {
            alert('Vui lòng đăng nhập để thanh toán.');
            window.location.href = 'login.html';
            return;
        }
        const cart = getCart();
        if (cart.length === 0) {
            alert('Giỏ hàng trống!');
            return;
        }
        // Chuẩn bị dữ liệu đơn hàng (không cần ID)
        const newOrderData = { 
            user_id: user.id, 
            items: cart, 
            created_date: new Date().toISOString(), 
            status: 'pending' 
        };
        
        try {
            // Gọi hàm createOrder từ api.js, nó sẽ tự xử lý ID
            await createOrder(newOrderData);
            alert('Đặt hàng thành công!');
            saveCart([]); // Xóa giỏ hàng
            window.location.href = 'thank-you.html';
        } catch (error) {
            alert('Đặt hàng thất bại. Vui lòng thử lại.');
        }
        return;
    }

    // Xử lý nút đăng xuất (không đổi)
    if (event.target.closest('#logout-btn')) {
        sessionStorage.removeItem('currentUser');
        renderCartPage();
        return;
    }
});

// === CHẠY KHI TẢI TRANG ===
document.addEventListener('DOMContentLoaded', () => {
    updateCartCountOnIcon();
    renderCartPage();
});