const targetTimestamp = Date.parse("2026-12-24T15:56:00+08:00");
const countdownDisplay = document.getElementById("countdown");

function updateCountdown() {
  const remainingMilliseconds = targetTimestamp - Date.now();
  if (remainingMilliseconds <= 0) {
    window.location.replace("celebration.html");
    return;
  }

  const remainingSeconds = Math.ceil(remainingMilliseconds / 1000);
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  countdownDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  countdownDisplay.setAttribute("aria-label", `${minutes} minutes and ${seconds} seconds remaining`);
}

updateCountdown();
window.setInterval(updateCountdown, 1000);