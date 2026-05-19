import { StripeService } from './stripe.service';
export declare class StripeController {
    private readonly stripeService;
    constructor(stripeService: StripeService);
    getProducts(): Promise<import("stripe/cjs/resources/Products").Product[]>;
    getCustomers(): Promise<import("stripe/cjs/resources/Customers").Customer[]>;
    createPaymentIntent(body: {
        amount: number;
        currency: string;
    }): Promise<import("stripe/cjs/resources/PaymentIntents").PaymentIntent>;
    createSubscription(body: {
        customerId: string;
        priceId: string;
    }): Promise<import("stripe/cjs/resources/Subscriptions").Subscription>;
    createCustomer(body: {
        email: string;
        name: string;
    }): Promise<import("stripe/cjs/resources/Customers").Customer>;
    createProduct(body: {
        name: string;
        description: string;
        price: number;
    }): Promise<import("stripe/cjs/resources/Products").Product>;
    refundPayment(body: {
        paymentIntentId: string;
    }): Promise<import("stripe/cjs/resources/Refunds").Refund>;
    createPaymentLink(body: {
        priceId: string;
    }): Promise<import("stripe/cjs/resources/PaymentLinks").PaymentLink>;
    getBalance(): Promise<import("stripe/cjs/resources/Balance").Balance>;
}
