var http=require('http')
var a=10
var b=12
var c=a+b

http.createServer(function(req,res){
    res.writeHead(200,{'Content-Type':'text/html'})
    res.write('<h1>Sum Calculation</h1>')
    res.end(`The sum of ${a} and ${b} is ${c}`)

}).listen(4000)

console.log('Server running at http://localhost:4000/')