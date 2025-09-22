let inp = document.querySelector("#text");
let p = document.querySelector("p");

inp.addEventListener("input", function(){
    console.log(inp.value);
    p.innerText = inp.value;
});















// let form = document.querySelector("form");

// form.addEventListener("submit",function(event){
//     event.preventDefault();
// });

// let user = document.querySelector("#user");

// user.addEventListener("change", function(){
//     console.log("change event");
//     console.log("final value = ",this.value);
// });

// user.addEventListener("input", function(){
//     console.log("input event");
//     console.log("final value = ",this.value);
// });
















// let btn = document.querySelector("button");

// btn.addEventListener("click",function(event){
//     console.log(event);
//     console.log("button clicked");
// });

// let inp = document.querySelector("input");

// inp.addEventListener("keydown", function(e){
//     console.log("code = ", e.code);
//     if(e.code == "ArrowUp"){
//         console.log("character moves forward");
//     }
//     else if(e.code == "ArrowDown"){
//         console.log("character moves backward");
//     }
//     else if(e.code == "ArrowLeft"){
//         console.log("character moves left");
//     }
//     else if(e.code == "ArrowRight"){
//         console.log("character moves right");
//     }
// });

// let form = document.querySelector("form");

// form.addEventListener("submit", function(event){
//     // console.log("form submitted");
//     event.preventDefault();

//     let user = this.elements[0];//form.element[0]     document.querySelector("#user");
//     let pass = this.elements[1];//document.querySelector("#pass");
    
//     // console.dir(inp);
//     console.log(user.value);
//     console.log(pass.value);

//     alert(`Hi ${user.value}, your password is set to ${pass.value}`);
// });

// inp.addEventListener("keydown", function(e){
//     console.log("key = ", e.key);    
//     console.log("code = ", e.code);
//     console.log("key was pressed");
// });

// inp.addEventListener("keyup", function(e){
//     console.log("key was long pressed");
// });