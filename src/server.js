
const express = require('express');
const productsRouter = require('./routes/products.router');
const cartsRouter = require('./routes/carts.router');
const { DATA_DIR, productsPath, cartsPath } = require('./utils/paths');
const fs = require('fs/promises');

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Salud
app.get('/health', (req, res) => {
  res.json({ status: 'ok', ts: new Date().toISOString() });
});

// Asegurar archivos de datos al arrancar
async function ensureDataFiles() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try { await fs.access(productsPath); } catch { await fs.writeFile(productsPath, '[]', 'utf-8'); }
    try { await fs.access(cartsPath); } catch { await fs.writeFile(cartsPath, '[]', 'utf-8'); }
  } catch (err) {
    console.error('No se pudieron preparar los archivos de datos:', err.message);
  }
}

ensureDataFiles().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
});
