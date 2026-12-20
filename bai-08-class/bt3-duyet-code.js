class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }
  open() {
    console.log(`Mở trang ${this.url}`);
  }
}
class LoginPage extends BasePage {
  constructor() {
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
  }
  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`);
  }
}
const loginPage = new LoginPage();
loginPage.open();
loginPage.login('admin@example.com');