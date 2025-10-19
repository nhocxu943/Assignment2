// admin/js/admin.js

// Sử dụng đường dẫn tương đối để import từ thư mục js gốc
import * as api from '../../js/api.js';

document.addEventListener('DOMContentLoaded', () => {
    // Lấy các element cần thiết
    const productTableBody = document.getElementById('product-table-body');
    const userTableBody = document.getElementById('user-table-body');
    const orderTableBody = document.getElementById('order-table-body');
    const productForm = document.getElementById('product-form');
    const productIdInput = document.getElementById('product-id');
    const productNameInput = document.getElementById('product-name');
    const productPriceInput = document.getElementById('product-price');
    const productImageInput = document.getElementById('product-image');

    // --- CÁC HÀM TẢI VÀ HIỂN THỊ DỮ LIỆU ---

    async function loadProducts() {
        try {
            const products = await api.getProducts();
            productTableBody.innerHTML = products.map(p => `
                <tr>
                    <td>${p.id}</td>
                    <td>${p.name}</td>
                    <td>${p.price.toLocaleString('vi-VN')} VND</td>
                    <td>
                        <button class="btn btn-sm btn-warning btn-edit" data-id="${p.id}">Sửa</button>
                        <button class="btn btn-sm btn-danger btn-delete" data-id="${p.id}">Xóa</button>
                    </td>
                </tr>
            `).join('');
        } catch (error) {
            console.error("Không thể tải sản phẩm:", error);
            productTableBody.innerHTML = `<tr><td colspan="4" class="text-danger">Lỗi tải dữ liệu.</td></tr>`;
        }
    }

    async function loadUsers() {
        try {
            const users = await api.getUsers();
            userTableBody.innerHTML = users.map(u => `
                <tr><td>${u.id}</td><td>${u.name}</td><td>${u.email}</td></tr>
            `).join('');
        } catch (error) {
             console.error("Không thể tải người dùng:", error);
        }
    }

    async function loadOrders() {
        try {
            const orders = await api.getOrders();
            orderTableBody.innerHTML = orders.map(o => `
                <tr><td>${o.id}</td><td>${o.user_id}</td><td>${new Date(o.created_date).toLocaleString()}</td><td>${o.status}</td></tr>
            `).join('');
        } catch (error) {
             console.error("Không thể tải đơn hàng:", error);
        }
    }

    // --- CÁC HÀM XỬ LÝ SỰ KIỆN ---

    async function handleFormSubmit(e) {
        e.preventDefault();
        const productData = {
            name: productNameInput.value,
            price: parseFloat(productPriceInput.value),
            image: productImageInput.value,
            // Giả sử cate_id và detail, bạn có thể thêm input cho chúng sau
            cate_id: 1, 
            detail: "Mô tả sản phẩm"
        };

        const id = productIdInput.value;
        try {
            if (id) {
                // Cập nhật sản phẩm
                await api.updateProduct(id, productData);
                alert('Cập nhật sản phẩm thành công!');
            } else {
                // Thêm sản phẩm mới
                await api.addProduct(productData);
                alert('Thêm sản phẩm thành công!');
            }
            productForm.reset();
            productIdInput.value = ''; // Xóa id ẩn
            loadProducts(); // Tải lại danh sách
        } catch (error) {
            console.error("Lỗi khi lưu sản phẩm:", error);
            alert("Đã có lỗi xảy ra. Vui lòng thử lại.");
        }
    }

    function handleTableClick(e) {
        const target = e.target;
        const id = target.dataset.id;

        // Xử lý nút XÓA
        if (target.classList.contains('btn-delete')) {
            if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
                api.deleteProduct(id)
                   .then(() => {
                       alert('Xóa thành công!');
                       loadProducts();
                   })
                   .catch(err => alert("Lỗi khi xóa!"));
            }
        }

        // Xử lý nút SỬA
        if (target.classList.contains('btn-edit')) {
            api.getProductById(id).then(product => {
                productIdInput.value = product.id;
                productNameInput.value = product.name;
                productPriceInput.value = product.price;
                productImageInput.value = product.image;
                // Cuộn lên đầu trang để người dùng thấy form
                window.scrollTo(0, 0);
            });
        }
    }

    // --- GÁN SỰ KIỆN VÀ CHẠY LẦN ĐẦU ---
    
    productForm.addEventListener('submit', handleFormSubmit);
    productTableBody.addEventListener('click', handleTableClick);

    // Tải tất cả dữ liệu khi trang được mở
    loadProducts();
    loadUsers();
    loadOrders();
});