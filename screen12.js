
const resendButton = document.getElementById("resend-button");
const countdown = document.getElementById("countdown");

let timeLeft = 10;
let timer;

function startCountdown() {
    timeLeft = 10;
    resendButton.disabled = true;
    resendButton.innerHTML = `Resend link in <span id="countdown">${timeLeft}</span>`;

    const countdownDisplay = document.getElementById("countdown");

    timer = setInterval(function () {
        timeLeft--;
        countdownDisplay.textContent = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            resendButton.disabled = false;
            resendButton.textContent = "Resend link";
        }
    }, 1000);
}

startCountdown();

resendButton.addEventListener("click", function () {
    startCountdown();
});
