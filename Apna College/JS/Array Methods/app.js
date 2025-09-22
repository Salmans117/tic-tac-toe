let arr=[1,2,3,4,5];

arr.forEach(function(el) {
    console.log(el);
});

let arr1 = [
    {
        name:"aman",
        marks:95
    },
    {
        name:"shradha",
        marks:94.4
    },
    {
        name:"rajat",
        marks:92
    }
];

// arr1.forEach((student) => {
//     console.log(student.marks);
// });

let num=[1,2,3,4];

let double=num.map((el)=>
{
    return el*2;
});

let gpa = arr1.map((el) => {
    return (el.marks)/10;
});

let nums=[1,2,3,4,6,5,8,8,7,7,8];

let evenNo=nums.filter((el) =>
{
    return el%2==0;
});

console.log(num.every((el) => el%2 ==0));

console.log([2,4,6,8,0].every((el) => el%2 ==0));

console.log(num.some((el) => el%2 ==0));

console.log([2,4,6,8,1].some((el) => el%2 ==0));

let num1=[1,2,3,4];
let ans = num1.reduce((res,el) => 
    {
        console.log(res);
        return res + el
    });
console.log(ans);

let arr2=[1,4,2,5,6,7,9,2];

let maximum = arr2.reduce((max,ele) =>
{
    if(max < ele){
        return ele;
    }
    else{
        return max;
    }

});
console.log("max",maximum);

let mul10=[10,20,30,40,3];
console.log(mul10.every((el) => (el%10==0)));


let array1=[2,4,5,6,5,4];
function getMin(array){
    let minimum=array.reduce((min,ele) =>
    {
        if(min < ele){
            return min;
        }
        else{
            return ele;
        }
    });
    return minimum;
}

//console.log("min",minimum);

function sum(a,b=2){
    return a+b;
}

console.log(sum(3));
console.log(sum(3,5));

let arr3=[1,2,3,4,5];
let newArr=[...arr3]; //push and pop , no effect on arr3

let chars=[..."hello"];

let odd=[1,3,5,7,9];
let even=[2,4,6,8,0];

let allNum=[...even,...odd];

const data = 
{
    email: "ironman@gmail.com",
    password: "abcd"
};

const dataCopy = {...data, id:123};

let arr4=[1,2,3,4];
let obj1={...arr4};

let obj2={..."hello"};

function sum(...args)
{
    for(let i=0;i<args.length;i++)
    {
        console.log("you gave us: ",args[i]);
    }
}

function min(){
    console.log(arguments);
}

let names=["tony","bruce","peter","steve","abc","pqr","xyz"];
// let winner=names[0];
// let runnerup=names[1];
// let secRunnerup=names[2];

let [winner,runnerup,secRunnerup,...others]=names;

const student1={
    name: "karan",
    age:14,
    class:9,
    subjects:["hindi","english","math","science"],
    username: "karan@123",
    password: "abcd"
};

let {username:user,password,city: place="Mumbai"}=student1;
