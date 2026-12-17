const statusCodes = [200, 404, 200, 500];
let failCount = 0;
for (let i = 0; i < statusCodes.length; i++) {
  if (statusCodes[i] !== 200) {
    failCount++;
  }
}
console.log(`FAIL: ${failCount}`);
for (const [i, code] of statusCodes.entries()) {
  console.log(`Request ${i + 1}: ${code}`);
}
const firstError = statusCodes.find((code) => code >= 600);
if (firstError !== undefined) {
  console.log(firstError.toString());
} else {
  console.log("Không có mã lỗi >= 600");
}
