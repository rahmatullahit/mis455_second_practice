function verifyage() {
    var age = parseInt(document.getElementById("AgeNumber").value);

    if (age >= 18) {
        console.log("You are eligible to vote:", age);
    } else {
        console.log("You are not eligible to vote:", age);
    }
}