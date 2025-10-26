
const path = require('path');

// Directorio raíz del proyecto (dos niveles arriba de este archivo)
const ROOT_DIR = path.resolve(__dirname, '../../');
const DATA_DIR = path.join(ROOT_DIR, 'data');

module.exports = {
  ROOT_DIR,
  DATA_DIR,
  productsPath: path.join(DATA_DIR, 'products.json'),
  cartsPath: path.join(DATA_DIR, 'carts.json'),
};
