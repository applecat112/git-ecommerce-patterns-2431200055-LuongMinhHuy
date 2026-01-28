// Base Decorator
class ProductDecorator {
    constructor(product) {
        this.product = product;
    }

    getPrice() {
        return this.product.price;
    }

    getDescription() {
        return this.product.name;
    }
}

// Concrete Decorator for Gift Wrapping
class GiftWrapDecorator extends ProductDecorator {
    constructor(product) {
        super(product);
    }

    getPrice() {
        // original price + $5 gift wrap fee
        return this.product.price + 5;
    }

    getDescription() {
        // original description + gift wrap info
        return this.product.name + ', gift wrapped';
    }
}

// Concrete Decorator for Extended Warranty
class ExtendedWarrantyDecorator extends ProductDecorator {
    constructor(product) {
        super(product);
    }

    getPrice() {
        // original price + $20 warranty fee
        return this.product.price + 20;
    }

    getDescription() {
        // original description + warranty info
        return this.product.name + ', with extended warranty';
    }
}

// Base Product (component)
class BaseProduct {
    constructor(name, price) {
        this._name = name;
        this._price = price;
    }
    getPrice() {
        return this._price;
    }
    getDescription() {
        return this._name;
    }
}

export { 
    ProductDecorator, 
    GiftWrapDecorator, 
    ExtendedWarrantyDecorator, 
    BaseProduct 
};
