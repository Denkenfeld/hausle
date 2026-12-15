/*!
 * heizung-decoder.js  v1.0.0
 * Baujahr-Erkennung aus dem Text von Heizungs-Typenschildern und Schornsteinfeger-Messprotokollen.
 *
 * Eingabe : der von der Texterkennung (Tesseract) gelieferte Rohtext.
 * Ausgabe : Hersteller, Modell, Seriennummern und eine Liste möglicher Baujahre mit Sicherheit.
 *
 * Aufbau  : RULES (Daten, einfach erweiterbar) + kleine Engine. Läuft im Browser und in Node.
 *
 * WICHTIG : Für jede Herstellerregel steht `status`:
 *             'bekannt'  = Format ist verbreitet dokumentiert
 *             'unsicher' = Format stammt aus Ihrem Beispiel / Annahme, an echten Schildern prüfen
 *           Unsichere Regeln liefern nur niedrige Sicherheit und dienen als Hinweis, nie als Beweis.
 *           Es wird nur das JAHR ausgewertet (Monat/Woche sind für den Energieausweis egal).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HeizungDecoder = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = '1.0.0';

  /* ------------------------------------------------------------------ */
  /* 1. REGELWERK (Daten)                                                */
  /* ------------------------------------------------------------------ */
  var R = String.raw;

  var RULES = {
    settings: {
      min_year: 1970,
      levels: { high: 0.85, medium: 0.65 },
      ocr_digit_map: { O: '0', Q: '0', D: '0', I: '1', L: '1', '|': '1', Z: '2', S: '5', B: '8' }
    },

    /* Hersteller-unabhängige Regeln: Klartext-Baujahr und Datumsangaben */
    generic_rules: [
      { id: 'gen_baujahr_klartext', name: 'Klartext-Baujahr (Baujahr / Bj. / Year of manufacture)', priority: 100, field: 'label', conf: 0.93, status: 'bekannt',
        pattern: R`(?:BAU\s?-?JAHR|BAUJ\.|BJ\.?|HERSTELL(?:UNGS)?\s?JAHR|PRODUKTIONS\s?JAHR|FERTIGUNGS\s?JAHR|YEAR\s+OF\s+(?:MANUFACTURE|CONSTRUCTION|PRODUCTION)|MANUFACTURING\s+YEAR|PRODUCTION\s+YEAR|BUILD\s+YEAR|MODEL\s+YEAR|ANNO\s+DI\s+COSTRUZIONE)\s*[:=\-]?\s*((?:19[7-9]|20[0-2])\d)(?!\d)`,
        decode: { type: 'full_year', y: 1 }, formula: 'Das Baujahr steht direkt im Klartext auf dem Schild.' },
      { id: 'gen_baujahr_2stellig', name: 'Klartext-Baujahr zweistellig (Bj. 98)', priority: 60, field: 'label', conf: 0.7, status: 'bekannt',
        pattern: R`(?:BAU\s?-?JAHR|BJ\.?)\s*[:=\-]?\s*(\d{2})(?!\d)`,
        decode: { type: 'yy', y: 1 }, formula: 'Zweistellige Jahresangabe hinter „Baujahr“ bzw. „Bj.“.' },
      { id: 'gen_datum_label', name: 'Herstell-/Produktionsdatum mit Beschriftung', priority: 95, field: 'label', conf: 0.92, status: 'bekannt',
        pattern: R`(?:HERSTELL(?:UNGS)?\s?DATUM|FERTIGUNGS\s?DATUM|PRODUKTIONS\s?DATUM|DATE\s+OF\s+(?:MANUFACTURE|PRODUCTION)|MANUFACTURING\s+DATE|MFG\.?\s*DATE|PROD\.?\s*DATE|BAUDATUM|DATUM\s+DER\s+HERSTELLUNG)\s*[:=\-]?\s*[0-9./\- ]{0,10}?((?:19[7-9]|20[0-2])\d)(?!\d)`,
        decode: { type: 'full_year', y: 1 }, formula: 'Jahr aus dem beschrifteten Herstell- bzw. Produktionsdatum.' },
      { id: 'gen_datum_label_yy', name: 'Herstelldatum mit zweistelligem Jahr (TT.MM.JJ)', priority: 70, field: 'label', conf: 0.7, status: 'bekannt',
        pattern: R`(?:HERSTELL(?:UNGS)?\s?DATUM|FERTIGUNGS\s?DATUM|PRODUKTIONS\s?DATUM|DATE\s+OF\s+MANUFACTURE|MFG\.?\s*DATE)\s*[:=\-]?\s*(?:\d{1,2}[./\-]){1,2}(\d{2})(?!\d)`,
        decode: { type: 'yy', y: 1 }, formula: 'Zweistelliges Jahr im beschrifteten Herstelldatum.' },
      { id: 'gen_kw_jahr', name: 'Kalenderwoche/Jahr (KW 12/18)', priority: 80, field: 'label', conf: 0.8, status: 'bekannt',
        pattern: R`(?<![A-Z])(?:KW|WK|CW)\s*(\d{1,2})\s*[/\-.]\s*(?:20)?(\d{2})(?!\d)`,
        decode: { type: 'ww_yy', w: 1, y: 2 }, formula: 'Kalenderwoche und Jahr im Format „KW 12/18“.' },
      { id: 'gen_monat_jahr', name: 'Datum MM/JJJJ ohne Beschriftung', priority: 40, field: 'label', conf: 0.5, status: 'bekannt',
        pattern: R`(?<!\d)(0[1-9]|1[0-2])\s?[/.\-]\s?((?:19[7-9]|20[0-2])\d)(?!\d)`,
        decode: { type: 'month_year', m: 1, y: 2 }, formula: 'Datumsangabe MM/JJJJ auf dem Schild (kann auch ein Prüfdatum sein).' },
      { id: 'gen_jahr_monat', name: 'Datum JJJJ-MM ohne Beschriftung', priority: 38, field: 'label', conf: 0.5, status: 'bekannt',
        pattern: R`(?<!\d)((?:19[7-9]|20[0-2])\d)\s?[\-/.]\s?(0[1-9]|1[0-2])(?![\d])`,
        decode: { type: 'year_month', y: 1, m: 2 }, formula: 'Datumsangabe JJJJ-MM auf dem Schild (kann auch ein Prüfdatum sein).' }
    ],

    /* Hersteller: Erkennung über Marke/Baureihe, optional Seriennummern-/Codeformate */
    manufacturers: [
      { id: 'bosch', name: 'Bosch / Junkers / Buderus',
        brands: ['BUDERUS', 'JUNKERS', 'BOSCH', 'SIEGER'],
        series: ['LOGAMAX', 'LOGANO', 'LOGATHERM', 'LOGAPAX', 'LOGASOL', 'CERAPUR', 'CERASTAR', 'CERACLASS', 'CERASMART', 'CERANORM', 'SUPRAPUR', 'SUPRAECO', 'GREENSTAR', 'COMPRESS', 'EUROLINE', 'EUROMAX', 'EUROSTAR', 'EUROSMART', 'GB172', 'GB192', 'GB212', 'GB162', 'GB125', 'GB132', 'GC7000', 'GC9000', 'ZSB', 'ZWB', 'ZWR', 'ZSR'],
        windows: [{ p: R`GB172|CERAPUR\s*ZSB`, min: 2009, max: 2022 }, { p: R`GB192`, min: 2015, max: 2026 }, { p: R`COMPRESS\s*[5-7]\d00`, min: 2020, max: 2026 }],
        rules: [
          { id: 'bosch_fd4', name: 'FD-Code (Fertigungsdatum) vierstellig', priority: 90, field: 'num', standalone: true, conf: 0.86, status: 'bekannt',
            pattern: R`(?<![A-Z])FD\s*[:.\-]?\s*(\d{2})(0[1-9]|[1-4]\d|5[0-3])(?!\d)`,
            decode: { type: 'yy_sub', y: 1, s: 2, sub: 'either' },
            formula: 'FD = Fertigungsdatum: Die ersten beiden Ziffern sind das Baujahr, die letzten beiden Monat oder Kalenderwoche.' },
          { id: 'bosch_fd3', name: 'FD-Code dreistellig (ältere Geräte)', priority: 80, field: 'num', standalone: true, conf: 0.7, status: 'unsicher',
            pattern: R`(?<![A-Z])FD\s*[:.\-]?\s*(\d)(0[1-9]|[1-4]\d|5[0-3])(?!\d)`,
            decode: { type: 'fd3', d: 1, s: 2 },
            formula: 'Dreistelliger FD-Code: erste Ziffer = Endziffer des Baujahres (Jahrzehnt unsicher), Rest Monat oder Woche.' },
          { id: 'bosch_serial_yymm', name: 'Seriennummer mit eingebettetem Datum', priority: 50, field: 'num', conf: 0.5, status: 'unsicher',
            pattern: R`(?<!\d)(?:77|87)\d{8}[\-\s]?(\d{2})(0[1-9]|1[0-2])[\-\s]?\d{4,}(?!\d)`,
            decode: { type: 'yy_sub', y: 1, s: 2, sub: 'month' },
            formula: 'Nach der 10-stelligen Materialnummer (77… / 87…) folgen Jahr und Monat (Annahme aus Ihrem Beispiel).' }
        ] },
      { id: 'viessmann', name: 'Viessmann',
        brands: ['VIESSMANN'],
        series: ['VITODENS', 'VITOPEND', 'VITOLADENS', 'VITOCAL', 'VITOLIGNO', 'VITOROND', 'VITOCROSSAL', 'VITOGAS', 'VITOPLEX', 'VITOLA', 'VITOTRONIC', 'VITOSOL', 'VITOVENT'],
        windows: [{ p: R`B2H[AB]|B3H[AB]|WB2C`, min: 2010, max: 2019 }, { p: R`B2H[EF]|B3H[EF]|B2K[EF]`, min: 2019, max: 2026 }, { p: R`WB2[AB]|WB3[AB]`, min: 2004, max: 2012 }],
        rules: [
          { id: 'viessmann_16', name: 'Herstellnummer 16-stellig (Jahresziffer an Stelle 8)', priority: 50, field: 'serial', conf: 0.45, status: 'unsicher',
            pattern: R`^(7\d{6})(\d)(\d{5})(\d{3})$`,
            decode: { type: 'year_digit', d: 2 },
            formula: 'Annahme aus Ihrem Beispiel: Stelle 8 der 16-stelligen Herstellnummer ist die Endziffer des Baujahres; das Jahrzehnt ergibt sich aus der Baureihe.' }
        ] },
      { id: 'vaillant', name: 'Vaillant',
        brands: ['VAILLANT'],
        series: ['ECOTEC', 'ATMOTEC', 'TURBOTEC', 'ECOVIT', 'ECOCOMPACT', 'ECOSTOCK', 'AUROTHERM', 'AROTHERM', 'FLEXOTHERM', 'GEOTHERM', 'RECOVAIR', 'UNISTOR', 'ACTOSTOR', 'ECOPOWER'],
        windows: [{ p: R`AROTHERM\s*PLUS|VWL\s*\d{2,3}/6`, min: 2020, max: 2026 }],
        rules: [
          { id: 'vaillant_28', name: 'Seriennummer 28-stellig (Stellen 3–4 Jahr, 5–6 Woche)', priority: 92, field: 'num', standalone: true, conf: 0.9, status: 'bekannt',
            pattern: R`(?<!\d)(?:20|21)(\d{2})(0[1-9]|[1-4]\d|5[0-3])(00[12]\d{7})\d{6,12}[A-Z0-9]{0,3}(?![A-Z0-9])`,
            decode: { type: 'yy_sub', y: 1, s: 2, sub: 'week' },
            formula: 'Vaillant-Seriennummer: Stellen 3–4 = Baujahr, Stellen 5–6 = Kalenderwoche, danach die 10-stellige Artikelnummer.' }
        ] },
      { id: 'wolf', name: 'Wolf',
        brands: ['WOLF'],
        series: ['CGB-2', 'CGW-2', 'CGS-2', 'CGB', 'CGW', 'CGS', 'COB', 'TOB', 'MGK', 'FGB', 'CHA', 'BWL', 'CSZ', 'CGU', 'TGB'],
        windows: [{ p: R`CGB-2|CGW-2|CGS-2`, min: 2013, max: 2026 }, { p: R`CHA-?(?:07|10|16)`, min: 2019, max: 2026 }],
        rules: [
          { id: 'wolf_serial', name: 'Seriennummer (JJMM am Anfang)', priority: 60, field: 'serial', conf: 0.55, status: 'unsicher',
            pattern: R`^(\d{2})(0[1-9]|1[0-2])\d{5,10}$`, decode: { type: 'yy_sub', y: 1, s: 2, sub: 'month' },
            formula: 'Annahme aus Ihrem Beispiel: Die ersten beiden Ziffern der Seriennummer sind das Baujahr, Ziffern 3–4 der Monat.' }
        ] },
      { id: 'weishaupt', name: 'Weishaupt',
        brands: ['WEISHAUPT'],
        series: ['THERMO CONDENS', 'THERMO UNIT', 'WTC', 'WTU', 'WTL', 'WCM', 'WBB', 'MONARCH', 'PURFLAM', 'PURAD', 'BIBLOCK', 'AEROBLOCK'],
        windows: [{ p: R`WTC-GW.*B\b`, min: 2016, max: 2026 }],
        rules: [
          { id: 'weishaupt_serial', name: 'Werknummer (JJWW am Anfang)', priority: 55, field: 'serial', conf: 0.5, status: 'unsicher',
            pattern: R`^(\d{2})(0[1-9]|[1-4]\d|5[0-3])\d{5,8}$`, decode: { type: 'yy_sub', y: 1, s: 2, sub: 'week' },
            formula: 'Annahme aus Ihrem Beispiel: Die ersten beiden Ziffern der Werknummer sind das Baujahr, Ziffern 3–4 die Kalenderwoche.' }
        ] },
      { id: 'broetje', name: 'Brötje',
        brands: ['BROETJE', 'BRÖTJE', 'BROTJE', 'BRÖETJE'],
        series: ['ECOTHERM', 'NOVOCONDENS', 'ECOCONDENS', 'BBK', 'WGB', 'SOB', 'BOB', 'BLW', 'WBS', 'BGB', 'BBS', 'PWK'],
        windows: [{ p: R`WGB\s*EVO|BBS\s*EVO`, min: 2014, max: 2024 }],
        rules: [bdrRule()] },
      { id: 'remeha', name: 'Remeha',
        brands: ['REMEHA'], series: ['CALENTA', 'AVANTA', 'TZERRA', 'QUINTA', 'ELGA', 'EVITA', 'ISENSE'], windows: [], rules: [bdrRule()] },
      { id: 'dedietrich', name: 'De Dietrich',
        brands: ['DIETRICH', 'DE DIETRICH'], series: ['NANEO', 'INNOVENS', 'MODULENS', 'EVODENS', 'STRATEO', 'DIEMATIC'], windows: [], rules: [bdrRule()] },
      { id: 'stiebel', name: 'Stiebel Eltron / Tecalor',
        brands: ['STIEBEL', 'ELTRON', 'TECALOR'],
        series: ['WPL', 'WPF', 'WPC', 'WPE', 'LWZ', 'LWA', 'THZ', 'TTL', 'TTF', 'HPA-O'],
        windows: [{ p: R`WPL-A|WPL\s*15|25\s*ACS`, min: 2018, max: 2026 }],
        rules: [
          { id: 'stiebel_sn', name: 'Seriennummer XXXXXX-JJWW-XXXXXX', priority: 70, field: 'num', conf: 0.55, status: 'unsicher',
            pattern: R`(?<!\d)\d{6}\s?-\s?(\d{2})(0[1-9]|[1-4]\d|5[0-3])\s?-\s?\d{4,8}(?!\d)`, decode: { type: 'yy_sub', y: 1, s: 2, sub: 'week' },
            formula: 'Annahme aus Ihrem Beispiel: Der mittlere Block der Seriennummer enthält Jahr und Kalenderwoche.' }
        ] },
      /* Nur Erkennung (kein eigenes Codeformat hinterlegt) – Klartext-Baujahr/Datum greift trotzdem */
      m('elco', 'Elco / Klöckner', ['ELCO', 'KLÖCKNER', 'KLOECKNER', 'KLOCKNER'], ['THISION', 'AEROTOP', 'TRIGON', 'ULTRON', 'VECTRON', 'STRATON', 'RENDAMAX']),
      m('hoval', 'Hoval', ['HOVAL'], ['ULTRAGAS', 'TOPGAS', 'BIOLYT', 'BELARIA', 'THERMALIA', 'MAXIVAR', 'TOPTRONIC']),
      m('ariston', 'Ariston / Chaffoteaux', ['ARISTON', 'CHAFFOTEAUX'], ['GENUS', 'ALTEAS', 'NUOS', 'EGIS']),
      m('saunier', 'Saunier Duval', ['SAUNIER'], ['THEMAPLUS', 'THEMAFAST', 'ISOFAST', 'ISOMAX', 'SEMIA', 'GENIA']),
      m('baxi', 'Baxi', ['BAXI'], ['LUNA', 'DUO-TEC', 'NUVOLA']),
      m('riello', 'Riello', ['RIELLO'], ['ESSENTIA', 'CONDEXA']),
      m('intergas', 'Intergas', ['INTERGAS'], ['KOMBI KOMPAKT', 'XTREME']),
      m('atag', 'Atag', ['ATAG'], ['BLUEDEAL']),
      m('kermi', 'Kermi', ['KERMI'], ['X-CHANGE', 'X-BUFFER', 'X-CENTER']),
      m('nibe', 'NIBE', ['NIBE'], ['FIGHTER', 'F1155', 'F1255', 'F2040', 'F2120']),
      m('alphainnotec', 'alpha innotec', ['ALPHA-INNOTEC', 'ALPHA INNOTEC', 'ALPHAINNOTEC'], ['LWD', 'LWAV', 'LWCV', 'SWCV', 'WZSV']),
      m('daikin', 'Daikin / Rotex', ['DAIKIN', 'ROTEX'], ['ALTHERMA', 'HPSU', 'GASPACK']),
      m('panasonic', 'Panasonic', ['PANASONIC'], ['AQUAREA']),
      m('mitsubishi', 'Mitsubishi Electric', ['MITSUBISHI'], ['ECODAN', 'ZUBADAN']),
      m('lg', 'LG', [], ['THERMA V']),
      m('dimplex', 'Glen Dimplex / Novelan', ['DIMPLEX', 'NOVELAN'], []),
      m('ochsner', 'Ochsner', ['OCHSNER', 'ÖCHSNER'], []),
      m('froeling', 'Fröling', ['FRÖLING', 'FROLING', 'FROELING'], ['TURBOMAT', 'LAMBDATHERM', 'PELLETSTHERM', 'S4 TURBO', 'P4 PELLET']),
      m('hargassner', 'Hargassner', ['HARGASSNER'], ['ECO-HK', 'ECO HK', 'ECO-PK']),
      m('eta', 'ETA Heiztechnik', ['ETA HEIZTECHNIK'], ['PELLETS UNIT', 'ETAHACK', 'ETAPELLET']),
      m('oekofen', 'ÖkoFEN', ['ÖKOFEN', 'OEKOFEN', 'OKOFEN'], ['PELLEMATIC', 'PELLETRONIC']),
      m('windhager', 'Windhager', ['WINDHAGER'], ['BIOWIN', 'LOGWIN', 'PELLETSWIN', 'VARIOWIN', 'MULTIWIN']),
      m('solarfocus', 'Solarfocus', ['SOLARFOCUS'], ['THERMINATOR', 'PELLETELEGANCE', 'ECOTOP']),
      m('guntamatic', 'Guntamatic', ['GUNTAMATIC'], []),
      m('paradigma', 'Paradigma', ['PARADIGMA'], ['AQUA', 'PELLETI']),
      m('thermia', 'Thermia', ['THERMIA'], [])
    ]
  };

  function m(id, name, brands, series) { return { id: id, name: name, brands: brands, series: series, windows: [], rules: [] }; }
  function bdrRule() {
    return { id: 'bdr_serial', name: 'Seriennummer (JJWW am Anfang)', priority: 55, field: 'serial', conf: 0.45, status: 'unsicher',
      pattern: R`^(\d{2})(0[1-9]|[1-4]\d|5[0-3])\d{6,10}$`, decode: { type: 'yy_sub', y: 1, s: 2, sub: 'week' },
      formula: 'Annahme aus Ihrem Beispiel: Die ersten beiden Ziffern der Seriennummer sind das Baujahr, Ziffern 3–4 die Kalenderwoche.' };
  }

  /* ------------------------------------------------------------------ */
  /* 2. HILFSFUNKTIONEN                                                  */
  /* ------------------------------------------------------------------ */
  var MONTHS = ['', 'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\\-\/]/g, '\\$&'); }

  function lev(a, b) {
    var i, j, prev = [], cur = [];
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }

  /* OCR-Ziffernkorrektur: nur in überwiegend numerischen Wörtern und nur für Zeichen,
     die an Ziffern grenzen (so bleibt z. B. das D in „FD1809“ oder das B in „B2HB“ unberührt). */
  function repairText(U, map) {
    return U.replace(/(?<![A-Z])[0-9OQDILZSB|]+(?![A-Z])/g, function (run) {
      var digits = (run.match(/\d/g) || []).length;
      if (digits < 2 || digits < run.length - digits) return run;
      return run.replace(/[OQDILZSB|]/g, function (ch) { return map[ch] !== undefined ? map[ch] : ch; });
    });
  }

  function yy2year(yy, cy) {
    var y = yy >= 70 ? 1900 + yy : 2000 + yy;
    return y <= cy ? y : null;
  }

  function level(conf) { return conf >= RULES.settings.levels.high ? 'hoch' : conf >= RULES.settings.levels.medium ? 'mittel' : 'niedrig'; }

  /* ------------------------------------------------------------------ */
  /* 3. HERSTELLER / MODELL / SERIENNUMMER                               */
  /* ------------------------------------------------------------------ */
  function detectManufacturer(U) {
    var tokens = U.split(/[^A-ZÄÖÜ0-9]+/).filter(Boolean);
    var tokenSet = {}; tokens.forEach(function (t) { tokenSet[t] = 1; });
    var sq = U.replace(/[^A-ZÄÖÜ0-9]/g, '');
    var best = null;
    RULES.manufacturers.forEach(function (mf) {
      var score = 0, reasons = [], seriesHit = '';
      var bScore = 0, bWord = '';
      mf.brands.forEach(function (b) {
        var B = b.toUpperCase(), bs = B.replace(/[^A-ZÄÖÜ0-9]/g, ''), s = 0;
        if (tokenSet[B] || (B.indexOf(' ') > 0 && U.indexOf(B) >= 0)) s = 60;
        else if (bs.length >= 6 && sq.indexOf(bs) >= 0) s = 55;
        else if (bs.length >= 7) { for (var k = 0; k < tokens.length; k++) { var t = tokens[k]; if (Math.abs(t.length - bs.length) <= 1 && lev(t, bs) <= 1) { s = 45; break; } } }
        if (s > bScore) { bScore = s; bWord = b; }
      });
      if (bScore) { score += bScore; reasons.push('Markenname „' + bWord + '“ erkannt'); }
      for (var i = 0; i < mf.series.length; i++) {
        var S = mf.series[i].toUpperCase();
        var rx = new RegExp('(?:^|[^A-Z0-9])' + esc(S).replace(/\\ /g, '\\s*').replace(/ /g, '\\s*') + '(?![A-Z])');
        if (rx.test(U)) { score += S.replace(/[^A-Z]/g, '').length <= 3 ? 20 : 35; seriesHit = S; reasons.push('Baureihe „' + S + '“ erkannt'); break; }
      }
      if (score && (!best || score > best.score)) best = { mf: mf, score: score, reasons: reasons, series: seriesHit };
    });
    return best && best.score >= 35 ? best : null;
  }

  function extractModel(U, best) {
    var mm = null;
    if (best && best.series) {
      var rx = new RegExp(esc(best.series).replace(/ /g, '\\s*') + '[A-Z0-9 /.\\-+]{0,26}');
      mm = U.match(rx);
    }
    if (!mm) mm = U.match(/\bTYP(?:E|ENBEZEICHNUNG)?\s*[:.\-]?\s*([A-Z0-9][A-Z0-9 /.\-+]{3,28})/);
    if (!mm) return '';
    var s = (mm[1] && !best ? mm[1] : mm[0]).replace(/\s{2,}/g, ' ').trim();
    return s.replace(/\s+(?:SER|FABR|HERSTELL|ART|NR|NO|S\/N|BAUJAHR|BJ)\b.*$/, '').slice(0, 40);
  }

  var SERIAL_LABEL = /(?:SERIEN\s?-?\s?(?:NR|NUMMER)|SER\.?\s?-?\s?NR|SERIAL\s?(?:NO|NR|NUMBER)?|S\/N|FABR(?:IK(?:ATIONS)?)?\.?\s?-?\s?(?:NR|NUMMER)|HERSTELL\.?\s?-?\s?(?:NR|NUMMER)|WERK\.?\s?-?\s?(?:NR|NUMMER)|GER[ÄA]TE\.?\s?-?\s?(?:NR|NUMMER))[ .:#\-]*([A-Z0-9][A-Z0-9 \-\/]{5,40})/g;

  function extractSerials(V) {
    var out = [], seen = {};
    function add(raw) {
      var toks = raw.trim().split(/\s+/), keep = [];
      for (var i = 0; i < toks.length && keep.length < 7; i++) {
        var t = toks[i];
        if (/^[A-Z]{4,}$/.test(t)) break;
        if (/\d/.test(t) || t.length <= 3) keep.push(t); else break;
      }
      var disp = keep.join(' ').replace(/^[\-\/ ]+|[\-\/ ]+$/g, '');
      var sq = disp.replace(/[\s]/g, '');
      if (sq.replace(/[^0-9]/g, '').length < 5 || seen[sq]) return;
      seen[sq] = 1; out.push({ display: disp, squeezed: sq });
    }
    var mt; SERIAL_LABEL.lastIndex = 0;
    while ((mt = SERIAL_LABEL.exec(V)) !== null) add(mt[1]);
    var rx = /(?:\d[ \-]?){14,34}/g;
    while ((mt = rx.exec(V)) !== null) add(mt[0]);
    return out.slice(0, 4);
  }

  /* ------------------------------------------------------------------ */
  /* 4. REGELN AUSWERTEN                                                 */
  /* ------------------------------------------------------------------ */
  function decode(rule, mt, ctx) {
    var d = rule.decode, cy = ctx.cy, minY = RULES.settings.min_year, out = [], y, sub, g = function (n) { return parseInt(mt[n], 10); };
    function push(year, subLabel, warn) { if (year && year >= minY && year <= cy) out.push({ year: year, sub: subLabel || '', warning: warn || '' }); }
    switch (d.type) {
      case 'full_year': push(g(d.y)); break;
      case 'yy': push(yy2year(g(d.y), cy)); break;
      case 'yy_sub': {
        var s = g(d.s); sub = d.sub === 'week' ? 'KW ' + s : d.sub === 'month' ? MONTHS[s] || '' : (s <= 12 ? 'Monat ' + s + ' oder KW ' + s : 'KW ' + s);
        push(yy2year(g(d.y), cy), sub); break;
      }
      case 'ww_yy': push(yy2year(g(d.y), cy), 'KW ' + g(d.w)); break;
      case 'month_year': push(g(d.y), MONTHS[g(d.m)]); break;
      case 'year_month': push(g(d.y), MONTHS[g(d.m)]); break;
      case 'fd3': {
        var dg = g(d.d), c1 = 1990 + dg, c2 = 2000 + dg, w = ctx.window;
        var inW = function (yv) { return w && yv >= w.min && yv <= w.max; };
        if (w && inW(c2) !== inW(c1)) push(inW(c2) ? c2 : c1, '', '');
        else { push(c1, '', 'Jahrzehnt unsicher (' + c1 + ' oder ' + c2 + ')'); push(c2, '', 'Jahrzehnt unsicher (' + c1 + ' oder ' + c2 + ')'); }
        break;
      }
      case 'year_digit': {
        var dig = g(d.d), w2 = ctx.window, ys = [];
        for (var yv = 1990; yv <= cy; yv++) if (yv % 10 === dig && w2 && yv >= w2.min && yv <= w2.max) ys.push(yv);
        if (ys.length === 1) push(ys[0], '', '');
        break;
      }
    }
    return out;
  }

  function runRules(rules, mf, targets, ctx, cands, mfDetected) {
    rules.slice().sort(function (a, b) { return b.priority - a.priority; }).forEach(function (rule) {
      if (rule.requires_brand && !mfDetected) return;
      var rx; try { rx = new RegExp(rule.pattern, 'i'); } catch (e) { return; }
      var texts = rule.field === 'serial' ? targets.serials : rule.field === 'num' ? [targets.V, targets.Vs] : [targets.V];
      var done = false;
      texts.forEach(function (t) {
        if (done || !t) return;
        var gl = new RegExp(rule.pattern, 'gi'), mt, guard = 0;
        while ((mt = gl.exec(t)) !== null && guard++ < 6) {
          if (mt[0] === '') { gl.lastIndex++; continue; }
          var res = decode(rule, mt, ctx);
          res.forEach(function (r) {
            var conf = rule.conf;
            if (rule.standalone && mf && !mfDetected) conf -= 0.1;
            if (r.warning) conf -= 0.12;
            if (ctx.window && r.year >= ctx.window.min && r.year <= ctx.window.max) conf += 0.03;
            cands.push({ year: r.year, sub: r.sub, conf: Math.max(0.1, Math.min(0.97, conf)), ruleId: rule.id, ruleName: rule.name,
              matched: mt[0].replace(/\s+/g, ' ').trim(), formula: rule.formula, status: rule.status, warning: r.warning,
              priority: (mfDetected && mf && rule.field !== 'label' ? 1000 : 0) + rule.priority, source: rule.field === 'label' ? 'Klartext' : 'Code' });
          });
          if (res.length) { done = true; break; }
        }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 5. SCHORNSTEINFEGER-PROTOKOLL                                       */
  /* ------------------------------------------------------------------ */
  var PROTO_KEYS = [/MESSPROTOKOLL/, /BIMSCHV|BIMSCH\s?V/, /FEUERUNGSANLAGE/, /FEUERST.{1,2}TTE/, /ABGASVERLUST/, /ABGASMESSUNG|ABGASWEG/, /SCHORNSTEINFEGER/, /KEHRBEZIRK|KEHRBUCH/, /W.{1,2}RMEERZEUGER/, /NENNW.{1,2}RMELEISTUNG/, /FEUERST.{1,2}TTENBESCHEID/];
  var FUELS = [[/ERDGAS|NATURGAS|ERDGAS\s?[EL]/, 'gas', 'Erdgas'], [/FL.{1,2}SSIGGAS|PROPAN|BUTAN/, 'lpg', 'Flüssiggas'], [/HEIZ(?:Ö|OE|O|.)L|DIESEL|\bEL\b/, 'oel', 'Heizöl'], [/PELLET/, 'pellets', 'Pellets'], [/HACKSCHNITZEL/, 'hack', 'Hackschnitzel'], [/SCHEITHOLZ|\bHOLZ\b/, 'holz', 'Holz'], [/KOHLE|BRIKETT/, 'kohle', 'Kohle'], [/FERNW.{1,2}RME/, 'fern', 'Fernwärme']];

  function parseProtocol(U, cy) {
    var hits = PROTO_KEYS.filter(function (r) { return r.test(U); }).length;
    if (hits < 2) return null;
    var f = {}, cands = [], mt;
    var YR = '((?:19[6-9]|20[0-2])\\d)(?!\\d)';
    mt = U.match(new RegExp('(?:BAU\\s?-?JAHR|BJ\\.?)(?:\\s*(?:DES|DER)?\\s*(?:W.{1,2}RMEERZEUGERS?|KESSELS|FEUERST.{1,2}TTE|ANLAGE|GER.{1,2}TS))?\\s*[:=\\-]?\\s*' + YR));
    if (mt) { f.baujahr = +mt[1]; cands.push({ year: f.baujahr, sub: '', conf: 0.92, ruleId: 'proto_baujahr', ruleName: 'Baujahr laut Messprotokoll', matched: mt[0].replace(/\s+/g, ' ').trim(), formula: 'Im Protokoll des Schornsteinfegers ist das Baujahr des Wärmeerzeugers angegeben.', status: 'bekannt', warning: '', priority: 2000, source: 'Protokoll' }); }
    mt = U.match(new RegExp('(?:INBETRIEBNAHME|ERSTINBETRIEBNAHME|IN\\s+BETRIEB\\s+SEIT)\\s*[:=\\-]?\\s*(?:\\d{1,2}[./]){0,2}' + YR));
    if (mt) { f.inbetriebnahme = +mt[1]; if (!f.baujahr) cands.push({ year: f.inbetriebnahme, sub: '', conf: 0.5, ruleId: 'proto_inbetrieb', ruleName: 'Inbetriebnahme laut Messprotokoll', matched: mt[0].replace(/\s+/g, ' ').trim(), formula: 'Jahr der Inbetriebnahme (das Baujahr kann etwas früher liegen).', status: 'bekannt', warning: '', priority: 1500, source: 'Protokoll' }); }
    mt = U.match(/HERSTELLER\s*[:=\-]?\s*([A-ZÄÖÜ][A-ZÄÖÜ0-9 .&\-]{2,28}?)(?=\s{2,}|\n|$|\sTYP|\sMODELL)/); if (mt) f.hersteller = mt[1].trim();
    mt = U.match(/(?:GER.{1,2}TETYP|FABRIKAT|MODELL|BEZEICHNUNG|\bTYP)\s*[:=\-]?\s*([A-Z0-9][A-Z0-9 /.\-+]{2,28})/); if (mt) f.typ = mt[1].replace(/\s{2,}.*$/, '').trim();
    mt = U.match(/(?:NENNW.{1,2}RMELEISTUNG|NENNLEISTUNG|FEUERUNGSW.{1,2}RMELEISTUNG)\s*[:=\-]?\s*(\d{1,4}(?:[.,]\d{1,2})?)\s*KW/); if (mt) f.leistung = mt[1].replace(',', '.') + ' kW';
    for (var i = 0; i < FUELS.length; i++) if (FUELS[i][0].test(U)) { f.brennstoffId = FUELS[i][1]; f.brennstoff = FUELS[i][2]; break; }
    return { hits: hits, fields: f, candidates: cands };
  }

  /* ------------------------------------------------------------------ */
  /* 6. HAUPTFUNKTION                                                    */
  /* ------------------------------------------------------------------ */
  function analyze(text, opts) {
    opts = opts || {};
    var cy = opts.currentYear || new Date().getFullYear();
    var raw = String(text || '').replace(/\r/g, '');
    var U = raw.toUpperCase().replace(/[ \t]+/g, ' ');
    var res = { kind: 'unknown', manufacturer: null, model: '', serials: [], candidates: [], protocol: null, textLen: raw.replace(/\s/g, '').length };
    if (res.textLen < 8) return res;

    var V = repairText(U, RULES.settings.ocr_digit_map);
    var best = detectManufacturer(U);
    var proto = parseProtocol(U, cy);
    var serials = extractSerials(V);
    var mf = best ? best.mf : null;
    if (best) res.manufacturer = { id: mf.id, name: mf.name, score: best.score, reasons: best.reasons };
    res.model = extractModel(U, best);
    res.serials = serials.map(function (s) { return s.display; });

    var window_ = null;
    if (mf) mf.windows.forEach(function (w) { if (!window_ && new RegExp(w.p, 'i').test(U)) window_ = { min: w.min, max: w.max }; });
    var ctx = { cy: cy, window: window_ };
    var Vs = V.replace(/(\d)[ \-]+(?=\d)/g, '$1');
    var targets = { U: U, V: V, Vs: Vs, serials: serials.map(function (s) { return s.squeezed; }) };

    var cands = [];
    if (proto) {
      res.kind = 'protocol'; res.protocol = proto.fields;
      proto.candidates.forEach(function (c) { cands.push(c); });
    } else {
      res.kind = (best || serials.length) ? 'nameplate' : 'unknown';
      /* Herstellerregeln aller erkannten Marken + Standalone-Regeln aller Hersteller */
      RULES.manufacturers.forEach(function (x) {
        if (!x.rules.length) return;
        var det = mf && x.id === mf.id;
        var rules = x.rules.filter(function (r) { return det || r.standalone; });
        runRules(rules, x, targets, ctx, cands, !!det);
      });
      runRules(RULES.generic_rules, null, targets, ctx, cands, false);
    }

    /* je Jahr zusammenfassen; mehrere unabhängige Quellen erhöhen die Sicherheit */
    var byYear = {};
    cands.forEach(function (c) {
      var k = c.year;
      if (!byYear[k]) byYear[k] = { top: c, n: 1, rules: [c.ruleId] };
      else { var b = byYear[k]; if (b.rules.indexOf(c.ruleId) < 0) { b.n++; b.rules.push(c.ruleId); } if (c.conf > b.top.conf) b.top = c; }
    });
    var list = Object.keys(byYear).map(function (k) {
      var b = byYear[k], c = {}; for (var p in b.top) c[p] = b.top[p];
      c.conf = Math.min(0.99, c.conf + Math.min(0.1, (b.n - 1) * 0.05)); c.sources = b.n; c.level = level(c.conf);
      return c;
    });
    list.sort(function (a, b) { return b.conf - a.conf || b.priority - a.priority; });
    res.candidates = list.slice(0, 5);
    res.best = res.candidates[0] || null;
    return res;
  }

  /* ------------------------------------------------------------------ */
  /* 7. VERGLEICH MIT DER EINGABE DES NUTZERS                            */
  /* ------------------------------------------------------------------ */
  /* status: 'ok' (passt), 'diff' (Jahr erkannt, weicht ab), 'partial' (Daten erkannt, kein Jahr), 'none' (nichts) */
  function compare(res, hjYear) {
    var usable = (res.candidates || []).filter(function (c) { return c.conf >= 0.4; });
    if (hjYear && usable.some(function (c) { return c.year === hjYear; })) return { status: 'ok' };
    if (usable.length && usable[0].conf >= 0.6) return { status: 'diff', best: usable[0] };
    if (usable.length) return { status: 'partial', best: usable[0] };
    if (res.manufacturer || (res.serials && res.serials.length) || res.model || res.kind === 'protocol') return { status: 'partial' };
    return { status: 'none' };
  }

  /* ------------------------------------------------------------------ */
  /* 8. SELBSTTEST                                                       */
  /* ------------------------------------------------------------------ */
  var TESTS = [
    ['Viessmann Vitodens 16-stellig', 'VIESSMANN Vitodens 200-W Typ B2HB\nHerstell-Nr. 7571234 5 01234 109\nCE-0085CN0050', 'viessmann', 2015],
    ['Vaillant ecoTEC 28-stellig', 'Vaillant ecoTEC plus VC DE 206/5-5\n21193800100156020001234567N4', 'vaillant', 2019],
    ['Vaillant, vom OCR mit Leerzeichen zerlegt', 'VAILLANT ecoTEC plus\n2119 3800 1001 5602 0001 2345 67 N4', 'vaillant', 2019],
    ['Buderus FD 4-stellig (Monat)', 'Buderus Logamax plus GB172-24\nArt.-Nr. 7736900123\nFD 1809', 'bosch', 2018],
    ['Buderus FD 4-stellig (Kalenderwoche)', 'BUDERUS Logamax plus GB172\nFD 0345', 'bosch', 2003],
    ['Junkers FD 3-stellig (mit Modellfenster)', 'JUNKERS Cerapur ZSB 14-3 C 23\n7716010234 FD 904', 'bosch', 2009],
    ['Klartext-Baujahr', 'Heizkessel Typ KB 24-S\nBaujahr: 2009\nNennwaermeleistung 24 kW', null, 2009],
    ['Herstelldatum MM.JJJJ', 'VITO GAS 200-F\nDate of manufacture: 03/2014', null, 2014],
    ['Baujahr in der Zeile darunter', 'Kessel XY 20\nBaujahr\n2005\nLeistung 20 kW', null, 2005],
    ['OCR-Fehler O statt 0 im Klartext-Jahr', 'Kessel XY\nBaujahr 2OO9', null, 2009],
    ['Wolf Seriennummer', 'WOLF GmbH Mainburg\nTyp CGB-2-20\nSer.-Nr.: 2011847291', 'wolf', 2020],
    ['Stiebel Eltron Seriennummer', 'STIEBEL ELTRON WPL 25 ACS\nSerien-Nr. 236541-2214-004812', 'stiebel', 2022],
    ['Brötje Seriennummer', 'August Brötje GmbH\nWGB EVO 20 H\nS/N 17440098123', 'broetje', 2017]
  ];

  function selfTest() {
    return TESTS.map(function (t) {
      var r = analyze(t[1], { currentYear: 2026 }), ok = r.best && r.best.year === t[3] && (!t[2] || (r.manufacturer && r.manufacturer.id === t[2]));
      return { name: t[0], ok: !!ok, expected: t[3], got: r.best ? r.best.year : null, manufacturer: r.manufacturer ? r.manufacturer.id : null };
    });
  }

  return { version: VERSION, RULES: RULES, analyze: analyze, compare: compare, selfTest: selfTest, tests: TESTS };
});
