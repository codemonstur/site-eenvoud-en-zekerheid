---
title: Proefberekening
bodyclass: page-proefberekening
---

```{=html}
<div class="proefberekening-jaar">
  <select id="proefberekening-jaar-select" name="jaar" aria-label="Jaar">
    <option value="2026" selected>2026</option>
    <option value="2027">2027</option>
  </select>
</div>
<div class="proefberekening-layout">
  <section class="calc-panel calc-panel--links">
    <form id="proefberekening-form" class="calculator is-alleenstaand">
      <table class="proef-tabel proef-tabel--inkomen">
        <thead>
          <tr>
            <th colspan="2" class="proef-tabel__huishouden">
              <select id="proef-huishoudtype" name="huishoudtype" aria-label="Alleenstaand of samenwonend">
                <option value="alleenstaand">Alleenstaand</option>
                <option value="samenwonend">Samenwonend</option>
              </select>
            </th>
            <td class="proef-tabel__leeg" aria-hidden="true"></td>
            <td class="proef-tabel__leeg" aria-hidden="true"></td>
          </tr>
          <tr class="partner-kop-rij">
            <td colspan="2" class="proef-tabel__leeg" aria-hidden="true"></td>
            <th scope="col" class="partner-kop">Partner 1</th>
            <th scope="col" class="partner-kop partner-2">Partner 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th colspan="2" scope="row">Bruto jaarsalaris uit loondienst</th>
            <td><span class="euro-veld"><span aria-hidden="true">€</span><input type="number" name="salaris1" min="0" step="1" value="40000" aria-label="Bruto jaarsalaris uit loondienst partner 1"></span></td>
            <td class="partner-2"><span class="euro-veld"><span aria-hidden="true">€</span><input type="number" name="salaris2" min="0" step="1" value="0" aria-label="Bruto jaarsalaris uit loondienst partner 2"></span></td>
          </tr>
          <tr>
            <th colspan="2" scope="row">Bruto uitkering (WW, WIA) per jaar</th>
            <td><span class="euro-veld"><span aria-hidden="true">€</span><input type="number" name="uitkering1" min="0" step="1" value="0" aria-label="Bruto uitkering per jaar partner 1"></span></td>
            <td class="partner-2"><span class="euro-veld"><span aria-hidden="true">€</span><input type="number" name="uitkering2" min="0" step="1" value="0" aria-label="Bruto uitkering per jaar partner 2"></span></td>
          </tr>
          <tr>
            <th colspan="2" scope="row">Ander belastbaar jaarinkomen</th>
            <td><span class="euro-veld"><span aria-hidden="true">€</span><input type="number" name="overig1" min="0" step="1" value="0" aria-label="Ander belastbaar jaarinkomen partner 1"></span></td>
            <td class="partner-2"><span class="euro-veld"><span aria-hidden="true">€</span><input type="number" name="overig2" min="0" step="1" value="0" aria-label="Ander belastbaar jaarinkomen partner 2"></span></td>
          </tr>
        </tbody>
      </table>

      <table class="proef-tabel proef-tabel--kinderen">
        <tbody>
          <tr>
            <th colspan="4" scope="rowgroup">Aantal kinderen in het huishouden</th>
          </tr>
          <tr>
            <td><div class="kind-categorie"><label class="kind-label" for="kind0">0 – 5 jaar</label><input id="kind0" type="number" name="kind0" min="0" step="1" value="0"></div></td>
            <td><div class="kind-categorie"><label class="kind-label" for="kind6">6 – 11 jaar</label><input id="kind6" type="number" name="kind6" min="0" step="1" value="0"></div></td>
            <td><div class="kind-categorie"><label class="kind-label" for="kind12">12 – 15 jaar</label><input id="kind12" type="number" name="kind12" min="0" step="1" value="0"></div></td>
            <td><div class="kind-categorie"><label class="kind-label" for="kind16">16 – 17 jaar</label><input id="kind16" type="number" name="kind16" min="0" step="1" value="0"></div></td>
          </tr>
        </tbody>
      </table>

      <table class="proef-tabel proef-tabel--woonlasten">
        <tbody>
          <tr>
            <th scope="row">Huurbedrag (zelfstandige woonruimte)</th>
            <td><span class="huur-veld"><span aria-hidden="true">€</span><input type="number" name="huur" min="0" step="1" value="0" aria-label="Huurbedrag in euro per maand"> <strong>per maand</strong></span></td>
          </tr>
        </tbody>
      </table>
      <button type="submit">Bereken</button>
    </form>
  </section>
  <div class="proefberekening-kolom">
    <section class="calc-panel calc-panel--rechts-boven" aria-labelledby="kop-huidig">
      <h2 id="kop-huidig">Maandinkomen volgens het huidige stelsel</h2>
      <table class="calc-overzicht">
        <tbody>
          <tr><th scope="row">Netto eigen inkomen</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="huidig-netto-eigen">0</span></span></td></tr>
          <tr id="rij-aanvullende-bijstand" class="is-leeg"><th scope="row">Aanvullende bijstand</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="huidig-aanvullende-bijstand">0</span></span></td></tr>
          <tr><th scope="row">Zorgtoeslag</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="huidig-zorgtoeslag">0</span></span></td></tr>
          <tr><th scope="row">Algemene kinderbijslag</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="huidig-akw">0</span></span></td></tr>
          <tr><th scope="row">Kindgebonden budget KGB</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="huidig-kgb">0</span></span></td></tr>
          <tr><th scope="row">Huurtoeslag</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="huidig-huurtoeslag">0</span></span></td></tr>
          <tr class="calc-overzicht__totaal"><th scope="row">Totaal netto besteedbaar inkomen</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="huidig-totaal">0</span></span></td></tr>
        </tbody>
      </table>
    </section>
    <section class="calc-panel calc-panel--rechts-onder" aria-labelledby="kop-ez">
      <h2 id="kop-ez">Maandinkomen stelsel Eenvoud en Zekerheid</h2>
      <table class="calc-overzicht">
        <tbody>
          <tr><th scope="row">Basisinkomen</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="ez-basisinkomen">0</span></span></td></tr>
          <tr><th scope="row">Netto eigen inkomen</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="ez-netto-eigen">0</span></span></td></tr>
          <tr><th scope="row">Nieuwe kinderbijslag</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="ez-kinderbijslag">0</span></span></td></tr>
          <tr><th scope="row">Nieuwe huurtoeslag N.HT</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="ez-nht">0</span></span></td></tr>
          <tr id="rij-alo-kop" class="is-leeg"><th scope="row">Compensatie ALO-kop</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="ez-alo-kop">0</span></span></td></tr>
          <tr class="calc-overzicht__totaal"><th scope="row">Totaal netto besteedbaar inkomen</th><td><span class="bedrag"><span class="bedrag__euro">€</span><span class="bedrag__waarde" id="ez-totaal">0</span></span></td></tr>
        </tbody>
      </table>
    </section>
  </div>
</div>
<div class="overlay" id="proef-jaar-2027-overlay" hidden role="dialog" aria-modal="true" aria-labelledby="proef-jaar-2027-titel">
  <div class="overlay__backdrop"></div>
  <div class="overlay__panel overlay__panel--klein">
    <div class="overlay__header">
      <h2 id="proef-jaar-2027-titel">Proefberekening 2027</h2>
      <button type="button" class="overlay__close" aria-label="Sluiten">&times;</button>
    </div>
    <div class="overlay__content">
      <p>Aan de update van deze proefberekening voor het jaar 2027 wordt nog gewerkt. Voorlopig is alleen 2026 beschikbaar.</p>
    </div>
  </div>
</div>
<script src="js/proefberekening.js"></script>
```
