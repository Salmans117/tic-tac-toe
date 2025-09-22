let mouse = document.querySelector("p");
let key = document.querySelector("input");
let key2 = document.querySelector("body");
let ld = document.querySelector("body");
let bt = document.querySelector("#b");
let h2 =document.querySelector("h2");
let input = document.querySelector("#user");



let sc = document.querySelector("div");
//let load = document.querySelector("p");

mouse.addEventListener("mouseout",function(){
    console.log("MouseOut");
});

key.addEventListener("keypress",function(){
    console.log("Key Pressed");
});

sc.addEventListener("scroll",function(){
    console.log("Scroll");
});

key2.addEventListener("keypress",function(){
    console.log("Key2 Pressed");
});

ld.addEventListener("load",function(){
    console.log("Page loaded");
});

bt.addEventListener("click",function(){
    console.log("ButtonClicked");
    this.style.backgroundColor="green";
});

input.addEventListener("input",function(){
    let valid = input.value.replace(/[^a-zA-Z\s]/g,' ');
    console.log(valid);
    h2.innerText=valid;
});


