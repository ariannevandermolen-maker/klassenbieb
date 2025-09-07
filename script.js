
let actie = "";

function startActie(type) {
  actie = type;
  document.querySelector('.menu').style.display = 'none';
  document.getElementById('actieScherm').style.display = 'block';
  laadNamen();
}

function checkAdmin(e) {
  if (e.key === 'Enter' && e.target.value === '4A') {
    alert('Beheerdersomgeving geopend');
    // Hier kan je extra beheerfunctionaliteit toevoegen
  }
}

function reset() {
  document.querySelector('.menu').style.display = 'block';
  document.getElementById('actieScherm').style.display = 'none';
  document.getElementById('boekInfo').innerHTML = '';
  document.getElementById('barcodeInput').value = '';
}

function laadNamen() {
  // Simulatie van namenlijst, vervang met Google Sheets API
  const namen = ['Emma', 'Liam', 'Noah', 'Sophie'];
  const select = document.getElementById('naamSelect');
  select.innerHTML = '';
  namen.forEach(naam => {
    const opt = document.createElement('option');
    opt.value = naam;
    opt.textContent = naam;
    select.appendChild(opt);
  });
}

function verwerkBoek() {
  const naam = document.getElementById('naamSelect').value;
  const isbn = document.getElementById('barcodeInput').value;
  const boekInfo = document.getElementById('boekInfo');

  // Simulatie van boekgegevens via ISBN
  boekInfo.innerHTML = `<p>${naam} wil een boek ${actie}: ISBN ${isbn}</p>`;

  // Hier zou je een fetch doen naar Google Apps Script endpoint
}
