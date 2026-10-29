function calculategrade() {
    var marks = parseInt(document.getElementById("number").value);

    if (marks < 0 || marks > 100) {
        console.log("Invalid marks:", marks);
    } else if (marks >= 90) {
        console.log("A:", marks);
    } else if ( marks >= 85) {
        console.log("A-:", marks);
    } else if (marks >= 80) {
        console.log("B+:", marks);
    } else if (marks >= 75) {
        console.log("B:", marks);
    } else if (marks >= 70) {
        console.log("B-:", marks);
    } else if (marks >= 65) {
        console.log("C+:", marks);
    } else if (marks >= 60) {
        console.log("C:", marks0);
    } else if (marks >= 55) {
        console.log("C-:", marks);
    } else if (marks >= 50) {
        console.log("D+:", marks);
    } else if (marks >= 45) {
        console.log("D:", marks);
    } else {
        console.log("F:", marks);
    }
}