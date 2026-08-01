function unlock(){

let code = document.getElementById("password").value;

if(code.toLowerCase() === "ice cream"){

    document.getElementById("lock").style.display="none";
    document.getElementById("app").style.display="block";
    
    let music = document.getElementById("bgMusic");
    music.volume = 0.5;
    music.play();

    showWelcome();

}

else{

    alert("Wrong code ❤️ Try again");

}

}

function loadPage(content){
    document.getElementById("app").innerHTML = content;
}

function showWelcome(){

loadPage(`

<section class="page">

<h1>❤️ Happy Girlfriend's Day ❤️</h1>

<h2>Dear Amna 🌸</h2>

<div class="bears">
<img src="girl-bear.png" class="boyBear">
<img src="boy-bear.png" class="girlBear">
</div>

<p>
A little world made with love, just for you ❤️
</p>

<button onclick="showLetter()">Next ➜</button>

</section>

`);

}

function showLetter(){

loadPage(`

<section class="page">

<h1>💌 A Letter For My love ❤️</h1>

<div id="envelope" class="envelope">
💌
</div>

<p id="letter" class="hidden">

My Dear Amna ❤️

<br><br>

You are one of the most special people in my life.
Your smile makes everything brighter.
I made this little website to show you how much you mean to me.I love you sooooo muchhh mere piyare se gol gappe.

<br><br>

Forever Yours,
<br>
Your Love ❤️

</p>

<button onclick="showGallery()">Next ➜</button>

</section>

`);

document.getElementById("envelope").onclick=function(){

this.classList.add("open");

setTimeout(()=>{

document.getElementById("letter").classList.remove("hidden");

typeText(
"letter",
"My Dear Amna ❤️ You are one of the most special people in my life. Your smile makes everything brighter. I made this little website to show you how much you mean to me.I love you sooooo muchhh mere piyare se gol gappe. Forever Yours ❤️"
);

},500);

};

}

function showGallery(){

loadPage(`

<section class="page">

<h1>🌸 The Beauty of My Gallery ❤️</h1>

<p class="hint">✨ Tap any picture to see it full screen ✨</p>

<div class="gallery">

<img src="photo1.jpg" onclick="openPhoto(this.src)">
<img src="photo2.jpg" onclick="openPhoto(this.src)">
<img src="photo3.jpg" onclick="openPhoto(this.src)">
<img src="photo4.jpg" onclick="openPhoto(this.src)">

</div>

<div id="photoViewer" onclick="closePhoto()">
<img id="bigPhoto">
</div>

<button onclick="showBalloons()">Next ➜</button>

</section>

`);

}
function showBalloons(){

loadPage(`

<section class="page">

<h1>🎈 Little Messages For Amna ❤️</h1>

<p class="hint">🎈 Click the balloons to reveal messages ❤️</p>

<div class="balloons">

<div class="balloon" onclick="showMsg(this,'You are my happiness ❤️')">
🎈
</div>

<div class="balloon" onclick="showMsg(this,'Your smile is special 💕')">
🎈
</div>

<div class="balloon" onclick="showMsg(this,'You make my life beautiful 🌸')">
🎈
</div>

<div class="balloon" onclick="showMsg(this,'Your eyes are beautiful ✨')">
🎈
</div>

</div>

<p id="balloonMsg"></p>

<button onclick="showCards()">Next ➜</button>

</section>

`);

}

function showMsg(balloon, message){

document.getElementById("balloonMsg").innerHTML = message;

}

function showCards(){

loadPage(`

<section class="page">

<h1>💖 Reasons I Love You</h1>

<div class="cards">

<div class="card">🌸 Your Smile</div>
<div class="card">💕 Your Heart</div>
<div class="card">✨ Your Kindness</div>
<div class="card">❤️ Everything About You</div>

</div>

<button onclick="showNight()">Next ➜</button>

</section>

`);

}

function showNight(){

loadPage(`

<section class="page night">

<h1>🌙 My Promise To You ❤️</h1>

<div class="bears">

<img src="girl-bear.png">
<img src="boy-bear.png">

</div>

<p>
No matter where life takes us,
I will always choose you ❤️
</p>

<button onclick="showFinal()">Next ➜</button>

</section>

`);

}
function showBalloons(){

loadPage(`

<section class="page">

<h1>🎈 Little Messages For Amna ❤️</h1>

<p class="hint">🎈 Click the balloons to reveal messages ❤️</p>

<div class="balloons">

<div class="balloon" onclick="showMsg(this,'You are my happiness ❤️')">
🎈
</div>

<div class="balloon" onclick="showMsg(this,'Your smile is special 💕')">
🎈
</div>

<div class="balloon" onclick="showMsg(this,'You make my life beautiful 🌸')">
🎈
</div>

<div class="balloon" onclick="showMsg(this,'Your eyes are beautiful ✨')">
🎈
</div>

</div>

<p id="balloonMsg"></p>

<button onclick="showCards()">Next ➜</button>

</section>

`);

}

function showMsg(balloon, message){

document.getElementById("balloonMsg").innerHTML = message;

}

function showCards(){

loadPage(`

<section class="page">

<h1>💖 Reasons I Love You</h1>

<div class="cards">

<div class="card">🌸 Your Smile</div>
<div class="card">💕 Your Heart</div>
<div class="card">✨ Your Kindness</div>
<div class="card">❤️ Everything About You</div>

</div>

<button onclick="showNight()">Next ➜</button>

</section>

`);

}

function showNight(){

loadPage(`

<section class="page night">

<h1>🌙 My Promise To You ❤️</h1>

<div class="bears">

<img src="girl-bear.png">
<img src="boy-bear.png">

</div>

<p>
No matter where life takes us,
I will always choose you ❤️
</p>

<button onclick="showFinal()">Next ➜</button>

</section>

`);

}

function showFinal(){

loadPage(`

<section class="page final">

<h1>🎆 Happy Girlfriend's Day Amna ❤️</h1>

<div class="bears">

<img src="girl-bear.png">
<img src="boy-bear.png">

</div>

<p>

You are a beautiful part of my life.

<br><br>

Forever Yours,
<br>

<strong>Your Love ❤️</strong>

</p>

<div class="fireworks">
✨ 🎆 ✨ 🎆 ✨
</div>

<button onclick="showGoodbye()">Close ❤️</button>

</section>

`);

}

showWelcome();
function openPhoto(src){
    document.getElementById("photoViewer").style.display="flex";
    document.getElementById("bigPhoto").src=src;
}

function closePhoto(){
    document.getElementById("photoViewer").style.display="none";
}

window.addEventListener("popstate", function(){

    let viewer = document.getElementById("photoViewer");

    if(viewer && viewer.style.display === "flex"){
        viewer.style.display = "none";
    }

});

function openPhoto(src){

    history.pushState({photo:true},"");

    document.getElementById("photoViewer").style.display="flex";
    document.getElementById("bigPhoto").src=src;

}

function createHeart(){

    let heart=document.createElement("div");

    heart.className="heart";
    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"%";
    heart.style.animationDuration=(3+Math.random()*3)+"s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);

}

setInterval(createHeart,500);

function typeText(elementId,text){

    let element=document.getElementById(elementId);

    element.innerHTML="";

    let i=0;

    let timer=setInterval(()=>{

        element.innerHTML += text[i];

        i++;

        if(i>=text.length){
            clearInterval(timer);
        }

    },50);

}

function showGoodbye(){

loadPage(`

<section class="page final">

<h1>🥺 Are You Sure?</h1>

<p>
Are you sure you want to get rid of this so soon? 😢
<br><br>
I made this with very much love ❤️
</p>

<div style="font-size:60px;">
🥺❤️
</div>

<button onclick="goToLock()">Yes 😢</button>

<button onclick="showNoMessage()">No ❤️</button>

</section>

`);

}

function showNoMessage(){

loadPage(`

<section class="page final">

<h1>😁 I Knew It!</h1>

<p>
I knew you would click No 😁
<br><br>
That's why I love you so much,
my princess 👑❤️
</p>

<div style="font-size:80px;">
😁
</div>

<button onclick="goToLock()">Bye 👋</button>

</section>

`);

}

function goToLock(){

document.getElementById("lock").style.display="flex";
document.getElementById("app").style.display="none";

}