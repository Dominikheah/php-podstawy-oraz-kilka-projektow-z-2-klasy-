


function dodaj() {
    let element = document.createElement('div')
    
element.style.backgroundColor = "#7FFFD4"
element.style.height = "30px"
element.style.width = "650px"
element.style.margin = "25px"
    let wartosc = document.getElementById('dodaj').value


    element.textContent = (wartosc)


    let cos = document.getElementById('list')
    cos.appendChild(element)

     let zrobione = document.createElement('button')
zrobione.style.backgroundColor = "red"
zrobione.style.height = "25px"
zrobione.style.width = "25px"
zrobione.style.marginLeft = "610px"
zrobione.style.marginTop = "-15px"
element.appendChild(zrobione)

let kwadrat3 = document.getElementById('kwadrat3')


}



