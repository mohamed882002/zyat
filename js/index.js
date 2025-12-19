

let nums=document.querySelectorAll(".number .box");
let section=document.querySelector(".stats");

window.onscroll=function(){
    if(window.scrollY >= section.offsetTop){
      nums.forEach((number) => startCount(number));
        
    }
}

nums.forEach((number) => startCount(number));
function startCount(el){
    let gole=el.dataset.gole;
    let counter=setInterval(()=>{
        el.textContent++;
        if(el.textContent == gole){
            clearInterval(count);
        }
    }, 180);
}
startCount(document.querySelectorAll(".number .box"))












