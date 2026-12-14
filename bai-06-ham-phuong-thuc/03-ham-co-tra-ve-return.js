const globalTotalCustomer = "4584"; // Biến toàn cục

function getCustomerTotal() {
    //Dùng playwright để lấy tổng số khách hàng từ CRM
    const totalCustomer = "4584"; 
    return totalCustomer;// Mang giá trị ra ngoài hàm
}

function getCustomerTotal2() {
}
console.log("Tổng số khách hàng: " + getCustomerTotal());
console.log("Tổng số khách hàng 2: " + getCustomerTotal2());

const totalCustomer = getCustomerTotal();
console.log("So sánh tổng số khách hàng (gán biến): " + (totalCustomer === "4584" ? "Đúng" : "Sai"));
