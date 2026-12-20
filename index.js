const express = require("express");
const app = express()
const dotenv = require("dotenv");
dotenv.config();
const productRoute = require('./routes/product.route')

const port = process.env.PORT || 3000

app.get('/health', (req, res) => {
    res.send('Hello World!')
})

app.use('/products', productRoute)

app.listen(port, () => {
    console.log('Server is running on port ' + port)
})