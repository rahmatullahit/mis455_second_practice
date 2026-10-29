function greatestnumber() {
    var num1 = parseInt(document.getElementById("firstnumber").value);

    var num2 = parseInt(document.getElementById("secondnumber").value);

    var num3 = parseInt(document.getElementById("thirdnumber").value);

     if (num1 >= num2 && num1 >= num3) {
        console.log("Greatest number is " + num1);
    } else if (num2 >= num1 && num2 >= num3) {
        console.log("Greatest number is " + num2);
    } else {
        console.log("Greatest number is " + num3);
    }
}