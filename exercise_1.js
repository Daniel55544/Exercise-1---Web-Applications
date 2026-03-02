//Exercise 1 - Build an Array Using a While Loop

//Instructions
//Create an empty array and populate it with numbers from 1 to 20 using a while loop.

//Requirements
//Do not hardcode the numbers
//Do not use a for loop
//The array must generated dynamically

//Empty array to hold the numbers
let numbersArray = [];
//Counter variable
let i = 1;
//Loop from 1 to 20 and push the numbers into the array
while (i <= 20) {
  numbersArray.push(i);
  i++;
}
//Print the resulting array
console.log(numbersArray);