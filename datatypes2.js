//Primitive

/*
7 types String Number Boolen Null Undefined Symbol BigInt
 */

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id == anotherId);


//Reference (Non primitives)

//Arrays Objects Functions

const heros = ["Shaktiman", "Ngrraj", "doga"];

let myObj = {
    name : "Shrads",
    age : 22
}

const myFunction = function()
{
    console.log("Hello world");
}

console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3