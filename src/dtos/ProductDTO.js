class ProductDTO {
    constructor(product) {
        this.id = product._id;
        this.productName = product.productName;
        this.category = product.category;
        this.price = product.price;
        this.stockQuantity = product.stockQuantity;
        this.status = product.status;
        this.description = product.description;
        this.createdAt = product.createdAt;
        this.updatedAt = product.updatedAt;
    }

    static fromProduct(product) {
        return new ProductDTO(product);
    }

    static fromProducts(products) {
        return products.map(product => new ProductDTO(product));
    }
}

module.exports = ProductDTO;