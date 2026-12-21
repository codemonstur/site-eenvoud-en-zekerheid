---
title: Proefberekening
---

Met deze proefberekening kunt u een indicatie krijgen van het effect van het voorstel op het besteedbare inkomen van uw huishouden, vergeleken met de huidige situatie.

```{=html}
<form id="proefberekening-form" class="calculator">
  <label>
    Huishoudtype
    <select name="huishoudtype">
      <option value="alleenstaand">Alleenstaand</option>
      <option value="eenverdiener">Eenverdiener (100/0)</option>
      <option value="anderhalfverdiener">Anderhalfverdieners (66/33)</option>
      <option value="tweeverdiener">Tweeverdieners (50/50)</option>
    </select>
  </label>
  <label>
    Bruto jaarinkomen persoon 1 (€)
    <input type="number" name="inkomen1" min="0" step="500" value="40000">
  </label>
  <label id="partner-inkomen-veld">
    Bruto jaarinkomen partner (€)
    <input type="number" name="inkomen2" min="0" step="500" value="0">
  </label>
  <div class="calc-grid">
    <label>
      Kinderen 0–5 jaar
      <input type="number" name="kind0" min="0" step="1" value="0">
    </label>
    <label>
      Kinderen 6–11 jaar
      <input type="number" name="kind6" min="0" step="1" value="0">
    </label>
    <label>
      Kinderen 12–15 jaar
      <input type="number" name="kind12" min="0" step="1" value="0">
    </label>
    <label>
      Kinderen 16–17 jaar
      <input type="number" name="kind16" min="0" step="1" value="0">
    </label>
  </div>
  <button type="submit">Bereken</button>
</form>
<div id="proefberekening-resultaat" aria-live="polite"></div>
```

## Aannames

Deze berekening is een vereenvoudigde indicatie en geen officiële berekening. De berekening gaat uit van:

- twee volwassenen in de leeftijd 21–67 jaar, of één volwassene bij alleenstaand;
- een basisinkomen van € 1530 per volwassene per maand;
- de voorgestelde schijven en tarieven in box 1;
- de voorgestelde kinderbijslagbedragen;
- een vereenvoudigde weergave van de huidige inkomstenbelasting, heffingskortingen, zorgtoeslag en kinderbijslag;
- geen huurtoeslag, kindgebonden budget, kinderopvangtoeslag, vermogen, pensioenopbouw of lokale regelingen.

<p><a href="ons-voorstel.html">&larr; Terug naar Ons voorstel</a></p>

<script src="js/proefberekening.js"></script>
