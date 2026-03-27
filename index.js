let number = 234;

console.log(number % 2 === 0);

if (number % 2 === 0 && number % 5 === 0) {
  console.log("ikofa 2 ze da ikofa 5 ze");
} else {
  console.log("ar ikofa arcertze");
}

let hasCard = true;
let PIN = 632;
let balance = 3453;

if (hasCard === true) {
  if (PIN === 6324) {
    if (balance >= 100) {
      console.log("Withdraw allowed");
    } else {
      console.log("Not enough money");
    }
  } else {
    console.log("Wrong PIN");
  }
} else {
  console.log("No card");
}
