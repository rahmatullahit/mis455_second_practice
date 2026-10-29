
function calculatefordiscount() {
    var name = document.getElementById("name").value;
    var fees = parseInt(document.getElementById("tutionfees").value);
    var birthYear = parseInt(document.getElementById("birthyear").value);

    var age = 2026 - birthYear;
    var discountRate;

    if (fees > 50000 && age > 21) {
        discountRate = 15;
    } else if (fees > 40000 && age > 20) {
        discountRate = 10;
    } else if (fees > 30000 && age > 19) {
        discountRate = 5;
    } else {
        discountRate = 2;
    }

    var discount = fees * discountRate / 100;
    var payableFees = fees - discount;

    console.log("Name:", name);
    console.log("Discount Percentage:" , discountRate + "%");
    console.log("Discount Amount:" ,discount);
    console.log("Payable Tuition Fees:",  payableFees);
}
