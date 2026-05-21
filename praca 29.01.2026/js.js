function zmiana(sekcja){
let B1 = document.getElementById('B1')
let B2 = document.getElementById('B2')
let B3  = document.getElementById('B3')
let B4  = document.getElementById('B4')
let B5  = document.getElementById('B5')
let naglowek = document.getElementById('naglowek')
let text = document.getElementById('text')
let body = document.getElementById('body')
switch (sekcja) {
    case 1:
        naglowek.style.fontSize ="50px";
        
        break;
case 2:
  naglowek.style.fontSize ="xx-large";

break;
case 3:
text.style.fontSize='20px';

break;
case 4:

body.style.backgroundColor = 'blue';

break;
case 5:
body.style.backgroundColor = 'white';

break;
    
}
}