/* ==========================================
   DOM ELEMENTS
========================================== */

const letterScreen = document.getElementById("letterScreen");
const welcome = document.getElementById("welcome");

const openLetter = document.getElementById("openLetter");
const openGift = document.getElementById("openGift");

const startJourney = document.getElementById("startJourney");

const typing = document.getElementById("typing");

const navbar = document.getElementById("navbar");

const photoGallery = document.getElementById("photoGallery");
const videoGallery = document.getElementById("videoGallery");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

/* ==========================================
   LETTER SCREEN
========================================== */

openLetter.addEventListener("click",()=>{

    letterScreen.style.display="none";

    welcome.style.display="flex";

});

/* ==========================================
   WELCOME SCREEN
========================================== */

openGift.addEventListener("click",()=>{

    welcome.style.display="none";

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

    startTyping();

});

/* ==========================================
   START JOURNEY
========================================== */

startJourney.addEventListener("click",()=>{

    document.getElementById("story").scrollIntoView({

        behavior:"smooth"

    });

});

/* ==========================================
   HERO TYPING EFFECT
========================================== */

const typingText=

`Every heartbeat reminds me of you.

Every smile becomes more beautiful because of you.

Every day with you is my favourite memory.

Happy Birthday My Love ❤️`;

let charIndex=0;

function startTyping(){

    typing.innerHTML="";

    charIndex=0;

    typeWriter();

}

function typeWriter(){

    if(charIndex<typingText.length){

        typing.innerHTML+=typingText.charAt(charIndex);

        charIndex++;

        setTimeout(typeWriter,40);

    }

}

/* ==========================================
   FLOATING HEARTS
========================================== */

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=(18+Math.random()*25)+"px";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,350);

/* ==========================================
   NAVBAR SCROLL
========================================== */

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});
/* ==========================================
   PHOTO MESSAGES
========================================== */

const photoMessages=[

"This was our first selfie together. It always reminds me of the beautiful journey we started. ❤️",

"This little version of you is the cutest thing ever. Whenever I see this picture, I imagine your tiny, innocent smile, and it melts my heart. ❤️",

"This was the day I proposed to you in front of everyone. It was one of the happiest moments of my life, and I feel so lucky to have you. ❤️",

"Whenever I see you, my face automatically lights up with a smile. I can never stop admiring you. ❤️",

"I feel truly blessed that we visited the temple together. Every moment with you becomes a beautiful memory, and I can't wait to create many more. ❤️",

"Whenever I'm by your side and under God's blessings, I always feel protected, safe, and confident. Thank you for being my biggest strength. ❤️",

"Whenever we take pictures together, I automatically become a little kid again because I feel so safe and comfortable with you. ❤️",

"Your favorite nose ring. ❤️ I promise I'll get ready for you just like your dream wife, and one day I'll proudly stand beside you, holding your hand in front of our family. 🥹",

"My childish and naughty moments always make you laugh. I'm so happy that I found someone who cherishes my childish side instead of asking me to grow up. ❤️",

"Whenever I'm with you, I can't stop smiling. Every moment becomes fun because you're with me. ❤️",

"I love you, Nanna. ❤️ In this cruel world, I feel truly blessed that God gave me a man like Rama—kind, caring, and always standing by my side.",

"This picture reminds me that even when I irritate you, you're the one who has to pamper me. 😄 Even if you irritate me, you still have to pamper me afterwards. ❤️",

"I love you, Nanna. ❤️ Every day I pray to God to unite us soon and bless us with a beautiful life together. 🙏",

"No matter how I look, I'm still more beautiful than you. 😄❤️",

"Why are you feeling shy to hold my dupatta? 😄 One day you'll proudly hold my hand forever. ❤️",

"Our little mini-you looks exactly like you. ❤️ I can't stop smiling whenever I see this picture.",

"My favorite place in the whole world is resting my head on you, because that's where I feel the safest. ❤️",

"This is my favorite picture. ❤️ Every time I see it, I feel like I'm already married to you in my heart.",

"I was feeling sad because you weren't taking my flowers. But every little fight only makes our bond stronger. ❤️",

"This was my birthday, and it was the first birthday I celebrated with you. ❤️ It was filled with so much laughter, happiness, and unforgettable memories.",

"This was our graduation day. 🎓❤️ We were happy to celebrate, but deep inside we were sad because we'd no longer see each other every day. Even with the distance, you'll always be close to my heart.",

"This kiss is especially for you. 😘 Whenever you're feeling sad, just look at this picture and remember how much I love you. ❤️",

"This was at Gandipet Park. 🌸 The flower looked even more beautiful because we were holding it together. Every moment becomes more special when I'm with you. ❤️",

"I always admire you, Nanna. ❤️ Your kindness, your smile, your heart, and the way you care for me make me fall in love with you more every day.",

"No matter how you look, you'll always be my hero. ❤️ Thank you for loving me, supporting me, and being the wonderful person you are. Happy Birthday, Nanna! ❤️"

];

/* ==========================================
   CREATE PHOTO CARDS
========================================== */

for(let i=1;i<=25;i++){

    const card=document.createElement("div");

    card.className="photo-card";

    card.innerHTML=`

        <div class="photo-inner">

            <div class="photo-front">

                <img
                    src="Images/photo${i}.jpg"
                    class="galleryPhoto"
                    alt="Photo ${i}"
                >

            </div>

            <div class="photo-back">

                <p>${photoMessages[i-1]}</p>

            </div>

        </div>

    `;

    photoGallery.appendChild(card);

}

/* ==========================================
   PHOTO EVENTS
========================================== */

document.querySelectorAll(".photo-card").forEach(card=>{

    card.addEventListener("click",()=>{

        card.classList.toggle("flip");

    });

});

document.querySelectorAll(".galleryPhoto").forEach(photo=>{

    photo.addEventListener("dblclick",(e)=>{

        e.stopPropagation();

        lightbox.style.display="flex";

        lightboxImg.src=photo.src;

    });

});

/* ==========================================
   CLOSE LIGHTBOX
========================================== */

closeLightbox.addEventListener("click",()=>{

    lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

/* ==========================================
   VIDEO MESSAGES
========================================== */

const videoMessages=[

"Every evening that was the place where we poured out our hearts. ❤️",

"This was the place where we enjoyed the peace of having each other. 🌸",

"This was our college where every corner reminds me of those beautiful days. ❤️",

"This was our starting journey of our love. ❤️",

"This kiss will definitely make you feel special and warm. ❤️",

"Those funny faces will always feel special and make me smile. ❤️",

"Our favourite place where we always found peace and strength in each other. ❤️",

"Our eyes always said what words couldn't. They showed our love and longing for each other. ❤️",

"During this we were fighting for chocolates and enjoying every little moment of our love journey. ❤️"

];

/* ==========================================
   CREATE VIDEO CARDS
========================================== */

for(let i=1;i<=9;i++){

    const card=document.createElement("div");

    card.className="video-card";

    card.innerHTML=`

        <div class="video-inner">

            <!-- FRONT -->

            <div class="video-front">

                <video
                   class="memoryVideo"
                   controls
                   preload="auto"
                 playsinline
                >

                    <source
                        src="videos/video${i}.mp4"
                        type="video/mp4"
                    >

                </video>

            </div>

            <!-- BACK -->

            <div class="video-back">

                <p>${videoMessages[i-1]}</p>

            </div>

        </div>

    `;

    videoGallery.appendChild(card);

}

/* ==========================================
   VIDEO EVENTS
========================================== */

document.querySelectorAll(".video-card").forEach(card=>{

    const video=card.querySelector(".memoryVideo");

    // Single Click → Flip
    card.addEventListener("click",(e)=>{

        if(e.target.tagName==="VIDEO"){

            card.classList.toggle("flip");

            return;

        }

        card.classList.toggle("flip");

    });

    // Double Click → Play
    video.addEventListener("dblclick",(e)=>{

        e.stopPropagation();

        card.classList.remove("flip");

        video.controls=true;

        video.muted=false;

        video.play();

    });

});

/* ==========================================
   PAUSE OTHER VIDEOS
========================================== */

const allVideos=document.querySelectorAll(".memoryVideo");

allVideos.forEach(current=>{

    current.addEventListener("play",()=>{

        allVideos.forEach(video=>{

            if(video!==current){

                video.pause();

            }

        });

    });

});

/* ==========================================
   RESET VIDEO
========================================== */

allVideos.forEach(video=>{

    video.addEventListener("ended",()=>{

        video.pause();

        video.currentTime=0;

        video.controls=false;

        video.muted=true;

    });

});
/* ==========================================
   LOVE LETTERS
========================================== */

document.querySelectorAll(".flip-card").forEach(card=>{

    card.addEventListener("click",()=>{

        card.classList.toggle("flip");

    });

});


/* ==========================================
   CONTINUE OUR LOVE STORY
========================================== */

const turnPage=document.getElementById("turnPage");

if(turnPage){

    turnPage.addEventListener("click",()=>{

        document.getElementById("proposalSection").scrollIntoView({

            behavior:"smooth"

        });

    });

}


/* ==========================================
   PROPOSAL ELEMENTS
========================================== */

const yesToday=document.getElementById("yesToday");

const yesForever=document.getElementById("yesForever");

const celebration=document.getElementById("celebration");

const finalMessage=document.getElementById("finalMessage");

const progress=document.getElementById("progress");

const letterPopup=document.getElementById("letterPopup");


/* ==========================================
   CELEBRATION MESSAGES
========================================== */

const celebrationMessages=[

"❤️ Thank you for coming into my life.",

"🥰 Thank you for loving me.",

"🌸 Thank you for making every day beautiful.",

"💕 Every memory with you is priceless.",

"💖 I promise to stand beside you forever.",

"💍 Our forever starts today.",

"🎂 Happy Birthday My Love ❤️"

];


/* ==========================================
   START CELEBRATION
========================================== */

function startCelebration(){

    celebration.style.display="flex";

    finalMessage.innerHTML="";

    progress.style.width="0%";

    let index=0;

    const messageTimer=setInterval(()=>{

        if(index<celebrationMessages.length){

            finalMessage.innerHTML+=`

                <p class="fadeUp">

                    ${celebrationMessages[index]}

                </p>

            `;

            index++;

        }

        else{

            clearInterval(messageTimer);

        }

    },1500);


    let width=0;

    const loading=setInterval(()=>{

        width++;

        progress.style.width=width+"%";

        if(width>=100){

            clearInterval(loading);

            setTimeout(()=>{

                celebration.style.display="none";

                letterPopup.style.display="flex";

            },1000);

        }

    },45);

}


/* ==========================================
   HEART BURST
========================================== */

function heartBurst(){

    for(let i=0;i<40;i++){

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        heart.style.left=(45+Math.random()*10)+"%";

        heart.style.top=(45+Math.random()*10)+"%";

        heart.style.fontSize=(18+Math.random()*25)+"px";

        heart.style.zIndex="99999";

        heart.style.pointerEvents="none";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },2500);

    }

}


/* ==========================================
   PROPOSAL BUTTONS
========================================== */

if(yesToday){

    yesToday.addEventListener("click",()=>{

        heartBurst();

        startCelebration();

    });

}

if(yesForever){

    yesForever.addEventListener("click",()=>{

        heartBurst();

        startCelebration();

    });

}
/* ==========================================
   FINAL LETTER BUTTONS
========================================== */

const closeLetter=document.getElementById("closeLetter");

const backHome=document.getElementById("backHome");

const watchAgain=document.getElementById("watchAgain");


/* ==========================================
   CLOSE LETTER
========================================== */

if(closeLetter){

    closeLetter.addEventListener("click",()=>{

        letterPopup.style.display="none";

    });

}


/* ==========================================
   BACK TO HOME
========================================== */

if(backHome){

    backHome.addEventListener("click",()=>{

        // Close popup
        letterPopup.style.display="none";

        // Hide celebration
        celebration.style.display="none";

        // Reset progress
        progress.style.width="0%";

        finalMessage.innerHTML="";

        // Scroll to Home
        document.getElementById("home").scrollIntoView({

            behavior:"smooth"

        });

    });

}


/* ==========================================
   REPLAY OUR STORY
========================================== */

if(watchAgain){

    watchAgain.addEventListener("click",()=>{

        location.reload();

    });

}


/* ==========================================
   CLOSE IMAGE LIGHTBOX
========================================== */

closeLightbox.addEventListener("click",()=>{

    lightbox.style.display="none";

});


lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});


/* ==========================================
   ESC KEY
========================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        lightbox.style.display="none";

        letterPopup.style.display="none";

    }

});


/* ==========================================
   PRELOAD IMAGES
========================================== */

for(let i=1;i<=25;i++){

    const img=new Image();

    img.src=`Images/photo${i}.jpg`;

}


/* ==========================================
   PRELOAD VIDEOS
========================================== */

for(let i=1;i<=9;i++){

    const video=document.createElement("video");

    video.src=`Videos/video${i}.mp4`;

}


/* ==========================================
   DISABLE IMAGE DRAG
========================================== */

document.addEventListener("dragstart",(e)=>{

    if(e.target.tagName==="IMG"){

        e.preventDefault();

    }

});
/* ==========================================
   WEBSITE INITIALIZATION
========================================== */

window.addEventListener("load",()=>{

    // Start from top
    window.scrollTo({

        top:0,

        behavior:"instant"

    });

    // Hide popup
    if(letterPopup){

        letterPopup.style.display="none";

    }

    // Hide celebration
    if(celebration){

        celebration.style.display="none";

    }

    console.log("❤️ Happy Birthday Nanna ❤️");

});


/* ==========================================
   VIDEO FULLSCREEN
========================================== */

document.querySelectorAll(".memoryVideo").forEach(video=>{

    video.addEventListener("dblclick",(e)=>{

        e.stopPropagation();

        video.controls=true;

        video.muted=false;

        video.play();

        if(video.requestFullscreen){

            video.requestFullscreen();

        }

    });

});


/* ==========================================
   VIDEO ENDED
========================================== */

document.querySelectorAll(".memoryVideo").forEach(video=>{

    video.addEventListener("ended",()=>{

        video.pause();

        video.currentTime=0;

        video.controls=false;

        video.muted=true;

        if(document.fullscreenElement){

            document.exitFullscreen();

        }

    });

});


/* ==========================================
   PREVENT DOUBLE TAP ZOOM
========================================== */

let lastTouchEnd=0;

document.addEventListener("touchend",(event)=>{

    const now=(new Date()).getTime();

    if(now-lastTouchEnd<=300){

        event.preventDefault();

    }

    lastTouchEnd=now;

},{passive:false});


/* ==========================================
   SMOOTH SCROLL FOR NAVBAR
========================================== */

document.querySelectorAll('nav a').forEach(link=>{

    link.addEventListener("click",(e)=>{

        e.preventDefault();

        const target=document.querySelector(

            link.getAttribute("href")

        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log("🎂 Birthday Website Loaded Successfully ❤️");