function hello()
{
    console.log("Hello");
}

hello();

function dice()
{
    let random=Math.floor(Math.random()*6)+1;
    console.log(random);
}

dice();

function printInfo(name,age)
{
    console.log(name, " is ",age," years old");
}

printInfo("Salman",20);

function sum(a,b)
{
    console.log(a+b);
}

sum(1,2);
sum(23,11);

function avg(a,b,c)
{
    console.log((a+b+c)/3);
}

avg(10,20,30);

function table(num)
{
    for(let i=1;i<=10;i++)
    {
        console.log(num ," * ", i ," = ",(num*i));
    }
}

table(5);

function sumNum(n)
{
    add=0;
    for(let i=0;i<=n;i++)
    {
        add=add+i;
    }
    return add;
}

//sumNum(5);

let str=["hi","hello","bye","!"];

function arrcon(str)
{
    let result="";
    for(let i=0;i<str.length;i++)
    {
        result+=str[i];
    }
    return result;
}

let greet="hello";  //Global Scope

function changeGreet()
{
    let greet = "namaste";   //Function Scope
    console.log(greet);
    function innerGreet()
    {
        console.log(greet);     //Lexical Scope
    }
    innerGreet();
}

console.log(greet);
changeGreet();

function oddOrEvenFactory(request)
{
    if(request=="odd")
    {
        return function(n)
        {
            console.log(!(n%2 == 0));
        }
    }
    else if(request == "even")
    {
        return function(n)
        {
            console.log(n%2 == 0);
        }
    }
    else
    {
        console.log("wrong request");
    }
}

let request = "odd";


const calculator=
{
    num:55,
    add:function(a,b)
    {
        return a+b;
    },
    sub:function(a,b)
    {
        return a-b;
    },
    mul:function(a,b)
    {
        return a*b;
    }
};


let num=5;
let arr=[1,2,3,4,5,6,7,8,9]
function large(number,array)
{
    for(let i=0;i<array.length;i++)
    {
        if(number<array[i])
        {
            console.log(array[i]);
        }
    }
}

large(num,arr);


let str1="abcdabcdefgggh";

function unique(string)
{
    
}
