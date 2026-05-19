import { Stripe as StripeCore } from 'stripe/cjs/stripe.core';
export declare class StripeService {
    private readonly apiKey;
    private stripe;
    private readonly logger;
    constructor(apiKey: string);
    getProducts(): Promise<StripeCore.Product[]>;
    getCustomers(): Promise<StripeCore.Customer[]>;
    createPaymentIntent(amount: number, currency: string): Promise<StripeCore.PaymentIntent>;
    createSubscription(customerId: string, priceId: string): Promise<StripeCore.Subscription>;
    createCustomer(email: string, name: string): Promise<StripeCore.Customer>;
    createProduct(name: string, description: string, price: number): Promise<StripeCore.Product>;
    refundPayment(paymentIntentId: string): Promise<StripeCore.Refund>;
    attachPaymentMethod(customerId: string, paymentMethodId: string): Promise<void>;
    getBalance(): Promise<StripeCore.Balance>;
    createPaymentLink(priceId: string): Promise<StripeCore.PaymentLink>;
}
