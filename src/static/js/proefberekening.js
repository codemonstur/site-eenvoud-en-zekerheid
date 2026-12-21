(function () {
  'use strict';

  var form = document.getElementById('proefberekening-form');
  var resultEl = document.getElementById('proefberekening-resultaat');
  if (!form || !resultEl) {
    return;
  }

  var partnerField = document.getElementById('partner-inkomen-veld');

  function updatePartnerVisibility() {
    var type = form.elements['huishoudtype'].value;
    var hasPartner = type !== 'alleenstaand';
    partnerField.hidden = !hasPartner;
    if (!hasPartner) {
      form.elements['inkomen2'].value = '0';
    }
    if (type === 'eenverdiener') {
      form.elements['inkomen2'].value = '0';
      form.elements['inkomen2'].disabled = true;
    } else {
      form.elements['inkomen2'].disabled = false;
    }
  }

  form.elements['huishoudtype'].addEventListener('change', updatePartnerVisibility);
  updatePartnerVisibility();

  function proposedTax(income) {
    var tax = 0;
    var brackets = [
      [26000, 0.68],
      [40000, 0.43],
      [75000, 0.52],
      [Infinity, 0.55]
    ];
    var lower = 0;
    for (var i = 0; i < brackets.length; i++) {
      var upper = brackets[i][0];
      var rate = brackets[i][1];
      if (income > lower) {
        tax += (Math.min(income, upper) - lower) * rate;
      }
      lower = upper;
      if (income <= upper) {
        break;
      }
    }
    return tax;
  }

  // Simplified current system (indicative, not an official calculation).
  function currentTax(income) {
    var tax = 0;
    var lower = 0;
    var brackets = [
      [38441, 0.3582],
      [76817, 0.3748],
      [Infinity, 0.495]
    ];
    for (var i = 0; i < brackets.length; i++) {
      var upper = brackets[i][0];
      var rate = brackets[i][1];
      if (income > lower) {
        tax += (Math.min(income, upper) - lower) * rate;
      }
      lower = upper;
      if (income <= upper) {
        break;
      }
    }

    var ahk = 3068;
    if (income > 24813) {
      ahk = Math.max(0, 3068 - (income - 24813) * 0.06337);
    }
    var arbeidskorting = 0;
    if (income > 0) {
      if (income <= 12169) {
        arbeidskorting = income * 0.08425;
      } else if (income <= 39958) {
        arbeidskorting = Math.min(5599, 1025 + (income - 12169) * 0.3143);
      } else {
        arbeidskorting = Math.max(0, 5599 - (income - 39958) * 0.0651);
      }
    }
    return Math.max(0, tax - ahk - arbeidskorting);
  }

  function akwCurrent(children) {
    var monthly = [100, 120, 150, 180];
    var total = 0;
    for (var i = 0; i < 4; i++) {
      total += children[i] * monthly[i] * 12;
    }
    return total;
  }

  function akwProposed(children) {
    var monthly = [200, 250, 325, 425];
    var total = 0;
    for (var i = 0; i < 4; i++) {
      total += children[i] * monthly[i] * 12;
    }
    return total;
  }

  function zorgtoeslagCurrent(adults, totalIncome) {
    var max = adults === 1 ? 1560 : 2940;
    var threshold = adults === 1 ? 21500 : 30000;
    if (totalIncome <= threshold) {
      return max;
    }
    var reduction = (totalIncome - threshold) * 0.075;
    return Math.max(0, max - reduction);
  }

  function formatEuro(value) {
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(value);
  }

  function readChildren() {
    return [
      Number(form.elements['kind0'].value) || 0,
      Number(form.elements['kind6'].value) || 0,
      Number(form.elements['kind12'].value) || 0,
      Number(form.elements['kind16'].value) || 0
    ];
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    updatePartnerVisibility();

    var type = form.elements['huishoudtype'].value;
    var adults = type === 'alleenstaand' ? 1 : 2;
    var income1 = Math.max(0, Number(form.elements['inkomen1'].value) || 0);
    var income2 = adults === 2 && type !== 'eenverdiener'
      ? Math.max(0, Number(form.elements['inkomen2'].value) || 0)
      : 0;
    var children = readChildren();
    var totalIncome = income1 + income2;

    var proposedNet = income1 - proposedTax(income1)
      + income2 - proposedTax(income2)
      + adults * 1530 * 12
      + akwProposed(children);

    var currentNet = income1 - currentTax(income1)
      + income2 - currentTax(income2)
      + akwCurrent(children)
      + zorgtoeslagCurrent(adults, totalIncome);

    var difference = proposedNet - currentNet;
    var differenceClass = difference >= 0 ? 'result-positive' : 'result-negative';
    var sign = difference >= 0 ? '+' : '';

    resultEl.innerHTML = ''
      + '<h2>Indicatief resultaat</h2>'
      + '<table>'
      + '<thead><tr><th>Onderdeel</th><th>Bedrag per jaar</th></tr></thead>'
      + '<tbody>'
      + '<tr><td>Huidige situatie (vereenvoudigd)</td><td>' + formatEuro(currentNet) + '</td></tr>'
      + '<tr><td>Voorstel Eenvoud en Zekerheid</td><td>' + formatEuro(proposedNet) + '</td></tr>'
      + '<tr><td>Verschil</td><td class="' + differenceClass + '">' + sign + formatEuro(difference) + '</td></tr>'
      + '</tbody></table>'
      + '<p class="note">Let op: dit is een sterk vereenvoudigde indicatie. Er is geen rekening gehouden met huurtoeslag, kindgebonden budget, kinderopvangtoeslag, lokale regelingen, vermogen, pensioenopbouw en andere persoonlijke omstandigheden. De uitkomst is geen officiële berekening.</p>';
  });
})();
