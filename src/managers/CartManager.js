
const fs = require('fs/promises');
const { cartsPath } = require('../utils/paths');
const crypto = require('crypto');

async function ensureFile(path, initialData = '[]') {
  try {
    await fs.access(path);
  } catch {
    await fs.writeFile(path, initialData, 'utf-8');
  }
}

class CartManager {
  constructor(filePath = cartsPath) {
    this.filePath = filePath;
  }

  async _readAll() {
    await ensureFile(this.filePath);
    const data = await fs.readFile(this.filePath, 'utf-8');
    return JSON.parse(data || '[]');
  }

  async _writeAll(list) {
    await fs.writeFile(this.filePath, JSON.stringify(list, null, 2), 'utf-8');
  }

  _generateId() {
    return `${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;
  }

  async createCart() {
    const list = await this._readAll();
    const cart = {
      id: this._generateId(),
      products: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    list.push(cart);
    await this._writeAll(list);
    return cart;
  }

  async getById(id) {
    const list = await this._readAll();
    return list.find(c => String(c.id) === String(id)) || null;
  }

  async addProduct(cid, pid, quantity = 1) {
    const list = await this._readAll();
    const idx = list.findIndex(c => String(c.id) === String(cid));
    if (idx === -1) return null;

    const cart = list[idx];
    const existing = cart.products.find(p => String(p.product) === String(pid));
    if (existing) {
      existing.quantity += Number(quantity) || 1;
    } else {
      cart.products.push({ product: String(pid), quantity: Number(quantity) || 1 });
    }
    cart.updatedAt = new Date().toISOString();
    list[idx] = cart;
    await this._writeAll(list);
    return cart;
  }
}

module.exports = CartManager;
