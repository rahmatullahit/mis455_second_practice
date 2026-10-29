function checkforseason() {

    var month = document.getElementById("monthbox").value;

    if (month == "september" || month == "october" || month == "november") {
        console.log("Autumn");
    } else if (month == "december" || month == "january" || month == "february") {
        console.log("Winter");
    } else if (month == "march" || month == "april" || month == "may") {
        console.log("Spring");
    } else if (month == "june" || month == "july" || month == "august") {
        console.log("Summer");
    } else {
        console.log("Invalid month");
    } 
}