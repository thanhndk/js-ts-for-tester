const menu = ['  Dashboard', 'Customers ', '', ' Projects  ', 'Tasks\n'];

const cleanedMenu = menu.map(item => item.trim()).filter(item => item !== '');
for (let i = 0; i < cleanedMenu.length; i++) {
  console.log(`${i + 1}. ${cleanedMenu[i]}`);
}

console.log(cleanedMenu.includes('Projects'));