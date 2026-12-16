
document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('[data-filter]');
  var rows = document.querySelectorAll('#portfolio-body tr');
  var search = document.getElementById('portfolio-search');
  function apply() {
    var active = document.querySelector('[data-filter].is-on');
    var f = active ? active.getAttribute('data-filter') : 'all';
    var q = search ? search.value.trim().toLowerCase() : '';
    rows.forEach(function (r) {
      var okF = f === 'all' || r.getAttribute('data-status') === f;
      var okQ = !q || r.innerText.toLowerCase().indexOf(q) !== -1;
      r.hidden = !(okF && okQ);
    });
    var shown = document.querySelectorAll('#portfolio-body tr:not([hidden])').length;
    var count = document.getElementById('portfolio-count');
    if (count) count.textContent = shown + ' of ' + rows.length + ' domains';
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { buttons.forEach(function(x){x.classList.remove('is-on');}); b.classList.add('is-on'); apply(); }); });
  if (search) search.addEventListener('input', apply);
});
