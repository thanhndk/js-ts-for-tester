//========Link page forgot password========
const baseUrl = 'https://crm.anhtester.com';
const forgotPasswordPath = '/admin/authentication/forgot_password';
const forgotPasswordUrl = `${baseUrl}${forgotPasswordPath}`;

console.log(forgotPasswordUrl);

//========Check title page forgot password========
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.includes('Forgot'));

//========Check heading and button text forgot password========
const rawHeading = '\n            Forgot Password        ';

console.log(rawHeading.length);
console.log(rawHeading === 'Forgot Password');

const heading = rawHeading.trim();

console.log(heading);
console.log(heading.length);
console.log(heading === 'Forgot Password');

const rawButtonText = '\n                    Confirm                ';

console.log(rawButtonText.length);
console.log(rawButtonText === 'Confirm');

const buttonText = rawButtonText.trim();

console.log(buttonText);
console.log(buttonText.length);
console.log(buttonText === 'Confirm');

