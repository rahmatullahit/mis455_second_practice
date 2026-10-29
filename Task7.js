function checkforvowelconsonent() {

    var alphabet = document.getElementById("alphabetbox").value;

    if (alphabet == "a" || alphabet == "A" ||
        alphabet == "e" || alphabet == "E" ||
        alphabet == "i" || alphabet == "I" ||
        alphabet == "o" || alphabet == "O" ||
        alphabet == "u" || alphabet == "U") {
        console.log("It is a vowel alphabet:", alphabet);
        } else {
            console.log("It is a consonent:", alphabet);
        }
    
}