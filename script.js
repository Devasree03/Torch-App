let isOn = false;
let strobeInterval = null;

// Elements
const torch = document.getElementById("torch");
const beam = document.getElementById("beam");
const status = document.getElementById("status");
const button = document.getElementById("btn");

const brightness = document.getElementById("brightness");
const brightnessValue = document.getElementById("brightnessValue");

const battery = document.getElementById("battery");
const clock = document.getElementById("clock");


function toggleTorch() {

    isOn = !isOn;

    if (isOn) {

        torch.classList.add("on");
        beam.classList.add("active");

        status.innerHTML = "🟢 Flashlight Active";

        button.innerHTML = "Turn OFF";

        document.body.classList.add("active");

        updateBrightness();

    } else {

        torch.classList.remove("on");
        beam.classList.remove("active");

        status.innerHTML = "⚫ Flashlight Inactive";

        button.innerHTML = "Turn ON";

        document.body.classList.remove("active");

        torch.style.filter = "brightness(100%)";

        stopStrobe();

    }

}


brightness.addEventListener("input", function () {

    brightnessValue.innerHTML = brightness.value + "%";

    updateBrightness();

});

function updateBrightness() {
if (!isOn) return;
torch.style.filter = `brightness(${brightness.value}%)`;

}
function updateClock() {

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

}

updateClock();

setInterval(updateClock,1000);


if ("getBattery" in navigator) {

    navigator.getBattery().then(function (bat) {

        function updateBattery() {

            battery.innerHTML =
                Math.round(bat.level * 100) + "%";

        }

        updateBattery();

        bat.addEventListener(
            "levelchange",
            updateBattery
        );

    });

}
else{

    battery.innerHTML="Not Supported";

}

async function sosMode(){

    stopStrobe();

    if(!isOn){

        toggleTorch();

    }

    for(let i=0;i<3;i++){

        flash(200);

        await delay(250);

    }

    for(let i=0;i<3;i++){

        flash(600);

        await delay(650);

    }

    for(let i=0;i<3;i++){

        flash(200);

        await delay(250);

    }

}
function strobeMode(){

    if(strobeInterval){

        stopStrobe();

        return;

    }

    strobeInterval=setInterval(()=>{

        torch.classList.toggle("on");

        beam.classList.toggle("active");

    },200);

}

function stopStrobe(){

    clearInterval(strobeInterval);

    strobeInterval=null;

}

function flash(time){

    torch.classList.add("on");

    beam.classList.add("active");

    setTimeout(()=>{

        torch.classList.remove("on");

        beam.classList.remove("active");

    },time);

}

function delay(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}
