const fs = require('fs');

// reading a file

// fs.readFile('./docs/blog.txt', (err, data) => {     // this later bcz it takes time to load and read file
//     if(err) {
//         console.log(err);
//     }else {
//         console.log(data.toString());
//     }
// });

// console.log('reading files take times');   // this execute first 
//----------------------------------------------------------------------------------------

// writing in files
// fs.writeFile('./docs/blog.txt', 'Hello world', () => {
//     console.log('file was written');
// });


// directories
// if(!fs.existsSync('./assets)) {
// fs.mkdir('./assets', (err) => {
//     if(err) {
//         console.log(err);
//     }
//     console.log('folder is created');
// })
// }



// delete a file
if( fs.existsSync('./App.js')) {
    fs.unlink('./App.js', (err) => {
        if(err) {console.log(err)} console.log('file is deleted');
    })
}