//1.
let ages = new Array(3, 9, 23, 64, 2, 8, 28, 93);
//a
console.log(ages[ages.length-1] - ages[0]);
//b
console.log(ages.push(73));
console.log(ages[ages.length-1] - ages[0]);
//c
let sum = 0;
for(let i = 0; i < ages.length; i++) {
    sum += ages[i];
}
console.log(sum / ages.length);

//2.
let names = new Array('Sam', 'Tommy', 'Tim', 'Sally', 'Buck', 'Bob');
//a
let totalLetters = 0;
for(let i = 0; i < names.length; i++) {
    totalLetters += names[i].length;
}
console.log(totalLetters / names.length);
//b
let allNames = '';
for(let i = 0; i < names.length; i++) {
    allNames += names[i];
    if (i < names.length -1) {
        allNames += ' ';
    }
}
console.log(allNames);

//3. arrayName.length-1

//4. arrayName[0]

//5. 
let nameLengths = new Array();
for (let i = 0; i < names.length; i++){
    nameLengths.push(names[i].length);
}
console.log(nameLengths);

//6.
let sumOfElements = 0;
for(let i = 0; i < nameLengths.length; i ++){
    sumOfElements += nameLengths[i];
}
console.log(sumOfElements);

//7.
function concatWord(word, n) {
    let result = ' ';
    for(let i = 0; i < n; i++){
        result += word;
    }
    return result;
}
console.log(concatWord('Hello', 3));

//8.
function createName(firstName, lastName) {
    return firstName + ' ' + lastName;
}
console.log(createName('Billy', 'Smith'));

//9.
let anotherArray = new Array(29, 74, 41, 30); 
let nextArray = new Array(3, 8, 9, 26);

function greaterThan100(array) {
    let total = 0;
    for(let i = 0; i < array.length; i++) {
        total += array[i];
        if (total > 100){
            return total
        } 
    }
    return 'Less than 100.'
}

console.log(greaterThan100(anotherArray));
console.log(greaterThan100(nextArray));

//10.

function avgElement(array) {
    let sum = 0;
    let avg = 0;
    
    for(let i = 0; i < array.length; i ++) {
       
        sum += array[i];
        avg = sum / array.length;
    }
    return avg;
}
console.log(avgElement(anotherArray));

//11.

function bothArrays(array1, array2){
    let avg1 = avgElement(array1);
    let avg2 = avgElement(array2);
    if (avg1 > avg2) {
       return true;
    }
    return false;
}
console.log(bothArrays(nextArray, anotherArray));

//12.
let isHotOutside = true;
let moneyInPocket = 0;
function willBuyDrink(isHotOutside, moneyInPocket) {
    if (isHotOutside === true && moneyInPocket > 10.50) {
        return true;
    } else {
        return 'No drink for you.';
    }
}
console.log(willBuyDrink(true, 0));

//13.
let checkout = new Array(1.75, 4.89, 3.76, 8.48, 2.00, 5.42);

function groceryTotal(prices) {
    let subtotal = 0;
    for(let i = 0; i < prices.length; i++) {
        subtotal += prices[i];
    }
    return subtotal;
}
console.log(groceryTotal(checkout));

