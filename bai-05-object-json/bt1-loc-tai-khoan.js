const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(__dirname, "data", "users.json");
const jsonText = fs.readFileSync(filePath, "utf8");
const users = JSON.parse(jsonText);

for (const user of users) {
  if (user.isActive) {
    console.log(`${user.email} - ${user.role}`);
  }
}
