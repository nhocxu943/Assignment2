import { getProductById } from './api.js';
import { renderCartItems } from './ui.js';

const getCart = () => {
    const cartJson = localStorage.getItem('cart');
    return cartJson ? JSON.parse(cartJson) : [];
};

const saveCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
};

export const addToCart = async (productId, quantity) => {
    //... (code hàm này không thay đổi)
    const product = await getProductById(productId);
    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    saveCart(cart);
    alert('Đã thêm sản phẩm vào giỏ hàng!');
};

export const removeFromCart = (productId) => {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
};

export const clearCart = () => {
    localStorage.removeItem('cart');
    updateCartCount();
};

export const loadCart = () => {
    // Chỉ cần vẽ giao diện, không cần gán sự kiện nữa
    const cart = getCart();
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartSummaryElement = document.getElementById('cart-summary');

    if (!cartItemsContainer) return;

    renderCartItems(cart, cartItemsContainer);
    
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if(cartTotalElement) cartTotalElement.textContent = total.toLocaleString('vi-VN') + ' VND';
    if(cartSummaryElement) cartSummaryElement.style.display = cart.length > 0 ? 'block' : 'none';
};

export const updateCartCount = () => {
    //... (code hàm này không thay đổi)
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
};