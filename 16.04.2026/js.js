function pokazZdj() {
    let file = document.getElementById("file").files[0];

    let wygladZdj = document.getElementById("left");
    let zdjecie = document.createElement("img");
    zdjecie.setAttribute("id", "img")
    zdjecie.src = file.name;
    wygladZdj.appendChild(zdjecie);

    
    

}
function pasek() {
    let zdjecie = document.getElementById("img");
    let range = document.getElementById("range").value;
    zdjecie.style.borderRadius = range + "%";
}
function f1() {
    let zdjecie = document.getElementById("img");
   zdjecie.style.filter = "invert(100%)";
   
}
function f2() {
     let zdjecie = document.getElementById("img");
   zdjecie.style.filter = "hue-rotate(90deg)";
}
function f3() {
     let zdjecie = document.getElementById("img");
   zdjecie.style.filter = "sepia(100%)";
}
function f4() {
     let zdjecie = document.getElementById("img");
   zdjecie.style.filter = "grayscale(100%)";
}
function f5() {
     let zdjecie = document.getElementById("img");
   zdjecie.style.filter = "contrast(200%)";
}
function f6() {
     let zdjecie = document.getElementById("img");
   zdjecie.style.filter = "brightness(0.5)";
}
function f7() {
     let zdjecie = document.getElementById("img");
   zdjecie.style.filter = "blur(5px)";
}
function f8() {
     let zdjecie = document.getElementById("img");
   zdjecie.style.filter = "opacity(50%)";
}
function w1() {
     let zdjecie = document.getElementById("img");
    zdjecie.style.aspectRatio = "1 / 1";
}
function w2() {
     let zdjecie = document.getElementById("img");
    zdjecie.style.aspectRatio = "4 / 3";
}
function w3() {
     let zdjecie = document.getElementById("img");
    zdjecie.style.aspectRatio = "9 / 16";
}
function w4() {
     let zdjecie = document.getElementById("img");
   zdjecie.style.aspectRatio = "16 / 9";
}

