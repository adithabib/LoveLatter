/* ===========================================
   MEMORY PAGE
=========================================== */

const popup = document.getElementById("popup");
const letterBtn = document.getElementById("openLetter");
const closeBtn = document.getElementById("closePopup");

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

/* ===========================================
   OPEN LETTER
=========================================== */

letterBtn.addEventListener("click", () => {

    popup.classList.add("show");

    createHeartBurst();

});


/* ===========================================
   CLOSE LETTER
=========================================== */

closeBtn.addEventListener("click", () => {

    popup.classList.remove("show");

});


/* klik area gelap */

popup.addEventListener("click",(e)=>{

    if(e.target.classList.contains("popup-bg")){

        popup.classList.remove("show");

    }

});


/* ===========================================
   ESC KEY
=========================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        popup.classList.remove("show");

    }

});


/* ===========================================
   FLOATING HEARTS
=========================================== */

function createFloatingHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.className="floating-heart";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*22)+"px";

    heart.style.animationDuration=(5+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createFloatingHeart,700);


/* ===========================================
   HEART BURST
=========================================== */

function createHeartBurst(){

    for(let i=0;i<25;i++){

        const heart=document.createElement("div");

        heart.innerHTML="💖";

        heart.className="burst-heart";

        heart.style.left="50%";

        heart.style.top="55%";

        const angle=Math.random()*360;

        const distance=80+Math.random()*150;

        heart.style.setProperty("--x",
            Math.cos(angle*Math.PI/180)*distance+"px");

        heart.style.setProperty("--y",
            Math.sin(angle*Math.PI/180)*distance+"px");

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },1600);

    }

}


/* ===========================================
   PHOTO CLICK EFFECT
=========================================== */

const photos=document.querySelectorAll(".photo");

photos.forEach(photo=>{

    photo.addEventListener("click",()=>{

        photo.classList.add("photo-pop");

        setTimeout(()=>{

            photo.classList.remove("photo-pop");

        },400);

    });

});


/* ===========================================
   TYPING EFFECT
=========================================== */

const message=document.querySelector(".message p");

const original=message.innerHTML;

message.innerHTML="";

let i=0;

function typing(){

    if(i<original.length){

        message.innerHTML+=original.charAt(i);

        i++;

        setTimeout(typing,25);

    }

}

window.onload=()=>{

    typing();

}


/* ===========================================
   MUSIC (Opsional)
=========================================== */

// const music=new Audio("music.mp3");

// music.volume=0.4;

// letterBtn.addEventListener("click",()=>{

//     music.play();

// });


/* ===========================================
   PARALLAX
=========================================== */

document.addEventListener("mousemove",(e)=>{

    const x=(window.innerWidth/2-e.pageX)/45;

    const y=(window.innerHeight/2-e.pageY)/45;

    document.querySelector(".container").style.transform=

    `translate(${x}px,${y}px)`;

});


/* ===========================================
   AUTO GLOW
=========================================== */

setInterval(()=>{

    envelope.style.filter="drop-shadow(0 0 30px hotpink)";

    setTimeout(()=>{

        envelope.style.filter="";

    },800);

},3000);