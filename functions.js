function sayMyName(){
    console.log("S");
    console.log("H");
    console.log("R");
    console.log("A");
    console.log("D");
    console.log("S");

}

// sayMyName()

// function addTwoNumbers(No1, No2){
//     console.log(No1 + No2);
// }

// addTwoNumbers(1,2);

function addTwoNumbers(No1, No2){

    let result = No1 + No2;
    return result
}

// console.log(addTwoNumbers(1,2))

function loginUserMessage(username = "sam"){
    if(!username){
        console.log("Please enter usernme");
        return
    }

    return `${username} just logged in`
}

console.log(loginUserMessage("riy"))

function calculateCartPrice(val1, val2, ...num1){
    return num1
}

// console.log(calculateCartPrice(200, 400, 500, 2000))

const user = {
    username: "hitesh",
    prices: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

// handleObject(user)
handleObject({
    username: "sam",
    price: 399
})

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

// console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 400, 500, 1000]));


