const mascot = document.createElement("button");

mascot.id = "mascot";

mascot.type = "button";

const cirno = document.createElement("img");

cirno.src = "../assets/images/mascot/cirno.png";

cirno.alt = "9";

cirno.draggable = false;

mascot.appendChild(cirno);

mascot.title = "⑨";

document.body.appendChild(mascot);

let bounce;

mascot.onclick = function(){

    console.log("点击了琪露诺");

    playSound();

    // 取消上一次尚未结束的动画
    if(bounce){
        bounce.cancel();
    }

    // 执行新的动画
    bounce = cirno.animate([

        {transform: "scaleY(1)"},
        {transform: "scaleY(0.6)"},
        {transform: "scaleY(1.25)"},
        {transform: "scaleY(0.9)"},
        {transform: "scaleY(1)"}

    ], {

        duration: 400,
        easing: "ease-out"

    });

};

let audioContext;

const sound = new Audio("../assets/audio/baka-cirno.mp3");

sound.volume = 0.55;

function playSound(){

    sound.currentTime = 0;

    sound.play();

}