for(let i=0;i<5;i++)
{
    console.log(i);
}
for(let i=5;i>0;i--)
{
    console.log(i);
}
for(let i=1;i<=15;i++)
{
    if(i%2==1)
    console.log(i);
}
for(let i=1;i<=10;i++)
{
    console.log(i*5);
}

// let n=prompt("Enter Number:");
// n=parseInt(n);

// for(let i=1;i<=10;i++)
// {
//     console.log(i*n);
// }

for(let i=0;i<3;i++)
{   
    console.log("Outer loop"+i)
    for(let j=0;j<3;j++)
    {
        console.log(j);
    }
}

console.log("while loop");
let i=1;
while(i<=5)
{
    console.log(i);
    i++;
}

// console.log("game");
// const fav="Avatar";
// let guess=prompt("Guess my Fav Movie:")
// console.log("Enter 'quit' to  exit")

// while(guess!=fav)
// {
//     if(guess=="quit")
//     {
//         console.log("U lost");
//         break;
//     }
//     guess=prompt("Wrong guess. Guess again");
// }

// if(guess==fav)
// {
//     console.log("Congrats!!")
// }

let fruit=["mango","apple","banana","litchi","orange"];
fruit.push("pineapple");
for(let i=0;i<fruit.length;i++)
{
    console.log(i, fruit[i]);
}

let fruits=["mango","apple","banana","litchi","orange"];
fruits.push("pineapple");
for(let i=fruits.length-1;i>=0;i--)
{
    console.log(i, fruits[i]);
}


let hero=[["iron","spider","thor"],["super","bat","wonder"]]
for(let i=0;i<hero.length;i++)
{
    console.log(`List #${i}`);
    for(let j=0;j<hero[i].length;j++)
    {
        console.log(hero[i][j]);
    }
}

let play=[["Dhoni",7],["Kohli",18],["Rohit",45]];
for(let i=0;i<play.length;i++)
{
    console.log(`Info of Player #${i+1}`);
    for(let j=0;j<play[i].length;j++)
    {
        console.log(play[i][j]);
    }
}

let vegtable=["tomato","potato","bringal","onion"];
for(veg of vegtable)
{
    console.log(veg);
}

for(letter of "ApnaCollege")
{
    console.log(letter);
} 

let heroes=[["iron","spider","thor"],["super","bat","wonder"]]
for(list of heroes)
{
    for(hero of list)
    {
        console.log(hero);
    }
}