// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n Login   ';

console.log(rawHeading.length);
console.log(rawHeading === 'Login');//So sánh chuỗi rawHeading với chuỗi 'Login' (kết quả là false vì rawHeading có ký tự xuống dòng và khoảng trắng thừa)

const heading = rawHeading.trim();//trim() loại bỏ khoảng trắng thừa ở đầu và cuối chuỗi, nhưng không loại bỏ ký tự xuống dòng (\n) ở giữa chuỗi

console.log(heading);
console.log(heading.length);
console.log(heading === 'Login');


console.log('==========================')
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM'));
console.log(pageTitle.endsWith('Login'));
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);