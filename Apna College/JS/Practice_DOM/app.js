let input = document.createElement("input");
let button = document.createElement("button");

let body = document.querySelector("body");

button.append("Click Me");

body.appendChild(input);
body.appendChild(button);


input.placeholder="username";
button.id="btn";



let btn = document.querySelector("#btn");
btn.classList.add("btnStyle");

let h1 = document.createElement("h1");
h1.innerHTML="<u>DOM Practice</u>";
h1.style.color="purple";

body.appendChild(h1);

let p = document.createElement('p');
p.innerHTML="Apna College <b>Delta</b> Practice";
body.appendChild(p);


