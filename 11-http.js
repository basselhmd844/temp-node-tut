const http = require('http');

const server = http.createServer((req, res)=>{
  if(req.url === '/'){
    res.end('This is the HOME page');
  } 

  else if(req.url === '/about'){
    res.end('This is the About page');
  }

else{ res.end('<h1>Oops!</h1> <p>The page you are looking for is not found</p> <a href = "/">Goto: Home Page</a>');}
});

server.listen(5000);