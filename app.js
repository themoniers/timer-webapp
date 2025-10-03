document.addEventListener("DOMContentLoaded", () => {
  let timer;
  let seconds = 0;
  let isRunning = false;

  const display = document.getElementById("display");
  const startBtn = document.getElementById("start");
  const pauseBtn = document.getElementById("pause");
  const resetBtn = document.getElementById("reset");

  // Initially hide pause and reset
  pauseBtn.style.display = "none";
  resetBtn.style.display = "none";

  function updateDisplay() {
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;
    
    display.textContent =
      String(hrs).padStart(2, "0") + ":" +
      String(mins).padStart(2, "0") + ":" +
      String(secs).padStart(2, "0");
  }

  function showButton(button) {
    button.style.display = "inline-block";
  }

  function hideButton(button) {
    button.style.display = "none";
  }

  // Start / Resume button clicked
  startBtn.addEventListener("click", () => {
    if (!isRunning) {
      isRunning = true;
      timer = setInterval(() => {
        seconds++;
        updateDisplay();
      }, 1000);

      hideButton(startBtn);
      showButton(pauseBtn);
      showButton(resetBtn);
    }
  });

  // Pause button clicked
  pauseBtn.addEventListener("click", () => {
    clearInterval(timer);
    isRunning = false;

    startBtn.textContent = "Resume"; // Change text
    showButton(startBtn);
    hideButton(pauseBtn);
    showButton(resetBtn);
  });

  // Reset button clicked
  resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    isRunning = false;
    seconds = 0;
    updateDisplay();

    startBtn.textContent = "Start"; // Reset text
    showButton(startBtn);
    hideButton(pauseBtn);
    hideButton(resetBtn);
  });

  updateDisplay();
});
