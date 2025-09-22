let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");
let bt = document.querySelector("button");
let inp = document.querySelector("input"); 

div.addEventListener("click",function(){
    console.log("div was Clicked");
});

// ul.addEventListener("click",function(event){
//     event.stopPropagation();
//     console.log("ul was clicked");
// });

// for(li of lis) {
//     li.addEventListener("click",function(event){
//     event.stopPropagation();
//     console.log("li was clicked");
//     });
// }

bt.addEventListener("click",function(){
    let item = document.createElement("li");
    item.innerText = inp.value;
    ul.appendChild(item);

    let delBtn = document.createElement("button");
    delBtn.innerText="delete";
    delBtn.classList.add("delete");
    item.appendChild(delBtn);
 
    console.log(inp.value);
    inp.value="";
});

ul.addEventListener("click",function(event){
    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("deleted");
    }
});


// let delBtns = document.querySelectorAll(".delete");
// for (del of delBtns) {
//     del.addEventListener("click",function(){
//         let par = this.parentElement;
//         console.log(par);
//         par.remove();
//     });
// }