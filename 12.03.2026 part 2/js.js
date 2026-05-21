function oblicz() {
    let masa = document.getElementById("masa").value;
    let wzrost = document.getElementById("wzrost").value
    let plec = document.getElementById("plec").value
    let wiek = document.getElementById("wiek").value
    let wwzrost = wzrost / 100



    if (plec == "M") {
        PPM = 66.5 + (13.75 * masa) + (5.003 * wzrost) - (6.775 * wiek)
    }
    else {
        PPM = 655.1 + (9.563 * masa) + (1.85 * wzrost) - (4.676 * wiek)
    }
    let wynik = Math.round(PPM);
    document.getElementById("wynik").textContent = wynik

    let BMI = masa / wwzrost ** 2;
    let wynik2 = Math.round(BMI)
    document.getElementById("wynikBMI").textContent = wynik2

    let arrow = document.getElementById("krecha")


    if (BMI <= 18.5) {
        arrow.style.Left = "0%"

    }
    else if (BMI <= 18.6 && BMI <= 24.9) {
        arrow.style.left = "20%"
    }
    else if (BMI > 25 && BMI <= 29.9) {
        arrow.style.left = "40%"
    }
    else if (BMI > 30 && BMI <= 34.9) {
        arrow.style.left = "60%"
    }
    else if (BMI > 35 && BMI <= 39.9) {
        arrow.style.left = "80%"
    }
    else if(BMI >= 40) {
        arrow.style.left = "100%"
    }





}


