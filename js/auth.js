import { getUserByEmail, createUser } from './api.js';

export const getCurrentUser = () => {
    const userJson = sessionStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
};

export const login = async (email, password) => {
    const users = await getUserByEmail(email);
    if (users.length === 0) {
        alert('Email không tồn tại!');
        return null;
    }
    const user = users[0];
    if (user.password !== password) {
        alert('Mật khẩu không chính xác!');
        return null;
    }
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    return user;
};

export const register = async (name, email, password) => {
    const existingUsers = await getUserByEmail(email);
    if (existingUsers.length > 0) {
        alert('Email đã được sử dụng!');
        return null;
    }
    const newUser = { name, email, password, role: 'member' };
    const createdUser = await createUser(newUser);
    alert('Đăng ký thành công!');
    return createdUser;
};

// SỬA LỖI ĐĂNG XUẤT TỪ TRANG CON
export const logout = () => {
    sessionStorage.removeItem('currentUser');
    
    // Kiểm tra xem trang hiện tại có nằm trong thư mục /pages/ hay không
    if (window.location.pathname.includes('/pages/')) {
        // Nếu có, cần đi lùi lại một cấp để về trang chủ
        window.location.href = '../index.html';
    } else {
        // Nếu đang ở trang chủ, chỉ cần tải lại
        window.location.href = 'index.html';
    }
};