const student={
    name:"Salman",
    age:20,
    marks:93.6,
    city:"Pune"
};

const item={
    price: 100.99,
    discount: 50,
    colors:["red","pink"]
};

const post={
    username: "@shradhakhapra",
    content: "This is my #firstPost",
    likes :150,
    reposts: 5,
    tags: ["@apnacollege","@delta"]
}

const obj ={
    1: "a",
    2: "b", 
    true: "c",
    null: "d",
    undefined: "e"
};

// const classInfo=
// {
//     aman:{
//         grade:"A+",
//         city:"Delhi"
//     },
//     shradha:{
//         grade:"A",
//         city:"Pune"
//     },
//     karan:{
//         grade:"O",
//         city:"Mumbai"
//     }
// };

const classInfo=
[
    {   name:"aman",
        grade:"A+",
        city:"Delhi"
    },
    {   name:"shradha",
        grade:"A",
        city:"Pune"
    },
    {   name:"karan",
        grade:"O",
        city:"Mumbai"
    }
];

// const max=prompt("Enter Max Number:");

// const random=Math.floor(Math.random()*max)+1;
// console.log(random);

// let guess=prompt("Guess the number");

// while(true)
// {
//     if(guess=="quit")
//     {
//         console.log("U lose!!!Better luck nnext time");
//         break;
//     }

//     else if(guess==random)
//     {
//         console.log("Congrats!!!U Win!!! Random Nummber was ",random);
//         break;
//     } 
//     else if(guess>random)
//     {
//         guess=prompt("Hint: Ur guess was too large! Please try again");
//     }
//         else if(guess<random)
//     {
//         guess=prompt("Hint: Ur guess was too small! Please try again");
//     }

// }

let random=Math.floor(Math.random()*6)+1;
console.log(random);

const car={
    name:"Audi",
    model:"S-class",
    color:"White"
};

console.log(car.color);

const person={
    name:"John",
    age:30,
    city:"washington"
};
