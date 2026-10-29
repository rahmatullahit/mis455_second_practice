function greaternumber() {
    var num1 = parseInt(document.getElementById("number1").value);

    var num2 = parseInt(document.getElementById("number2").value);
    
    if (num1 > num2) {
        console.log("Greater number is num1:", num1);
    } else if (num2> num1) {
        console.log("Greater number is num2:", num2);
    }
}