// As1/js/api.js (Phiên bản nâng cấp cuối cùng)

const API_URL = 'http://localhost:3000';

// Hàm fetch chung, không thay đổi
async function fetchData(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_URL}/${endpoint}`, options);
        if (!response.ok) {
            throw new Error(`Lỗi HTTP! Trạng thái: ${response.status}`);
        }
        if (options.method === 'DELETE') {
            return response; 
        }
        return await response.json();
    } catch (error) {
        console.error(`Không thể fetch dữ liệu từ '${endpoint}':`, error);
        throw error;
    }
}

// === LẤY DỮ LIỆU ===
export const getProducts = () => fetchData('products');
export const getProductById = (id) => fetchData(`products/${id}`);
export const getUsers = () => fetchData('users');
export const getUserByEmail = (email) => fetchData(`users?email=${email}`);
export const getOrders = () => fetchData('orders');
export const getCategories = () => fetchData('categories');
export const getCategoryById = (id) => fetchData(`categories/${id}`);

// === XÓA DỮ LIỆU ===
export const deleteProduct = (id) => fetchData(`products/${id}`, { method: 'DELETE' });
export const deleteCategory = (id) => fetchData(`categories/${id}`, { method: 'DELETE' });

// === CẬP NHẬT DỮ LIỆU ===
export const updateProduct = (id, product) => fetchData(`products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product) });
export const updateCategory = (id, category) => fetchData(`categories/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(category) });

// === THÊM MỚI VỚI ID TỰ TĂNG (TÁI CẤU TRÚC) ===

/**
 * Hàm chung để thêm một mục mới với ID tự động tăng.
 * @param {string} endpoint - Tên endpoint (ví dụ: 'products', 'users').
 * @param {object} itemData - Dữ liệu của mục cần thêm.
 * @returns {Promise<any>}
 */
async function addNewItemWithAutoId(endpoint, itemData) {
    // 1. Lấy tất cả các mục hiện có
    const allItems = await fetchData(endpoint);
    
    // 2. Tìm ra ID lớn nhất hiện tại
    const maxId = allItems.reduce((max, item) => (Number(item.id) > max ? Number(item.id) : max), 0);
    
    // 3. Tạo mục mới với id = maxId + 1
    const newItem = { ...itemData, id: maxId + 1 };

    // 4. Gửi yêu cầu POST với dữ liệu mới
    return fetchData(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem)
    });
}

// Áp dụng hàm chung cho tất cả các chức năng thêm mới
export const addProduct = (product) => addNewItemWithAutoId('products', product);
export const addCategory = (category) => addNewItemWithAutoId('categories', category);
export const createUser = (user) => addNewItemWithAutoId('users', user);
export const createOrder = (order) => addNewItemWithAutoId('orders', order); // SỬA ĐỔI QUAN TRỌNG