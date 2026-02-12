// Console Output
console.log("Hello World!");
console.log("Hello World!");


// Alert popup
alert("Don't open this window");

// DOM text
document.getElementById("FirstId").textContent = "Hello World";
document.getElementById("FirstPara").textContent = "20";

// Template literal
let age = 22;
console.log(`Hii, I am a ${age} years old boy`);

// Data types
let price = 2200;
console.log(typeof price);

let isOnline = true;
console.log(`Data type = ${typeof isOnline}`);

// Arithmetic operations
let num = 10;
num += 10;
num -= 10;
num /= 10;
num *= 10;
num %= 7;
num **= 10;
console.log(num);

// Prompt input
let username = prompt("What's your username?");
console.log(username);

// Username from HTML
document.getElementById("MySumiteUswrname").onclick = function () {
    let usernameInput =
        document.getElementById("MyInputUsername").value;

    document.getElementById("UsernamePut").textContent = usernameInput;
};

// Age type conversion
  // to Number
document.getElementById("SubmitAge").onclick = function () {
    let inputAge =
        Number(document.getElementById("InputAge").value);

    document.getElementById("InputAgePut").textContent =
        `Your age is ${inputAge}`;
};

 let x = "Hello";
 let y = "Hello";
 let z = "Hello";
 x = Number(x);
 y = y.toString();
 z = Boolean(z);

 console.log(x, typeof x);
 console.log(y, typeof y);
 console.log(z, typeof z);

// contant ddecelation using "Const"
const pi = 3.14;
let a = 25;
console.log(pi * a);

// Math 
let pival = Math.pi;
let log = Math.E;
let tempnum = 3.51;
let roundTempNum = Math.round(tempnum);
let tempnum2 = 3.49;
let roundTempNum2 = Math.round(tempnum2);
let roundTempNum3 = Math.trunc(tempnum2);
console.log("Math Funcution");
console.log("pi ", pival);
console.log("Math Funcution ", log);
console.log("Tempnum ", tempnum);
console.log("roundTempNum ", roundTempNum);
console.log("Tempnum ", tempnum2);
console.log("roundTempNum ", roundTempNum2);
console.log("trunc ", roundTempNum3);

let first = 3;
let second = 5;
console.log("power ", Math.pow(first, second));

// Random value generator
let rand;

function generateOtp() {
    rand = Math.floor(100000 + Math.random() * 900000); 
    let val = "Your otp " + "\"" + rand + "\" ";
    document.getElementById("optgenerate").textContent = val;
    document.getElementById("otpcheck").textContent = "";
}

function submitOtp() {
    let readRand = Number(document.getElementById("InputNum").value);

    if (readRand === rand) {
        document.getElementById("otpcheck").textContent = "✅ Correct OTP";
    } else if(readRand == "") {
        document.getElementById("otpcheck").textContent = "❌ Please enter something";
    }else {
        document.getElementById("otpcheck").textContent = "❌ Incorrect OTP";
    }
}

// Cecked property
function checkGender() {
    let genders = document.getElementsByName("gender");
    let selected = "";

    for (let i = 0; i < genders.length; i++) {
        if (genders[i].checked) {
            selected = genders[i].value;
            break;
        }
    }

    if (selected === "") {
        document.getElementById("result").textContent = "Please select a gender";
    } else {
        document.getElementById("result").textContent = `Selected Gender: ${selected}`;
    }
}


// Ternory operator
function checkTax() {
    let salary = Number(document.getElementById("getSalary").value);
    let putsalary = document.getElementById("putSalary");

    if(salary == ""){
        putsalary.textContent = "Enter valuue..."
    } else {
    let message = salary >= 100000
        ? "You need to pay tax"
        : "You don't need to pay any tax";
        putsalary.textContent = message;
    }
}


// Switc statement 
let day = 9;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednessday");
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
    default :
        console.log("Not walid day!!");
    
}

// String 
let usern = "Hello World";
console.log("");
console.log(usern);

console.log(".charAt(2) ", usern.charAt(2));
console.log(".indexOf('o') ",usern.indexOf('o'));
console.log(".lastIndexOf('o') ",usern.lastIndexOf('o'));
console.log(".length ",usern.length);
console.log(".trim() ",usern.trim());
console.log(".toUpperCase() ",usern.toUpperCase());
console.log(".toLowerCase() ",usern.toLowerCase());
console.log(".repeat(3) ",usern.repeat(3));
console.log(".startsWith('H') ",usern.startsWith('H'));
console.log(".endsWith('f') ",usern.endsWith('f'));
console.log(".includes(' ') ",usern.includes(' '));
console.log(".replaceAll('l', 'g') ",usern.replaceAll('l', 'g'));
console.log(".padStart(25, '0') ",usern.padStart(25, '0'));
console.log(".padEnd(25, 'k') ",usern.padEnd(25, 'k'));
console.log(".slice(0, 5) ",usern.slice(0, 5));
console.log(".slice(6, 11) ",usern.slice(6, 11));

// Refine input value
function refineusername() {
    let inputusername = document.getElementById("Trimedusername").value;

    inputusername = inputusername.trim();

    inputusername = inputusername.toLowerCase();

    let firstChar = inputusername.charAt(0).toUpperCase();
    let remaining = inputusername.slice(1);

    let finalUsername = firstChar + remaining;

    document.getElementById("putUsername").textContent =
        `Your name is "${finalUsername}"`;
}

// Arrays 
let fruits = ["Apple","Banana","Orange","Papaya","Onion"];
console.log("-----------------------Arrays---------------------");
console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);
console.log(fruits[4]);

console.log("          loop         ")
fruits.sort();
for(let c of fruits) {
    console.log(c);
}

console.log("          add element back         ")
fruits.push("Mango");
console.log(fruits);

console.log("          remove element back         ")
fruits.pop();
console.log(fruits);

console.log("          add element front         ")
fruits.unshift("Mango");
console.log(fruits);

console.log("          remove element front         ")
fruits.shift();
console.log(fruits);

console.log("            sort element in reverse order            ")
fruits.sort().reverse();
console.log(fruits);

console.log("--------------------Spread Operator (...)--------------------");
console.log("It is use to unpactk the array..");
let arr = [1, 2, 3, 4, 5, 7];
let maxarr = Math.max(...arr);
console.log("MAx element - " , maxarr);

console.log("--------------------Rest Operator (...Rest)--------------------");
function openFridge(...foods) {
    return foods;
}
let food1 = "Sabji";
let food2 = "roti";
let food3 = "daal";
let food4 = "chawal";
const foods = openFridge(food1, food2, food3, food4);
console.log(foods);

console.log("                 Another (...rest) Ex-                 ");
function combineName(...strings) {
    return strings.join(" ");
}

const fullname = combineName("Amit", "Kumar", "Kesharwani");
console.log(fullname);

// callback 
console.log("-------------------callback------------------");
sum(printvalue, 2, 5);

function sum (callback, x, y) {
    let total = x + y;
    callback(total);
}

function printvalue(total) {
    console.log(total);
}

console.log("---------------------foreach---------------------");
let numbers = [1, 2, 3, 4, 5, 6];
numbers.forEach(doublle);
numbers.forEach(display);
function display(element) {
    console.log(element);
}

function doublle(element, index, array) {
    array[index] *= 2;
}

console.log("---------------------   .map()   ---------------------");

let myarray = [1, 2, 3, 4, 5, 6];

const newmyarray = myarray.map(doublearray);

newmyarray.forEach(displaymyarray);

function doublearray(element) {
    return element * 2;
}

function displaymyarray(element) {
    console.log(element);
}

console.log("                       date re-arrange                        ");
let dates = ["2024-15-2", "2025-05-4", "2026-19-09"];
const newdates = dates.map(rearrangedates);
console.log(newdates);

function rearrangedates (element) {
    let parts = element.split('-');
    return `${parts[1]}-${parts[2]}-${parts[0]}`;
}


console.log("---------------------   .filter()   ---------------------");
let numdes = [1, 2,, 3, 4, 5, 6, 7, 8, 9, 10];
const evenmunder = numdes.filter(evennum);
console.log(evenmunder);
function evennum(element) {
    return element % 2 === 0;
}

console.log("                       age division                        ");
let agegroup = [5, 12, 18, 45, 23, 16, 21, 18, 17, 9];
let addult = agegroup.filter(agegroupdivide);
console.log(addult);

function agegroupdivide(element) {
    return element >= 18;
}

// We can also pass a function as an argument
console.log("---------------------   Function Epression   ---------------------");

let arrr = [1, 2, 3, 4, 5, 6, 8, 7, 5];
let newArrr = arrr.map(function(element) {
    return element * 3;
})
console.log(newArrr);


console.log("---------------------   Function Epression   ---------------------");
const hello = (nameee, ageee) => {
    console.log(`hello ${nameee} you are ${age} yr old`)
    console.log(`welcome to my codes`) 
};
hello("Amit", 20);


console.log("---------------------   Object   ---------------------");
const person = {
    firstname : "Amit",
    lastname : "KEsharwani",
    age : 22,
    isEmployd : true,
    sayHello : function() {console.log(`hello ${this.firstname} ${this.lastname}`)},
    sayBye : function() {console.log(`Goodbye ${this.firstname}!!`)},
    working() {
        console.log(`Hey, it's me ${this.firstname} and I am working`);
    }

};
console.log(person.firstname ," ", person.lastname);
console.log(person.age);
console.log(person.isEmployd);
person.sayHello();
person.sayBye();
person.working();
// if we have to use variable inside the object itself we have to use (.this) keyword


console.log("---------------------   constructor   ---------------------");
function car(model, year) {
    this.model = model;
    this.year = year;
    this.drive = function () {
        console.log(`i am driving ${model}.`);
    }
}

const c1 = new car("Dodge", 2024);
const c2 = new car("mustang", 2025);

console.log(c1.model);
console.log(c1.year);
c1.drive();

console.log(c2.model);
console.log(c2.year);
c2.drive();


console.log("---------------------   class   ---------------------");
class product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    
    displayitm () {
        console.log(`product : ${this.name}`);
        console.log(`price : ${this.price}`);
    }
}
const p1 = new product("Car", 1000000);
const p2 = new product("Bike", 10000);

p1.displayitm();
p2.displayitm();


console.log("--------------------- Static ---------------------");

class User {
    static usercount = 0;
    
    constructor(username) {
        this.username = username;
        User.usercount++;
    }
}

const user1 = new User("Amit");
const user2 = new User("Chahat");

console.log("User count : "  + User.usercount);


console.log("--------------------- inheritance ---------------------");

class Animal {
    alive = true;
    
    eat() {
        console.log(`I am ${this.name} and I am eating`);
    }
    
    sleeping() {
        console.log(`I am ${this.name} and I am sleeping`);
    }
}

class Rabbit extends Animal {
    name = "Rabbit";
}

class Lion extends Animal {
    name = "Lion";
}

class Hawk extends Animal {
    name = "Hawk";
}

const lion = new Lion();
const rabbit = new Rabbit();
const hawk = new Hawk();

console.log(lion.name);
lion.eat();
lion.sleeping();

console.log(hawk.name);
hawk.eat();
hawk.sleeping();

console.log(rabbit.name);
rabbit.eat();
rabbit.sleeping();

console.log("--------------------- Super keyword ---------------------");

class Janwar {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    details() {
        console.log(`Name : ${this.name}`);
        console.log(`Age  : ${this.age}`);
    }
}

class LionJanwar extends Janwar {
    constructor(name, age, runspeed) {
        super(name, age);
        this.runspeed = runspeed;
    }

    details() {
        super.details();
        console.log(`Run Speed : ${this.runspeed} km/h`);
    }
}

class FishJanwar extends Janwar {
    constructor(name, age, swimspeed) {
        super(name, age);
        this.swimspeed = swimspeed;
    }

    details() {
        super.details();
        console.log(`Swim Speed : ${this.swimspeed} km/h`);
    }
}

class HawkJanwar extends Janwar {
    constructor(name, age, flyspeed) {
        super(name, age);
        this.flyspeed = flyspeed;
    }

    details() {
        super.details();
        console.log(`Fly Speed : ${this.flyspeed} km/h`);
    }
}

const lionJanwar = new LionJanwar("Shera", 10, 50);
const fishJanwar = new FishJanwar("WhelaBhai", 5, 30);
const hawkJanwar = new HawkJanwar("Flying Jaat", 7, 300);

lionJanwar.details();
console.log("-----");
fishJanwar.details();
console.log("-----");
hawkJanwar.details();

console.log("----------- Getter & Setter (Bank Account) -----------");

class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this._balance = balance;
    }
    
    get balance() {
        return `₹${this._balance}`;
    }
    
    set balance(amount) {
        if (amount < 0) {
            console.log("Balance cannot be negative");
        } else {
            this._balance = amount;
        }
    }
}

const acc1 = new BankAccount("Amit", 1000);

console.log(acc1.balance); // getter

acc1.balance = 2000;       // setter
console.log(acc1.balance);

acc1.balance = -500;      // invalid


console.log("----------- Array Destructing -----------");

const nnumbers = [10, 20, 30, 40];

const [aa, bb, cc] = numbers;

console.log(aa); // 10
console.log(bb); // 20
console.log(cc); // 30

console.log("---- Object Destructuring ----");

const personnn = {
    naam: "Amit",
    umar: 22,
    city: "Prayagraj"
};

const { naam, umar } = personnn;

console.log(naam); // Amit
console.log(umar);  // 22
// Console Output

console.log("----------- Array Destructing -----------");
const colors = ["red", "blue", "green", "yellow"];

const [primary, secondary, ...others] = colors;

console.log(primary);   // red
console.log(secondary); // blue
console.log(others);    // ["green", "yellow"]

console.log("----------- swapping Destructing -----------");
let xx = 5;
let yy = 10;

[xx, yy] = [yy, xx];

console.log(xx); // 10
console.log(yy); // 5

console.log("----------- nested Destructing -----------");

const student1 = {
    id: 101,
    details: {
        course: "B.Tech",
        year: 2
    }
};

const {details: { course, year } } = student1;

console.log(course); // B.Tech
console.log(year);   // 2

console.log("---- Function Parameter Destructuring with Default ----");

// Person objects
const person1 = { name: "Amit", age: 22, city: "Prayagraj", job: "Developer" };
const person2 = { name: "Rahul", age: 25, city: "Delhi" }; // no job
const person3 = { name: "Sonia", age: 28, city: "Mumbai" }; // no job

// Function using object destructuring with default value for job
function introduce({ name, age, city, job = "unemployed" }) {
    console.log(`${name}, age ${age}, lives in ${city}, works as ${job}.`);
}

// Call function for each person
introduce(person1); // Amit, age 22, lives in Prayagraj, works as Developer.
introduce(person2); // Rahul, age 25, lives in Delhi, works as unemployed.
introduce(person3); // Sonia, age 28, lives in Mumbai, works as unemployed.
