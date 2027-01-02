/* Competency passport (My record): how far a resident has got with ten everyday tasks, from understanding to a supervisor's review.
   Self-recorded steps and the supervisor's review are kept and shown apart. The toolkit cannot confirm a review; it records what was entered.
   It never declares anyone competent. Kept on this device only. */
(function () {
  'use strict';
  const D = window.DWW; if (!D) return;
  const $ = (id) => document.getElementById(id), esc = D.esc;
  const ACTS = [
    ['assess', 'A complete psychiatric assessment: history, mental state and physical examination', 'labs.html#judgment'],
    ['form', 'Presenting and defending a diagnostic formulation', 'cases.html#formulation'],
    ['risk', 'Assessing and recording suicide risk', 'labs.html#judgment:cj4'],
    ['cap', 'Assessing capacity to make a treatment decision', 'academics.html#k3'],
    ['disc', 'Writing a discharge summary', 'practice.html#notes:disc'],
    ['family', 'Leading a family meeting', 'labs.html#talk'],
    ['mdt', 'Contributing to a decision with the multidisciplinary team', 'labs.html#ward'],
    ['cl', 'Replying to a referral from another department', 'labs.html#judgment:cj2'],
    ['psy', 'A supervised psychotherapy session', 'labs.html#skills'],
    ['paper', 'Appraising a research paper', 'labs.html#research']
  ];
  const STEPS = ['I understand the principles', 'I have watched a senior do it', 'I have practised it with a fictional case or a colleague', 'I have done it under direct supervision', 'I had feedback and acted on it'];
  const get = () => D.store.get('passport', null) || {};
  function render() {
    const box = $('ppOut'); if (!box) return;
    const P = get(), open = box.dataset.open || '';
    box.innerHTML = '<div class="firsts" style="grid-template-columns:minmax(0,1fr)">' + ACTS.map(([k, t, practise]) => {
      const a = P[k] || {}, lv = a.lv || {}, n = STEPS.filter((_, i) => lv[i]).length;
      return '<details data-pk="' + k + '"' + (open === k ? ' open' : '') + '><summary>' + esc(t) + ' <span class="badge sug">' + n + ' of ' + STEPS.length + ' steps</span>' + (a.sup ? ' <span class="badge ok">Supervisor review recorded</span>' : '') + '</summary><div>' +
        '<h4 style="margin:4px 0 6px">Recorded by you</h4><ul class="ticks">' + STEPS.map((s, i) => '<li class="' + (lv[i] ? 'done' : '') + '"><input type="checkbox" id="pp_' + k + i + '" data-pk="' + k + '" data-pl="' + i + '"' + (lv[i] ? ' checked' : '') + '><label for="pp_' + k + i + '" style="font-weight:400;margin:0"><span>' + esc(s) + (lv[i] ? ' <span class="small muted">(' + esc(D.fmt(D.parseD(lv[i]))) + ')</span>' : '') + (i === 2 ? ' <a class="small" href="' + practise + '">Practise</a>' : '') + '</span></label></li>').join('') + '</ul>' +
        '<div class="supbox"><h4 style="margin:0 0 4px">Supervisor\'s review</h4><p class="small muted" style="margin:0 0 8px">A supervisor watched you do it and reviewed your performance. The toolkit cannot confirm this; it records what you enter. Ask your supervisor to sign the printed copy.</p>' +
        (a.sup ? '<p style="margin:0"><b>' + esc(a.sup) + '</b>, ' + esc(D.fmt(D.parseD(a.supd))) + (a.supn ? '. ' + esc(a.supn) : '') + ' <button type="button" class="link small" data-pclear="' + k + '">Remove</button></p>'
          : '<div class="fields"><div class="field"><label for="ps_' + k + '">Supervisor\'s name</label><input id="ps_' + k + '" autocomplete="off"></div><div class="field"><label for="pd_' + k + '">Date</label><input type="date" id="pd_' + k + '" value="' + D.iso(D.today()) + '" max="' + D.iso(D.today()) + '"></div></div><div class="field"><label for="pn_' + k + '">What they said to work on<span class="hint">Optional</span></label><input id="pn_' + k + '"></div><button type="button" class="small" data-psave="' + k + '">Record the review</button>') + '</div>' +
        '</div></details>';
    }).join('') + '</div>' +
      '<div class="row" style="margin-top:14px"><button type="button" class="primary" id="ppWord">Save my passport for signing (Word)</button><button type="button" id="ppCopy">Copy it</button></div>' +
      D.stamp('passport', 'Competency passport');
  }
  function lines() {
    const P = get();
    return ACTS.map(([k, t]) => { const a = P[k] || {}, lv = a.lv || {};
      return { t: t, steps: STEPS.map((s, i) => s + ': ' + (lv[i] ? D.fmt(D.parseD(lv[i])) : 'not yet')), sup: a.sup ? 'Supervisor review recorded by the resident: ' + a.sup + ', ' + D.fmt(D.parseD(a.supd)) + (a.supn ? '. To work on: ' + a.supn : '') : 'Supervisor review: not yet recorded' }; });
  }
  function bind() {
    const box = $('ppOut'); if (!box) return;
    box.addEventListener('toggle', (e) => { const d = e.target; if (d.matches && d.matches('details[data-pk]') && d.open) box.dataset.open = d.dataset.pk; }, true);
    box.addEventListener('change', (e) => {
      const c = e.target.closest('[data-pl]'); if (!c) return;
      const P = get(), a = P[c.dataset.pk] = P[c.dataset.pk] || {}; a.lv = a.lv || {};
      if (c.checked) a.lv[c.dataset.pl] = D.iso(D.today()); else delete a.lv[c.dataset.pl];
      D.store.set('passport', P); box.dataset.open = c.dataset.pk; render();
    });
    box.addEventListener('click', (e) => {
      const s = e.target.closest('[data-psave]'), cl = e.target.closest('[data-pclear]');
      if (s) { const k = s.dataset.psave, nm = ($('ps_' + k).value || '').trim(); if (!nm) { D.toast('Add the supervisor\'s name first'); $('ps_' + k).focus(); return; }
        const P = get(), a = P[k] = P[k] || {}; a.sup = nm; a.supd = $('pd_' + k).value || D.iso(D.today()); a.supn = ($('pn_' + k).value || '').trim(); D.store.set('passport', P); box.dataset.open = k; render(); return; }
      if (cl) { const P = get(), a = P[cl.dataset.pclear] || {}; delete a.sup; delete a.supd; delete a.supn; D.store.set('passport', P); box.dataset.open = cl.dataset.pclear; render(); return; }
      if (e.target.id === 'ppWord') {
        const prof = (D.getProfile && D.getProfile()) || {};
        const blocks = [{ h: 1, t: 'Competency passport' }, { p: 'Resident: ' + (prof.name || '______________________') + '    College: ' + (prof.college || '______________________') }, { p: 'A record of how far the resident has got with ten everyday tasks. Entries are recorded by the resident. It is not a certificate of competence.' }];
        lines().forEach((x) => { blocks.push({ h: 2, t: x.t }); x.steps.forEach((s) => blocks.push({ li: s })); blocks.push({ p: x.sup }); blocks.push({ p: 'Supervisor\'s signature: ______________________   Date: ____________' }); });
        D.saveFile('Competency passport.docx', D.docx(blocks)); return;
      }
      if (e.target.id === 'ppCopy') D.copy('Competency passport (recorded by the resident; not a certificate of competence)\n\n' + lines().map((x) => x.t + '\n' + x.steps.map((s) => '- ' + s).join('\n') + '\n' + x.sup).join('\n\n'));
    });
  }
  render(); bind();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['passport.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
