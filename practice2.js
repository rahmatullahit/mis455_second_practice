function findAVG() {
    var q1= parseInt(document.getElementById("box1").value);
    var q2= parseInt(document.getElementById("box2").value);
    var q3= parseInt(document.getElementById("box3").value);

    var avg= (q1 + q2 + q3) /3;

    console.log("The avg mark of 3quizzes marks:", avg);

    document.getElementById("box4"). value = avg;
}