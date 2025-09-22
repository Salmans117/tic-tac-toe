function hello(){
    console.log("Inside Hello ");
}

console.log("BEfore Demo");
demo();

function demo(){
    console.log("Inside Demo");
    console.log("Calling Hello");
    hello();
}

console.log("After Demo");

function one(){
    return 1;
}

function two(){
    return one() + one();
}

function three(){
    let ans = two() + one();
    console.log(ans);
}

three();

// setTimeout(function(){
//     console.log("apna College");
// },2000);

console.log("hello...");

h1 = document.querySelector("h1");

function changeColor(color, delay){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("color changed");
        }, delay);
    })
}

changeColor("red", 1000)
.then(() => {
    console.log("red color was completed");
    return changeColor("orange", 1000);
})
.then(() => {
    console.log("orange color was completed");
    return changeColor("green", 1000);
})
.then(() => {
    console.log("green color was completed");
    return changeColor("yellow", 1000);
})
.then(() => {
    console.log("yellow color was completed");
    return changeColor("blue", 1000);
})
.then(() => {
    console.log("blue color was completed");
})


// changeColor("red", 1000, () => {
//     changeColor("orange", 1000, () => {
//         changeColor("green", 1000, () => {
//             changeColor("yellow", 1000, () => {
//                 changeColor("blue", 1000);
//             });
//         });
//     });
// });


// function savetoDb(data, success, failure) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4){
//         success();
//     } else{
//         failure();
//     }
// }

// savetoDb(
//     "apna college", 
//     ()=> {
//         console.log("Your data was Saved: 1");
//         savetoDb(
//             "hello world",
//         () => {
//             console.log("success2: data2 saved");
//             savetoDb(
//                 "shradha",
//                 () => {
//                     console.log("success3: data 3 saved");
//                 },
//                 () => {
//                     console.log("failure3: weak connection");
//                 }
//             );
//         },
//         () => {
//             console.log("failure 2 , weak connection");
//         }
//     );

//     }, 
//     ()=> {
//     console.log("1 weak connection. Data not saved");
// });

// function savetoDb(data) {
//     return new Promise((resolve, reject) => {
//         let internetSpeed = Math.floor(Math.random() * 10) + 1;
//         if (internetSpeed > 4){
//             resolve("success: data was saved");
//         }else{
//             reject("failure: weak connection");
//         }
//     });
// }

// savetoDb("apna college")
// .then(() => {                   //retuens req = promise object
//     console.log("Data 1 Saved.");
//     return savetoDb("Hello World")
// })
// .then(() => {
//     console.log("Data 2 saved");
//     return savetoDb("Shradha");
// })
// .then(() => {
//     console.log("Data 3 Saved");
// })
// .catch(() => {
//     console.log("promise was rejected");
// });


console.log("------------------------------");

function savetoDBPromise(data) {
    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() * 10) + 1;
        if (internetSpeed > 4){
            resolve("success: data was saved");
        }else{
            reject("failure: weak connection");
        }
    });
}

savetoDBPromise("apna college")
.then((result) => {                   //retuens req = promise object
    console.log("Data 1 Saved.");
    console.log("result of Promise: ", result);
    return savetoDBPromise("Hello World")
})
.then((result) => {
    console.log("Data 2 saved");
    console.log("result of Promise: ", result);
    return savetoDBPromise("Shradha");
})
.then((result) => {
    console.log("Data 3 Saved");
    console.log("result of Promise: ", result);
})
.catch((error) => {
    console.log("promise was rejected");
    console.log("error of Promise: ", error);
});
