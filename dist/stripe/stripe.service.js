"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var StripeService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripeService = void 0;
const common_1 = require("@nestjs/common");
const stripe_1 = __importDefault(require("stripe"));
let StripeService = StripeService_1 = class StripeService {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.logger = new common_1.Logger(StripeService_1.name);
        this.stripe = new stripe_1.default(this.apiKey, {
            apiVersion: '2026-04-22.dahlia',
        });
    }
    async getProducts() {
        try {
            const products = await this.stripe.products.list();
            this.logger.log('Products fetched successfully');
            return products.data;
        }
        catch (error) {
            this.logger.error('Failed to fetch products', error.stack);
            throw error;
        }
    }
    async getCustomers() {
        try {
            const customers = await this.stripe.customers.list({});
            this.logger.log('Customers fetched successfully');
            return customers.data;
        }
        catch (error) {
            this.logger.error('Failed to fetch products', error.stack);
            throw error;
        }
    }
    async createPaymentIntent(amount, currency) {
        try {
            const paymentIntent = await this.stripe.paymentIntents.create({
                amount,
                currency,
            });
            this.logger.log(`PaymentIntent created successfully with amount: ${amount} ${currency}`);
            return paymentIntent;
        }
        catch (error) {
            this.logger.error('Failed to create PaymentIntent', error.stack);
            throw error;
        }
    }
    async createSubscription(customerId, priceId) {
        try {
            const subscription = await this.stripe.subscriptions.create({
                customer: customerId,
                items: [{ price: priceId }],
            });
            this.logger.log(`Subscription created successfully for customer ${customerId}`);
            return subscription;
        }
        catch (error) {
            this.logger.error('Failed to create subscription', error.stack);
            throw error;
        }
    }
    async createCustomer(email, name) {
        try {
            const customer = await this.stripe.customers.create({ email, name });
            this.logger.log(`Customer created successfully with email: ${email}`);
            return customer;
        }
        catch (error) {
            this.logger.error('Failed to create customer', error.stack);
            throw error;
        }
    }
    async createProduct(name, description, price) {
        try {
            const product = await this.stripe.products.create({ name, description });
            await this.stripe.prices.create({
                product: product.id,
                unit_amount: price * 100,
                currency: 'usd',
            });
            this.logger.log(`Product created successfully: ${name}`);
            return product;
        }
        catch (error) {
            this.logger.error('Failed to create product', error.stack);
            throw error;
        }
    }
    async refundPayment(paymentIntentId) {
        try {
            const refund = await this.stripe.refunds.create({
                payment_intent: paymentIntentId,
            });
            this.logger.log(`Refund processed successfully for PaymentIntent: ${paymentIntentId}`);
            return refund;
        }
        catch (error) {
            this.logger.error('Failed to process refund', error.stack);
            throw error;
        }
    }
    async attachPaymentMethod(customerId, paymentMethodId) {
        try {
            await this.stripe.paymentMethods.attach(paymentMethodId, {
                customer: customerId,
            });
            this.logger.log(`Payment method ${paymentMethodId} attached to customer ${customerId}`);
        }
        catch (error) {
            this.logger.error('Failed to attach payment method', error.stack);
            throw error;
        }
    }
    async getBalance() {
        try {
            const balance = await this.stripe.balance.retrieve();
            this.logger.log('Balance retrieved successfully');
            return balance;
        }
        catch (error) {
            this.logger.error('Failed to retrieve balance', error.stack);
            throw error;
        }
    }
    async createPaymentLink(priceId) {
        try {
            const paymentLink = await this.stripe.paymentLinks.create({
                line_items: [{ price: priceId, quantity: 1 }],
            });
            this.logger.log('Payment link created successfully');
            return paymentLink;
        }
        catch (error) {
            this.logger.error('Failed to create payment link', error.stack);
            throw error;
        }
    }
};
exports.StripeService = StripeService;
exports.StripeService = StripeService = StripeService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('STRIPE_API_KEY')),
    __metadata("design:paramtypes", [String])
], StripeService);
//# sourceMappingURL=stripe.service.js.map