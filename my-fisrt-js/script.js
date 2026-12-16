console.log("error");
document.getElementById("title").textContent = "Hello from Javascript!";
document.getElementById("myButton").addEventListener("click", () => {
  document.getElementById("message").textContent = "You clicked the button!";
});

const userName = "Joanna";
let age = 27;
const isStudent = true;
console.log(userName);
console.log(age);
console.log(isStudent);
age = age + 1;
console.log(age);
//userName = "iwanna";

let favoriteColor;
console.log(favoriteColor);

let selectedCourse = null;
console.log(selectedCourse);

const student = {
  name: "John",
  age: 27,
  city: "Thessaloniki",
};
console.log(student.city);

const hobbies = ["crochet", "coding", "series"];
console.log(hobbies[0]);
console.log(hobbies[2]); // console.log(hobbies[hobbies.length -1]) or console.log(hobbies.at(-1))

document.getElementById("myButton1").addEventListener("click", () => {
  let onoma = document.getElementById("nameBox").value;
  console.log(onoma);
});

console.log("exercise page 59");
let price = 12;
let quality = 13;
let total = price * quality;
console.log(total);
total += 5;
console.log(total);

quality++;
console.log(quality);

const even = quality % 2;
if (even == 0) {
  //alert("Quantity is even!"); bale click event
} else {
  //alert("Quantity is odd");
}

//Cinema Ticket Checker

let ageCi = 16;
const hasTicket = true;
const isStudentCi = false;

console.log(`The age is ${ageCi >= 18}ly older than 18`);

console.log(`The age ${ageCi === 16}ly strictly equal to 16`);

console.log(`The age ${ageCi === "16"}ly strictly equal to 16`);

console.log(`${ageCi >= 18 && hasTicket}ly is 18 or older and has a ticket`);

console.log(`${isStudent || ageCi < 18}ly you have a discount`);

console.log(`${!hasTicket}ly you don't have a ticket`);

ageCi = 21;
console.log("Age changed to 21");

console.log(`The age is ${ageCi >= 18}ly older than 18`);

console.log(`The age ${ageCi === 16}ly strictly equal to 16`);

console.log(`The age ${ageCi === "16"}ly strictly equal to 16`);

console.log(`${ageCi >= 18 && hasTicket}ly is 18 or older and has a ticket`);

console.log(`${isStudent || ageCi < 18}ly you have a discount`);
