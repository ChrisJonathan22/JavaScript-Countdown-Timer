console.log("Hello world!");

function convertSecondsToMinutesAndSeconds (seconds) {

    const date = new Date ();


    // Calculate the minutes and the remaining seconds
    let hours = Math.floor(seconds / 3600);
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = seconds - (minutes * 60);
    // The set the current minute and seconds
    // Minutes has to be less than 60 otherwise it will return 0
    let currentHours = date.setHours(hours >= 24 ? 23 : hours);
    let currentMinutes = date.setMinutes(minutes >= 60 ? 59 : minutes);
    let currentSeconds = date.setSeconds(remainingSeconds >= 60 ? 59 : remainingSeconds);
    
    // Then maybe look to calculate hours as well

    // let miliseconds = date.setMilliseconds(seconds / 60);

    
    
    // return new Date().toLocaleTimeString(10);
    return `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
}

let timerCount = document.getElementById("timerCount");

let timerDisplay = document.querySelector(".timerDisplay p");

let timerControlStart = document.querySelector(".timerControl .start");
let timerControlReset = document.querySelector(".timerControl .reset");

// console.log(timerControlReset);

// setInterval(() => {
//     console.log(convertSecondsToMinutesAndSeconds(3600));
// }, 1000);

// console.log(convertSecondsToMinutesAndSeconds(3600));

// console.log(new Date ().getHours(100000000));


timerControlStart.addEventListener("click", () => {
    console.log(timerCount.value);

    let counterValue = timerCount.value;

    timerDisplay.innerHTML = counterValue;

    let myCounterInterval = setInterval(() => {
        counterValue--;

        if (counterValue === 0) {
            clearInterval(myCounterInterval);
        }

        timerDisplay.innerHTML = counterValue;
    }, 1000);    
});

timerControlReset.addEventListener("click", () => {
    timerDisplay.innerHTML = "00:00";
});