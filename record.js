/* My record: quarterly summary, syllabus map, activity log */
{
  const D = window.DWW, X = window.DWW_DATA, $ = (id) => document.getElementById(id);
  const P = D.getProfile();
  const get = (k, d) => { const v = D.store.get(k, null); return v === null || v === undefined ? d : v; };
  const t0 = D.today();
  const PN = { gen: 'general adult psychiatry', emer: 'emergency and on-call', cap: 'child and adolescent psychiatry', add: 'addiction psychiatry', cl: 'consultation-liaison', neuro: 'neurology', med: 'internal medicine', geri: 'old age psychiatry', comm: 'community psychiatry', drp: 'district residency', foren: 'forensic psychiatry', psy: 'clinical psychology', elect: 'elective' };

  /* ====================== activity log ====================== */
  const TYPES = ['Conference attended', 'Poster presented', 'Podium talk', 'Paper submitted', 'Paper accepted or published', 'CME or workshop', 'Teaching (students, nurses or the public)', 'Outreach or camp', 'Audit or quality improvement', 'Award or prize', 'Other'];
  let ACT = get('activities', []);
  $('lType').innerHTML = TYPES.map((x) => '<option>' + D.esc(x) + '</option>').join('');
  $('lDate').value = D.iso(t0);
  function lRender() {
    $('lList').innerHTML = ACT.length ? ACT.slice().sort((a, b) => (a.d < b.d ? 1 : -1)).map((a) => '<tr><td data-l="Date">' + D.esc(D.fmt(D.parseD(a.d))) + '</td><td data-l="Type">' + D.esc(a.ty) + '</td><td data-l="What">' + D.esc(a.t) + (a.n ? '<div class="small muted">' + D.esc(a.n) + '</div>' : '') + '</td><td><button type="button" class="small" data-ldel="' + a.id + '">Remove</button></td></tr>').join('') : '<tr><td colspan="4" class="muted">Nothing logged yet.</td></tr>';
  }
  $('lAdd').addEventListener('click', () => {
    const t = $('lTitle').value.trim(), d = $('lDate').value;
    if (!t || !D.parseD(d)) { D.toast('Add a date and a title'); return; }
    ACT.push({ id: 'a' + Date.now().toString(36), d: d, ty: $('lType').value, t: t, n: $('lNote').value.trim() });
    if (!D.kept50('activities', ACT, { near: $('lAdd'), retry: () => $('lAdd').click(), text: () => [D.fmt(D.parseD(d)), $('lType').value, t, $('lNote').value.trim()].filter(Boolean).join('\n') })) { ACT.pop(); return; }
    $('lTitle').value = ''; $('lNote').value = ''; lRender(); sRender(); D.toast(D.device() === 'own' ? 'Added to your record' : 'Added in this tab until it closes');
  });
  $('lList').addEventListener('click', (e) => { const b = e.target.closest('[data-ldel]'); if (!b) return; const was50 = ACT; ACT = ACT.filter((a) => a.id !== b.dataset.ldel); if (!D.kept50('activities', ACT, { near: $('lAdd'), change: true })) ACT = was50; lRender(); sRender(); });

  /* ====================== summary ====================== */
  function period() {
    const v = $('sPeriod').value; let from;
    if (v === 'all') from = new Date(2000, 0, 1); else from = D.addMonths(t0, -(+v));
    return { from: from, to: t0, label: v === 'all' ? 'the whole residency so far' : 'the last ' + v + ' months (' + D.fmt(from) + ' to ' + D.fmt(t0) + ')' };
  }
  function build() {
    const pr = period(); const inP = (iso) => { const d = D.parseD(iso); return !!d && d >= pr.from && d <= pr.to; };
    const pres = get('presentations', []).filter((p) => inP(p.d) && D.parseD(p.d) <= t0);
    const att = get('circleLog', []).filter((a) => inP(a.d));
    const syl = get('syllabus', {});
    const semT = {}; if (X) X.seminars.forEach((s) => { semT[s.id] = s.t; });
    const sylIn = Object.keys(syl).filter((id) => inP(syl[id].last || syl[id].d));
    const tp = get('therapy', []).filter((x) => inP(x.d));
    const isDel = (x) => !x.act || x.act === 'Delivered therapy';
    const supH = tp.filter((x) => D.tpCounts(x)).reduce((a, x) => a + (+x.min || 0), 0) / 60;
    const tAll = get('therapy', []); const supAll = tAll.filter((x) => D.tpCounts(x)).reduce((a, x) => a + (+x.min || 0), 0) / 60;
    const tCases = new Set(tAll.filter(isDel).map((x) => (x.kase || '').trim().toLowerCase()).filter(Boolean)).size;
    const tForm = get('therapyCases', []).filter((w) => (w.form || '').trim()).length;   /* 0.50: a file with no formulation in it is not counted */
    const cs = (get('cases', { list: [] }).list || []).filter((c) => !c.example && /^c[0-9a-z]+$/.test(c.id) && inP(D.iso(new Date(parseInt(c.id.slice(1), 36)))));
    const mocks = get('mocks', []).filter((m) => inP(m.d));
    const wr = get('writing', []).filter((w) => inP(w.d));
    const rc = get('reasoning', {}); const rcIn = Object.keys(rc).filter((k) => inP(rc[k]));
    const seenIn = get('seen', []).filter((x) => inP(x.d)); const seenT = Array.from(new Set(seenIn.map((x) => x.t)));
    /* 0.34: where a topic was met decides what it is counted as. A case conference or teaching session is teaching, in every summary and file. */
    const TEACH34 = 'Case conference or teaching', topicsOf = (a) => Array.from(new Set(a.map((x) => x.t)));
    const seenTeach = seenIn.filter((x) => x.set === TEACH34), seenClin = seenIn.filter((x) => x.set && x.set !== TEACH34), seenUnk = seenIn.filter((x) => !x.set);
    const seenSets = Array.from(new Set(seenClin.map((x) => x.set))).map((s) => s === 'OPD' ? 'OPD' : s.charAt(0).toLowerCase() + s.slice(1)), seenSup = seenClin.filter((x) => x.role === 'Assessed under supervision').length;
    const priv = !!($('sPriv') && $('sPriv').checked);   // private reflection is left out unless the resident chooses
    const dbIn = get('debrief', []).filter((x) => x.q && inP(x.d)); const dbAns = dbIn.filter((x) => x.st === 'done').length;
    const fbIn = get('feedback', []).filter((x) => inP(x.d)); const fbDone = fbIn.filter((x) => x.st === 'done').length;
    const posts = get('postings', {}); let seen = 0, done = 0; const pdone = [];
    Object.keys(posts).forEach((k) => { ['see', 'doo'].forEach((f) => { Object.values((posts[k] || {})[f] || {}).forEach((d) => { if (inP(d)) { if (f === 'see') seen++; else done++; } }); }); if (posts[k].done && inP(posts[k].done)) pdone.push(k); });
    const act = ACT.filter((a) => inP(a.d));
    const by = (re) => act.filter((a) => re.test(a.ty));
    const th = get('thesis', null);
    const ms = P ? D.milestones(P) : [];
    const msDone = ms.filter((m) => P.done && P.done[m.id] && inP(typeof P.done[m.id] === 'string' ? P.done[m.id] : ''));
    const rules = ms.filter((m) => m.ty === 'rule' && !m.opt && m.id !== 'elog');
    const pl = (n, w, ws) => n + ' ' + (n === 1 ? w : (ws || w + 's'));
    const names = (list, f) => list.map(f).join('; ');
    const S = [];
    // 1
    const jc = pres.filter((p) => p.k === 'journal'), jatt = att.filter((a) => /journal/i.test(a.w));
    const ra = sylIn.filter((id) => /recent advances/i.test(semT[id] || ''));
    S.push(['Journal-based and recent advances learning', [
      jc.length ? pl(jc.length, 'journal club') + ' presented: ' + names(jc, (p) => p.title || 'untitled') : '',
      jatt.length ? pl(jatt.length, 'journal club') + ' attended' : '',
      ra.length ? 'Recent advances covered: ' + names(ra, (id) => semT[id].replace(/^Recent advances in /i, '')) : ''
    ]]);
    // 2
    const cc = pres.filter((p) => p.k === 'case' || p.k === 'grand');
    S.push(['Patient-based and skill-based learning', [
      cs.length ? pl(cs.length, 'case record') + ' written up in the IPS and IToP format' : '',
      cc.length ? pl(cc.length, 'case') + ' presented at a case conference or grand rounds: ' + names(cc, (p) => p.title || 'untitled') : '',
      supH ? supH.toFixed(1) + ' supervised hours of psychological interventions delivered (' + supAll.toFixed(1) + ' of 100 in all)' : '',
      (tCases || tForm) ? pl(tCases, 'therapy case') + ' taken up in all, ' + tForm + ' with a written formulation' : '',
      seen ? pl(seen, 'kind') + ' of case seen on the posting checklists' : '',
      done ? pl(done, 'supervised skill') + ' ticked on the posting checklists' : '',
      pdone.length ? 'Postings completed: ' + pdone.map((k) => PN[k] || k).join(', ') : '',
      mocks.length ? pl(mocks.length, 'mock exam') + ', latest score ' + mocks[mocks.length - 1].pct + '%' : '',
      rcIn.length ? pl(rcIn.length, 'reasoning case') + ' worked through' : '',
      seenClin.length ? pl(seenClin.length, 'clinical learning entry', 'clinical learning entries') + ' from clinical work (' + seenSets.join(', ') + '), on ' + pl(topicsOf(seenClin).length, 'topic') + ': ' + topicsOf(seenClin).slice(0, 12).join('; ') + (topicsOf(seenClin).length > 12 ? ' and ' + (topicsOf(seenClin).length - 12) + ' more' : '') + (seenSup ? '. In ' + seenSup + ' of these I assessed the patient under supervision' : '') : '',
      seenUnk.length ? pl(seenUnk.length, 'learning entry', 'learning entries') + ' with no setting recorded, counted neither as clinical work nor as teaching' : ''
    ]]);
    // 3
    const teach = by(/^Teaching/);
    S.push(['Self-directed learning and teaching', [
      seenTeach.length ? pl(seenTeach.length, 'topic entry', 'topic entries') + ' from case conferences or teaching sessions (not counted as clinical work), on ' + pl(topicsOf(seenTeach).length, 'topic') + ': ' + topicsOf(seenTeach).slice(0, 12).join('; ') : '',
      sylIn.length ? pl(sylIn.length, 'syllabus kit') + ' read, discussed or revised' : '',
      wr.length ? pl(wr.length, 'timed answer') + ' written and self-marked' : '',
      Object.keys(get('vivaSR', {})).length ? Object.keys(get('vivaSR', {})).length + ' viva cards in spaced practice' : '',
      priv && dbIn.length ? pl(dbIn.length, 'question') + ' raised from clinical work in the debrief, ' + dbAns + ' answered in writing' : '',
      priv && fbIn.length ? pl(fbIn.length, 'piece') + ' of feedback recorded, ' + fbIn.filter((x) => x.obj).length + ' turned into a next step and ' + fbDone + ' looked at again and closed' : '',
      teach.length ? 'Teaching: ' + names(teach, (a) => a.t) : ''
    ]]);
    // 4
    const sem = pres.filter((p) => p.k === 'seminar'); const satt = att.filter((a) => !/journal/i.test(a.w));
    S.push(['Departmental and interdepartmental learning', [
      sem.length ? pl(sem.length, 'seminar') + ' presented: ' + names(sem, (p) => p.title || 'untitled') : '',
      satt.length ? pl(satt.length, 'session') + ' logged: ' + ['Presented', 'Chaired', 'Scribe', 'Timekeeper', 'Attended'].map((r) => { const n = satt.filter((a) => a.r === r).length; return n ? n + ' ' + r.toLowerCase() : ''; }).filter(Boolean).join(', ') : ''
    ]]);
    // 5
    const ext = by(/Conference|CME|Outreach/), shown = by(/Poster|Podium|Award/);
    S.push(['External and outreach activities, and CMEs', [
      ext.length ? names(ext, (a) => a.t + ' (' + a.ty.toLowerCase() + ')') : '',
      shown.length ? names(shown, (a) => a.t + ' (' + a.ty.toLowerCase() + ')') : '',
      msDone.some((m) => m.id === 'drpend') ? 'District Residency Programme completed' : ''
    ]]);
    // research
    const papers = by(/Paper|Audit/);
    let thLine = '';
    if (th && th.stage !== undefined && !th.example) { thLine = 'Thesis stage: ' + D.THESIS_STAGES[th.stage]; if (th.rec && +th.rec.target) { const got = (th.rec.log || []).reduce((a, x) => a + (+x.n || 0), 0); thLine += '; recruited ' + got + ' of ' + th.rec.target; } }
    const thMs = msDone.filter((m) => m.a === 'thesis');
    S.push(['Research and scholarly work', [thLine, thMs.length ? 'Thesis steps completed: ' + names(thMs, (m) => m.t) : '', papers.length ? names(papers, (a) => a.t + ' (' + a.ty.toLowerCase() + ')') : '']]);
    // requirements
    const req = rules.map((m) => [m.t, !!(P.done && P.done[m.id]), m.d]);
    return { pr: pr, S: S.map(([h, l]) => [h, l.filter(Boolean)]), req: req, supAll: supAll, tCases: tCases, tForm: tForm };
  }
  function head() {
    const k = P ? D.monthOf(P, t0) : null;
    return [P && P.name ? P.name : 'Resident', P && P.college ? P.college : '', k ? 'Month ' + Math.max(1, Math.min(D.courseMonths(P), k)) + ' of ' + D.courseMonths(P) : ''].filter(Boolean).join(' · ');
  }
  let NOTE = get('recordNote', '');
  function sRender() {
    const b = build();
    const total = b.S.reduce((a, s) => a + s[1].length, 0);
    $('sOut').innerHTML = '<p class="small muted" style="margin:0 0 12px">' + D.esc(head()) + '. Covering ' + D.esc(b.pr.label) + '.</p>' +
      (total ? '' : '<div class="note"><p style="margin:0">Nothing recorded for this period yet. As you use the planner, the logs, the kits and Case Studio, this page fills itself.</p></div>') +
      b.S.map(([h, l]) => '<div class="rsec"><h3>' + D.esc(h) + '</h3>' + (l.length ? '<ul>' + l.map((x) => '<li>' + D.esc(x) + '</li>').join('') + '</ul>' : '<p class="muted small">Nothing recorded this period.</p>') + '</div>').join('') +
      '<div class="rsec"><h3>Professionalism and teamwork</h3><p class="small muted" style="margin-top:0">No tool can count this. Write two lines for your guide: one thing you handled well with a patient, family or team, and one you would do differently. Name nobody.</p><textarea id="sNote" style="min-height:80px" aria-label="Reflection on professionalism and teamwork"></textarea></div>' +
      (b.req.length ? '<div class="rsec"><h3>Requirements for the final exam</h3><ul class="ticks">' + b.req.map(([t, ok, d]) => '<li class="' + (ok ? 'done' : '') + '"><span class="badge ' + (ok ? 'ok' : (d < t0 ? 'bad' : 'sug')) + '">' + (ok ? 'Done' : (d < t0 ? 'Date passed' : 'Due ' + D.esc(D.fmt(d)))) + '</span><span>' + D.esc(t) + '</span></li>').join('') + '</ul><p class="small muted">Tick these off in <a href="planner.html#all">My 36 Months</a>.</p></div>' : '<div class="note"><p style="margin:0">Save your joining date in <a href="planner.html">My 36 Months</a> to see your exam requirements here.</p></div>');
    $('sNote').value = NOTE;
    $('sNote').addEventListener('input', () => { NOTE = $('sNote').value; D.store.set('recordNote', NOTE); });
    D.grow && D.grow($('sNote'));
  }
  function blocks() {
    const b = build(); const out = [{ h: 1, t: 'Record of training' }, { p: head() }, { p: 'Period: ' + b.pr.label + '.' }, { p: 'Self-reported from Department Without Walls. The official record is the e-logbook signed by the guide.' }];
    b.S.forEach(([h, l]) => { out.push({ h: 2, t: h }); if (l.length) l.forEach((x) => out.push({ li: x })); else out.push({ p: 'Nothing recorded this period.' }); });
    out.push({ h: 2, t: 'Professionalism and teamwork' }, { p: NOTE || '' });
    if (b.req.length) { out.push({ h: 2, t: 'Requirements for the final exam' }); b.req.forEach(([t, ok, d]) => out.push({ li: t + ': ' + (ok ? 'done' : (d < t0 ? 'date passed' : 'due ' + D.fmt(d))) })); }
    return out;
  }
  const text = (bl) => bl.map((x) => x.h ? (x.h === 1 ? x.t.toUpperCase() : '\n' + x.t.toUpperCase()) : (x.kv ? x.kv[0] + ': ' + x.kv[1] : (x.li !== undefined ? '- ' + x.li : x.p))).join('\n');
  $('sPeriod').addEventListener('change', sRender);
  if ($('sPriv')) $('sPriv').addEventListener('change', sRender);
  $('sCopy').addEventListener('click', () => D.copy(text(blocks())));
  $('sWord').addEventListener('click', () => D.saveFile('Record of training.docx', D.docx(blocks())));
  $('sPrint').addEventListener('click', () => D.printPage());

  /* ====================== syllabus map ====================== */
  let selT = null;
  function topicState(n, syl) {
    const kits = X.seminars.filter((s) => (s.nmc || []).indexOf(n) >= 0);
    if (!kits.length) return ['none', kits];
    const st = kits.map((s) => (syl[s.id] || {}).st || '');
    if (st.every((x) => x === 'rev')) return ['rev', kits];
    if (st.every(Boolean)) return ['full', kits];
    if (st.some(Boolean)) return ['part', kits];
    return ['none', kits];
  }
  /* 0.33: a kit that a ten-minute insert draws on says so, and says that the insert does not complete it */
  function insNote(id) {
    if (D.CFG && D.CFG.withhold) return '';
    const hosts = Object.keys(X.inserts || {}).filter((h) => X.inserts[h][0] === id).map((h) => X.seminars.find((z) => z.id === h)).filter(Boolean);
    return hosts.length ? '<p class="small muted ykins">A ten-minute insert in ' + hosts.map((h) => '<a href="academics.html#' + h.id + '">' + D.esc(h.t) + '</a>').join(' and ') + ' draws on this kit. It does not complete it.</p>' : '';
  }
  function yRender() {
    const syl = D.syl.all(); const tot = X.seminars.length, cov = X.seminars.filter((s) => syl[s.id]).length, rev = X.seminars.filter((s) => (syl[s.id] || {}).st === 'rev').length;
    const states = X.syllabus.map((_, i) => topicState(i + 1, syl));
    const full = states.filter(([s]) => s === 'full' || s === 'rev').length;
    $('yTiles').innerHTML = '<div class="tile"><div class="n">' + cov + '<small style="font-size:.5em;color:var(--muted)"> of ' + tot + '</small></div><div class="l">kits covered</div></div>' +
      '<div class="tile"><div class="n">' + full + '<small style="font-size:.5em;color:var(--muted)"> of 53</small></div><div class="l">NMC topics complete</div></div>' +
      '<div class="tile"><div class="n">' + rev + '</div><div class="l">kits revised at least once</div></div>' +
      '<div class="tile"><div class="n">' + D.syl.due().length + '</div><div class="l">due to revisit</div></div>';
    $('yGrid').innerHTML = X.syllabus.map((t, i) => '<button type="button" class="yc ' + states[i][0] + '" data-t="' + (i + 1) + '" aria-pressed="' + (selT === i + 1) + '" title="' + D.esc(t) + '" aria-label="Topic ' + (i + 1) + ': ' + D.esc(t) + '">' + (i + 1) + '</button>').join('');
    $('yPapers').innerHTML = ['I', 'II', 'III', 'IV'].map((p) => { const ks = X.seminars.filter((s) => s.p === p), c = ks.filter((s) => syl[s.id]).length; return '<div class="rowb"><span>Paper ' + p + '</span><div class="meter"><i style="width:' + Math.round(c / ks.length * 100) + '%"></i></div><span class="num" style="text-align:right">' + c + ' of ' + ks.length + '</span></div>'; }).join('');
    const due = D.syl.due();
    $('yDue').innerHTML = due.length ? '<h3 style="margin-top:0">Due to revisit</h3><p class="small muted" style="margin-top:0">Answer the kit\'s questions again from memory, then mark it revised. Each kit comes back after two weeks, six weeks and four months.</p><ul class="ticks">' + due.slice(0, 8).map((id) => { const s = X.seminars.find((z) => z.id === id); return s ? '<li><span style="flex:1"><a href="academics.html#' + id + '">' + D.esc(s.t) + '</a></span><button type="button" class="small" data-rev="' + id + '">Revised it</button></li>' : ''; }).join('') + '</ul>' : '<h3 style="margin-top:0">Due to revisit</h3><p class="muted">Nothing is due. Mark kits as read in Seminar in a Box and they come back here for revision.</p>';
    if (selT) {
      const [, kits] = states[selT - 1];
      $('yTopic').innerHTML = '<h3 style="margin-top:0">' + selT + '. ' + D.esc(X.syllabus[selT - 1]) + '</h3>' + (kits.length ? kits.map((s) => '<div class="yk"><a href="academics.html#' + s.id + '">' + D.esc(s.t) + '</a><div class="chips" role="group" aria-label="Status of ' + D.esc(s.t) + '">' + [['', 'Not yet'], ['read', 'Read'], ['disc', 'Discussed'], ['rev', 'Revised']].map(([v, l]) => '<button type="button" data-kid="' + s.id + '" data-st="' + v + '" aria-pressed="' + (((syl[s.id] || {}).st || '') === v) + '">' + l + '</button>').join('') + '</div></div>' + insNote(s.id)).join('') : '<p class="muted">No seminar kit is tagged to this topic.</p>');
    } else $('yTopic').innerHTML = '<h3 style="margin-top:0">Pick a topic</h3><p class="muted">Tap a number to see its kits and set where you are with each.</p>';
  }
  $('yGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; selT = +b.dataset.t; yRender(); $('yTopic').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
  $('yTopic').addEventListener('click', (e) => { const b = e.target.closest('[data-kid]'); if (!b) return; D.syl.set(b.dataset.kid, b.dataset.st); yRender(); sRender(); });
  $('yDue').addEventListener('click', (e) => { const b = e.target.closest('[data-rev]'); if (!b) return; D.syl.review(b.dataset.rev); yRender(); D.toast('Marked as revised'); });


  /* ====================== portfolio ====================== */
  const PF = get('portfolio', {});
  [['pfInt', 'int'], ['pfPlan', 'plan'], ['pfNext', 'next'], ['pfTeach', 'teach']].forEach(([id, k]) => { $(id).value = PF[k] || ''; $(id).addEventListener('change', () => { PF[k] = $(id).value.trim(); D.store.set('portfolio', PF); pfList(); }); });
  function pfData() {
    const seen = get('seen', []), byT = {}; seen.forEach((x) => { byT[x.t] = (byT[x.t] || 0) + 1; });
    const qa = get('debrief', []).filter((x) => x.q && x.st === 'done' && x.ans);
    const tc = get('therapyCases', []).filter((w) => (w.form || '').trim()), th = get('thesis', null), pres = get('presentations', []).filter((p) => D.parseD(p.d) && D.parseD(p.d) <= t0).sort((a, b) => (a.d < b.d ? -1 : 1));
    return { seen: seen, byT: byT, qa: qa, tc: tc, th: th && !th.example ? th : null, pres: pres, act: ACT.slice().sort((a, b) => (a.d < b.d ? -1 : 1)) };
  }
  function pfBlocks() {
    ['pfInt', 'pfPlan', 'pfNext', 'pfTeach'].forEach((id, i) => { PF[['int', 'plan', 'next', 'teach'][i]] = $(id).value.trim(); }); D.store.set('portfolio', PF);
    const d = pfData(), prev = $('sPeriod').value; $('sPeriod').value = 'all'; const rec = blocks(); $('sPeriod').value = prev;
    const out = [{ h: 1, t: 'Residency portfolio' }, { p: head() }];
    if (P) { out.push({ kv: ['Course', (D.COURSES && D.COURSES[P.course] ? D.COURSES[P.course].n : 'MD Psychiatry')] }); if (P.university) out.push({ kv: ['University', P.university] }); if (P.join) out.push({ kv: ['Joined', D.fmt(D.parseD(P.join))] }); }
    out.push({ p: 'Compiled on ' + D.fmt(t0) + ' with the Department Without Walls toolkit. Self-reported unless signed below. It contains no patient details.' });
    [['My clinical and academic interests', PF.int], ['Where I want to be in five years', PF.plan], ['What I still need to learn', PF.next], ['Teaching and contributions', PF.teach]].forEach(([h, v]) => { if (v) { out.push({ h: 2, t: h }); v.split('\n').filter(Boolean).forEach((l) => out.push({ p: l })); } });
    out.push({ h: 1, t: 'Record of training' });
    rec.slice(2).forEach((b) => out.push(b));
    if (d.th) { out.push({ h: 2, t: 'Thesis' }); if (d.th.proto && d.th.proto.title) out.push({ kv: ['Title', d.th.proto.title] }); out.push({ kv: ['Stage reached', D.THESIS_STAGES[d.th.stage] || ''] }); }
    if (d.pres.length) { out.push({ h: 2, t: 'Presentations' }); d.pres.forEach((p) => out.push({ li: D.fmt(D.parseD(p.d)) + ': ' + ({ seminar: 'Seminar', journal: 'Journal club', case: 'Case conference', grand: 'Grand rounds' }[p.k] || 'Presentation') + ', ' + (p.title || 'untitled') })); }
    if (d.act.length) { out.push({ h: 2, t: 'Conferences, papers and other activities' }); d.act.forEach((a) => out.push({ li: D.fmt(D.parseD(a.d)) + ': ' + a.ty + ', ' + a.t })); }
    if (d.tc.length) { out.push({ h: 2, t: 'Psychotherapy cases with a written formulation' }); d.tc.forEach((w) => out.push({ li: (w.label || 'Case') + (w.model ? ' (' + w.model + ')' : '') + (w.sup ? ', supervised by ' + w.sup : '') })); }
    const topics = Object.keys(d.byT).sort((a, b) => d.byT[b] - d.byT[a]);
    if (topics.length) { out.push({ h: 2, t: 'Clinical topics met and followed up' }); out.push({ p: d.seen.length + ' entries on ' + topics.length + ' topics: ' + topics.map((t) => t + (d.byT[t] > 1 ? ' (' + d.byT[t] + ')' : '')).join('; ') + '.' }); }
    if (d.qa.length) { out.push({ h: 2, t: 'Questions I answered for myself' }); d.qa.slice(-40).forEach((x) => { out.push({ p: x.q }); out.push({ li: x.ans }); }); }
    out.push({ h: 2, t: 'Verification' }, { p: 'Guide: ____________________    Signature and date: ____________________' }, { p: 'Head of department: ____________________    Signature and date: ____________________' });
    return out;
  }
  function pfList() {
    const d = pfData();
    $('pfList').innerHTML = [['Your own four paragraphs', [PF.int, PF.plan, PF.next, PF.teach].filter(Boolean).length + ' of 4 written'], ['Record of training', 'the whole residency so far, in the six appraisal areas'], ['Thesis', d.th ? D.THESIS_STAGES[d.th.stage] : 'not set'], ['Presentations', d.pres.length], ['Conferences, papers and activities', d.act.length], ['Therapy cases with a formulation', d.tc.length], ['Clinical topics logged', Object.keys(d.byT).length], ['Questions answered in writing', d.qa.length], ['Signature lines', 'guide and HOD']].map(([k, v]) => '<li><b>' + D.esc(k) + ':</b> ' + D.esc(String(v)) + '</li>').join('');
  }
  $('pfWord').addEventListener('click', () => { D.saveFile('Residency portfolio.docx', D.docx(pfBlocks())); pfList(); });
  $('pfCopy').addEventListener('click', () => { D.copy(text(pfBlocks())); pfList(); });

  D.tabs($('tabs'), (h) => { if (h === 'portfolio') pfList(); });
  lRender(); sRender(); yRender();
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['record.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
