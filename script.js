let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let btn = ["blue","green","red","yellow"];
let h2 = document.querySelector("h2");

let start = document.querySelector("span");
start.addEventListener("click", function (){
    console.log("click");
    
    if( started == false){
        started = true;
        levelup();
    }
});
function flash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },280);
}
function levelup(){
        userSeq = [];
        level++;
        h2.innerText = `Level ${level}`;
        let randidx = Math.floor(Math.random()*4);
        let randcolor = btn[randidx];
        let randbtn = document.querySelector(`.${randcolor}`);
        flash(randbtn);
        gameSeq.push(randcolor);
    
    
    
}
function check(idx) {
    if(gameSeq[idx] === userSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelup,1000)
        }
    }
    else{
        h2.innerHTML = `Game Over!  Your Score was <b>${ level}</b> <br> Press Any Key to Start` ;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function (){
            document.querySelector("body").style.backgroundColor = "white";
        },250);
        reset();
    }
}
function btnPress(){
    let btn = this;
    flash(btn);
    user = btn.getAttribute("id");
    userSeq.push(user);
    check(userSeq.length-1);
   
}
let allbtns = document.querySelectorAll(".btn");
for(let box of allbtns){
    box.addEventListener("click",btnPress);
};
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level =  0;
}
