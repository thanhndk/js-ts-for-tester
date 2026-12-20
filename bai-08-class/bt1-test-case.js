class TestCase {
    constructor(id, title, status='not-run') {
        this.id = id;
        this.title = title;
        this.status = status;
    }

    markPassed() {
        this.status = 'passed';
    }

    markFailed() {
        this.status = 'failed';
    }

    summary() {
        return `[${this.status}] ${this.id} - ${this.title}`;
    }
}

// Tạo 3 object
const tc1 = new TestCase('TC01', 'Mở trang đăng nhập');
const tc2 = new TestCase('TC02', 'Đăng nhập với tài khoản hợp lệ');
const tc3 = new TestCase('TC03', 'Đăng nhập với mật khẩu sai');

// Đánh dấu 2 passed, 1 failed
tc1.markPassed();
tc2.markPassed();
tc3.markFailed();

// Lưu vào mảng và in summary() bằng vòng lặp for...of
const testCases = [tc1, tc2, tc3];
for (const tc of testCases) {
  console.log(tc.summary());
}