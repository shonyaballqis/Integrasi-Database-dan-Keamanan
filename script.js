function showMessage() {
    alert("Semangat belajar Web!");
}

var i = 0;
var txt = 'Saya Shonya Balqis Fithriyyah';
var speed = 150;

function typeWriter() {
    if (i < txt.length) {
        document.getElementById("demo").innerHTML += txt.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

window.onload = function() {
    typeWriter();
}

window.onload = function() {
    typeWriter();
};

function showMessage() {    
    alert("Semangat belajar Web!");
}

var i = 0;
var txt = 'Saya Shonya Balqis Fithriyyah';
var speed = 150;

function typeWriter() {
    if (i < txt.length) {
        document.getElementById("demo").innerHTML += txt.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }   
}

window.onload = function() {
    typeWriter();
}

