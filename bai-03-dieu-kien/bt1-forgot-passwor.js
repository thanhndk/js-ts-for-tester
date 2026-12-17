const rawHeading = "\n            Forgot Password        ";
//const actualHeading = rawHeading.trim();
const actualHeading = rawHeading
const expectedHeading = "Forgot Password";
if (actualHeading === expectedHeading) {
  console.log("PASS");
} else {
  console.log("FAIL |expected: " + expectedHeading + " | actual: " + actualHeading);
}

const result = actualHeading === expectedHeading ? "PASS" : "FAIL";
console.log(result);