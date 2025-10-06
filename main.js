/*
Instructions
You are managing a library system where books and movies are stored in a 2D
array, with each row representing a shelf, and each column representing an item
on that shelf.
Tasks
Make sure to write the code for each task using only bracket notation.
*/

//Task 1: Create a multi-dimensional array with nine books and/or movies of your choice.

const library = [
  ["Lord of the Ring", "Game of Thrones", "Harry Potter"],   // Shelf 0
  ["Breaking Bad", "Narcos", "Call me Saul"],   // Shelf 1
  ["Avengers", "Darkknight", "Spiderman"]           // Shelf 2
];

// Task 2: Access and log all the elements in the array using bracket notation with numbers.

console.log(library[0][0]); // "Lord of the Ring"
console.log(library[0][1]); // "Game of Thrones"
console.log(library[0][2]); // "Harry Potter"

console.log(library[1][0]); // "Breaking Bad"
console.log(library[1][1]); // "Narcos"
console.log(library[1][2]); // "Call me Saul"

console.log(library[2][0]); // "Avengers"
console.log(library[2][1]); // "Darkknight"
console.log(library[2][2]); // "Spiderman"

// Task 3: Access and log all the elements in the array using bracket notation with variables as indices. Use the variables row and item.

for (let row = 0; row < library.length; row++) {
  for (let item = 0; item < library[row].length; item++) {
    console.log(library[row][item]); // Access using variables
  }
}

// or

let row = 0;
let item = 1;

console.log(library[row][item]); // "Game of Thrones" (row 0, item 1)

// You can change values:
row = 2;
item = 0;
console.log(library[row][item]); // "Avengers"

// Task 4: Write a loop that prints all the items on the second shelf.

for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]); // "Breaking Bad", "Narcos", "Call me Saul"
}