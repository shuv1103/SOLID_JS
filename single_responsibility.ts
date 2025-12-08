// A Class should have on reason to change - means each class will have single responsibility or job to execute

import { Product, Order } from "./Order";

const product1 = new Product("PROD1234", "Adidas F50 Pro soccer cleat FG", 150);
const product2 = new Product("PROD1235", "Nike Mercurial Vapor 16 elite soccer cleat FG", 200);

const order = new Order();
order.addProduct(product1);
order.addProduct(product2);

order.generateInvoice();
order.processPayment();