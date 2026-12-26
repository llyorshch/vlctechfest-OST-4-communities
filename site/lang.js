// Remember the language a visitor picks, so the English pages stop forwarding them.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[data-lang]');
  if (a) { try { localStorage.setItem('lang', a.getAttribute('data-lang')); } catch (err) {} }
});
