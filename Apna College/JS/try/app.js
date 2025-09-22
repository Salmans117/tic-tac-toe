const student = {
    name:"shraddha",
    age: 23,
    eng:95,
    math :93,
    phy: 97,
    getAvg(){
        let avg=(this.eng + this.math + this.phy) /3;
        console.log(avg);
    }
};

//let a=5;
try{
    console.log(a);
}
catch(err)
{
    console.log("caught an errror!!!a not definded");
    console.log(err);
}

const sum=(a,b)=>{
    console.log(a+b);
};

const cube= n =>{
    return n*n*n;
};

const pow=(a,b)=>{
    return a**b;
};

const hello=()=>{
    console.log("Hello World");
};

const mult=(a,b)=>a*b;


console.log("HI");

// setTimeout(()=>{
//     console.log("Apna College");
// },4000);

// console.log("WElcome to");

// let id=setInterval(()=>{
//     console.log("Apna College");
// },2000);

// console.log(id);

// let id2=setInterval(()=>{
//     console.log("Hello World");
// },3000);

// console.log(id2);

const students ={
    name:"aman",
    marks: 95,
    prop:this, //global scope
    getName: function(){
        console.log(this);
        return this.name;
    },
    getMarks:()=>{
        console.log(this);//parents scope ->window
        return this.marks;
    },
    getInfo1: function(){
        setTimeout(() => {
            console.log(this); //student
        }, 2000);
    },
    getInfo2: function(){
        setTimeout(function () {
            console.log(this); //Window
        }, 2000);
    }
};


const sq=(n)=>(n*n);

let id=setInterval(() => {
    console.log("Hello World");
},2000);

setTimeout(() => {
    console.log("clear Interval ran");
    clearInterval(id);
},10000);

let arr=[1,2,3,4,5];

const arrayAverage=(array) => {
    let l=array.length;
    let sum=0;
    for(let i=0;i<array.length;i++)
    {
        sum+=array[i];
    }
    return (sum/l);
};

const isEven = n => {
    return (n%2==0);
};

let length=4;
function callback()
    {
        console.log(this.length);
    }
    const object={
        length:5,
        method(callback){
            callback();
        },};
        object.method(callback,1,2);