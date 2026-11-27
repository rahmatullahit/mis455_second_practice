var items = ["pen", "pencil", "white board marker", "eraser"];

var quizmarks = [12, 0, 14, 19, 20];

console.log("Length of quizmarks array:", quizmarks.length);

console.log("Mark of 2nd quiz is:", quizmarks[1]);
console.log(items[2]);

var student1 = {name: "ABC Ahmed",
                id: 1005488,
                cgpa: 3.07,
                bloodgrp: "AB+",
                address: "20 nowhere street, 50 somewhere ave, somecountry",
                courses: ["MIS455", "ACT500", "ENG700", "FIN234"],
}

console.log(student1.name, "has blood group:", student1.bloodgrp, "took courses:", student1.courses);

var sum = 0;
var count = 0;
var numbers = [45, 75, 100, 20, 48];

for (var a=1; a<=numbers.length; a++) {
    sum = sum + numbers[a-1];
    count = count +1;
}

var averageMarks = sum/count;