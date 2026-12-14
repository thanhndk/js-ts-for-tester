function loginCRM(email, password) {
    const email="admin@example.com";//lấy từ file config .env
    const password="123456";//lấy từ file config .env
    
    console.log("Đăng nhập CRM");
    console.log("Điền email: " + email);
    console.log("Điền password: " + password);   
}

loginCRM("admin@example.com", "123456");
loginCRM("user@example.com", "abcdef");


function tinhLaiSuat(tienGui, laiSuat, thoiGian) {
    const tienLai = tienGui * (laiSuat/100) * thoiGian;
    return tienLai;
}

const tienLaiCuoi = tinhLaiSuat(1000000, 5, 12);