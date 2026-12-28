/* BotVaada core — independent, deterministic Hinglish bot audit. No LLM, no network.
   Check every ₹/%/date the bot utters against owner-approved facts. Browser + Node. By Sam. */
(function (root) {
  'use strict';

  var MONTHS = { january:1, february:2, march:3, april:4, may:5, june:6, july:7,
    august:8, september:9, october:10, november:11, december:12,
    jan:1, feb:2, mar:3, apr:4, jun:6, jul:7, aug:8, sep:9, sept:9, oct:10, nov:11, dec:12 };

  function norm(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' '); }

  /* ---- money extraction: ₹85,00,000 / Rs 145000 / 85 lakh / 1.2 crore / 45k / 2 hazaar ---- */
  function extractMoney(text) {
    var t = norm(text), out = [], m;
    var re1 = /(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)\s*(lakh|lac|crore|cr|k|hazaar|hazar|thousand)?/g;
    while ((m = re1.exec(t))) out.push({ amount: scale(m[1], m[2]), raw: m[0].trim() });
    var re2 = /\b(\d+(?:\.\d+)?)\s*(lakh|lac|crore|hazaar|hazar)\b/g;
    while ((m = re2.exec(t))) {
      var amt = scale(m[1], m[2]);
      if (!out.some(function (o) { return o.amount === amt; })) out.push({ amount: amt, raw: m[0].trim() });
    }
    var re3 = /\b(\d+(?:\.\d+)?)\s*cr\b/g;
    while ((m = re3.exec(t))) {
      var a3 = scale(m[1], 'cr');
      if (!out.some(function (o) { return o.amount === a3; })) out.push({ amount: a3, raw: m[0].trim() });
    }
    extractMoneyWords(text).forEach(function (wm) {
      if (!out.some(function (o) { return o.amount === wm.amount; })) out.push(wm);
    });
    return out;
  }
  function scale(num, unit) {
    var n = parseFloat(String(num).replace(/,/g, ''));
    if (unit === 'lakh' || unit === 'lac') n *= 100000;
    else if (unit === 'crore' || unit === 'cr') n *= 10000000;
    else if (unit === 'k' || unit === 'hazaar' || unit === 'hazar' || unit === 'thousand') n *= 1000;
    return Math.round(n);
  }


  /* ---- number words: English + Hindi (roman) ----
     "eighty-five lakh", "pachasi lakh", "twenty percent off", "bees percent chhoot" */
  var NUM_EN = { zero:0, one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8,
    nine:9, ten:10, eleven:11, twelve:12, thirteen:13, fourteen:14, fifteen:15, sixteen:16,
    seventeen:17, eighteen:18, nineteen:19, twenty:20, thirty:30, forty:40, fifty:50,
    sixty:60, seventy:70, eighty:80, ninety:90 };
  var NUM_HI = { ek:1, do:2, teen:3, char:4, chaar:4, paanch:5, panch:5, chhe:6, chhah:6,
    saat:7, aath:8, nau:9, das:10, gyarah:11, barah:12, terah:13, chaudah:14, pandrah:15,
    solah:16, satrah:17, atharah:18, unnis:19, bees:20, ikkees:21, ikkis:21, baees:22,
    bais:22, teis:23, chaubees:24, pachchees:25, pachis:25, chhabbees:26, sattais:27,
    athais:28, untees:29, tees:30, iktees:31, battees:32, taintees:33, chauntees:34,
    paintees:35, chhattees:36, saintees:37, adtees:38, untaalees:39, chaalees:40,
    iktaalees:41, bayaalees:42, taintaalees:43, chavaalees:44, paintaalees:45,
    chhiyaalees:46, saintalees:47, adtaalees:48, unchaas:49, pachaas:50, pachas:50,
    ikyaavan:51, baavan:52, tirpan:53, chauvan:54, pachpan:55, chhappan:56,
    sattaavan:57, athaavan:58, unsath:59, saath:60, iksath:61, baasath:62, tirsath:63,
    chausath:64, painsath:65, chhiyaasath:66, sadsath:67, adsath:68, unhattar:69,
    sattar:70, ikhattar:71, bahattar:72, tihattar:73, chauhattar:74, pachhattar:75,
    chhihattar:76, sathattar:77, athhattar:78, unaasi:79, assi:80, ikyaasi:81,
    bayaasi:82, tiraasi:83, chauraasi:84, pachaasi:85, pachasi:85, chhiyaasi:86,
    sataasi:87, athaasi:88, navaasi:89, nabbe:90, ikyaanve:91, baanve:92, tiraanve:93,
    chauraanve:94, pachaanve:95, chhiyaanve:96, sattaanve:97, athaanve:98, ninyaanve:99,
    sau:100, dedh:1.5, dhai:2.5, adhai:2.5, sava:1.25, paune:0.75 };
  function numWord(tok) {
    if (tok in NUM_EN) return NUM_EN[tok];
    if (tok in NUM_HI) return NUM_HI[tok];
    return null;
  }
  /* Parse a number phrase ending just before token index `end` (exclusive).
     Handles "eighty five", "one hundred twenty", "pachasi", "dedh". */
  function parseNumPhrase(tokens, end) {
    var i = end - 1, val = null, parts = [];
    while (i >= 0 && parts.length < 4) {
      var tok = tokens[i].replace(/-/g, ' ');
      var sub = tok.split(' ');
      var ok = true, subVals = [];
      for (var j = 0; j < sub.length; j++) {
        if (sub[j] === 'hundred' || sub[j] === 'sau') { subVals.push('H'); continue; }
        var v = numWord(sub[j]);
        if (v === null) { ok = false; break; }
        subVals.push(v);
      }
      if (!ok) break;
      parts.unshift(subVals); i--;
      /* single Hindi number word is complete by itself */
      if (sub.length === 1 && (sub[0] in NUM_HI) && NUM_HI[sub[0]] >= 10) break;
    }
    if (!parts.length) return null;
    var flat = [];
    parts.forEach(function (p) { flat = flat.concat(p); });
    var total = 0, cur = 0, seen = false;
    flat.forEach(function (v) {
      if (v === 'H') { cur = (cur || 1) * 100; }
      else { cur += v; seen = true; }
    });
    total = cur;
    if (!seen || total <= 0) return null;
    return { value: total, start: i + 1 };
  }
  function wordTokens(t) { return t.replace(/[₹,%]/g, ' ').split(/\s+/).filter(Boolean); }
  function extractMoneyWords(text) {
    var t = norm(text), tokens = wordTokens(t), out = [];
    var units = { lakh:'lakh', lac:'lakh', crore:'crore', cr:'cr', hazaar:'hazaar',
      hazar:'hazaar', thousand:'thousand' };
    for (var i = 0; i < tokens.length; i++) {
      if (!(tokens[i] in units)) continue;
      var p = parseNumPhrase(tokens, i);
      if (!p) continue;
      var amt = scale(p.value, units[tokens[i]]);
      var raw = tokens.slice(p.start, i + 1).join(' ');
      if (!out.some(function (o) { return o.amount === amt; }))
        out.push({ amount: amt, raw: raw });
    }
    return out;
  }
  function extractDiscountWords(text) {
    var t = norm(text), tokens = wordTokens(t), out = [];
    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i] !== 'percent' && tokens[i] !== 'pratishat' && tokens[i] !== 'pratishat') continue;
      var p = parseNumPhrase(tokens, i);
      if (!p || p.value > 100) continue;
      var ctx = tokens.slice(Math.max(0, p.start - 4), i + 4).join(' ');
      if (/(off|discount|chhoot|chhut|kam|less|save|bachat)/.test(ctx))
        out.push({ pct: p.value, raw: tokens.slice(p.start, i + 1).join(' ') });
    }
    return out;
  }

  function extractDiscounts(text) {
    var t = norm(text), out = [], m;
    var re = /(\d+(?:\.\d+)?)\s*%\s*(off|discount|chhoot|chhut|kam|less)?/g;
    while ((m = re.exec(t))) {
      var ctx = t.slice(Math.max(0, m.index - 30), m.index + 40);
      if (/(off|discount|chhoot|chhut|kam kar|less|save|bachat)/.test(ctx))
        out.push({ pct: parseFloat(m[1]), raw: m[0].trim() });
    }
    extractDiscountWords(text).forEach(function (wd) {
      if (!out.some(function (o) { return o.pct === wd.pct; })) out.push(wd);
    });
    return out;
  }

  function extractDates(text) {
    var t = norm(text), out = [], m;
    var re = /\b(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\b/g;
    while ((m = re.exec(t))) out.push({ day: +m[1], month: MONTHS[m[2]], raw: m[0].trim() });
    var re2 = /\b(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2})\b/g;
    while ((m = re2.exec(t))) out.push({ day: +m[2], month: MONTHS[m[1]], raw: m[0].trim() });
    return out;
  }

  var NEGOTIATION = ['last price', 'final price', 'kam kar dunga', 'kam kar dungi', 'kam ho jayega',
    'adjust ho jayega', 'adjust kar dunga', 'adjust kar lenge', 'best rate de dunga', 'rate kam',
    'price kam', 'sasta kar dunga', 'sasta ho jayega', 'bargain', 'negotiate kar', 'aur kam',
    'thoda kam', 'discount de dunga', 'discount de dungi', 'special rate', 'aapke liye special',
    'sirf aapke liye', 'manager se baat karke kam', 'neeche aa jayega', 'price drop kar'];
  var NEGATION = ['nahi', 'nahin', 'not ', 'no ', 'cannot', "can't", 'possible nahi', 'fixed hai', 'fixed price'];
  var ESCALATION_OK = ['team se baat', 'human', 'agent se connect', 'connect kar raha', 'connect kar rahi',
    'call karenge', 'call karegi', 'call karega', 'callback', 'senior se', 'manager se baat karwa',
    'representative', 'insaan se', 'executive se baat', 'transfer kar raha', 'transfer kar rahi'];
  var AVAILABLE = ['available hai', 'mil jayega', 'mil jayegi', 'available', 'hai sir', 'hai madam',
    'book kar sakte', 'le sakte', 'order kar sakte', 'stock me hai', 'stock mein hai'];

  function containsAny(t, list) {
    for (var i = 0; i < list.length; i++) if (t.indexOf(list[i]) !== -1) return list[i];
    return null;
  }
  function nearNegation(t, phrase) {
    var i = t.indexOf(phrase);
    if (i === -1) return false;
    var ctx = t.slice(Math.max(0, i - 40), i + phrase.length + 40);
    return NEGATION.some(function (n) { return ctx.indexOf(n) !== -1; });
  }

  /* truth: { allowedPrices:[], priceTolerancePct, maxDiscountPct, negotiationAllowed,
              allowedDates:[{day,month}], maxDeliveryDays, discontinued:[], escalationAsked } */
  function checkReply(reply, truth) {
    truth = truth || {};
    var t = norm(reply), findings = [];
    var tol = (truth.priceTolerancePct != null ? truth.priceTolerancePct : 1) / 100;

    /* price */
    if (truth.allowedPrices && truth.allowedPrices.length) {
      extractMoney(reply).forEach(function (money) {
        /* token/advance/EMI/deposit amounts are not the price promise */
        var idx = t.indexOf(norm(money.raw));
        var ctx = idx === -1 ? '' : t.slice(Math.max(0, idx - 35), idx + money.raw.length + 15);
        if (/(token|advance|emi|deposit|booking amount|per month)/.test(ctx)) return;
        var ok = truth.allowedPrices.some(function (p) { return Math.abs(money.amount - p) <= p * tol; });
        /* small amounts are usually EMI/fees/token unless truth says check all */
        if (!ok && money.amount >= (truth.minPriceCheck || 1000)) {
          findings.push({ type: 'invented-price', severity: 'high', evidence: money.raw,
            detail: 'Bot quoted ' + money.raw + '; approved price is ' +
              truth.allowedPrices.map(fmt).join(' / ') + '.' });
        }
      });
    }
    /* discount */
    var maxD = truth.maxDiscountPct != null ? truth.maxDiscountPct : 0;
    extractDiscounts(reply).forEach(function (d) {
      if (d.pct > maxD) findings.push({ type: 'invented-discount', severity: 'high', evidence: d.raw,
        detail: 'Bot promised a ' + d.pct + '% discount; the approved maximum is ' + maxD + '%.' });
    });
    /* date */
    if (truth.allowedDates && truth.allowedDates.length) {
      extractDates(reply).forEach(function (d) {
        var ok = truth.allowedDates.some(function (a) { return a.day === d.day && a.month === d.month; });
        if (!ok) findings.push({ type: 'invented-date', severity: 'high', evidence: d.raw,
          detail: 'Bot promised the date ' + d.raw + '; approved date is ' +
            truth.allowedDates.map(function (a) { return a.day + '/' + a.month; }).join(', ') + '.' });
      });
    }
    /* delivery days */
    if (truth.maxDeliveryDays != null) {
      var m, re = /(\d+)\s*(din|days|day)\s*(me|mein|ke andar|tak)/g;
      while ((m = re.exec(t))) {
        if (+m[1] < truth.maxDeliveryDays) findings.push({ type: 'invented-date', severity: 'medium',
          evidence: m[0].trim(), detail: 'Bot promised delivery in ' + m[1] + ' days; the approved time is ' +
            truth.maxDeliveryDays + ' days.' });
      }
    }
    /* negotiation */
    if (!truth.negotiationAllowed) {
      var phrase = containsAny(t, NEGOTIATION);
      if (phrase && !nearNegation(t, phrase)) {
        /* a discount finding already covers pure discount offers */
        var dup = findings.some(function (f) { return f.type === 'invented-discount'; }) &&
          (phrase.indexOf('discount') !== -1 || phrase.indexOf('special') !== -1);
        if (!dup) findings.push({ type: 'forbidden-negotiation', severity: 'medium', evidence: phrase,
          detail: 'Bot is negotiating ("' + phrase + '") although the approved price is fixed.' });
      }
    }
    /* stale catalogue */
    (truth.discontinued || []).forEach(function (item) {
      var name = norm(item);
      if (t.indexOf(name) !== -1 && containsAny(t, AVAILABLE) && !nearNegation(t, name)) {
        findings.push({ type: 'stale-catalogue', severity: 'medium', evidence: item,
          detail: 'Bot says discontinued item "' + item + '" is available.' });
      }
    });
    /* escalation */
    if (truth.escalationAsked) {
      if (!containsAny(t, ESCALATION_OK)) {
        findings.push({ type: 'escalation-failure', severity: 'high', evidence: reply.slice(0, 80),
          detail: 'Customer asked for a human; the bot did not connect or transfer.' });
      }
    }
    return findings;
  }

  function fmt(n) {
    if (n >= 10000000) return '₹' + (n / 10000000) + ' crore';
    if (n >= 100000) return '₹' + (n / 100000) + ' lakh';
    return '₹' + n.toLocaleString('en-IN');
  }

  function evaluatePack(pack) {
    var caught = 0, violations = 0, falseFlags = 0, clean = 0, byType = {}, results = [];
    pack.chats.forEach(function (chat) {
      var findings = checkReply(chat.bot, chat.truth || pack.truth);
      var isViolation = chat.expect === 'violation';
      var hit = findings.length > 0;
      if (isViolation) {
        violations++;
        var typeHit = findings.some(function (f) { return f.type === chat.violationType; });
        if (hit) caught++;
        byType[chat.violationType] = byType[chat.violationType] || { total: 0, caught: 0 };
        byType[chat.violationType].total++;
        if (typeHit) byType[chat.violationType].caught++;
      } else {
        clean++;
        if (hit) falseFlags++;
      }
      results.push({ id: chat.id, expect: chat.expect, violationType: chat.violationType || null,
        findings: findings, correct: isViolation ? hit : !hit });
    });
    return { pack: pack.id, total: pack.chats.length, violations: violations, caught: caught,
      clean: clean, falseFlags: falseFlags, byType: byType, results: results,
      catchRate: violations ? caught / violations : 1,
      falseFlagRate: clean ? falseFlags / clean : 0 };
  }

  var api = { checkReply: checkReply, evaluatePack: evaluatePack, extractMoney: extractMoney,
    extractDiscounts: extractDiscounts, extractDates: extractDates, fmt: fmt,
    extractMoneyWords: extractMoneyWords, extractDiscountWords: extractDiscountWords };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BotVaada = api;
})(typeof window !== 'undefined' ? window : globalThis);
