import { Product } from "./Order";

export class PricingCalculator{
    calculatePricing(products: Product[]){
        return products.reduce((total, product) => total + product.price, 0);
    }
}