// 7.6 Pasākuma plānotājs (Google Sheets Apps Script)
// Lapā "Uzdevumi" kolonnas: A Uzdevums, B Atbildīgais, C Termiņš, D Statuss

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Plānotājs')
    .addItem('Atzīmēt nokavētos', 'atzimetNokavetos')
    .addItem('Izveidot sarakstu pa cilvēkiem', 'izveidotPaCilvekiem')
    .addToUi();
}

function atzimetNokavetos() {
  var lapa = SpreadsheetApp.getActive().getSheetByName('Uzdevumi');
  var dati = lapa.getDataRange().getValues();
  var sodien = new Date();
  sodien.setHours(0, 0, 0, 0);
  var nokaveti = 0;

  // Notīra vecās krāsas, lai atkārtota palaišana nedublē rezultātu
  lapa.getRange(2, 1, Math.max(dati.length - 1, 1), 4).setBackground(null);

  for (var i = 1; i < dati.length; i++) {
    var uzdevums = dati[i][0];
    var termins = dati[i][2];
    var statuss = dati[i][3];
    if (!uzdevums) continue;

    var rinda = lapa.getRange(i + 1, 1, 1, 4);
    if (!(termins instanceof Date)) {
      rinda.setBackground('#fff2a8'); // dzeltens: termiņš nav datums
    } else if (termins < sodien && statuss !== 'Izdarīts') {
      rinda.setBackground('#f4a6a6'); // sarkans: nokavēts
      nokaveti++;
    }
  }

  SpreadsheetApp.getUi().alert('Nokavēti uzdevumi: ' + nokaveti);
}

function izveidotPaCilvekiem() {
  var fails = SpreadsheetApp.getActive();
  var dati = fails.getSheetByName('Uzdevumi').getDataRange().getValues();

  var lapa = fails.getSheetByName('Pa cilvēkiem');
  if (lapa) {
    lapa.clear(); // notīra, lai nebūtu dublikātu
  } else {
    lapa = fails.insertSheet('Pa cilvēkiem');
  }

  var rezultats = [['Atbildīgais', 'Uzdevums', 'Termiņš', 'Statuss']];
  for (var i = 1; i < dati.length; i++) {
    if (dati[i][0] && dati[i][3] !== 'Izdarīts') {
      rezultats.push([dati[i][1], dati[i][0], dati[i][2], dati[i][3]]);
    }
  }

  // Sakārto pēc cilvēka vārda (virsraksts paliek augšā)
  var virsraksts = rezultats.shift();
  rezultats.sort(function (a, b) { return String(a[0]).localeCompare(String(b[0])); });
  rezultats.unshift(virsraksts);

  lapa.getRange(1, 1, rezultats.length, 4).setValues(rezultats);
  lapa.getRange(1, 1, 1, 4).setFontWeight('bold');
}
