/* ======================================
   NAMAMI VENTURES
====================================== */

const particles = document.getElementById("particles");

const total = 45;

for(let i=0;i<total;i++){

    const p=document.createElement("span");

    p.classList.add("particle");

    const size=Math.random()*4+2;

    p.style.width=size+"px";
    p.style.height=size+"px";

    p.style.left=Math.random()*100+"%";
    p.style.top=Math.random()*100+"%";

    p.style.animationDuration=(10+Math.random()*20)+"s";

    p.style.animationDelay=(Math.random()*8)+"s";

    particles.appendChild(p);

}

window.addEventListener("scroll",()=>{

    const y=window.scrollY;

    document.querySelector(".hero-content").style.transform=
        "translateY("+y*0.15+"px)";

});