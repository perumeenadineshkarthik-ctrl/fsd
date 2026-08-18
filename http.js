 const http =require('http');
const fsm = require('fs');
const indexfile =fsm.readFileSync('home.html','utf-8');
const galleryfile =fsm.readFileSync('gallery.html','utf-8');
const contactfile =fsm.readFileSync('contact.html','utf-8');
const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        res.write(indexfile);
        res.end();
     }//else if(req.url==='/gallery'){
    //     res.write()
    // }
});