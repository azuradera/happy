// ==============================
// LOADING SCREEN
// ==============================

window.addEventListener("load", () => {

setTimeout(() => {

document.getElementById("loading").style.opacity = "0";

setTimeout(() => {

document.getElementById("loading").style.display = "none";

},1000);

},2500);

});

// ==============================
// MUSIC
// ==============================

const music=document.getElementById("music");

const musicBtn=document.getElementById("musicBtn");

let playing=false;

musicBtn.onclick=()=>{

if(playing){

music.pause();

musicBtn.innerHTML="🎵";

}else{

music.play();

musicBtn.innerHTML="🔊";

}

playing=!playing;

};

// autoplay setelah klik pertama

document.body.addEventListener("click",()=>{

if(!playing){

music.play();

playing=true;

musicBtn.innerHTML="🔊";

}

},{once:true});

// ==============================
// GALLERY SLIDER
// ==============================

const slides=document.querySelectorAll(".slide");

let currentSlide=0;

function nextSlide(){

slides[currentSlide].classList.remove("active");

currentSlide++;

if(currentSlide>=slides.length){

currentSlide=0;

}

slides[currentSlide].classList.add("active");

}

setInterval(nextSlide,3500);

// ==============================
// SURPRISE BUTTON
// ==============================

const surprise=document.getElementById("surpriseBtn");

surprise.onclick = () => {
    showPopup();
};

// ==============================
// HEART CLICK EFFECT
// ==============================

document.addEventListener("click",(e)=>{

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=e.clientX+"px";

heart.style.top=e.clientY+"px";

heart.style.fontSize="30px";

heart.style.pointerEvents="none";

heart.style.transition="2s";

heart.style.zIndex="9999";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-150px) scale(2)";

heart.style.opacity="0";

},50);

setTimeout(()=>{

heart.remove();

},2000);

});

// ==============================
// GIFT BOX
// ==============================

// FIX: 'gift' was used below without ever being declared,
// which threw "ReferenceError: gift is not defined" and
// stopped the rest of the script from running.
const gift = document.getElementById("giftBox");

gift.onclick = () => {

    gift.innerHTML = "💖";

    gift.style.transform = "scale(1.4) rotate(20deg)";

    showPopup();

};

// ==============================
// RANDOM BACKGROUND COLOR GLOW
// ==============================

const colors=[
"#ff69b4",
"#ff1493",
"#ff6ec7",
"#ffd700",
"#87cefa",
"#7fffd4"
];

setInterval(()=>{

document.body.style.boxShadow=
"0 0 200px "+colors[Math.floor(Math.random()*colors.length)]+" inset";

},2500);

// =====================================
// TIUP LILIN
// =====================================

const blowBtn = document.getElementById("blowBtn");

blowBtn.addEventListener("click", () => {

    document.querySelectorAll(".candle").forEach(candle => {

        candle.style.background = "#ddd";

        const flame = candle.querySelector("span");

        if(flame){
            flame.remove();
        }

        smoke(candle);

    });

    createFireworkBurst();

    setTimeout(() => {

        showBlowPopup();

    },800);

});

// =====================================
// TAMBAH API KE LILIN
// =====================================

document.querySelectorAll(".candle").forEach(candle=>{

    let flame=document.createElement("span");

    flame.style.position="absolute";
    flame.style.top="-18px";
    flame.style.left="50%";
    flame.style.transform="translateX(-50%)";
    flame.style.width="12px";
    flame.style.height="18px";
    flame.style.borderRadius="50%";
    flame.style.background="gold";
    flame.style.boxShadow="0 0 15px orange";

    candle.appendChild(flame);

});

// =====================================
// ASAP
// =====================================

function smoke(parent){

    for(let i=0;i<6;i++){

        let s=document.createElement("div");

        s.style.position="absolute";
        s.style.width="10px";
        s.style.height="10px";
        s.style.borderRadius="50%";
        s.style.background="rgba(180,180,180,.7)";
        s.style.left=(parent.offsetLeft+5)+"px";
        s.style.top=(parent.offsetTop-5)+"px";
        s.style.transition="2s";
        s.style.pointerEvents="none";

        document.body.appendChild(s);

        setTimeout(()=>{

            s.style.transform=
            `translate(${Math.random()*80-40}px,-120px) scale(3)`;

            s.style.opacity="0";

        },50);

        setTimeout(()=>{

            s.remove();

        },2000);

    }

}

// =====================================
// SPARKLE MOUSE
// =====================================

document.addEventListener("mousemove",(e)=>{

    let star=document.createElement("div");

    star.innerHTML="✨";

    star.style.position="fixed";
    star.style.left=e.clientX+"px";
    star.style.top=e.clientY+"px";
    star.style.fontSize="18px";
    star.style.pointerEvents="none";
    star.style.transition="1.2s";
    star.style.zIndex="999";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.style.transform="translateY(-40px) scale(2)";
        star.style.opacity="0";

    },20);

    setTimeout(()=>{

        star.remove();

    },1200);

});

// =====================================
// BALON RANDOM
// =====================================

function createBalloon(){

    let balloon=document.createElement("div");

    balloon.innerHTML="🎈";

    balloon.style.position="fixed";
    balloon.style.left=Math.random()*window.innerWidth+"px";
    balloon.style.bottom="-100px";
    balloon.style.fontSize=(40+Math.random()*40)+"px";
    balloon.style.transition="12s linear";
    balloon.style.pointerEvents="none";

    document.body.appendChild(balloon);

    setTimeout(()=>{

        balloon.style.transform=
        `translateY(-${window.innerHeight+300}px)`;

    },100);

    setTimeout(()=>{

        balloon.remove();

    },12000);

}

setInterval(createBalloon,1200);

// =====================================
// HUJAN HATI
// =====================================

function rainHeart(){

    let heart=document.createElement("div");

    heart.innerHTML="💖";

    heart.style.position="fixed";
    heart.style.left=Math.random()*window.innerWidth+"px";
    heart.style.top="-50px";
    heart.style.fontSize=(20+Math.random()*30)+"px";
    heart.style.transition="8s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform=
        `translateY(${window.innerHeight+200}px)`;

    },100);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(rainHeart,700);

// =====================================
// FIREWORK CANVAS
// =====================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

let particles = [];

class Particle{

    constructor(x,y,color){

        this.x = x;
        this.y = y;

        this.dx = (Math.random()-0.5)*10;
        this.dy = (Math.random()-0.5)*10;

        this.life = 100;

        this.size = Math.random()*4+2;

        this.color = color;

    }

    update(){

        this.x += this.dx;
        this.y += this.dy;

        this.dy += 0.05;

        this.life--;

    }

    draw(){

        ctx.beginPath();

        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);

        ctx.fillStyle=this.color;

        ctx.fill();

    }

}

function createFireworkBurst(){

    const x=Math.random()*canvas.width;

    const y=Math.random()*canvas.height/2;

    const colors=[
        "#ff0080",
        "#00e5ff",
        "#ffee00",
        "#7CFC00",
        "#ffffff",
        "#ff5e00",
        "#ff00ff"
    ];

    for(let i=0;i<120;i++){

        particles.push(

            new Particle(
                x,
                y,
                colors[Math.floor(Math.random()*colors.length)]
            )

        );

    }

}

function animateFireworks(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{

        p.update();

        p.draw();

        if(p.life<=0){

            particles.splice(index,1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

setInterval(createFireworkBurst,3000);

// =====================================
// CONFETTI
// =====================================

function confettiExplosion(){

    for(let i=0;i<120;i++){

        const c=document.createElement("div");

        c.style.position="fixed";

        c.style.left=Math.random()*window.innerWidth+"px";

        c.style.top="-20px";

        c.style.width="10px";

        c.style.height="18px";

        c.style.background=
        ["#ff0080","#00d4ff","#ffd500","#00ff88","#ffffff"]
        [Math.floor(Math.random()*5)];

        c.style.transition=(3+Math.random()*3)+"s linear";

        c.style.transform=
        `rotate(${Math.random()*360}deg)`;

        document.body.appendChild(c);

        setTimeout(()=>{

            c.style.top=window.innerHeight+100+"px";

            c.style.left=
            Math.random()*window.innerWidth+"px";

            c.style.transform=
            `rotate(${Math.random()*720}deg)`;

        },50);

        setTimeout(()=>{

            c.remove();

        },6500);

    }

}

setInterval(confettiExplosion,5000);

// =====================================
// GIFT ANIMATION
// =====================================

gift.addEventListener("click",()=>{

    for(let i=0;i<40;i++){

        let item=document.createElement("div");

        item.innerHTML=["🎉","🎈","❤️","✨","🌸","🎁"][Math.floor(Math.random()*6)];

        item.style.position="fixed";

        item.style.left=gift.getBoundingClientRect().left+"px";

        item.style.top=gift.getBoundingClientRect().top+"px";

        item.style.fontSize="35px";

        item.style.pointerEvents="none";

        item.style.transition="2.5s";

        document.body.appendChild(item);

        setTimeout(()=>{

            item.style.left=
            gift.getBoundingClientRect().left+
            (Math.random()*400-200)+"px";

            item.style.top=
            gift.getBoundingClientRect().top-
            (Math.random()*350)+"px";

            item.style.opacity="0";

            item.style.transform="scale(2)";

        },50);

        setTimeout(()=>{

            item.remove();

        },2500);

    }

});

// =====================================
// SURPRISE MESSAGE
// =====================================

setTimeout(()=>{

    const msg=document.createElement("div");

    msg.innerHTML=`
    <h2>🎉 Happy Birthday 🎉</h2>
    <p>
    Putri Ulya Maksum ❤️
    <br><br>
    Semoga panjang umur,
    sehat selalu,
    dimudahkan segala urusan,
    dan semua impianmu menjadi kenyataan.
    </p>
    `;

    msg.style.position="fixed";
    msg.style.top="50%";
    msg.style.left="50%";
    msg.style.transform="translate(-50%,-50%)";
    msg.style.padding="40px";
    msg.style.background="rgba(255,255,255,.2)";
    msg.style.backdropFilter="blur(20px)";
    msg.style.borderRadius="25px";
    msg.style.textAlign="center";
    msg.style.color="white";
    msg.style.zIndex="99999";
    msg.style.boxShadow="0 0 40px hotpink";

    document.body.appendChild(msg);

    setTimeout(()=>{

        msg.remove();

    },6000);

},4000);

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const popupButton = document.getElementById("popupButton");

const defaultPopupHTML = popup.querySelector(".popup-card").innerHTML;

function showPopup() {
    popup.style.display = "flex";
    createFireworkBurst();
    confettiExplosion();
}

function showBlowPopup() {

    const card = popup.querySelector(".popup-card");

    card.querySelector("h1").textContent = "🎂 Lilin Padam 🎂";
    card.querySelector("h2").textContent = "Putri Ulya Maksum";
    card.querySelector("h3").textContent = "Make a wish ✨";
    card.querySelector("p").textContent =
        "Selamat ulang tahun Putri Ulya Maksum. Semoga semua harapan yang baru saja kamu ucapkan dalam hati segera Allah kabulkan. Happy Birthday ❤️";

    popup.style.display = "flex";
    confettiExplosion();
}

function hidePopup() {
    popup.style.display = "none";
    popup.querySelector(".popup-card").innerHTML = defaultPopupHTML;
    popup.querySelector("#closePopup").onclick = hidePopup;
    popup.querySelector("#popupButton").onclick = hidePopup;
}

closePopup.onclick = hidePopup;
popupButton.onclick = hidePopup;

// =====================================
// END
// =====================================

console.log("Happy Birthday Putri Ulya Maksum ❤️");