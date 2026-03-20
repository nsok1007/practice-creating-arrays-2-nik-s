
//Task 1
let greetingArray = Array(7);
let filledArray = greetingArray.fill("Hello");
console.log(filledArray);

//Task 2
let updatedArray = greetingArray.fill("Guten Tag", 2,4,6);
console.log(updatedArray);

//Task 3
let numbers = Array(5);
for (let i = 0; i < numbers.length; i++){ //i ranges from 0 to numbers.length-1
    numbers[i] = i*10; //fills each slot with i*10
}
console.log(numbers);
//OUTPUT: [ 0, 10, 20, 30, 40 ]