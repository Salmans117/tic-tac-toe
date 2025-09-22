let arr=[1,2,3,4,5,6,2,3];
//let num=2;
for(let i=0;i<arr.length;i++)
{
    if(arr[i]==2)
    {
        arr.splice(i,1);
    }
}
console.log(arr);

let number=287152;
let count=0;
while(number!=0)
{
    number=Math.floor(number/10);
    count++;
}
console.log(count);

let num=287152;
let sum=0;
while(num>0)
{
    rem=num%10;
    sum=sum+rem;
    num=Math.floor(num/10);
}
console.log(sum);

// let a=prompt("Enter Number: ");
// let fact=1;
// for(let i=1;i<=a;i++)
// {
//     fact=fact*i;
// }
// console.log(fact);

let arr1=[1,2,3,4,5,6,2,3]
let lar=0;
for(let i=0;i<arr1.length;i++)
{
    if(arr1[i]>lar)
    {
        lar=arr1[i];
    }
}
console.log(lar);