const submit = document.getElementById("confirm");

const time = document.getElementById("timer");
const minutes = time.firstElementChild;
const seconds = time.lastElementChild;

const timeBlock = document.getElementById("output");

submit.addEventListener("click", ()=>{
    const userInput = document.querySelector("input");
    if (!userInput.value){
        alert("Please write a number(min: 5 & max: 999");
        return;
    }
    if(userInput.value < 5 || userInput.value > 999){
        alert("Number must be between 5 and 999");
        return;
    }
    timeBlock.style.display = "block";
    minutes.textContent = String(userInput.value).padStart(2, "0");
    userInput.value = "";
})

const start = document.getElementById("start");
const skip = document.getElementById("skip");
let cntDown;

start.addEventListener("click", ()=>{
    if (start.textContent === "Start"){
        start.textContent = "Pause";
    }else{
        clearInterval(cntDown);
        start.textContent = "Start";
        return;
    }

    cntDown = setInterval(()=>{
        if (seconds.textContent <= 0){
            seconds.textContent = 60;
            let minutesValue = Number(minutes.textContent)-1;
            minutes.textContent = String(minutesValue).padStart(2, "0");
        }
        if (minutes.textContent < 0){
            clearInterval(cntDown);
            timeBlock.style.display = "none";
        }
        let secondsValue = Number(seconds.textContent) - 1;
        seconds.textContent = String(secondsValue).padStart(2, "0");
    }, 1000)
})

skip.addEventListener("click", ()=>{
    if (start.textContent === "Pause"){
        start.textContent = "Start"
    }
    clearInterval(cntDown);
    minutes.textContent = "00";
    seconds.textContent = "00";
    setTimeout(()=>{
        timeBlock.style.display = "none";
    }, 2000)
})