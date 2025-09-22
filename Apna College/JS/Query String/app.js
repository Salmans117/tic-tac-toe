let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    console.log("Button was Clicked");
    let country = document.querySelector("input").value;
    console.log(country);
    let colArr = await getCollege(country);
    //console.log(colArr);
    show(colArr);
})

// let country = "nepal";

function show(colArr){
    let list = document.querySelector("#list");
    list.innerText = "";
    for(col of colArr) {
        console.log(col.name);

        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}

async function getCollege(country) {
      try{
        let res = await axios.get(url+country);
        return (res.data);
      } catch(e){
        console.log("error : ",e);
        return [];
      } 
}



// let url = "http://universities.hipolabs.com/search?name=India&state-province=";
// let btn = document.querySelector("button");

// btn.addEventListener("click", async () => {
//     console.log("Button was Clicked");
//     let state = document.querySelector("input").value;
//     console.log(state);
//     let colArr = await getCollege(state);
//     //console.log(colArr);
//     show(colArr);
// })

// // let country = "nepal";

// function show(colArr){
//     let list = document.querySelector("#list");
//     list.innerText = "";
//     for(col of colArr) {
//         console.log(col.name);

//         let li = document.createElement("li");
//         li.innerText = col.name;
//         list.appendChild(li);
//     }
// }

// async function getCollege(state) {
//       try{
//         let res = await axios.get(url+state);
//         return (res.data);
//       } catch(e){
//         console.log("error : ",e);
//         return [];
//       } 
// }