// // creating a server 

// const http = require('http');
// const fs = require('fs');

// const server = http.createServer((req, res) => {
//     console.log(req.url, req.method);

//     // set header content type
//     res.setHeader('Content-Type', 'text/html');

//     fs.readFile('./index.html', (err, data) => {
//         if(err) {
//             console.log(err);
//             res.end();
//         }else {
//             res.write(data);
//             res.end();
//         }
//     })
    
// })

// server.listen(8080, 'localhost', () => {
//     console.log("server is listening to port 8080")
// })




//--------------------------------------------------------------

// muliple page listing on server

// const http = require('http');
// const fs = require('fs');

// const server = http.createServer((req, res) => {
//     console.log(req.url, req.method);

//     // set header content type
//     res.setHeader('Content-Type', 'text/html');

//     let path = './';
//     switch(req.url) {
//         case '/':
//             path += 'index.html';
//             break;
//         case '/about':
//             path += 'about.html';
//             break;
//         default:
//             path += '404.html';
//             break;
//     }

//     fs.readFile(path, (err, data) => {
//         if(err) {
//             console.log(err);
//             res.end();
//         }else {
//             res.write(data);
//             res.end();
//         }
//     })
    
// })

// server.listen(8080, 'localhost', () => {
//     console.log("server is listening to port 8080")
// })





//---------------------------------------------------------------

// providing appropriate status code with pages

const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method);

    // set header content type
    res.setHeader('Content-Type', 'text/html');

    let path = './';
    switch(req.url) {
        case '/':
            path += 'index.html';
            res.statusCode = 200;
            break;
        case '/about':
            path += 'about.html';
            res.statusCode = 200;
            break;
        default:
            path += '404.html';
            res.statusCode = 404;
            break;
    }

    fs.readFile(path, (err, data) => {
        if(err) {
            console.log(err);
            res.end();
        }else {
            res.write(data);
            res.end();
        }
    })
    
})

server.listen(8080, 'localhost', () => {
    console.log("server is listening to port 8080")
})