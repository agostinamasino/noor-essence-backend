const ProductModel = require('../../models/product.model');

class ProductDao {
    async getAll(filter, options) {
        
        return await ProductModel.paginate(filter, options);
    }
    
    async getById(id) {
        return await ProductModel.findById(id);
    }
    
    async create(data) {
        return await ProductModel.create(data);
    }
    
    async update(id, data) {
        return await ProductModel.findByIdAndUpdate(id, data, { new: true });
    }
    
    async delete(id) {
        return await ProductModel.findByIdAndDelete(id);
    }
}

module.exports = new ProductDao();