const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// Hero -> website utama
$('#more').addEventListener('click', () => {
  $('#intro').classList.add('leave');
  setTimeout(() => {
    $('#intro').hidden = true;
    $('#site').hidden = false;
    window.scrollTo(0, 0);
  }, 450);
});

// Menu mobile
$('.burger').addEventListener('click', () => $('.links').classList.toggle('open'));
$$('.links a').forEach(a => a.addEventListener('click', () => $('.links').classList.remove('open')));

// Penanda menu aktif saat scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('.links a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('#site section[id]').forEach(s => io.observe(s));

// Filter portfolio
$$('.tabs button').forEach(b => b.addEventListener('click', () => {
  $$('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  $$('.card').forEach(c => { c.hidden = b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f; });
}));

// Tab layanan
$$('.svc-list button').forEach(b => b.addEventListener('click', () => {
  $$('.svc-list button').forEach(x => x.classList.toggle('on', x === b));
  $$('.svc-panel').forEach(p => p.classList.toggle('on', p.dataset.p === b.dataset.p));
}));

// Formulir kontak (pesan disimpan di localStorage sebagai pengganti database)
$('#send').addEventListener('click', () => {
  const nama = $('#f-nama').value.trim(), email = $('#f-email').value.trim(), box = $('#ok');
  box.style.display = 'block';
  if (!nama || !/^\S+@\S+\.\S+$/.test(email)) {
    box.textContent = 'Isi nama dan email yang valid dulu, lalu kirim lagi.';
    return;
  }
  try {
    const key = 'shinnen_pesan', data = JSON.parse(localStorage.getItem(key) || '[]');
    data.push({ nama, email, topik: $('#f-topik').value, pesan: $('#f-pesan').value, waktu: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(data));
  } catch (_) {}
  box.textContent = 'Terima kasih, ' + nama + '. Pesanmu sudah kami terima dan akan dibalas ke ' + email + ' dalam 1 hari kerja.';
});
