let arr=[1,2,3,4,5];

const squ=arr.map((num) => num*num);
console.log(squ);

let sum=squ.reduce((acc,cur) => acc+cur,0);

let avg=sum/arr.length;
console.log(avg);

const five=arr.map((num) => num+5);
console.log(five);

let names=["salman","saudagar"];

// console.log(names.map((ele) => ele.toUpperCase()));

const upper=names.map((el => el.toUpperCase()));
console.log(upper);

let array=[2,4,6,8,9];
const double=(array,...args) => [
    ...arr,
    ...args.map((v) => v*2)
];

const merge=(obj1,obj2) => ({...obj1, ...obj2});
merge({a:1,b:2},{c:3,d:4});





