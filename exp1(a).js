//console.log(_dirname);
//console.log(__filename);
// const { log } = require('console');
const path=require('path');
// console.log(path.dirname(__filename));
// console.log(path.basename(__filename));
// console.log(path.basename(__dirname));
//console.log(path.extname(__filename));
//console.log(path.isAbsolute(__filename));
// console.log(path.parse(__filename));
// console.log(path.parse(fn).name);
// C:\Users\perum\OneDrive\Documents\fsd\exp1.js
// console.log(path.join("c:","Users","perum","OneDrive","Documents","fsd","exp1.js"));
console.log(path.format(path.parse(__filename)));
