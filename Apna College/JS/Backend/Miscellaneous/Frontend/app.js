let arr1 = [1,2,3];
let arr2 = [1,2,3];

arr1.sayHello = () => {
    console.log("hello!, I am arr");
};

arr2.sayHello = () => {
    console.log("hello!, I am arr");
};


//Factory Functions
function PersonMaker(name, age) {
    const person = {
        name: name,
        age: age,
        talk() {
            console.log(`Hi, my name is ${this.name}`);
        }
    };
    return person;
}

let pm1 = PersonMaker("adam", 25);
let pm2 = PersonMaker("eve", 25);

console.log(pm1.talk === pm2.talk);

//Constructors - doesn't return anything & start with Capital Letter
function People(name, age) {
    this.name = name;
    this.age = age;
}

People.prototype.talk = function() {
    console.log(`Hi. My name is ${this.name}`);
};

let pe1 = new People("adam",25);
let pe2 = new People("eve",25);

console.log(pe1.talk === pe2.talk);


//Class
class Person{
    constructor(name,age){
        console.log("person class constructor");
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`Hi, my name is ${this.name}`);
    }
}

// let p1 = new Person("adam", 25);
// let p2 = new Person("eve", 25);

console.log(pe1.talk === pe2.talk);


//Inheritance
class Student extends Person{
    constructor(name,age,marks){
        console.log("Student class constructor");
        super(name,age); //parent class constructor is being called
        this.marks = marks;
    }
}

class Teacher extends Person{
    constructor(name,age,subject){
        console.log("Teacher class constructor");
        super(name,age); //parent class constructor is being called
        this.subject = subject;
    }
}

// let s1 = new Student("adam", 25, 95);
// let t1 = new Teacher("eve",40, "Math");


//Inheritance

class Mammal {      //Parent class or Base class
    constructor(name){
        this.name = name;
        this.type = "warm-blooded";
    }
    eat(){
        console.log("I am Eating");
    }
}

class Dog extends Mammal {      //Child1
    constructor(name){
        super(name);
    }
    bark(){
        console.log("wooff...");
    }
    eat(){                      //Overwrite parent's eat function
        console.log("dog is eating");
    }
}

class Cat extends Mammal {      //Child2
    constructor(name){
        super(name);
    }
    meow(){
        console.log("meoww...");
    }
}

let dog1 = new Dog("tuffy");