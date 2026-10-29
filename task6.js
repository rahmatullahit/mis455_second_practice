function checkfortemperature() {
    var temperature = parseInt(document.getElementById("tempbox").value);

    if (temperature < 0) {
        console.log("Freezing weather");
    } else if (temperature < 10) {
        console.log("Very cold weather");
    } else if (temperature < 20) {
        console.log("Cold weather");
    } else if (temperature < 30) {
        console.log("Normal temperature");
    } else if (temperature < 40) {
        console.log("Hot");
    } else {
        console.log("Very hot");
    }
}