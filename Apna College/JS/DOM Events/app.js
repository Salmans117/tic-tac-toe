let btns = document.querySelectorAll("button");
// console.dir(btn);

// btn.onclick = function(){
//     alert("button was clicked");
// };

for(btn of btns){
    // btn.onclick = sayHello;  //No () after function name
    // btn.onclick = sayName;  

    // btn.addEventListener("click", sayHello);
    // btn.addEventListener("click", sayName);

    btn.addEventListener("dblclick", function(){
        console.log("U double clicked!");
    });
}

function sayHello(){
    alert("HEllo");
}

function sayName(){
    alert("Apna College");
}

// btn.onclick = sayHello;

