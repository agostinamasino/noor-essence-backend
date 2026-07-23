const CartModel = require('../../models/cart.model');

class CartDao {
    async create() {
        return await CartModel.create({ products: [] });
    }
    
    async getById(id) {
        return await CartModel.findById(id).populate('products.product');
    }
    
    async addProduct(cartId, productId) {
        const cart = await CartModel.findById(cartId);
        if (!cart) throw new Error('Carrito no encontrado');

        
        const productIndex = cart.products.findIndex(p => p.product.toString() === productId);
        
        if (productIndex !== -1) {
            cart.products[productIndex].quantity++; 
        } else {
            cart.products.push({ product: productId, quantity: 1 }); 
        }
        
        return await cart.save();
    }
}

module.exports = new CartDao();