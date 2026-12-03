// فتح الدعوة
document.getElementById('openBtn').addEventListener('click', function () {
  document.getElementById('welcome').style.display = 'none';
  document.getElementById('invite').classList.add('open');
});

// العداد لتاريخ الفرح
var weddingDate = new Date('2027-01-01T19:00:00');

function updateCountdown() {
  var diff = weddingDate - new Date();
  if (diff < 0) diff = 0;
  var days = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  var minutes = Math.floor(diff / (1000 * 60)) % 60;
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
}
updateCountdown();
setInterval(updateCountdown, 60000);
