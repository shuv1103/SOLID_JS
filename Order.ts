export class Product{
    id: string;
    name: string;
    price: number;

    constructor(id: string, name: string, price: number){
        this.id = id;
        this.name = name;
        this.price = price
    }
}

export class Order {
    products: Product[] = [];

    addProduct(product: Product){
        this.products.push(product)
        console.log("hello")
    }

    getProduct(){
        return this.products;
    }

    removeProduct(productId: String){
        this.products = this.products.filter(product => product.id !== productId)
    }

    calculatePricing(){
        return this.products.reduce((total, product) => total + product.price, 0)  
    }
  
}

