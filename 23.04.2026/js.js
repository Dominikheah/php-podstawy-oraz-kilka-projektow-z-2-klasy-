function losowanie(przycisk) {
    let wynik = document.getElementById("wynik");
     let wybor = document.getElementById("wybor");
  let komputer = document.getElementById("komputer");
   let wylosowano = Math.floor(Math.random() * 3) + 1;
   let kompwybor = " ";

   if(wylosowano == 1){
     kompwybor = "papier";
     komputer.innerHTML = kompwybor;

   }
   else if(wylosowano == 2){
    kompwybor = "kamien";
    komputer.innerHTML = kompwybor;
   }
   else if(wylosowano == 3){
    kompwybor = "nozyce";
    komputer.innerHTML = kompwybor;
   }

 
}
