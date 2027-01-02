---
title: Inkomenseffecten
bodyclass: page-inkomenseffecten
---

```{=html}
<div class="inkomenseffecten__opties" role="radiogroup" aria-label="Huishoudtype">
  <label class="inkomenseffecten__optie"><input type="radio" name="huishoudtype" value="alleenstaande" checked> Alleenstaande</label>
  <label class="inkomenseffecten__optie"><input type="radio" name="huishoudtype" value="eenverdiener"> Eénverdiener</label>
  <label class="inkomenseffecten__optie"><input type="radio" name="huishoudtype" value="anderhalfverdieners"> Anderhalfverdieners</label>
  <label class="inkomenseffecten__optie"><input type="radio" name="huishoudtype" value="tweeverdieners"> Tweeverdieners</label>
</div>
<table class="inkomenseffecten">
  <tbody>
    <tr>
      <td class="inkomenseffecten__graph">
        <div class="inkomenseffecten__chart-wrap">
          <img class="inkomenseffecten__chart" src="inkomenseffecten-h1.svg" alt="Lijngrafiek van de inkomenseffecten per bruto maandloon: huidig nettoloon, inkomen met zorg- en huurtoeslag, nieuw nettoloon met basisinkomen (OBi) van € 1530 en het bijstandsniveau.">
          <div class="inkomenseffecten__tegel">
            Werknemers<br>
            beneden de pensioenleeftijd<br>
            Kindregelingen<br>
            buiten beschouwing<br>
            Normen van 2026
          </div>
          <div class="inkomenseffecten__range">
            <label for="inkomenseffecten-range">X-as tot <span id="inkomenseffecten-range-value">€ 6.000</span></label>
            <input id="inkomenseffecten-range" type="range" min="5000" max="25000" step="500" value="6000" aria-label="Maximale inkomensrange op de X-as">
          </div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
<script src="js/inkomenseffecten.js" defer></script>
```
