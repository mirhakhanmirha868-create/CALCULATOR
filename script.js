// Display ko select kiya
let display = document.getElementById("display");

// Number Buttons
document.getElementById("zero").addEventListener("click", function () {
    display.value = display.value + "0";
});

document.getElementById("one").addEventListener("click", function () {
    display.value = display.value + "1";
});

document.getElementById("two").addEventListener("click", function () {
    display.value = display.value + "2";
});

document.getElementById("three").addEventListener("click", function () {
    display.value = display.value + "3";
});

document.getElementById("four").addEventListener("click", function () {
    display.value = display.value + "4";
});

document.getElementById("five").addEventListener("click", function () {
    display.value = display.value + "5";
});

document.getElementById("six").addEventListener("click", function () {
    display.value = display.value + "6";
});

document.getElementById("seven").addEventListener("click", function () {
    display.value = display.value + "7";
});

document.getElementById("eight").addEventListener("click", function () {
    display.value = display.value + "8";
});

document.getElementById("nine").addEventListener("click", function () {
    display.value = display.value + "9";
});

// Dot
document.getElementById("dot").addEventListener("click", function () {
    display.value = display.value + ".";
});

// Operators
document.getElementById("add").addEventListener("click", function () {
    display.value = display.value + "+";
});

document.getElementById("subtract").addEventListener("click", function () {
    display.value = display.value + "-";
});

document.getElementById("multiply").addEventListener("click", function () {
    display.value = display.value + "*";
});

document.getElementById("divide").addEventListener("click", function () {
    display.value = display.value + "/";
});

document.getElementById("modulus").addEventListener("click", function () {
    display.value = display.value + "%";
});

// AC Button
document.getElementById("clear").addEventListener("click", function () {
    display.value = "";
});

// DEL Button
document.getElementById("delete").addEventListener("click", function () {
    display.value = display.value.slice(0, display.value.length - 1);
});

// Equal Button
document.getElementById("equal").addEventListener("click", function () {

    if (display.value == "") {
        alert("Enter Value");
    } else {
        display.value = eval(display.value);
    }

});