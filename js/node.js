

/* 1*/

var userName = window.prompt("Please enter your name:", "please enter your name here");
var userAge = window.prompt("Please enter your age:", "please enter your age here");

console.log("Hello " + userName +"!" + " You are " + userAge + " years old" + " and you were born around " + (2026 - userAge));







/*2*/


var num = Number(window.prompt("Enter a number: "));

var usd = (num / 47.22).toFixed(2);
var eur = (num / 54.35).toFixed(2);
var gbp = (num / 61.95).toFixed(2);

console.log(num + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");







/*3*/




var num =window.prompt("Enter a number");
if (num % 2 === 0) {
    console.log(num + " is an even number");
} else {
    console.log(num + " is an odd number");
}








/*4*/





var hours = window.prompt('What is the current hour?');

if (hours <11) {
console.log("Good morning!");


}

else if (hours < 18) {
console.log("Good afternoon!");
} else {
console.log("Good evening!");
}







/*5*/






var score1 =window.prompt("Enter your score for subject 1:");
var score2 =window.prompt("Enter your score for subject 2:");
var score3 =window.prompt("Enter your score for subject 3:");

sum = Number(score1) + Number(score2) + Number(score3);

average = sum / 3;

if (average >= 50) {
    console.log("Average: " + average.toFixed(2) +  ","  + " Status: Pass");
} else {
    console.log("Average: " + average.toFixed(2) +  ","  + " Status: Fail");
}






/*6*/





var num1 = window.prompt("Enter a number1: ");
var num2 = window.prompt("Enter a number2: ");
var operator = window.prompt("Enter an operator (+, -, *, /): ");


console.log((num1 + " " + operator + " " + num2 + " = " + eval(num1 + operator + num2)));







/*7*/





var num = window.prompt("Enter a number:");

for (var i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = "  +  (num * i)+"\n");
}










/*8*/






var user= prompt("Enter your name: ");

for(var i = 2; i <= 10; i+=2) {
    console.log(i);

}








/*9*/







var num = Number(window.prompt("Enter a number:"));
var result = 120;

for (var i = 1; i <= num; i++) {
  result *= i;
}

console.log(result);






/*10*/






  

var n = 1;
while(n*n<=50) {
  n++;
}
console.log(n);









/*11*/







var num1 = window.prompt("Enter a number1:");
var num2 = window.prompt("Enter a number2:");


[num1, num2]=[num2, num1];

console.log("After Swapping: num1="+num1+", num2="+ num2);








/*12*/








var age = window.prompt("Enter your age:");
var hasticket = window.prompt("Do you have a ticket? (yes/no)");
if (age >= 18 || hasticket== "yes") {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");

}















/*13*/






var a = Number(window.prompt("Enter the first number:"));
var b = Number(window.prompt("Enter the second number:"));
var c = Number(window.prompt("Enter the third number:"));

if (a > b) {
  if (a > c) {
    console.log("Largest number is: " + a);
  } else {
    console.log("Largest number is: " + c);
  }
} else {
  if (b > c) {
    console.log("Largest number is: " + b);
  } else {
    console.log("Largest number is: " + c);
  }
}








/*14*/




var hours = window.prompt("Enter the number of hours worked: ");
var rate = window.prompt("Enter the hourly rate: ");

var regular = hours * rate;
var overtime = 0;

if (hours > 40) {
 hoursOver = hours - 40;
 regular = 40 * rate;
 overtime = hoursOver * rate * 1.5;

 console.log("Regular: $" + regular +"," + " Overtime: $" + overtime +"," + " Total: $" + (regular + overtime));
} else {
      console.log("Regular: $" + regular +"," + " Overtime: $" + overtime +"," + " Total: $" + (regular + overtime));
}







/*15*/





var weight = Number(window.prompt("Enter your weight:"));
var height = Number(window.prompt("Enter your height:"));

var bmi = weight / (height * height);
var result = bmi.toFixed(2);

if (bmi < 18.5) {
  console.log("BMI: " + result + " - Underweight");
} else if (bmi >= 18.5 && bmi <= 24.9) {
  console.log("BMI: " + result + " - Normal weight");
} else if (bmi >= 25 && bmi <= 29.9) {
  console.log("BMI: " + result + " - Overweight");
} else {
  console.log("BMI: " + result + " - Obese");
}








/*16*/





var amount = Number(window.prompt("enter a number"));
var tax = amount * 0.10;

if (amount > 100) {
  var discount = amount * 0.05;
  var final = amount + tax - discount;
  console.log("Subtotal: " +"$"+ amount + ", Tax: " +"$"+ tax + ", Discount: " +"$"+ discount + ", Final: " +"$"+ final);
} else {
  var discount = 0;
  var final = amount + tax - discount;
  console.log("Subtotal: " +"$"+ amount + ", Tax: " +"$"+ tax + ", Discount: " +"$"+ discount + ", Final: " +"$"+ final);
}








/*17*/





var operation = Number(window.prompt("Enter operation:"));

switch (operation) {
    case 1:
        var currentBalance = Number(window.prompt("Enter current balance:"));
        console.log("Your balance is: $" + currentBalance);
        break;

    case 2:
        var amount = Number(window.prompt("Enter amount:"));
        var currentBalance = Number(window.prompt("Enter current balance:"));
        var newBalance = currentBalance - amount;
        console.log("Withdrew $" + amount + ". New balance: $" + newBalance);
        break;

    case 3:
        var amount = Number(window.prompt("Enter amount:"));
        var currentBalance = Number(window.prompt("Enter current balance:"));
        var newBalance = currentBalance + amount;
        console.log("Deposited $" + amount + ". New balance: $" + newBalance);
        break;

    default:
        console.log("Invalid");
        break;
}








/*18*/





for (var i = 1; i <= 100; i++) {
  if (i % 3 == 0 && i % 5 == 0) {
    console.log("FizzBuzz ");
  } else if (i % 3 == 0) {
    console.log("Fizz ");
  } else if (i % 5 == 0) {
    console.log("Buzz ");
  } else {
    console.log(i + " ");
  }
}






/*19*/





var rows = Number(window.prompt("Enter number of rows"));

var result = "";

for (var i = 1; i <= rows; i++) {
    for (var j = 1; j <= i; j++) {
        result += "*";
    }

    result += "\n";
}

console.log(result.trim());








/*20*/





var rows = Number(window.prompt("Enter number of rows"));

var result = "";

for (var i = 1; i <= rows; i++) {
    var line = "";

    for (var j = 1; j <= rows - i; j++) {
        line += " ";
    }

    for (var k = 1; k <= i; k++) {
        line += "*";
    }

    result += line;

    if (i < rows) {
        result += "\n";
    }
}

console.log(result);





