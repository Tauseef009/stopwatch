let sec=0;
let refElem=document.getElementById("ref");
let interval=null;
let isTimerStarted=false;
let milSec=0;
let min=0;


function start(){
    if(isTimerStarted==true){
        return;
    }
    isTimerStarted=true;
    interval=setInterval(timer,100);

    function timer(){
        milSec+=100;
        if(milSec>=1000){
            sec++;
            milSec=0;

        }
        if(sec>=60){
            min++;
            sec=0;
            milSec=0;

        }
        let secZero=sec<=9?"0":"";
        let minZero=sec<=9?"0":"";

       // let timer=`${minZero}${min} : ${secZero}${sec}:{milSec}`;//
        refElem.innerText=`${minZero}${min} : ${secZero}${sec}:${milSec}`;
    }
}

function stop() {
    clearInterval(interval);
    isTimerStarted=false;
}
function reset() {
    clearInterval(interval);
    sec=0;
    milSec=0;
    refElem.innerText=sec;
    isTimerStarted=false;
}
