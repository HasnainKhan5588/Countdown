let days = document.querySelector('#days');
let hr = document.querySelector('#hours');
let mins = document.querySelector('#mins');
let secs = document.querySelector('#secs');

const updateTime = (element, value) => {
    if (element.textContent !== value) {
       
        setTimeout(() => {
            element.textContent = value;
         
        }, 200);
    }
};

const upercountDown = (deadline) => {
    const currentTime = new Date();

    let timeDifference = deadline - currentTime;
    let calcSecs = Math.floor(timeDifference / 1000) % 60;
    let calcMins = Math.floor(timeDifference / 1000 / 60) % 60;
    let calcHours = Math.floor(timeDifference / 1000 / 60 / 60) % 24;
    let calcDays = Math.floor(timeDifference / 1000 / 60 / 60 / 24);

    const formatTime = (time) => {
        return time < 10 ? `0${time}` : time;
    };

    updateTime(days, formatTime(calcDays));
    updateTime(hr, formatTime(calcHours));
    updateTime(mins, formatTime(calcMins));
    updateTime(secs, formatTime(calcSecs));
};

const countDown = (targetDate) => {
    setInterval(() => {
        upercountDown(targetDate);
    }, 1000);
};

const targetDate = new Date("Aug 09 2026 07:00");
countDown(targetDate);
