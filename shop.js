let price = Number(prompt("Enter Purchase Amount"));

let discount = 0;
let finalPrice;

if (price >= 0 && price < 1000) {
    discount = 0;
}
else if (price >= 1000 && price < 5000) {
    discount = 10;
}
else if (price >= 5000 && price < 10000) {
    discount = 20;
}
else if (price >= 10000) {
    discount = 30;
}
else {
    console.log("Invalid Amount");
}

let discountAmount = (price * discount) / 100;
finalPrice = price - discountAmount;

console.log("Original Price: " + price);
console.log("Discount: " + discount + "%");
console.log("Discount Amount: " + discountAmount);
console.log("Final Price: " + finalPrice);