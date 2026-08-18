 let fsm=require("fs/promises");
// // fsm.readFile('hello.txt','utf-8').then((data)=>{console.log(data);}).catch((err)=>console.error(err.message));
// const checkEven=(num)=>{
//     return new Promise((resolve,reject)=>{
//         if(num%2==0){
//             resolve('Even number');
//         }else{
//             reject('Odd number');
//         }
//     });
// };
// checkEven(5).then((data)=>{console.log(data);}).catch((err)=>console.error(err));
// const readfiledata=('hlo.txt')=>{
//     return new Promise((resolve,reject)=>{
//         fsm.readFile(hlo.txt,'utf-8',(err,data)=>{
//             if(err){
//                 reject(err);
//             }else{
//                 resolve(data);
//             }
//         });
//     });
// };
// readfiledata('hlo.txt').then((data)=>{console.log(data);}).catch((err)=>console.error(err));
// const fsm=require("fs/promises");//if we use fs/promises then we can use async await 
// async function readOps(){
//     try{
//         //filename 
//         //encoding technique
//         let fileContent=await fsm.readFile('hlo.txt','utf-8');
//         console.log(fileContent);
//     }catch(err){
//         console.error(err);
//     }
// }
// async function writeOps(){
//     try{
//       let file =   await fsm.writeFile('hlo.txt','Hello world');//FILENAME,DATA IS SENT THROUGH THIS FUNCTION
//         console.log('write operation is succesful');
//     }catch(err){
//         console.error(err);
//     }
// }

// const { access } = require("node:fs");

// file('hlo.txt').then((data))
// fsm.rename('hlo.txt','good.txt');//used to rename and move the file location is same level
// fsm.rename('hlo.txt',path\filename);
// async function deleteOps(){
//     try{
//         await fsm.unlink('good.txt');//used to delete the file
//         console.log('File deleted successfully');
//     }catch(err){
//         console.error(err);
//     }
// }
// fsm.unlink('good.txt');//used to delete the file
// access //used to acces the
// let dstats =await fsm.stat(text)//to get it is file or directory or function
// await fsm.mkdir("Test");
// await fsm.mkdir("Test3/Test4/Test5",{reqursive:true});//make directory
// await fsm.rm('Test3/Test4',{recurvive:true,force:true});
// async function fileOps() {
//     await fsm.rm('Test1',{re})
// }
