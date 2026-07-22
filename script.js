function openInvitation(){

    const intro = document.getElementById("intro");
    const invitation = document.getElementById("invitation");

    const flap = document.querySelector(".flap");


    // კონვერტის გახსნა

    flap.style.transform = "rotateX(180deg)";


    setTimeout(()=>{

        intro.style.opacity="0";

    },1200);



    setTimeout(()=>{

        intro.style.display="none";

        invitation.style.display="flex";

        startEffects();

    },1800);

}





// Countdown

const weddingDate = new Date(
"October 25, 2026 12:00:00"
).getTime();



function countdown(){


let now = new Date().getTime();


let distance = weddingDate - now;



let days = Math.floor(
distance/(1000*60*60*24)
);


let hours = Math.floor(
(distance%(1000*60*60*24))/
(1000*60*60)
);


let minutes = Math.floor(
(distance%(1000*60*60))/
(1000*60)
);


let seconds = Math.floor(
(distance%(1000*60))/1000
);



document.getElementById("days").innerHTML=days;

document.getElementById("hours").innerHTML=hours;

document.getElementById("minutes").innerHTML=minutes;

document.getElementById("seconds").innerHTML=seconds;


}



setInterval(countdown,1000);

countdown();






// Google Maps

function openMaps(){


window.open(
"https://www.google.com/maps/search/?api=1&query=Ivane+Iumashevi+Street+8+Tbilisi",
"_blank"
);


}







// Calendar

function addCalendar(){


let title =
"Tsira & Aleksandre Wedding";


let start =
"20261025T120000";


let end =
"20261025T160000";



let url =
"https://calendar.google.com/calendar/render?action=TEMPLATE"
+
"&text="+encodeURIComponent(title)
+
"&dates="+start+"/"+end;



window.open(url,"_blank");


}







// YouTube Music

function playMusic(){


window.open(

"https://www.youtube.com/results?search_query=Stephen+Sanchez+Until+I+Found+You",

"_blank"

);


}









// ანიმაციური ეფექტები


function startEffects(){



// გულები

setInterval(()=>{


let heart=document.createElement("div");


heart.className="heart";


heart.innerHTML="💖";


heart.style.left=
Math.random()*100+"%";


heart.style.animationDuration=
(3+Math.random()*4)+"s";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},7000);



},500);






// კონფეტი


for(let i=0;i<80;i++){


let confetti=document.createElement("div");


confetti.innerHTML="✨";


confetti.style.position="fixed";


confetti.style.left=
Math.random()*100+"%";


confetti.style.top=
"-20px";


confetti.style.fontSize=
(10+Math.random()*25)+"px";


confetti.style.animation=
"heart 5s linear infinite";


document.body.appendChild(confetti);



setTimeout(()=>{

confetti.remove();

},6000);



}



}