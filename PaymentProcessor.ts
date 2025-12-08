import { Order } from "./Order";

export class PaymentProcessor{
    processPayment(order: Order){
        console.log("Processing payment");
        console.log("Payment successful");
        console.log("Added to Account system");
        console.log("Email sent to customer")
    } 
}