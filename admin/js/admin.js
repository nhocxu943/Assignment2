// As1/admin/js/admin.js (Phiên bản đầy đủ và chính xác nhất)
import * as api from '../../js/api.js';

document.addEventListener('DOMContentLoaded', () => {
    // === 1. KHAI BÁO BIẾN ===
    const productForm = document.getElementById('product-form');
    const productTableBody = document.getElementById('product-table-body');
    const productIdInput = document.getElementById('product-id');
    const productNameInput = document.getElementById('product-name');
    const productPriceInput = document.getElementById('product-price');
    const productCategorySelect = document.getElementById('product-category');
    const cancelEditProductBtn = document.getElementById('cancel-edit-product');
    const productImageFileInput = document.getElementById('product-image-file');
    const imagePreview = document.getElementById('image-preview');
    const productImagePathInput = document.getElementById('product-image-path');
    const categoryForm = document.getElementById('category-form');
    const categoryTableBody = document.getElementById('category-table-body');
    const categoryIdInput = document.getElementById('category-id');
    const categoryNameInput = document.getElementById('category-name');
    const cancelEditCategoryBtn = document.getElementById('cancel-edit-category');
    const userTableBody = document.getElementById('user-table-body');
    const orderTableBody = document.getElementById('order-table-body');
    const statsRevenueEl = document.getElementById('stats-revenue');
    const statsProductsSoldEl = document.getElementById('stats-products-sold');
    const statsTotalOrdersEl = document.getElementById('stats-total-orders');
    const statsInventoryBody = document.getElementById('stats-inventory-body');
    const statsMonthFilter = document.getElementById('stats-month-filter');
    const addStockModalEl = document.getElementById('addStockModal');
    const addStockModal = new bootstrap.Modal(addStockModalEl);
    const modalProductName = document.getElementById('modal-product-name');
    const addStockQuantityInput = document.getElementById('add-stock-quantity');
    const saveStockButton = document.getElementById('save-stock-button');
    let currentProductIdForStock = null;
    let allOrdersCache = [], allProductsCache = [], allCategoriesCache = [];

    // === 2. CÁC HÀM XỬ LÝ VÀ HIỂN THỊ ===
    function handleImageFileChange(event) {
        const file = event.target.files[0];
        const placeholderImg = 'https://via.placeholder.com/400x400.png?text=Chưa+có+ảnh';
        if (!file) { imagePreview.src = placeholderImg; productImagePathInput.value = ''; return; }
        if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) { alert('Lỗi: Chỉ chấp nhận file ảnh JPG/PNG.'); event.target.value = ''; imagePreview.src = placeholderImg; return; }
        if (file.size > 500 * 1024) { alert(`Lỗi: Dung lượng file quá lớn (< 500KB).`); event.target.value = ''; imagePreview.src = placeholderImg; return; }
        const reader = new FileReader();
        reader.onload = e => { imagePreview.src = e.target.result; };
        reader.readAsDataURL(file);
        productImagePathInput.value = `images/${file.name}`;
        alert(`Đã chọn ảnh: ${file.name}.\n\nLƯU Ý:\nBạn cần tự tay copy file này vào thư mục "images" của dự án!`);
    }

    function loadCategoriesIntoSelect() { productCategorySelect.innerHTML = allCategoriesCache.map(c => `<option value="${c.id}">${c.name}</option>`).join(''); }
    function loadProducts() {
        productTableBody.innerHTML = allProductsCache.map(p => {
            const category = allCategoriesCache.find(c => c.id == p.cate_id);
            return `<tr><td>${p.id}</td><td>${p.name}</td><td>${p.price.toLocaleString('vi-VN')} VND</td><td>${category ? category.name : 'N/A'}</td><td><button class="btn btn-sm btn-warning btn-edit-product" data-id="${p.id}">Sửa</button><button class="btn btn-sm btn-danger btn-delete-product" data-id="${p.id}">Xóa</button></td></tr>`;
        }).join('');
    }
    function loadCategories() { categoryTableBody.innerHTML = allCategoriesCache.map(c => `<tr><td>${c.id}</td><td>${c.name}</td><td><button class="btn btn-sm btn-warning btn-edit-category" data-id="${c.id}">Sửa</button><button class="btn btn-sm btn-danger btn-delete-category" data-id="${c.id}">Xóa</button></td></tr>`).join(''); }
    async function loadUsers() { const users = await api.getUsers(); userTableBody.innerHTML = users.map(u => `<tr><td>${u.id}</td><td>${u.name}</td><td>${u.email}</td></tr>`).join(''); }
    async function loadOrders() { const orders = await api.getOrders(); orderTableBody.innerHTML = orders.map(o => `<tr><td>${o.id}</td><td>${o.user_id}</td><td>${new Date(o.created_date).toLocaleString()}</td><td>${o.status}</td></tr>`).join(''); }
    function populateMonthFilter(orders) { const monthSet = new Set(orders.map(o => new Date(o.created_date).toISOString().slice(0, 7))); const sortedMonths = Array.from(monthSet).sort((a, b) => b.localeCompare(a)); statsMonthFilter.innerHTML = `<option value="all">Tất cả thời gian</option>`; sortedMonths.forEach(month => { const [year, monthNum] = month.split('-'); statsMonthFilter.innerHTML += `<option value="${month}">Tháng ${monthNum}/${year}</option>`; }); }
    
    function calculateAndDisplayStats(monthFilter = 'all') {
        const filteredOrders = monthFilter === 'all' ? allOrdersCache : allOrdersCache.filter(o => o.created_date.startsWith(monthFilter));
        let totalRevenue = 0, totalProductsSold = 0;
        filteredOrders.forEach(order => {
            (order.items || []).forEach(item => {
                totalRevenue += item.price * item.quantity;
                totalProductsSold += item.quantity;
            });
        });
        statsRevenueEl.textContent = totalRevenue.toLocaleString('vi-VN') + ' VND';
        statsProductsSoldEl.textContent = totalProductsSold;
        statsTotalOrdersEl.textContent = filteredOrders.length;
        
        const soldQuantities = {};
        allOrdersCache.forEach(order => {
            (order.items || []).forEach(item => {
                soldQuantities[item.id] = (soldQuantities[item.id] || 0) + item.quantity;
            });
        });
        
        statsInventoryBody.innerHTML = allProductsCache.map(product => {
            const sold = soldQuantities[product.id] || 0;
            const remaining = (product.stock || 0) - sold;
            return `<tr><td>${product.id}</td><td class="product-name-cell">${product.name}</td><td>${product.stock || 0}</td><td class="text-danger">-${sold}</td><td class="text-success fw-bold">${remaining}</td><td><button class="btn btn-sm btn-success btn-add-stock" data-id="${product.id}">Thêm kho</button></td></tr>`;
        }).join('');
    }

    // === 3. GÁN EVENT LISTENERS ===
    productImageFileInput.addEventListener('change', handleImageFileChange);
    productForm.addEventListener('submit', async (e) => { e.preventDefault(); const id = productIdInput.value; let imagePath = productImagePathInput.value; if (id && !imagePath) { const p = allProductsCache.find(p => p.id == id); imagePath = p ? p.image : ''; } if (!imagePath) return alert('Vui lòng chọn ảnh.'); const data = { name: productNameInput.value, price: parseFloat(productPriceInput.value), image: imagePath, cate_id: parseInt(productCategorySelect.value, 10), detail: "Mô tả", stock: 50 }; await (id ? api.updateProduct(id, data) : api.addProduct(data)); productForm.reset(); productIdInput.value = ''; imagePreview.src = 'https://via.placeholder.com/400x400.png?text=Chưa+có+ảnh'; cancelEditProductBtn.classList.add('d-none'); allProductsCache = await api.getProducts(); loadProducts(); });
    categoryForm.addEventListener('submit', async (e) => { e.preventDefault(); const data = { name: categoryNameInput.value }; const id = categoryIdInput.value; await (id ? api.updateCategory(id, data) : api.addCategory(data)); categoryForm.reset(); categoryIdInput.value = ''; cancelEditCategoryBtn.classList.add('d-none'); allCategoriesCache = await api.getCategories(); loadCategories(); loadCategoriesIntoSelect(); });
    saveStockButton.addEventListener('click', async () => { const qty = parseInt(addStockQuantityInput.value, 10); if (!currentProductIdForStock || isNaN(qty) || qty <= 0) return alert('Số lượng không hợp lệ.'); try { const p = await api.getProductById(currentProductIdForStock); const newStock = (p.stock || 0) + qty; await api.updateProduct(currentProductIdForStock, { ...p, stock: newStock }); addStockModal.hide(); alert('Cập nhật tồn kho thành công!'); allProductsCache = await api.getProducts(); calculateAndDisplayStats(statsMonthFilter.value); } catch (error) { alert('Đã xảy ra lỗi.'); } });
    statsMonthFilter.addEventListener('change', (e) => calculateAndDisplayStats(e.target.value));
    
    document.getElementById('adminTabContent').addEventListener('click', async (e) => {
        const target = e.target;
        const id = parseInt(target.dataset.id, 10);
        if (isNaN(id)) return;

        if (target.matches('.btn-delete-product')) {
            if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) { await api.deleteProduct(id); allProductsCache = await api.getProducts(); loadProducts(); }
        } else if (target.matches('.btn-edit-product')) {
            const product = allProductsCache.find(p => p.id == id);
            if (product) { productIdInput.value = product.id; productNameInput.value = product.name; productPriceInput.value = product.price; productCategorySelect.value = product.cate_id; imagePreview.src = `../${product.image}`; productImagePathInput.value = ''; productImageFileInput.value = ''; cancelEditProductBtn.classList.remove('d-none'); window.scrollTo(0, 0); }
        } else if (target.matches('.btn-delete-category')) {
            if (confirm('Bạn có chắc muốn xóa danh mục này?')) { await api.deleteCategory(id); allCategoriesCache = await api.getCategories(); loadCategories(); loadCategoriesIntoSelect(); }
        } else if (target.matches('.btn-edit-category')) {
            const category = allCategoriesCache.find(c => c.id == id);
            if (category) { categoryIdInput.value = category.id; categoryNameInput.value = category.name; cancelEditCategoryBtn.classList.remove('d-none'); }
        } else if (target.matches('.btn-add-stock')) {
            currentProductIdForStock = id; const productName = target.closest('tr').querySelector('.product-name-cell').textContent; modalProductName.textContent = productName; addStockQuantityInput.value = 1; addStockModal.show();
        }
    });

    cancelEditProductBtn.addEventListener('click', () => { productForm.reset(); productIdInput.value = ''; cancelEditProductBtn.classList.add('d-none'); imagePreview.src = 'https://via.placeholder.com/400x400.png?text=Chưa+có+ảnh'; });
    cancelEditCategoryBtn.addEventListener('click', () => { categoryForm.reset(); categoryIdInput.value = ''; cancelEditCategoryBtn.classList.add('d-none'); });

    // === 4. HÀM KHỞI TẠO ===
    async function initializeAdminPage() { try { [allOrdersCache, allProductsCache, allCategoriesCache] = await Promise.all([api.getOrders(), api.getProducts(), api.getCategories()]); const activeTabId = document.querySelector('#adminTab .nav-link.active').id; handleTabChange(activeTabId); document.querySelectorAll('#adminTab button[data-bs-toggle="tab"]').forEach(tab => tab.addEventListener('show.bs.tab', e => handleTabChange(e.target.id))); } catch (error) { console.error("Lỗi khởi tạo:", error); alert("Không thể tải dữ liệu."); } }
    function handleTabChange(tabId) { switch (tabId) { case 'stats-tab': populateMonthFilter(allOrdersCache); calculateAndDisplayStats('all'); break; case 'products-tab': loadCategoriesIntoSelect(); loadProducts(); break; case 'categories-tab': loadCategories(); break; case 'users-tab': loadUsers(); break; case 'orders-tab': loadOrders(); break; } }
    initializeAdminPage();
});