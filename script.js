//Part 1: Declaring and Invoking Functions
//Step 1: Declare a simple function in script.js
//Write a function named greet that takes a single parameter (a person's name) and returns a greeting message. 
//The function should return a string combining "Hello" and the name provided.
//Hint: Use parameters inside the function to dynamically change the output.
//Step 2: Invoke the function
//Call the greet function and log its result to the console. Make sure to pass a name when you call the function.

function greet(name = 'Henry') {
    return `Hello ${name}`; //return greeting here
}
console.log(greet('Louis'));
console.log(greet());


//Part 2: Working with Parameters and Returning Values
//Step 3: Create a function to add two numbers
//Create a function named addNumbers that accepts two parameters. It should return the sum of those parameters.
//Hint: Think about how you can use multiple parameters to calculate something and return the result.

function addNumbers(num1, num2) {
    return num1 + num2; //return sum here
}
console.log(addNumbers(2, 10));


//Part 3: Function Scope
//Step 4: Local and Global Scope
//Declare a variable globally, then declare a function changeValue() that re-declares the same variable name inside the function 
// and assigns it a different value. Observe the scope behavior by logging the variable in different places.
//Hint: Be mindful of where variables are declared (inside or outside functions) and how they behave in different scopes.

let x = 17;
function changeValue() {
    return x = 21; //declare a new x locally here
}
console.log(x);
console.log(changeValue()); 


//Part 4: Closures
//Step 5: Create a function with closure
//Write a function outerFunction that declares a local variable and returns an inner function. 
//The inner function should update the local variable each time it's called.
//Hint: Closures allow the inner function to remember the local variables of the outer function 
//even after the outer function is done.

function outerFunction() {
    let count = 0;
    return {
        increment() {
            count++; //update count here
            return count;
        },
        decrement() {
            count--; //update count here
            return count;
        },
    };
}
let counter = outerFunction();
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.decrement());