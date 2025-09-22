const counter = document.getElementById('counter');
const inc = document.querySelector('#increment');
const dec = document.querySelector('#decrement');

let count = 0;
counter.textContent = count;

inc.addEventListener('click',()=>{
    count++;
    counter.textContent=count;
});

dec.addEventListener('click',()=>{
    count--;
    counter.textContent=count;
});
