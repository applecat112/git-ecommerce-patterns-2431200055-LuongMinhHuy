import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        // TODO: Implement the Facade method.
        // This method should orchestrate the calls to the subsystem services
        // in the correct order to simplify the checkout process.
        // 1. Check if all products are in stock using `inventoryService.checkStock()`.
        // 2. If they are, process the payment using `paymentService.processPayment()`.
        // 3. If payment is successful, arrange shipping using `shippingService.arrangeShipping()`.
        // 4. Log the result of each step. If a step fails, log it and stop.
        // 1. Check stock
        const inStock = this.inventoryService.checkStock(orderDetails?.productIds || []);
        if (!inStock) {
            console.log('Checkout failed: Products are out of stock.');
            return;
        }
        console.log('Stock check successful.');

        // 2. Process payment
        const paymentSuccess = this.paymentService.processPayment(orderDetails?.payment);
        if (!paymentSuccess) {
            console.log('Checkout failed: Payment failed.');
            return;
        }
        console.log('Payment processed successfully.');

        // 3. Arrange shipping
        const shippingSuccess = this.shippingService.arrangeShipping(orderDetails?.shipping);
        if (!shippingSuccess) {
            console.log('Checkout failed: Shipping failed.');
            return;
        }
        console.log('Shipping arranged successfully.');

        console.log('Order placed successfully.');
    }
}

export { CheckoutFacade };
