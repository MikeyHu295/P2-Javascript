let budget = 100;
let product = prompt("Wat kost je product?");
product = parseFloat(product);

if (product <= budget) {
    alert("Je kunt het product kopen!");
} else {
    alert("Je kunt het product niet kopen!");
}