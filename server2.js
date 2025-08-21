var http=require('http')




http.createServer((req,res)=>{
   if(req.url=="/home"){
    res.write("<h1>Home Page</h1>")
    res.end()
   }
   else if(req.url=="/about"){
    res.write(json.stringyfy({'flag':1,'msg':'record Added'}))
    res.end()
   }
   else{
    res.write("welcome to website")
    res.end()
    
   }
}).listen(4000)

console.log('Server running at http://localhost:4000/')