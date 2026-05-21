const ceny = {
  panel: {
    "3mm": 70,
    "4mm": 90,
    "5mm": 110
  },
  kolor: {
    "czarne.jpg": 0,
    "zielone.jpg": 100,
    "niebieskie.jpg": 10000000000
  },
  podmur: {
    "tak1": 60,
    "nie1": 0
  },
  furtka: 800,
  brama1: 4000,
  brama2: 2500
};




const vat = 0.23;

function Oblicz() {
  const metry = document.getElementById("metry").value;
  const katy = document.getElementById("katy").value;
  const kolor = document.getElementById("imageSelector").value;
  const podmur = document.getElementById("podmur").value;
  const furtki = document.getElementById("furtki").value;
  const brama = document.getElementById("rodzaj").value;

  const panel = document.getElementById("panel");
  const panelText = panel.options[panel.selectedIndex].text;

  const tabela = document.querySelector("table");

  tabela.innerHTML = `
    <tr>
      <th>brutto</th>
      <th>netto</th>
      <th>ilosc</th>
      <th>nazwa</th>
      <th>przedmiot</th>
    </tr>
  `;

  let sumaNetto = 0;
  let sumaBrutto = 0;

  let lp = 1;

  const cenaPanel = ceny.panel[panelText] + ceny.kolor[kolor] + ceny.podmur[podmur];

  let netto = metry * cenaPanel;
  let brutto = netto * (1 + vat);

  sumaNetto += netto;
  sumaBrutto += brutto;

  tabela.innerHTML += `
    <tr>
      <td>${brutto.toFixed(2)}</td>
      <td>${netto.toFixed(2)}</td>
      <td>${metry}</td>
      <td>Panele</td>
      <td>${lp++}</td>
    </tr>
  `;

  if (katy > 0) {
    netto = katy * 70;
    brutto = netto * (1 + vat);

    sumaNetto += netto;
    sumaBrutto += brutto;

    tabela.innerHTML += `
      <tr>
        <td>${brutto.toFixed(2)}</td>
        <td>${netto.toFixed(2)}</td>
        <td>${katy}</td>
        <td>Narożniki</td>
        <td>${lp++}</td>
      </tr>
    `;
  }

  if (furtki > 0) {
    netto = furtki * ceny.furtka;
    brutto = netto * (1 + vat);

    sumaNetto += netto;
    sumaBrutto += brutto;

    tabela.innerHTML += `
      <tr>
        <td>${brutto.toFixed(2)}</td>
        <td>${netto.toFixed(2)}</td>
        <td>${furtki}</td>
        <td>Furtki</td>
        <td>${lp++}</td>
      </tr>
    `;
  }

  if (brama == "automatyczna brama.jpg") {
    netto = ceny.brama1;
  } else {
    netto = ceny.brama2;
  }

  brutto = netto * (1 + vat);

  sumaNetto += netto;
  sumaBrutto += brutto;

  tabela.innerHTML += `
    <tr>
      <td>${brutto.toFixed(2)}</td>
      <td>${netto.toFixed(2)}</td>
      <td>1</td>
      <td>Brama</td>
      <td>${lp++}</td>
    </tr>
  `;

  tabela.innerHTML += `
    <tr>
      <td><b>${sumaBrutto.toFixed(2)}</b></td>
      <td><b>${sumaNetto.toFixed(2)}</b></td>
      <td>-</td>
      <td><b>SUMA</b></td>
      <td>-</td>
    </tr>
  `;
}


