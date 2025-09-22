// console.log("Hello World!");
// console.log("Salman Saudagar");
let x=5;
let y=10;
console.log("sum is:" ,x+y);

let pen=10;
let pencil=5;
console.log("The total is ",pen+pencil," rupees")
let output="The Total is "+ (pen + pencil) +" rupees";
console.log(output);

let out=`The TOtal is: ${pen+pencil} rupees`;
console.log(out);

//Arithmetic Operators
let a=10;
let b=5;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);

console.log(a++);
console.log(++a);

let age=18;
console.log(age>=18);
console.log("before");
let age1=10;
if(age1>=18)
{
    console.log("U can vote");
}
if(age1<18)
{
    console.log("U cannot vote");
}
console.log("after");

let size="XL";
if(size=="XL")
{
    console.log("Price is Rs.250");
}
else if(size=="L")
{
        console.log("Price is Rs.200");
}   
else if(size=="M")
{
        console.log("Price is Rs.150");
}else if(size=="S")
{
        console.log("Price is Rs.100");
} 

let str="pple";
if((str[0]=='a') && (str.length>3))
{
    console.log("Good String");
}
else
{
    console.log("Bad String");
}

if(true)
{
    console.log("It has true value");
}
else
{
    console.log("It has false value");
}

let num=5;
switch(num)
{
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;    
    case 4:
        console.log("Thursday");
        break;    
    case 5:
        console.log("Friday");
        break;   
    case 6:
        console.log("Saturday");
        break;    
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Wrong Input");
        break;
}

//alert("Something is Wring!!!");

console.log("This a simple log");
console.error("This is error message");
console.warn("This is a warning message");

let firstName = prompt("ENter first name: ");
let lastName = prompt("Enter Last Name ");
console.log("Welcome ",firstName," ",lastName,"!");

let num1=20;
if(num1%10==0)
{
    console.log("good");
}
else
{
    console.log("bad");
}

let name1=prompt("Enter Name: ");
let age_1=prompt("Enter age: ");
let mes=`${name1} is ${age_1} years old`;
alert(mes);

let qua=2;
switch(qua)
{
    case 1:
        console.log("January, Feb,March");
        break;
    case 2:
        console.log("April,May,June");
        break;    
    case 3:
        console.log("July,Aug,Sept");
        break;    
    case 4:
        console.log("Oct,Nov,Dec");
        break;
    default:
        console.log("Wronng Quarter")
}

let gol="Aligator";
if((gol[0]=='A' || gol[0]=='a') && (gol.length>5))
{
    console.log("Golden");
}
else
{
    console.log("NOT GOlden");
}

let num_1=10;
let num_2=20;
let num_3=30;

if(num_1>num_2 && num_1>num_3)
{
    console.log(num_1);
}
else if(num_2>num_2 && num_2>num_3)
{
    console.log(num_2);
}
else if(num_3>num_1 && num_3>num_2)
{
    console.log(num_3);
}
else
{
    console.log("equal");
}

numa=32;
numb=47852;
if(numa%10 == numb%10)
{
    console.log("Same Last Digit");
}




