//Singleton
//Object.create

//object literals

const mySym = Symbol("key1")

const JsUser = {
    name : "Shraddha",
    "full name" = "Shraddha Kakade",
    [mySym] : "myKey1",
    age : 21,
    email : "Kshrads@google.com"
}

console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser["fullname"]);
console.log(JsUser[mySym]);

JsUser.email = "Shrads@ey.com";
// Object.freeze(JsUser)
JsUser.email = "Shrads@microsoft.com";
console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());

