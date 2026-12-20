// const model = require('../../models/product.model');
// exports.list = (req, res) => res.json(model.list());
// exports.get = (req, res) => {
//   const p = model.get(Number(req.params.id));
//   if (!p) return res.status(404).json({ error: 'Not found' });
//   res.json(p);
// };

function GetProducts(req, res) {
  res.send('get products')
}

module.exports = {
  GetProducts
}