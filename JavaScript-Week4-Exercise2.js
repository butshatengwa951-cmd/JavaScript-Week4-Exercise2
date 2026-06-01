// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively.

function sum(n) {let total = 0;
  if (typeof n !== "number") {
    return "The value passed is not a number";
  }
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}
console.log(sum(5));
console.log(sum("5"));

// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(n) { 
  let total = 1;
  for (let i = n; i > 0; i--) {
    total *= i;
  }
  return total;
}
console.log(factorial(9));

// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25

function funkyMath(num1,num2,num3,num4){

while (num3 === undefined && num4 === undefined) {
  return num2 - num1;
}
while (num4 === undefined) {
  return num1 + num2 + num3;
}
return (num1 + num2) / (num3 + num4);
}
console.log(funkyMath(5,6,7))

// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()

let array = [1, 2 , 33, 45, 6,44]

let newArray = []

for (let i = 0; i < array.length; i++) {
  if (array[i] % 2 !== 0) {
    newArray.push(array[i]);
  }
}

console.log(newArray)
// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me = {
    lastname:"Tengwa",
    age: 19,
    favouritecolour:"blue" ,
    dreamcar:"Aston Martin Vanquish Zagato",
}
// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favoritefood = "pasta"
// TODO: . Now delete the age property from the object.
delete me.age

console.log(me)