// const router = require('express').Router();
// const c = require('../controllers/product.controller');
// router.get('/', c.list);
// router.get('/:id', c.get);
// module.exports = router;
const router = require('express').Router()
const {GetProducts} = require('./../controller/products/product.controller.js')
router.get('/', GetProducts)
module.exports = router
