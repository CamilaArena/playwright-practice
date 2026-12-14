const products = [
    {
        name: "Sauce Labs Backpack",
        id: "sauce-labs-backpack",
        price: 29.99
    },
    {
        name: "Sauce Labs Bike Light",
        id: "sauce-labs-bike-light",
        price: 9.99
    },
        {
        name: "Sauce Labs Bolt T-Shirt",
        id: "sauce-labs-bolt-t-shirt",
        price: 15.99
    }

];

    console.log(products[1].name);
    console.log(products[2].price);

    for (const product of products) {
        console.log(`Name:  ${product.name} Price:  ${product.price}`);
}
