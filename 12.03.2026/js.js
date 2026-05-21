function zegar(){
    let secondd = document.getElementById('second');
      let minutes = document.getElementById('minutes');
  
var dzis = new Date();
var godzina = dzis.getHours();
var minuta = dzis.getMinutes();
var sekunda = dzis.getSeconds();


possec = sekunda * 6;
secondd.style.transform="translateY(50%) rotate("+possec+"deg)";

posmin = minuta * 6;
minutes.style.transform=" rotate("+posmin+"deg)";

setTimeout("zegar()", 1000)

}
zegar();


