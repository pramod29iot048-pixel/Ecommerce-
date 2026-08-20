let cart = [];
let total = 0;

function addCart(name, price) {
    cart.push(name);
    total += price;

    document.getElementById("cart").innerHTML =
        cart.join(", ");

    document.getElementById("total").innerHTML =
        "Total: ₹" + total;
}

function order() {
    if (cart.length == 0)
        alert("Cart is empty");
    else
        alert("Order placed successfully!");
}
