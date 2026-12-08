# 7.6 Klases pasākuma plānotājs

Koplietojams Google Sheets plānotājs Ziemassvētku vakaram ar Apps Script izvēlni "Plānotājs".

## 1. Procesa analīze

A = automatizēt, D = digitalizēt, N = atstāt kā ir.

| Nr. | Solis tagad | A/D/N | Plānotājā? | Pamatojums |
|---|---|---|---|---|
| 1 | Klase sapulcē izdomā, kas jādara | N | Nē | Ideju ģenerēšanai vajag sarunu, to nevar automatizēt. |
| 2 | Uzdevumus pieraksta uz papīra | D | Jā | Tabulā visiem ir viens un tas pats saraksts. |
| 3 | Katram uzdevumam norīko atbildīgo | D | Jā | Kolonna "Atbildīgais" uzreiz rāda, kurš ko dara. |
| 4 | Audzinātāja pārbauda, kas nokavēts | A | Jā | Skripts pats iekrāso nokavētos un saskaita tos. |
| 5 | Katram atgādina viņa uzdevumus | A | Jā | Skripts izveido lapu "Pa cilvēkiem" ar katra nepabeigtajiem darbiem. |
| 6 | Pasākuma dienā visi kopā sakārto zāli | N | Nē | Tas ir fizisks darbs, tabula te nepalīdz. |

## Plānotājs

Lapa **Uzdevumi**: Uzdevums | Atbildīgais | Termiņš (datums) | Statuss (nolaižamais saraksts: Nav sākts, Procesā, Izdarīts).

Izvēlne **Plānotājs** (`planotajs_76.js`):
- **Atzīmēt nokavētos** – nokavētie un neizdarītie uzdevumi kļūst sarkani, uzdevumi ar nepareizu termiņu dzelteni, parādās nokavēto skaits.
- **Izveidot sarakstu pa cilvēkiem** – izveido lapu "Pa cilvēkiem" ar katra nepabeigtajiem uzdevumiem.

Pārbaude: abas komandas palaistas divreiz pēc kārtas, dublikātu nav. Pēc jaunu rindu pievienošanas un statusu maiņas rezultāti atjaunojas pareizi.

## Koplietošanas tiesības

| Loma | Kas | Tiesības | Gaidītais | Faktiskais |
|---|---|---|---|---|
| Organizators | Viens klasesbiedrs | Redaktors | Var mainīt tabulu un palaist izvēlni | Kā gaidīts |
| Skolotājs | Audzinātāja | Skatītājs, bez paziņojuma | Var tikai skatīt, e-pasts netiek sūtīts | Kā gaidīts |
| Klase | Saite tikai skolas domēnam | Komentētājs | Var komentēt, nevar mainīt šūnas | Kā gaidīts |

## Secinājumi

Pasākuma dienas zāles sakārtošanu neautomatizēju, jo tas ir fizisks kopīgs darbs, ko tabula nevar aizstāt. Nākamais, ko automatizētu, ir automātisks e-pasta atgādinājums katram cilvēkam dienu pirms viņa uzdevuma termiņa.
