const title = document.querySelector(".title");
const reloadBtn = document.getElementById("reloadBtn");
const ul = document.querySelector("ul");

function updateConnectionStatus() {
  // إضافة Animation للعنوان
  title.classList.remove("status-animate");
  void title.offsetWidth; // Hack لإعادة تشغيل الانيميشن
  title.classList.add("status-animate");

  if (navigator.onLine) {
    title.innerText = "You're Online";
    title.style.color = "green";

    ul.classList.remove("fade-in");
    ul.classList.add("fade-out");

    setTimeout(() => ul.classList.add("hidden"), 400);
  } else {
    title.innerText = "You Are Offline";
    title.style.color = "#d9534f";

    ul.classList.remove("hidden");
    ul.classList.remove("fade-out");
    ul.classList.add("fade-in");
  }
}

updateConnectionStatus();

reloadBtn.addEventListener("click", () => {
  location.reload();
});

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);
