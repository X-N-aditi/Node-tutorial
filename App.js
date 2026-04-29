const express = require('express');

// express app
const app = express();

// register the engine
app.set('view engine', 'ejs');

// listen to port
app.listen(8080);

// create REST Api
// app.get('/', (req, res) => {
//     res.send('<p>Home Page</p>')
// })



//---------------------------- ejs template----------------------------------

app.get('/', (req, res) => {
    res.render('index');
})

app.get('/about', (req, res) => {
    res.render('about');
})

app.get('/blogs/create', (req, res) => {
    res.render('create');
})

app.use((req, res) => {
    res.status(404).render('404');
})