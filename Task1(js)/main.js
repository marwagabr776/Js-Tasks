// function card() {
//   let Fullname = "Marwa Ahmed Gabr";
//   const brithYear = 2005;
//   let city = "Manzala";
//   let age = 2026 - brithYear;
//   let gender = "Female";
//   let salary = 10000;
//   let bonus = (10 / 100) * salary;
//   let tax = (5 / 100) * salary;
//   let net = salary + bonus - tax;
//   let monthly = net / 12;
//   let raise = salary + salary * (5 / 100);

//   let mycard = `
//       <div class= "card">
//          <h2>" My Personal Card "</h2>
//          %c<p>Full_Name : ${name}<p>
//            <p> Age : ${age}<p>
//            <p> City : ${city}<p>
//            <p> Gender : ${gender} </p>
//            <p> Net : ${net} </p>
//            <p> Salary : ${salary} </p>
//            <p> Monthly : ${monthly} </p>
//            <p> raise : ${raise} </p>
//            </div>
           
//         `;
//     document.write(mycard);
// }






// TODO #1: console.log with styling
console.log("%c Welcome Marwa", "color:purple ; font-size:20px");
// TODO #2: console.table
console.table(["Marwa", "Zyad","Mohamed", "Basmala"]);  //array of elements 
console.table([                                   // array of objects
  { name: "Mohamed", Age: 10 },
  { name: "Basmala", age: 18 },
  { name: "Marwa", Age: 20 }
]);

// TODO #3: warn & error
console.error("This Error");
console.warn("This Warning");

// TODO #4: variables
let fullName = "Marwa Gabr";
const birthYear = 2005;
let city = "Mansoura";
let age = 2026 - birthYear;

/*
  var is not respect the scope
  var => Variable Scope Drama [Added To Window object]
*/

// TODO #6: invalid names
// let 1name = "Marwa";
// let @name = "Marwa";
// let var = "Marwa";
// let My-name ="Marwa";

// TODO #7: typeof
console.log(typeof NaN); //number
console.log(typeof null); //object

// TODO #8: string with \n and \t
// legacy code
let legacyText = "Hello\tMarwa\nWelcome";
let templateStrings = `
Hello     Marwa
Welcome
`;

//TODO #9 : Concatenation
let card1 = "Name : " + fullName +"\n"+ "Age : " + (2026 - birthYear);
//TODO #10 : templat literals
let card2 = `Name : ${fullName} 
Age : ${2026 - birthYear}
City : ${city}`;

//TODO #11 :Calculation
let salary = 10000;
let bonus = salary * (10 / 100);
let tax = salary * (5 / 100);
let net = (salary + bonus) - tax;
let monthly = net / 12;
let raise = salary + salary * (5 / 100);

//TODO #12 : Card by Function
function generatecard() {
  let card = `
  <div>
  <h2>Name : ${fullName}</h2>
  <p>Age : ${age}</p>
  <p>City : ${city}</p>
  <p>Salary: ${salary}</p>
  </div>
  `;
  document.write(card);
  
}



