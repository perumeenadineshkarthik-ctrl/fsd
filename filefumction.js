let fsm=require('fs')
//r// filec=fsm.readFile('hlo.txt')
// try{
// fsm.readFile('hlo.txt','utf-8',(err,data)=>{//aysyncrnous function call
//    console.log(data)
// });
// }catch(err){
//     console.log(err);
    
// }
// try{
// fsm.writeFile('dummy.txt','Dummy text file',(err)=>{
//     if(err){
//         console.error(err);
//     }
//     console.log('write operation is succesful');

// });
// }catch(err){
//     console.log(err);
// }
// if(err)
// {
//    console.error(err.code);

// }
// console.log(data)
// });
// }

// fsm.unlink('hlo.txt',(err)=>{
//     if(err){
//         console.error(err);
//     }
//     console.log('file deleted successfully');
// });
fsm.rename('Dummy.txt','hlo.txt',(err)=>{
    if(err)
    {
        console.log(err);
    }
    console.log('Renamed succesfully')
})

