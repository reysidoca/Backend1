
const fs = require('fs/promises');
const { productsPath } = require('../utils/paths');
const crypto = require('crypto');

async function ensureFile(path, initialData = '[]') {
  try {
    await fs.access(path);
  } catch {
    await fs.writeFile(path, initialData, 'utf-8');
  }
}

class ProductManager {
  constructor(filePath = productsPath) {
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

  async getAll() {
    return await this._readAll();
  }

  async getById(id) {
    const list = await this._readAll();
    return list.find(p => String(p.id) === String(id)) || null;
  }

  _generateId() {
    // id único legible: timestamp-random
    return `${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;
  }

  async create(data) {
    const requiredFields = ['title','description','code','price','status','stock','category'];
    for (const f of requiredFields) {
      if (data[f] === undefined) {
        throw new Error(`Missing required field: ${f}`);
      }
    }

    const list = await this._readAll();

    // (Opcional) evitar códigos duplicados
    // if (list.some(p => p.code === data.code)) {
    //   throw new Error('Product code already exists');
    // }

    const product = {
      id: this._generateId(),
      title: String(data.title),
      description: String(data.description),
      code: String(data.code),
      price: Number(data.price),
      status: Boolean(data.status),
      stock: Number(data.stock),
      category: String(data.category),
      thumbnails: Array.isArray(data.thumbnails) ? data.thumbnails.map(String) : [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    list.push(product);
    await this._writeAll(list);
    return product;
  }

  async update(id, updates) {
    const list = await this._readAll();
    const idx = list.findIndex(p => String(p.id) === String(id));
    if (idx === -1) return null;

    const forbidden = ['id','createdAt'];
    for (const key of forbidden) {
      if (key in updates) delete updates[key];
    }

    const updated = {
      ...list[idx],
      ...updates,
      // normalizaciones básicas
      ...(updates.price !== undefined ? { price: Number(updates.price) } : {}),
      ...(updates.status !== undefined ? { status: Boolean(updates.status) } : {}),
      ...(updates.stock !== undefined ? { stock: Number(updates.stock) } : {}),
      ...(updates.thumbnails !== undefined ? { thumbnails: Array.isArray(updates.thumbnails) ? updates.thumbnails : [] } : {}),
      updatedAt: new Date().toISOString(),
    };

    list[idx] = updated;
    await this._writeAll(list);
    return updated;
  }

  async delete(id) {
    const list = await this._readAll();
    const newList = list.filter(p => String(p.id) !== String(id));
    if (newList.length === list.length) return false;
    await this._writeAll(newList);
    return true;
  }
}

module.exports = ProductManager;
