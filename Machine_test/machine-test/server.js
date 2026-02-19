const express = require('express');
const bodyParser = require('body-parser');
const categoryRoutes = require('./routes/category');
const productRoutes = require('./routes/product');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

app.use('/categories', categoryRoutes);
app.use('/products', productRoutes);

app.get('/', (req, res) => {
    res.redirect('/categories');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});