// const { log } = require('console');
// let  obj=require('url');
// let  address="https://chatgpt.com";*
// let info=obj.parse(address,true);
// console.log(info.protocol);
// console.log(info.query.name);
// console.log(info.hostname);
// let queryinfo=info.query;
// console.log(queryinfo.month);//legacy api
const {URL}=require('url')

const urlInf = new URL('https://www.codechef.com/college/dashboard');
urlInf.searchParams
console.log(urlInf.hostname);
console.log(urlInf.searchParams.get(name));
urlInf.searchParams.append('cgpa','6.87');//void functions
urlInf.searchParams.delete(age);//void functions
