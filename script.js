document.addEventListener('DOMContentLoaded', () => {
    const countdownDisplay = document.getElementById('countdown');
    const startBtn = document.getElementById('startBtn');
    const resetBtn = document.getElementById('resetBtn');

    let totalSeconds = 600; // 10 minutes * 60 seconds
    let intervalId;

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    function updateCountdown() {
        if (totalSeconds <= 0) {
            clearInterval(intervalId);
            countdownDisplay.textContent = "00:00";
            //alert("Time's up!");
            return;
        }
        totalSeconds--;
        countdownDisplay.textContent = formatTime(totalSeconds);
    }

    startBtn.addEventListener('click', () => {
        if (!intervalId) { // Prevent multiple intervals
            intervalId = setInterval(updateCountdown, 1000);
        }
		
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(intervalId);
        intervalId = null; // Reset interval ID
        totalSeconds = 600; // Reset to 10 minutes
        countdownDisplay.textContent = formatTime(totalSeconds);
    });

    // Initial display
    countdownDisplay.textContent = formatTime(totalSeconds);
});