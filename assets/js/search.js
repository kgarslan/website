(async function () {
  var q = (new URLSearchParams(location.search).get('q') || '').trim();
  var status = document.getElementById('status'), list = document.getElementById('results');
  function fold(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').toLowerCase(); }
  if (!q) { status.textContent = 'Type a word in the search box.'; return; }
  document.getElementById('query').value = q;
  var pages = ['index','about.me','research_projects','publications','conference_paper_presentations','teaching','upcoming_events','media_appearances','calls_for_papers'];
  var words = fold(q).split(/\s+/), count = 0, failed = 0;
  status.textContent = 'Searching…';
  for (var name of pages) {
    try {
      var res = await fetch(name + '.html');
      if (!res.ok) throw new Error(res.status);
      var doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      var title = doc.title.split('|')[0].trim();
      doc.querySelectorAll('#main li, #main article, #main p').forEach(function (el) {
        if (el.parentElement.closest('#main li, #main article') || el.closest('#header')) return;
        var text = el.textContent.replace(/\s+/g, ' ').trim();
        if (!words.every(function (w) { return fold(text).includes(w); })) return;
        var li = document.createElement('li'), box = document.createElement('div'), a = document.createElement('a');
        a.href = name + '.html'; a.textContent = title;
        box.append(a, ': ' + (text.length > 220 ? text.slice(0, 220) + '…' : text));
        li.append(box); list.append(li); count++;
      });
    } catch (e) { failed++; }
  }
  status.textContent = count + ' result(s) for "' + q + '"' + (failed ? ' (' + failed + ' page(s) could not be read)' : '');
})();
