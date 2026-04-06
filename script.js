function cesar(text, shift) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char.match(/[A-Z]/)) {
            let code = text.charCodeAt(i);
            result += String.fromCharCode((code - 65 + shift) % 26 + 65);
        } else {
            result += char;
        }
    }
    return result;
}
function vigenere(text, key) {
    let result = "";
    key = key.toUpperCase();
    let j = 0;

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char.match(/[A-Z]/)) {
            let x = text.charCodeAt(i) - 65;
            let y = key.charCodeAt(j % key.length) - 65;

            result += String.fromCharCode((x + y) % 26 + 65);
            j++;
        } else {
            result += char;
        }
    }
    return result;
}
function autokey(text, key) {
    let result = "";
    key = key.toUpperCase();
    let fullKey = key + text;
    let j = 0;

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char.match(/[A-Z]/)) {
            let x = text.charCodeAt(i) - 65;
            let y = fullKey.charCodeAt(j) - 65;

            result += String.fromCharCode((x + y) % 26 + 65);
            j++;
        } else {
            result += char;
        }
    }
    return result;
}
function chiffrer() {
    let message = "MBOLIONZO EBENGO CRAIG";

    let cesarResult = cesar(message, 3);
    let vigenereResult = vigenere(message, "KEY");
    let autokeyResult = autokey(message, "KEY");

    document.getElementById("cesar").innerHTML = 
        "César (clé 3) : " + cesarResult;

    document.getElementById("vigenere").innerHTML = 
        "Vigenère (clé KEY) : " + vigenereResult;

    document.getElementById("autokey").innerHTML = 
        "Autokey (clé KEY) : " + autokeyResult;
}