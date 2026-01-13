///Falulty Calculator
/*
let random = Math.random();
console.log(random);
let num1 = prompt("Enter First Number");
let opr = prompt("Enter The operation. (+,-,*,/,**");
let num2 = prompt("Enter Second Number");

let faultyObj = {
  "+": "-",
  "*": "+",
  "-": "/",
  "/": "**",
};

if (random > 0.1) {
  //perform correct Operatiion, Claculator
  
  console.log(`The Answer is: ${num1} ${opr} ${num2} `);
} else {
  ////perform Faulty operation,  calculator
  opr = faultyObj[opr];

  console.log(`The Answer is: ${num1} ${opr} ${num2}`);

  
}
*/

// var cities = ["New York", "London", "Tokyo", "Paris", "Dubai"];
// cities.push("Sydney")
// cities.shift()

// console.log(cities);

// Your loop code here...
// let numCi = "";
// for (let i = 0; i < cities.length; i++) {
//     if (cities[i].length > 5) {
//       numCi += cities[i]
//       if (i < cities.length - 1) {
//         numCi += ", "

//       }
//     }
// }

// var cities = ["London", "Tokyo", "Paris", "Dubai", "Sydney"];
// for (let i = 0; i < cities.length; i++) {
//     if (cities[i].length > 5) {
//       alert(cities[i])

//     }
// }

// let text = "Hello";
// text.slice(1)
// console.log(text);

// const currentDate = new Date();
// console.log(currentDate);
// console.log(currentDate.getTime());
// console.log(currentDate.getHours());
// console.log(currentDate.getMinutes());
// console.log(currentDate.getSeconds());
// console.log(currentDate.getMilliseconds());

function getBirthDate(userBirth) {
  let newCurrentDate = new Date().getTime();
  let userBirthDate = new Date(userBirth).getTime();
  let remainingMilliSecond = newCurrentDate - userBirthDate;

  return Math.floor(remainingMilliSecond / 1000 / 60 /60/ 24 / 365 )
}

console.log(getBirthDate('july 10, 2005'));



const head = document.querySelectorAll('.head')

// head[2].innerHTML = " changed"


// console.log(head.childNodes[0].nodeType);


const para = document.querySelector(".para")

console.log(para.childNodes[0].nodeType)


const ul = document.querySelector('')