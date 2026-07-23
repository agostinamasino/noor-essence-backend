const ProductModel = require('../models/product.model');

class ProductController {
    async getProducts(req, res) {
        try {
            const { limit = 10, page = 1, sort, query } = req.query;
            
            let filter = {};
            if (query) {
                // Permite filtrar por categoría o si hay stock (status)
                if (query === 'true' || query === 'false') {
                    filter.status = query === 'true';
                } else {
                    filter.category = query;
                }
            }

            const options = {
                limit: parseInt(limit),
                page: parseInt(page),
                lean: true
            };

            if (sort) {
                options.sort = { price: sort === 'asc' ? 1 : -1 };
            }

            const result = await ProductModel.paginate(filter, options);

            res.json({
                status: 'success',
                payload: result.docs,
                totalPages: result.totalPages,
                prevPage: result.prevPage,
                nextPage: result.nextPage,
                page: result.page,
                hasPrevPage: result.hasPrevPage,
                hasNextPage: result.hasNextPage,
                prevLink: result.hasPrevPage ? `http://localhost:8080/api/products?page=${result.prevPage}` : null,
                nextLink: result.hasNextPage ? `http://localhost:8080/api/products?page=${result.nextPage}` : null
            });
        } catch (error) {
            res.status(500).json({ status: 'error', message: error.message });
        }
    }

    async getProductById(req, res) {
        try {
            const product = await ProductModel.findById(req.params.pid);
            if (!product) return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
            res.json({ status: 'success', payload: product });
        } catch (error) {
            res.status(500).json({ status: 'error', message: error.message });
        }
    }

    async createProduct(req, res) {
        try {
            const newProduct = await ProductModel.create(req.body);
            res.status(201).json({ status: 'success', payload: newProduct });
        } catch (error) {
            res.status(400).json({ status: 'error', message: error.message });
        }
    }

    async updateProduct(req, res) {
        try {
            const updated = await ProductModel.findByIdAndUpdate(req.params.pid, req.body, { new: true });
            res.json({ status: 'success', payload: updated });
        } catch (error) {
            res.status(400).json({ status: 'error', message: error.message });
        }
    }

    async deleteProduct(req, res) {
        try {
            await ProductModel.findByIdAndDelete(req.params.pid);
            res.json({ status: 'success', message: 'Producto eliminado correctamente' });
        } catch (error) {
            res.status(500).json({ status: 'error', message: error.message });
        }
    }
}

module.exports = new ProductController();