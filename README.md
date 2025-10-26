
# Entrega N° 1 — API de Productos y Carritos (Node.js + Express + FS)

Servidor Express que gestiona **/api/products** y **/api/carts** con persistencia en archivos JSON (`data/products.json` y `data/carts.json`).

## Requisitos
- Node.js 18+
- npm

## Setup
```bash
npm i
npm run dev  # o npm start
```
El servidor escucha en **http://localhost:8080**.

## Endpoints

### Productos — `/api/products`
- `GET /api/products` → Lista todos los productos.
- `GET /api/products/:pid` → Obtiene un producto por id.
- `POST /api/products` → Crea un producto.
  - Body JSON:
    ```json
    {
      "title": "Mate Imperial",
      "description": "Mate de calabaza forrado en cuero",
      "code": "MATE-001",
      "price": 15000,
      "status": true,
      "stock": 20,
      "category": "mates",
      "thumbnails": ["imgs/mate1.jpg"]
    }
    ```
- `PUT /api/products/:pid` → Actualiza campos (excepto `id`).
- `DELETE /api/products/:pid` → Elimina por id.

### Carritos — `/api/carts`
- `POST /api/carts` → Crea carrito `{ id, products: [] }`.
- `GET /api/carts/:cid` → Lista productos del carrito.
- `POST /api/carts/:cid/product/:pid` → Agrega producto al carrito (incrementa `quantity` si ya existe).

## Persistencia
Los datos se guardan en:
- `data/products.json`
- `data/carts.json`

## Tips de prueba (curl)
```bash
# Crear producto
curl -X POST http://localhost:8080/api/products -H "Content-Type: application/json" -d '{"title":"Lapicera","description":"Azul","code":"LAP-123","price":200,"status":true,"stock":50,"category":"utiles","thumbnails":[]}'

# Listar productos
curl http://localhost:8080/api/products

# Crear carrito
curl -X POST http://localhost:8080/api/carts

# Agregar producto al carrito
curl -X POST http://localhost:8080/api/carts/<cid>/product/<pid>
```
