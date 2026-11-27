// Make the text bigger when the Bigger! button is clicked.
function makeBigger() {
    alert("Hello, world!");
    let textBox = document.getElementById("textInput");
    textBox.style.fontSize = "24pt";
}

// Change the text style depending on which option is selected.
function changeStyle() {
    let textBox = document.getElementById("textInput");
    let fancySelected = document.getElementById("fancy").checked;

    if (fancySelected) {
        textBox.style.fontWeight = "bold";
        textBox.style.color = "blue";
        textBox.style.textDecoration = "underline";
    } else {
        textBox.style.fontWeight = "normal";
        textBox.style.color = "black";
        textBox.style.textDecoration = "none";
    }
}

// Turn the text into uppercase and add -Moo to each sentence.
function mooText() {
    let textBox = document.getElementById("textInput");
    let sentences = textBox.value.toUpperCase().split(".");

    for (let i = 0; i < sentences.length; i++) {
        let sentence = sentences[i].trimEnd();

        if (sentence.trim() !== "") {
            sentences[i] = sentence + "-Moo";
        }
    }

    textBox.value = sentences.join(".");
}
