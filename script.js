let timer = 0
let interval = null;

let timerDisplay = document.getElementById("timer");
let startButton = document.getElementById("startTimer");
let stopButton = document.getElementById("stopTimer");
let resetButton = document.getElementById("resetTimer");

startButton.addEventListener("click", function(){
    if (interval === null){
        interval = setInterval(function(){
            timer++;
            timerDisplay.innerHTML = timer;
        }, 1000);
    }
});

stopButton.addEventListener("click", function(){
    clearInterval(interval);
    interval = null;
});

resetButton.addEventListener("click", function(){
    clearInterval(interval);
    interval = null;
    timer = 0;
    timerDisplay.innerHTML = timer;
});
