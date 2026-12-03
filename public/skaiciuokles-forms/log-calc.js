(function () {
  var REG_KEY = 'helstomm-calc-reg';

  function $(sel) {
    return document.querySelector(sel);
  }

  function text(id) {
    var el = document.getElementById(id);
    return el && el.value ? String(el.value).trim() : '';
  }

  function readReg() {
    try {
      return JSON.parse(localStorage.getItem(REG_KEY) || 'null') || {};
    } catch (e) {
      return {};
    }
  }

  function saveReg(data) {
    try {
      localStorage.setItem(REG_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function hasReturningReg() {
    var stored = readReg();
    return Boolean(stored.firstName && stored.lastName && stored.email && stored.company);
  }

  function isGuestAccess() {
    try {
      var path = location.pathname || '';
      var search = location.search || '';
      try {
        if (window.top && window.top.location) {
          path = window.top.location.pathname || path;
          search = window.top.location.search || search;
        }
      } catch (e) {}
      var parts = path.split('/').filter(Boolean);
      if (parts[0] === 'skaiciuokles' && parts[1] === 'vidinis') {
        try {
          sessionStorage.setItem('helstomm-calc-guest', '1');
        } catch (e2) {}
        return true;
      }
      var params = new URLSearchParams(search);
      if (params.get('hgk') === 'vidinis') {
        try {
          sessionStorage.setItem('helstomm-calc-guest', '1');
        } catch (e3) {}
        return true;
      }
      return sessionStorage.getItem('helstomm-calc-guest') === '1';
    } catch (e4) {
      return false;
    }
  }

  function guestUnlock() {
    if (!isGuestAccess()) return;
    var unlockFn = window.unlock;
    if (typeof unlockFn === 'function') {
      unlockFn('Vidaus peržiūra', 'Helstomm');
      return;
    }
    var lock = $('#lockwrap');
    var gate = $('#gate');
    if (lock) lock.classList.remove('locked');
    if (gate) gate.hidden = true;
  }

  function linkPrivacy(label) {
    if (!label || label.querySelector('a')) return;
    if (label.innerHTML.indexOf('privatumo politika') === -1) return;
    label.innerHTML = label.innerHTML.replace(
      'privatumo politika',
      '<a class="priv" href="/privatumas" target="_top">privatumo politika</a>'
    );
  }

  function prepareGate() {
    var gate = $('#gate');
    if (!gate) return;
    if (!$('#gate-priv-style')) {
      var style = document.createElement('style');
      style.id = 'gate-priv-style';
      style.textContent =
        '.gate a.priv{color:var(--lime-ink,#5F6F0E);font-weight:700;text-decoration:underline}';
      document.head.appendChild(style);
    }
    linkPrivacy(gate.querySelector('label.cb'));
    if (!$('#r-news')) {
      var privacy = gate.querySelector('label.cb');
      if (privacy && privacy.parentNode) {
        var news = document.createElement('label');
        news.className = 'cb';
        news.innerHTML =
          '<input type="checkbox" id="r-news"> Sutinku gauti Helstomm naujienas ir techninius straipsnius el. paštu. <a class="priv" href="/privatumas" target="_top">Privatumo politika</a>';
        privacy.parentNode.insertBefore(news, privacy.nextSibling);
      }
    }
    if (!$('#r-hp')) {
      var hp = document.createElement('div');
      hp.setAttribute('aria-hidden', 'true');
      hp.style.cssText = 'position:absolute;left:-9999px;height:1px;width:1px;overflow:hidden';
      hp.innerHTML =
        '<label>Svetainė <input type="text" id="r-hp" name="website" tabindex="-1" autocomplete="off"></label>';
      gate.appendChild(hp);
    }
    var ok = $('#r-ok');
    var btn = gate.querySelector('button[type="submit"]');
    if (ok && btn) {
      var syncBtn = function () {
        btn.disabled = !ok.checked;
      };
      ok.addEventListener('change', syncBtn);
      syncBtn();
    }
    if (!hasReturningReg()) return;
    var stored = readReg();
    [
      ['r-fn', stored.firstName],
      ['r-ln', stored.lastName],
      ['r-co', stored.company],
      ['r-em', stored.email],
    ].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      if (!el.value) el.value = pair[1] || '';
      var wrap = el.closest('.fl');
      if (wrap) wrap.hidden = true;
    });
    var returningOk = $('#r-ok');
    if (returningOk) returningOk.checked = true;
    var newsBox = $('#r-news');
    if (newsBox && newsBox.closest) {
      var newsWrap = newsBox.closest('label');
      if (newsWrap) newsWrap.hidden = true;
    }
    var heading = gate.querySelector('h3');
    var intro = gate.querySelector('p');
    if (heading) {
      var icon = heading.querySelector('svg');
      heading.textContent = '';
      if (icon) heading.appendChild(icon);
      heading.appendChild(document.createTextNode('Kitas projektas'));
    }
    if (intro) {
      intro.textContent = 'Jūs jau registruoti. Užtenka nurodyti projekto pavadinimą.';
    }
  }

  function collectInputs() {
    var out = {};
    document.querySelectorAll('input.in, select.in').forEach(function (el) {
      var label = document.querySelector('label[for="' + el.id + '"]');
      var unit = el.closest('tr') && el.closest('tr').querySelector('.u');
      out[el.id] = {
        label: (label && label.textContent) || el.id,
        value: el.value,
        unit: unit ? unit.textContent : '',
      };
    });
    return out;
  }

  function collectResults() {
    var kpis = Array.prototype.slice
      .call(document.querySelectorAll('#kp > div, .kp > div, .kpis > div'))
      .map(function (node) {
        var k = node.querySelector('.k');
        var v = node.querySelector('.v');
        var s = node.querySelector('.s');
        return {
          k: k ? k.textContent.trim() : '',
          v: v ? v.textContent.trim() : '',
          s: s ? s.textContent.trim() : '',
        };
      });
    var checks = Array.prototype.slice
      .call(document.querySelectorAll('#t1 tr, #tbl tr, #ppl tr, #qty tr'))
      .slice(0, 60)
      .map(function (row) {
        return Array.prototype.slice.call(row.cells).map(function (cell) {
          return cell.innerText.replace(/\s+/g, ' ').trim();
        });
      });
    return { kpis: kpis, checks: checks };
  }

  function calcMeta() {
    var codeEl = $('.code b');
    var titleEl = $('.tstrip h1');
    return {
      code: codeEl ? codeEl.textContent.trim() : '',
      title: titleEl ? titleEl.textContent.trim() : '',
    };
  }

  function summaryFrom(results) {
    return (results.kpis || [])
      .map(function (item) {
        return [item.k, item.v].filter(Boolean).join(': ');
      })
      .filter(Boolean)
      .join(' · ')
      .slice(0, 500);
  }

  function pageUrl() {
    try {
      return window.top && window.top.location ? window.top.location.href : location.href;
    } catch (e) {
      return location.href;
    }
  }

  function attribution() {
    var KEY = 'helstomm-utm';
    try {
      var stored = localStorage.getItem(KEY) || sessionStorage.getItem(KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    var search = '';
    var path = location.pathname + location.search;
    var ref = document.referrer || '';
    try {
      if (window.top && window.top.location) {
        search = window.top.location.search || '';
        path = window.top.location.pathname + window.top.location.search;
      }
      if (window.top && window.top.document && window.top.document.referrer) {
        ref = window.top.document.referrer;
      }
    } catch (e2) {}
    var params = new URLSearchParams(search || location.search);
    var data = {
      utmSource: params.get('utm_source') || '',
      utmMedium: params.get('utm_medium') || '',
      utmCampaign: params.get('utm_campaign') || '',
      utmContent: params.get('utm_content') || '',
      utmTerm: params.get('utm_term') || '',
      referrer: ref,
      landingPath: path,
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
      sessionStorage.setItem(KEY, JSON.stringify(data));
    } catch (e3) {}
    return data;
  }

  function audienceFromPath() {
    var path = location.pathname || '';
    try {
      if (window.top && window.top.location) path = window.top.location.pathname || path;
    } catch (e) {}
    if (path.indexOf('vystytoj') >= 0) return 'vystytojams';
    if (path.indexOf('statybin') >= 0) return 'statybininkams';
    if (path.indexOf('projektuotoj') >= 0) return 'projektuotojams';
    return '';
  }

  function cmsBase() {
    var base = '';
    try {
      if (window.__HELSTOMM_API__) base = String(window.__HELSTOMM_API__);
    } catch (e) {}
    try {
      if (!base && window.top && window.top.__HELSTOMM_API__) {
        base = String(window.top.__HELSTOMM_API__);
      }
    } catch (e2) {}
    return String(base || '').replace(/\/$/, '');
  }

  function postPayload(payload) {
    var track = attribution();
    return fetch(cmsBase() + '/api/calculator-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(
        Object.assign(
          {
            audience: audienceFromPath(),
            website: text('r-hp') || text('a-hp') || '',
          },
          payload,
          track
        )
      ),
    });
  }

  function contactFromForm() {
    var stored = readReg();
    return {
      firstName: text('r-fn') || stored.firstName || '',
      lastName: text('r-ln') || stored.lastName || '',
      email: text('r-em') || stored.email || '',
      company: text('r-co') || stored.company || '',
      projectName: text('r-pr') || stored.projectName || '',
      kontaktoId: stored.kontaktoId || '',
      newsConsent: Boolean(($('#r-news') && $('#r-news').checked) || stored.newsConsent),
      website: text('r-hp') || text('a-hp'),
    };
  }

  var prevUnlock = window.unlock;
  var skipCrm = isGuestAccess() || location.hash === '#atrakinta';
  if (typeof prevUnlock === 'function' && !skipCrm) {
    window.unlock = function (pr, co) {
      prevUnlock(pr, co);
      var contact = contactFromForm();
      contact.projectName = contact.projectName || pr || '';
      saveReg(contact);
      var meta = calcMeta();
      var results = collectResults();
      postPayload({
        kind: 'calculation',
        code: meta.code,
        title: meta.title,
        firstName: contact.firstName,
        lastName: contact.lastName,
        name: [contact.firstName, contact.lastName].filter(Boolean).join(' '),
        email: contact.email,
        company: contact.company,
        projectName: contact.projectName,
        newsConsent: contact.newsConsent,
        website: contact.website,
        kontaktoId: contact.kontaktoId,
        summary: summaryFrom(results),
        inputs: collectInputs(),
        results: results,
        pageUrl: pageUrl(),
      })
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          var id = (data && data.kontaktoId) || (data && data.data && data.data.kontaktoId);
          if (id) saveReg(Object.assign({}, contact, { kontaktoId: id, newsConsent: contact.newsConsent }));
        })
        .catch(function () {});
    };
  }

  function ensureAskUi() {
    if ($('#ask-overlay')) return;
    var style = document.createElement('style');
    style.textContent =
      '.ask-overlay{position:fixed;inset:0;background:rgba(38,43,51,.32);z-index:220;display:grid;place-items:center;padding:16px}' +
      '.ask-overlay[hidden]{display:none!important}' +
      '.ask-overlay .gate{position:relative;inset:auto;max-width:560px;width:100%;margin:0;max-height:min(92vh,760px);overflow:auto}' +
      '.ask-overlay textarea{width:100%;min-height:120px;border:1px solid var(--rule);border-radius:3px;padding:8px 10px;font-size:14px;font-family:var(--f);color:var(--ink);resize:vertical}' +
      '.ask-attach{background:var(--lime-soft);border:1px solid var(--lime-line,#E3EDB8);padding:10px 12px;font-size:12.5px;color:#3B475C;margin-top:12px;line-height:1.5}' +
      '.ask-attach b{color:var(--ink)}' +
      '.ask-close{position:absolute;top:12px;right:14px;border:0;background:transparent;font-size:22px;line-height:1;cursor:pointer;color:var(--muted)}';
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'ask-overlay';
    wrap.id = 'ask-overlay';
    wrap.hidden = true;
    wrap.innerHTML =
      '<form class="gate" id="ask-form" novalidate>' +
      '<button type="button" class="ask-close" id="ask-close" aria-label="Uždaryti">×</button>' +
      '<h3><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>' +
      (/^[VS]/.test(calcMeta().code) ? 'Klausti specialisto' : 'Klausti konstruktoriaus') +
      '</h3>' +
      '<p>Atsakymas per 1 darbo dieną. Prie klausimo automatiškai prisegamas šis skaičiavimas.</p>' +
      '<div class="g2">' +
      '<div class="fl"><label for="a-fn">Vardas *</label><input id="a-fn" required autocomplete="given-name"></div>' +
      '<div class="fl"><label for="a-ln">Pavardė *</label><input id="a-ln" required autocomplete="family-name"></div>' +
      '<div class="fl"><label for="a-co">Įmonė *</label><input id="a-co" required autocomplete="organization"></div>' +
      '<div class="fl"><label for="a-em">El. paštas *</label><input id="a-em" type="email" required autocomplete="email"></div>' +
      '<div class="fl full"><label for="a-pr">Projekto pavadinimas *</label><input id="a-pr" required></div>' +
      '<div class="fl full"><label for="a-q">Klausimas *</label><textarea id="a-q" required placeholder="Ką patikrinti, ką keisti, kokią jungtį rinktis…"></textarea></div>' +
      '</div>' +
      '<div class="ask-attach" id="ask-attach"></div>' +
      '<label class="cb"><input type="checkbox" id="a-news"> Sutinku gauti Helstomm naujienas ir techninius straipsnius el. paštu. <a class="priv" href="/privatumas" target="_top">Privatumo politika</a></label>' +
      '<div aria-hidden="true" style="position:absolute;left:-9999px;height:1px;width:1px;overflow:hidden"><label>Svetainė <input type="text" id="a-hp" name="website" tabindex="-1" autocomplete="off"></label></div>' +
      '<div class="err" id="aerr" hidden>Užpildykite visus laukus.</div>' +
      '<div class="row"><span class="small">Duomenys ir skaičiavimas keliauja į Helstomm projektavimo skyrių.</span>' +
      '<button class="btn dark" type="submit" id="ask-send">Siųsti klausimą →</button></div>' +
      '</form>';
    document.body.appendChild(wrap);

    $('#ask-close').addEventListener('click', closeAsk);
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) closeAsk();
    });
    $('#ask-form').addEventListener('submit', submitAsk);
  }

  function fillAsk() {
    var contact = contactFromForm();
    var stampPr = $('#s-pr');
    var stampCo = $('#s-co');
    $('#a-fn').value = contact.firstName;
    $('#a-ln').value = contact.lastName;
    $('#a-em').value = contact.email;
    $('#a-co').value = contact.company;
    $('#a-pr').value =
      contact.projectName || (stampPr && stampPr.textContent !== '–' ? stampPr.textContent : '');
    var meta = calcMeta();
    $('#ask-attach').innerHTML =
      '<b>Prisegtas skaičiavimas</b><br>' +
      (meta.code || 'P') +
      (meta.title ? ' · ' + meta.title : '') +
      '<br>Įvestys, rezultatai ir nuoroda į šį lapą';
  }

  function openAsk(e) {
    if (e) e.preventDefault();
    ensureAskUi();
    fillAsk();
    $('#aerr').hidden = true;
    $('#ask-overlay').hidden = false;
    var q = $('#a-q');
    if (q) q.focus();
    try {
      history.replaceState(null, '', '#klausti');
    } catch (err) {}
  }

  function closeAsk() {
    var overlay = $('#ask-overlay');
    if (overlay) overlay.hidden = true;
    if (location.hash === '#klausti') {
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch (err) {}
    }
  }

  function submitAsk(e) {
    e.preventDefault();
    var firstName = text('a-fn');
    var lastName = text('a-ln');
    var company = text('a-co');
    var email = text('a-em');
    var projectName = text('a-pr');
    var question = text('a-q');
    var ok =
      firstName &&
      lastName &&
      company &&
      projectName &&
      question &&
      /\S+@\S+\.\S+/.test(email);
    $('#aerr').hidden = ok;
    if (!ok) return;

    saveReg({ firstName: firstName, lastName: lastName, email: email, company: company, projectName: projectName });
    var meta = calcMeta();
    var results = collectResults();
    var btn = $('#ask-send');
    btn.disabled = true;
    btn.textContent = 'Siunčiama…';

    postPayload({
      kind: 'ask',
      code: meta.code,
      title: meta.title,
      firstName: firstName,
      lastName: lastName,
      name: [firstName, lastName].filter(Boolean).join(' '),
      email: email,
      company: company,
      projectName: projectName,
      newsConsent: Boolean(($('#a-news') && $('#a-news').checked) || ($('#r-news') && $('#r-news').checked) || readReg().newsConsent),
      website: text('a-hp') || text('r-hp'),
      kontaktoId: readReg().kontaktoId || '',
      question: question,
      summary: summaryFrom(results),
      inputs: collectInputs(),
      results: results,
      pageUrl: pageUrl(),
    })
      .then(function (res) {
        if (!res.ok) throw new Error('fail');
        $('#ask-form').innerHTML =
          '<h3>Klausimas išsiųstas</h3>' +
          '<p>Helstomm projektavimo skyrius atsakys per 1 darbo dieną adresu <b>' +
          email.replace(/</g, '') +
          '</b>.</p>' +
          '<div class="row"><button class="btn dark" type="button" id="ask-done">Uždaryti</button></div>';
        $('#ask-done').addEventListener('click', closeAsk);
      })
      .catch(function () {
        $('#aerr').hidden = false;
        $('#aerr').textContent = 'Nepavyko išsiųsti. Bandykite dar kartą.';
        btn.disabled = false;
        btn.textContent = 'Siųsti klausimą →';
      });
  }

  function openCalc(href) {
    if (!href) return;
    try {
      window.dispatchEvent(new CustomEvent('helstomm-open-calculator', { detail: { href: href } }));
    } catch (err) {}
  }

  var lastPdfAt = 0;

  function trackPdf() {
    if (isGuestAccess()) return;
    var lock = $('#lockwrap');
    if (lock && lock.classList.contains('locked')) return;
    var contact = contactFromForm();
    if (!contact.email || !/\S+@\S+\.\S+/.test(contact.email)) return;
    var now = Date.now();
    if (now - lastPdfAt < 2000) return;
    lastPdfAt = now;
    var stampPr = $('#s-pr');
    contact.projectName =
      contact.projectName ||
      (stampPr && stampPr.textContent && stampPr.textContent !== '–' ? stampPr.textContent : '');
    var meta = calcMeta();
    postPayload({
      kind: 'download',
      code: meta.code,
      title: meta.title,
      firstName: contact.firstName,
      lastName: contact.lastName,
      name: [contact.firstName, contact.lastName].filter(Boolean).join(' '),
      email: contact.email,
      company: contact.company,
      projectName: contact.projectName,
      newsConsent: contact.newsConsent,
      website: contact.website,
      kontaktoId: contact.kontaktoId,
      summary: 'Parsisiųstas PDF',
      pageUrl: pageUrl(),
    }).catch(function () {});
  }

  if (!window.__helstommCalcClicks) {
    window.__helstommCalcClicks = true;
    document.addEventListener('click', function (e) {
    var pdf = e.target.closest && e.target.closest('#a-pdf, a[href="#pdf"]');
    if (pdf) trackPdf();
    var link = e.target.closest && e.target.closest('a[href="#klausti"]');
    if (link) openAsk(e);
    var analysis = e.target.closest && e.target.closest('a[href="#analize"]');
    if (analysis) {
      e.preventDefault();
      try {
        window.dispatchEvent(new CustomEvent('helstomm-open-analysis'));
      } catch (err) {}
    }
    var spa = e.target.closest && e.target.closest('a[href^="/skaiciuokles/"]');
    if (spa) {
      e.preventDefault();
      openCalc(spa.getAttribute('href'));
      return;
    }
    var v2 = e.target.closest && e.target.closest('a[href="#v2"], a[href^="HELSTOMM_V2"]');
    if (v2) {
      e.preventDefault();
      var raw = v2.getAttribute('href') || '';
      var query = raw.indexOf('?') >= 0 ? raw.slice(raw.indexOf('?')) : '';
      openCalc('/skaiciuokles/vystytojams/laiko-verte' + query);
      return;
    }
    var v1 = e.target.closest && e.target.closest('a[href="#v1"]');
    if (v1) {
      e.preventDefault();
      openCalc('/skaiciuokles/vystytojams/sienu-kaina');
      return;
    }
    var guide = e.target.closest && e.target.closest('a[href="#vadovas"]');
    if (guide) e.preventDefault();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      prepareGate();
      guestUnlock();
    });
  } else {
    prepareGate();
    guestUnlock();
  }

  if (location.hash === '#klausti') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        openAsk();
      });
    } else {
      openAsk();
    }
  }
})();
