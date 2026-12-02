var welcome = document.getElementById("welcome");
var invite = document.getElementById("invite");
var openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", function(){
    welcome.style.display = "none";
    invite.style.display = "block";
});

// غيري التاريخ هنا
var eventDate = new Date("2027-01-01T19:00:00");

function updateCountdown(){
    var diff = eventDate - new Date();
    if (diff < 0) { diff = 0; }
    document.getElementById("days").textContent = Math.floor(diff / 86400000);
    document.getElementById("hours").textContent = Math.floor(diff / 3600000) % 24;
    document.getElementById("minutes").textContent = Math.floor(diff / 60000) % 60;
}
updateCountdown();
setInterval(updateCountdown, 60000);
