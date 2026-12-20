let products = [{ id: 1, name: 'Mouse', price: 150000 }];
let nextId = 2;
exports.list = () => products;
exports.get = id => products.find(p => p.id === id);
exports.create = data => {
  const p = { id: nextId++, ...data };
  products.push(p); return p;
};
