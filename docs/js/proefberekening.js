(function () {
  'use strict';

  var form = document.getElementById('proefberekening-form');
  if (!form) {
    return;
  }

  var jaarSelect = document.getElementById('proefberekening-jaar-select');
  var jaarOverlay = document.getElementById('proef-jaar-2027-overlay');

  function sluitJaarMelding() {
    if (!jaarOverlay) return;
    jaarOverlay.hidden = true;
    document.body.classList.remove('overlay-open');
    if (jaarSelect) jaarSelect.value = '2026';
  }

  function openJaarMelding() {
    if (!jaarOverlay) return;
    jaarOverlay.hidden = false;
    document.body.classList.add('overlay-open');
    var sluitKnop = jaarOverlay.querySelector('.overlay__close');
    if (sluitKnop) sluitKnop.focus();
  }

  if (jaarSelect && jaarOverlay) {
    jaarSelect.addEventListener('change', function () {
      if (jaarSelect.value === '2027') openJaarMelding();
    });
    var sluitKnop = jaarOverlay.querySelector('.overlay__close');
    var achtergrond = jaarOverlay.querySelector('.overlay__backdrop');
    if (sluitKnop) sluitKnop.addEventListener('click', sluitJaarMelding);
    if (achtergrond) achtergrond.addEventListener('click', sluitJaarMelding);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !jaarOverlay.hidden) sluitJaarMelding();
    });
  }

  var partnerFields = ['salaris2', 'uitkering2', 'overig2'];

  function updatePartnerVisibility() {
    var type = form.elements['huishoudtype'].value;
    var hasPartner = type !== 'alleenstaand';
    form.classList.toggle('is-alleenstaand', !hasPartner);
    partnerFields.forEach(function (name) {
      var input = form.elements[name];
      input.disabled = !hasPartner;
      if (!hasPartner) {
        input.value = '0';
      }
    });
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

  // Berekening huidig stelsel volgens Dashboard Werkenden 2026 (sheet IB2026).
  function berekenNettoEigenHuidigJaar(arbeid, overig, isAlleenstaandeOuder) {
    var verzamelinkomen = arbeid + overig;

    // Schijven en tarieven inkomstenbelasting 2026.
    var schijf1 = Math.min(verzamelinkomen, 29736);
    var schijf2 = Math.min(Math.max(verzamelinkomen - 29736, 0), 38883 - 29736);
    var schijf3 = Math.min(Math.max(verzamelinkomen - 38883, 0), 78426 - 38883);
    var schijf4 = Math.max(verzamelinkomen - 78426, 0);
    var heffing = schijf1 * 0.3575 + schijf2 * 0.3575
      + schijf3 * 0.3756 + schijf4 * 0.495;

    // Algemene heffingskorting.
    var algemeneKorting;
    if (verzamelinkomen < 29736) {
      algemeneKorting = 3115;
    } else if (verzamelinkomen < 78426) {
      algemeneKorting = 3115 - (verzamelinkomen - 29736) * 0.06398;
    } else {
      algemeneKorting = 0;
    }

    // Arbeidskorting (tranches).
    var L = Math.min(arbeid, 11965);
    var M = Math.min(Math.max(arbeid - 11965, 0), 13880);
    var N = Math.min(Math.max(arbeid - 25845, 0), 19747);
    var O = Math.min(Math.max(arbeid - 45592, 0), 87328);
    var arbeidskorting = arbeid < 132920
      ? (L * 0.08324 + M * 0.31009 + N * 0.0195 + O * -0.0651)
      : 0;

    // Inkomensafhankelijke combinatiekorting (IACK) voor alleenstaande ouder of minstverdienende partner.
    var iack = 0;
    if (isAlleenstaandeOuder) {
      if (arbeid >= 32719.3493449782) {
        iack = 3032;
      } else if (arbeid > 6239) {
        iack = 0.1145 * (arbeid - 6239);
      }
    }

    // ZVW-premie over overig inkomen.
    var zvw = Math.min(overig, 79409) * 0.0485;

    var nettoNaIb = Math.min(
      verzamelinkomen,
      verzamelinkomen - heffing + algemeneKorting + arbeidskorting + iack
    );
    return nettoNaIb - zvw;
  }

  function akwCurrent(children) {
    // Algemene kinderbijslag 2026 per maand (Dashboard Werkenden 2026, Case D15:D18).
    var monthly = [97.16, 117.98, 138.80, 138.80];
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

  // Zorgtoeslag huidig stelsel 2026 (Dashboard Werkenden 2026, Toeslagen E/J en Case G21/K21).
  function zorgtoeslagCurrentMaand(adults, totalIncome) {
    var inkomen = Math.floor(totalIncome / 1000) * 1000;
    var normpremie, jaar;
    if (adults === 1) {
      normpremie = Math.max(
        0,
        0.01909 * 29535 + 0.1373 * (inkomen - 29535)
      );
      jaar = inkomen < 40857 ? Math.min(2143 - normpremie, 1550) : 0;
    } else {
      normpremie = Math.max(
        0,
        0.04286 * 29225 + 0.1373 * (inkomen - 29225)
      );
      jaar = inkomen < 51142 ? Math.min(4286 - normpremie, 2963) : 0;
    }
    return Math.floor(Math.max(0, jaar) / 12);
  }

  // Huurtoeslag huidig stelsel 2026 (Dashboard Werkenden 2026, Toeslagen AK25/AL25/AM25/AL26/AM26 en Case G24/K24).
  function huurtoeslagCurrentMaand(adults, aantalKinderen, totalIncome, huur) {
    var personen = adults + aantalKinderen;
    var huurgrens = 932.93;
    var rekenhuur = Math.min(Math.max(0, huur), huurgrens);
    var basishuur = personen === 1 ? 202.52 : 200.71;
    var kwaliteitsgrens = 498.20;
    var aftoppingsgrens = personen >= 3 ? 764.14 : 713.02;
    var deelA = rekenhuur >= basishuur
      ? (Math.min(rekenhuur, kwaliteitsgrens) - basishuur)
      : 0;
    var deelB = rekenhuur >= kwaliteitsgrens
      ? (Math.min(rekenhuur, aftoppingsgrens) - kwaliteitsgrens) * 0.65
      : 0;
    var deelC = rekenhuur >= aftoppingsgrens
      ? (rekenhuur - aftoppingsgrens) * 0.40
      : 0;
    var maxMaand = deelA + deelB + deelC;
    var grens = personen === 1 ? 23425 : 31500;
    var afbouw = personen === 1 ? 0.27 : 0.22;
    var bedrag;
    if (totalIncome < grens) {
      bedrag = maxMaand;
    } else {
      bedrag = (12 * maxMaand - afbouw * (totalIncome - grens)) / 12;
    }
    var afgerond = Math.floor(bedrag);
    return afgerond < 0 ? 0 : afgerond;
  }

  // Kindgebonden budget huidig stelsel 2026 (Dashboard Werkenden 2026, Case G19/K19).
  function kindgebondenBudgetCurrentMaand(adults, children, totalIncome) {
    var heeftKinderen = children.some(function (aantal) { return aantal > 0; });
    if (!heeftKinderen) {
      return 0;
    }
    var basisPerKind = 2580;
    var extra12tot15 = 724;
    var extra16tot17 = 964;
    var toeslagEo = 3416;
    var jaarBedrag = 0;
    for (var i = 0; i < 4; i++) {
      jaarBedrag += children[i] * basisPerKind;
    }
    jaarBedrag += children[2] * extra12tot15;
    jaarBedrag += children[3] * extra16tot17;
    if (adults === 1) {
      jaarBedrag += toeslagEo;
      jaarBedrag -= Math.max(0, totalIncome - 29736) * 0.076;
    } else {
      jaarBedrag -= Math.max(0, totalIncome - 39141) * 0.076;
    }
    return Math.max(0, jaarBedrag) / 12;
  }

  function formatBedrag(monthlyValue) {
    return new Intl.NumberFormat('nl-NL', {
      maximumFractionDigits: 0
    }).format(Math.round(monthlyValue));
  }

  function setBedrag(id, monthlyValue) {
    var el = document.getElementById(id);
    if (el) {
      el.textContent = formatBedrag(monthlyValue);
    }
  }

  function readChildren() {
    return [
      Number(form.elements['kind0'].value) || 0,
      Number(form.elements['kind6'].value) || 0,
      Number(form.elements['kind12'].value) || 0,
      Number(form.elements['kind16'].value) || 0
    ];
  }

  function bereken() {
    updatePartnerVisibility();

    var type = form.elements['huishoudtype'].value;
    var adults = type === 'alleenstaand' ? 1 : 2;
    function veld(naam) {
      return Math.max(0, Number(form.elements[naam].value) || 0);
    }
    var arbeid1 = veld('salaris1');
    var overig1 = veld('uitkering1') + veld('overig1');
    var arbeid2 = adults === 2 ? veld('salaris2') : 0;
    var overig2 = adults === 2 ? veld('uitkering2') + veld('overig2') : 0;
    var income1 = arbeid1 + overig1;
    var income2 = arbeid2 + overig2;
    var children = readChildren();
    var totalIncome = income1 + income2;
    var heeftKinderen = children.some(function (aantal) { return aantal > 0; });
    var kinderenOnderTwaalf = children[0] + children[1] > 0;

    var nettoEigenHuidig;
    if (adults === 1) {
      // Recht op IACK bestaat alleen bij minstens één kind onder de 12 jaar.
      nettoEigenHuidig = berekenNettoEigenHuidigJaar(
        arbeid1, overig1, kinderenOnderTwaalf
      ) / 12;
    } else {
      var iackPartner1 = false;
      var iackPartner2 = false;
      if (kinderenOnderTwaalf) {
        // Bij kinderen onder de 12 jaar krijgt de minstverdienende partner IACK.
        if (income1 <= income2) {
          iackPartner1 = true;
        } else {
          iackPartner2 = true;
        }
      }
      nettoEigenHuidig = (
        berekenNettoEigenHuidigJaar(arbeid1, overig1, iackPartner1)
        + berekenNettoEigenHuidigJaar(arbeid2, overig2, iackPartner2)
      ) / 12;
    }
    var bijstandsniveau = adults === 1 ? 1401 : 2002;
    var aanvullendeBijstand = nettoEigenHuidig < bijstandsniveau
      ? bijstandsniveau - nettoEigenHuidig
      : 0;
    var bijstandRij = document.getElementById('rij-aanvullende-bijstand');
    if (bijstandRij) {
      bijstandRij.classList.toggle('is-leeg', aanvullendeBijstand <= 0);
    }
    var zorgtoeslagHuidig = zorgtoeslagCurrentMaand(adults, totalIncome);
    var akwHuidig = akwCurrent(children) / 12;
    var kgbHuidig = kindgebondenBudgetCurrentMaand(adults, children, totalIncome);
    var aantalKinderen = children.reduce(function (som, aantal) {
      return som + aantal;
    }, 0);
    var huurtoeslagHuidig = huurtoeslagCurrentMaand(
      adults, aantalKinderen, totalIncome, veld('huur')
    );
    var totaalHuidig = nettoEigenHuidig + aanvullendeBijstand + zorgtoeslagHuidig
      + akwHuidig + kgbHuidig + huurtoeslagHuidig;

    var basisinkomen = adults * 1530;
    var nettoEigenEz = (income1 - proposedTax(income1)
      + income2 - proposedTax(income2)) / 12;
    var nieuweKinderbijslag = akwProposed(children) / 12;
    var nht = 0;
    var compensatieAloKop = 0;
    if (adults === 1) {
      // Case H24 (berekend via AD6 t/m AD11).
      var basisPerPersoon = 1530;
      var aloKop = heeftKinderen ? 0.30 * basisPerPersoon : 0;
      compensatieAloKop = heeftKinderen && nettoEigenEz < aloKop
        ? aloKop - nettoEigenEz
        : 0;
      var nettoInkomenNieuw = nettoEigenEz + compensatieAloKop + basisPerPersoon;
      var drempelNieuw = basisPerPersoon + (heeftKinderen ? aloKop : 0);
      var maxHuurtoeslagNieuw = 0.60 * Math.min(veld('huur'), 932.93);
      var afbouwNieuw = (nettoInkomenNieuw - drempelNieuw)
        / (2 * basisPerPersoon - drempelNieuw);
      nht = Math.max(0, maxHuurtoeslagNieuw - afbouwNieuw * maxHuurtoeslagNieuw);
    }
    var aloKopRij = document.getElementById('rij-alo-kop');
    if (aloKopRij) {
      aloKopRij.classList.toggle('is-leeg', compensatieAloKop <= 0);
    }
    var totaalEz = nettoEigenEz + basisinkomen + nieuweKinderbijslag + nht
      + compensatieAloKop;

    setBedrag('huidig-netto-eigen', nettoEigenHuidig);
    setBedrag('huidig-aanvullende-bijstand', aanvullendeBijstand);
    setBedrag('huidig-zorgtoeslag', zorgtoeslagHuidig);
    setBedrag('huidig-akw', akwHuidig);
    setBedrag('huidig-kgb', kgbHuidig);
    setBedrag('huidig-huurtoeslag', huurtoeslagHuidig);
    setBedrag('huidig-totaal', totaalHuidig);

    setBedrag('ez-basisinkomen', basisinkomen);
    setBedrag('ez-netto-eigen', nettoEigenEz);
    setBedrag('ez-kinderbijslag', nieuweKinderbijslag);
    setBedrag('ez-nht', nht);
    setBedrag('ez-alo-kop', compensatieAloKop);
    setBedrag('ez-totaal', totaalEz);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    bereken();
  });

  bereken();
})();
