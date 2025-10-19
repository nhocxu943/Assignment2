import * as api from './api.js';
import * as ui from './ui.js';
import * as auth from './auth.js';
import * as cart from './cart.js';

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    
    const user = auth.getCurrentUser();
    const userNav = document.getElementById('user-nav');
    if (userNav) {
        // SỬA LỖI: Truyền `path` vào hàm renderUserNav
        ui.renderUserNav(user, userNav, path);
        const logoutBtn = document.getElementById('logout-btn');
        if(logoutBtn) logoutBtn.addEventListener('click', auth.logout);
    }
    cart.updateCartCount();

    if (path.endsWith('/') || path.endsWith('/index.html')) {
        initHomePage();
    } else if (path.includes('/product-detail.html')) {
        initProductDetailPage();
    } else if (path.includes('/login.html')) {
        initLoginPage();
    } else if (path.includes('/register.html')) {
        initRegisterPage();
    }
});

let allProducts = [];

async function initHomePage() {
    const productListContainer = document.getElementById('product-list');
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    try {
        allProducts = await api.getProducts();
        const categories = await api.getCategories();

        ui.renderProducts(allProducts, productListContainer);
        ui.renderCategories(categories, categoryFilter);

        categoryFilter.addEventListener('change', applyFilters);
        priceFilter.addEventListener('change', applyFilters);

        productListContainer.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            if (card) {
                const productId = card.dataset.id;
                window.location.href = `pages/product-detail.html?id=${productId}`;
            }
        });
    } catch (error) {
        console.error('Lỗi khi tải sản phẩm:', error);
        productListContainer.innerHTML = '<p class="text-center text-danger">Không thể tải sản phẩm. Vui lòng kiểm tra lại kết nối API (json-server).</p>';
    }
}

function applyFilters() {
    const categoryId = document.getElementById('category-filter').value;
    const priceRange = document.getElementById('price-filter').value;
    let filteredProducts = [...allProducts];
    if (categoryId) {
        filteredProducts = filteredProducts.filter(p => p.cate_id == categoryId);
    }
    if (priceRange) {
        const [min, max] = priceRange.split('-').map(Number);
        filteredProducts = filteredProducts.filter(p => p.price >= min && p.price < (max || Infinity));
    }
    ui.renderProducts(filteredProducts, document.getElementById('product-list'));
}

async function initProductDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const detailContainer = document.getElementById('product-detail');

    if (!productId) {
        detailContainer.innerHTML = `<p class="text-center text-danger">Lỗi: Không tìm thấy ID sản phẩm.</p>`;
        return;
    }
    try {
        const product = await api.getProductById(productId);
        ui.renderProductDetail(product, detailContainer);
        document.getElementById('add-to-cart-btn').addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id, 10);
            const quantity = parseInt(document.getElementById('quantity').value, 10);
            cart.addToCart(id, quantity);
        });
    } catch (error) {
        console.error('Lỗi khi tải chi tiết sản phẩm:', error);
        detailContainer.innerHTML = `<p class="text-center text-danger">Không thể tải chi tiết sản phẩm.</p>`;
    }
}

function initLoginPage() {
    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const user = await auth.login(email, password);
        if (user) {
            // Sửa đường dẫn sau khi đăng nhập
            window.location.href = user.role === 'admin' ? '../admin/' : '../index.html';
        }
    });
}

function initRegisterPage() {
    document.getElementById('register-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const user = await auth.register(name, email, password);
        if(user) {
             window.location.href = 'login.html';
        }
    });
}