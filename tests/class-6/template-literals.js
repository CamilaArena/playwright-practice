// Exercise 1
let testName = "Login";
let status = "Passed";
console.log(`Test ${testName}: ${status}`);

// Exercise 2
let product = "sauce-labs-backpack";
let selector = `[data-test="add-to-cart-${product}"]`;
console.log(selector);

// Exercise 3
function getProductSelector(product) {
    return `[data-test="add-to-cart-${product}"]`;
}

console.log(getProductSelector("sauce-labs-backpack"));
console.log(getProductSelector("sauce-labs-bike-light"));