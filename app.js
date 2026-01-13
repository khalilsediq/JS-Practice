// // let i = 0;
// // while (i <= 15) {
// //     if (i%2 === 1) {
// //         console.log(i);
// //     }
// //     i++;
// // }

// // for(let i = 1; i <= 50; i++){
// //     // console.log("5 * ", i +  " = ", 5 * i );

// //     // console.log(` 5 * ${i} = ${5 * i}` );

// // }

// // let  sum = 0;
// // for (let i = 1; i < 10; i++) {

// //     sum = sum + i;
// // }
// // console.log(sum);

// // for (let i = 1; i <= 100; i++){

// //     if (i%3 === 0 && i%5 === 0 ) {
// //         console.log(`${i} is divisible by ${i}`);

// //     }

// // }

// // for(let i = 1; i <= 20; i++){
// //     if (i%3 === 0) continue;
// //     console.log(i);
// // }

// // function test(val1 = 20, val2 = 10,){
// //     console.log(val1 + val2);

// // }
// // test(10, 10);

// // //this is called first class function
// // function testing(val) {
// // val();
// // }

// // testing(function () {
// //     console.log("this is done by using javaScript first class function method");

// // });// so it means that we can use functions as a value

// // const movies = [
// //     { name: "Inception", rating: 9 },
// //     { name: "Hero", rating: 6 },
// //     { name: "Interstellar", rating: 8.5 },
// //     { name: "Dune", rating: 8.2 },
// //     { name: "Avatar", rating: 7 },
// //     { name: "Joker", rating: 8.4 },
// //     { name: "Gravity", rating: 7.8 },

// //     { name: "Tenet", rating: 7.5 },
// //     { name: "Soul", rating: 8.3 },
// //     { name: "Wall-E", rating: 8.4 }
// // ];

// // const newArr = [];

// // for (let i = 0; i < movies.length; i++) {

// //     if (movies[i].rating > 8) {
// //         newArr.push(movies[i].name)

// //     }

// // }
// // console.log(newArr);

// // const players = [
// // { name: "Rohit", score: 50 },
// // { name: "Virat", score: 80 },
// // { name: "Dhoni", score: 70 },
// // { name: "Hardik", score: 60 },
// // { name: "Gill", score: 55 },
// // { name: "Surya", score: 75 },
// // { name: "Iyer", score: 65 },
// // { name: "Pant", score: 58 },
// // { name: "Rahul", score: 72 },
// // { name: "Bumrah", score: 40 }
// // ];

// // let max = 0;

// // for (let i = 0; i < players.length; i++) {

// //     if (players[i].score < max) {

// //     }

// // }

// // function val(a, x) {
// //     return a + x;
// // }

// // let value = val(5,12);
// // console.log(value);

// // console.log(val(32,32));

// // let val = 13;

// // function vr() {

// //     console.log(val);

// // }

// // vr()

// // function change(){

// //     for (let i = 0; i < val; i++) {
// //         console.log(i);

// //     }

// // }
// // change()

// // function testing() {
// //     let a = 10;
// //     function sec() {
// //         let b = 20;
// //         console.log(b);
// //         function third() {
// //             let c = 30;
// //             return c;
// //         }
// //     }
// // }

// // const nestedObj = {
// //     names: {
// //         firstPosition: ['abdullah', 'usman', 'haseeb', 'abubakar'],
// //         secondPosition: [{
// //             names: ['Ali', 'babar']
// //         }, {
// //             names: [{ names: ['hammad', 'khalil', 'waliullah'] }]
// //         }]
// //     }
// // }

// // console.log(nestedObj.names.secondPosition[0].names[0]);

// // const users = [
// //   { id: 1,  name: "User 1",  email: "user1@example.com" },
// //   { id: 2,  name: "User 2",  email: "user2@example.com" },
// //   { id: 3,  name: "User 3",  email: "user3@example.com" },
// //   { id: 4,  name: "User 4",  email: "user4@example.com" },
// //   { id: 5,  name: "User 5",  email: "user5@example.com" },
// //   { id: 6,  name: "User 6",  email: "user6@example.com" },
// //   { id: 7,  name: "User 7",  email: "user7@example.com" },
// //   { id: 8,  name: "User 8",  email: "user8@example.com" },
// //   { id: 9,  name: "User 9",  email: "user9@example.com" },
// //   { id: 10, name: "User 10", email: "user10@example.com" },

// //   { id: 11, name: "User 11", email: "user11@example.com" },
// //   { id: 12, name: "User 12", email: "user12@example.com" },
// //   { id: 13, name: "User 13", email: "user13@example.com" },
// //   { id: 14, name: "User 14", email: "user14@example.com" },
// //   { id: 15, name: "User 15", email: "user15@example.com" },
// //   { id: 16, name: "User 16", email: "user16@example.com" },
// //   { id: 17, name: "User 17", email: "user17@example.com" },
// //   { id: 18, name: "User 18", email: "user18@example.com" },
// //   { id: 19, name: "User 19", email: "user19@example.com" },
// //   { id: 20, name: "User 20", email: "user20@example.com" },

// //   { id: 21, name: "User 21", email: "user21@example.com" },
// //   { id: 22, name: "User 22", email: "user22@example.com" },
// //   { id: 23, name: "User 23", email: "user23@example.com" },
// //   { id: 24, name: "User 24", email: "user24@example.com" },
// //   { id: 25, name: "User 25", email: "user25@example.com" },
// //   { id: 26, name: "User 26", email: "user26@example.com" },
// //   { id: 27, name: "User 27", email: "user27@example.com" },
// //   { id: 28, name: "User 28", email: "user28@example.com" },
// //   { id: 29, name: "User 29", email: "user29@example.com" },
// //   { id: 30, name: "User 30", email: "user30@example.com" },

// //   { id: 31, name: "User 31", email: "user31@example.com" },
// //   { id: 32, name: "User 32", email: "user32@example.com" },
// //   { id: 33, name: "User 33", email: "user33@example.com" },
// //   { id: 34, name: "User 34", email: "user34@example.com" },
// //   { id: 35, name: "User 35", email: "user35@example.com" },
// //   { id: 36, name: "User 36", email: "user36@example.com" },
// //   { id: 37, name: "User 37", email: "user37@example.com" },
// //   { id: 38, name: "User 38", email: "user38@example.com" },
// //   { id: 39, name: "User 39", email: "user39@example.com" },
// //   { id: 40, name: "User 40", email: "user40@example.com" },

// //   { id: 41, name: "User 41", email: "user41@example.com" },
// //   { id: 42, name: "User 42", email: "user42@example.com" },
// //   { id: 43, name: "User 43", email: "user43@example.com" },
// //   { id: 44, name: "User 44", email: "user44@example.com" },
// //   { id: 45, name: "User 45", email: "user45@example.com" },
// //   { id: 46, name: "User 46", email: "user46@example.com" },
// //   { id: 47, name: "User 47", email: "user47@example.com" },
// //   { id: 48, name: "User 48", email: "user48@example.com" },
// //   { id: 49, name: "User 49", email: "user49@example.com" },
// //   { id: 50, name: "User 50", email: "user50@example.com" }
// // ];

// // console.log(users[0].name);

// // function pra(num) {
// //   let total = 0;
// //   return total += num;
// // };

// // console.log(pra(200));

// // let fruits = ["apple", "mango", "banana", "strawberry", "cherry", "melon"];

// // fruits.splice(4,2, "Jani", "khani"); // by this we can  update the value in the array.
// // fruits.splice(2, 0, "khalilullah", "waheed")
// // console.log(fruits);

// // const rem = arr.splice(-1, 1, "z")

// // console.log(rem);
// // console.log(arr);

// // let arr = ['a', 'b', 'c', 'd', 'e', 'f'];
// // const removed = arr.splice(1, 2, "x", "y")

// // removed.splice(0,2, "x", "y")
// // arr.splice(1,2, "b", "c")
// // console.log(removed);
// // console.log(arr);

// // let arr = new Array(1, 2, 40, 60);

// // arr.pop()
// // arr.push("khalil")
// // arr.push(function (name) {
// //     console.log("hello world");

// // });
// // console.log(arr);

// // let arr = [20, 40, 60, 70, 80, 90]

// // arr.splice(1, 2 , 50)
// // console.log(arr);

// // let fruits = ["apple", "mango", "banana", "strawberry", "cherry", "melon"];

// // slice ka method array ki copy banan ka kaam ata ha.Slice ka method main array ma change nahi krta

// // let newArr = fruits.slice(2 , 4);
// // console.log(newArr);

// // fruits.slice(2,5)
// // console.log(fruits);

// // let arr = [20 , 30 , 40 , 50, 60 , 70, 80 , 90 , 100];
// // let newarr = arr.slice(-4, -1)

// // console.log(newarr);

// // Array:   [a]  [b]  [c]  [d]  [e]
// // Index:    0    1    2    3    4
// // Pointer:        ^ start      ^ end
// // Grab →       [c] [d]

// // const arr = [20 , 30 , 40 , 50, 10];
// // const sr = arr.sort(function (a , b) {
// //     return a - b ;
// // });
// // console.log(sr);

// // let arr = [20 , 50 , 60, 70];

// // const netArr = arr.map(function (params) {
// //    if(params > 40) return 60;
// //    return "notReplaced"

// // });
// // console.log(netArr);

// // let arr = [60, 60, 100];

// // const ANS = arr.reduce(function (accumulator, val) {

// //     return accumulator + val

// // } , 0);

// // console.log(ANS);

// // const arr = [1, 2, 4, 5, 6, 7, 8];

// // const newAarr  = arr.filter(function (val) {

// //     if (val > 3) return true   ;

// // })

// // console.log(newAarr);

// // let drr = [2, 4, 6, 8];

// // const newA = drr.every((val) => {
// //   return val % 2 === 0;
// // });

// // console.log(newA);

// // let fullName = ["khalilullah", "sadique"];

// // let  [ firstName,   lastName] = fullName;
// // console.log(fullName);

// // let arr = [100, 20 , 3];
// // arr.sort()
// // console.log(arr);

// // let obj = {
// //   Name: "khalilullah",
// //   rollNumber: 401789,
// //   class: "web and advance mobile application developer"
// // };

// // // let bro = "Name"

// // // console.log(obj[bro]);

// // obj['Name']

// let student = {
//   name: "Ahmed",
//   age: 20,
//   address: {
//     city: "Karachi",
//     country: "Pakistan",
//   },
// };

// // Access and print the city

// student.address.city;

// ///////////////////////

// let school = {
//   name: "ABC School",
//   principal: {
//     name: "Mr. Ali",
//     contact: {
//       phone: "123-456",
//       email: "ali@school.com",
//     },
//   },
// };

// // Access and print the email

// school.principal.contact.email;
// //////////////////////////////////////////////

// let car = {
//   brand: "Toyota",
//   model: "Corolla",
//   specs: {
//     color: "white",
//     year: 2020,
//   },
// };

// // Add a new property "engine" with value "1.8L" inside specs
// car.specs.engine = "1.8L";
// console.log(car);
// /////////////////////////////////////////////////

// let person = {
//   name: "Sara",
//   hobbies: ["reading", "coding", "gaming"],
// };

// // Access and print the second hobby
// person.hobbies[2];
// ///////////////////////////////////////////////

// let company = {
//   name: "Tech Corp",
//   employees: [
//     { name: "John", role: "Developer" },
//     { name: "Jane", role: "Designer" },
//   ],
// };

// // Access and print Jane's role
// company.employees[1].role;
// /////////////////////////////////////////////////

// let user = {
//   username: "khalil123",
//   email: "khalil@email.com",
//   age: 25,
// };

// // Use destructuring to extract username and email into variables
// let { username, email } = user;

// console.log(username, email);
// ////////////////////////////////////////////////////

// let product = {
//   name: "Laptop",
//   price: 50000,
// };

// // Destructure and rename 'name' to 'productName'
// // product.productName = product.name;
// // delete product.name;

// let { name: productName, price } = product; //here is how to do it by using destructuring.

// //////////////////////////////

// let obj = {
//   name: "khalilullah",
//   rollNumber: 401789,
//   address: {
//     city: "Quetta",
//     postalCode: 83007,
//     email: "khalilullahsadique1334@gmail.com",
//     location: {
//       lng: 8.56,
//       lat: 3.6,
//     },
//   },
// };

// let {
//   email,
//   postalCode,
//   location: { lng, lat },
// } = obj.address;

// console.log(obj)

