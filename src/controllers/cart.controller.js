const cartDao = require('../dao/mongo/cart.dao');

class CartController {
    async createCart(req, res) {
        try {
            const newCart = await cartDao.create();
            res.status(201).json({ status: 'success', payload: newCart });
        } catch (error) {
            res.status(500).json({ status: 'error', message: error.message });
        }
    }

    async getCart(req, res) {
        try {
            const cart = await cartDao.getById(req.params.cid);
            if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
            res.json({ status: 'success', payload: cart.products });
        } catch (error) {
            res.status(500).json({ status: 'error', message: error.message });
        }
    }

    async addProduct(req, res) {
        try {
            const { cid, pid } = req.params;
            const updatedCart = await cartDao.addProduct(cid, pid);
            res.json({ status: 'success', payload: updatedCart });
        } catch (error) {
            res.status(500).json({ status: 'error', message: error.message });
        }
    }
}

module.exports = new CartController();