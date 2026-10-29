console.log("Test Javascript MSG.....");
console.log("This is the 2nd line in console");
console.log("3rd line is here");

var number1 = 100;
var number2 = 400;

var result = number1 + number2;

console.log("Sum of 2 number are:", result);

function calculate () {
    var input1 = parseInt(document.getElementById("box1").value);
    var input2 = parseInt(document.getElementById("box2").value);

    var sum = input1 + input2;

    console.log("Sum of 2 user input numbers are:", sum);

    document.getElementById("box3"). value = sum;
}