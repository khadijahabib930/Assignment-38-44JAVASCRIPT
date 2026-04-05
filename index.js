//  Question 1 
function power(a, b) {
    let result = 1;
    for (let i = 1; i <= b; i++) {
        result = result * a;
    }
    return result;
}

console.log(power(2, 3)); 

// Question 2

function checkYear() {
    let year = document.getElementById("year").value;

    if (year % 4 == 0) {
        if (year % 100 == 0) {
            if (year % 400 == 0) {
                document.getElementById("result").innerText = "Leap Year";
            } else {
                document.getElementById("result").innerText = "Not Leap Year";
            }
        } else {
            document.getElementById("result").innerText = "Leap Year";
        }
    } else {
        document.getElementById("result").innerText = "Not Leap Year";
    }
}


//Question 3

function calculateS(a, b, c) {
    return (a + b + c) / 2;
}

function calculateArea(a, b, c) {                                          //S = (a + b + c) / 2                                                                  //Area = √[ S × (S − a) × (S − b) × (S − c) ]
 let S = calculateS(a, b, c);                                                //Area = [ S × (S − a) × (S − b) × (S − c)
 let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
    return area;
}
let result = calculateArea(3, 4, 5);
console.log("area of triangle: " + result);


// Question 4

function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}


function percentage(m1, m2, m3) {
    let total = m1 + m2 + m3;
    return (total / 300) * 100; 
}




// Question 5

function myIndexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i; // Return index if found
        }
    }
    return -1; // Return -1 if not found
}

function findIndex() {
    let str = document.getElementById("string").value;
    let char = document.getElementById("char").value;

    if (char.length !== 1) {
        document.getElementById("result").innerText = "Please enter only one character!";
        return;
    }

 let index = myIndexOf(str, char);
    document.getElementById("result").innerText = "Index: " + index;
}



// question 6
function removeVowels(sentence) {
    let result = "";

    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i].toLowerCase();

        if (ch !== 'a' && ch !== 'e' && ch !== 'i' && ch !== 'o' && ch !== 'u') {
            result += sentence[i];
        }
    }

    return result;
}

function remove() {
    let text = document.getElementById("text").value;
    document.getElementById("result").innerText = removeVowels(text);
}


// question 7

function countPairs(str) {
    let count = 0;

    for (let i = 0; i < str.length - 1; i++) {
        let a = str[i].toLowerCase();
     let b = str[i + 1].toLowerCase();

        switch (a) {
         case 'a':
          case 'e':
         case 'i':
          case 'o':
          case 'u':

                switch (b) {
                  case 'a':
                   case 'e':
                   case 'i':
                   case 'o':
                  case 'u':
                        count++;
      }
     }
    }
    return count;
}
console.log(countPairs("Pleases read this application and give me gratuity"));



// question 8

// meters
function meters(km) {
    return km * 1000;
}

// feet
function feet(km) {
    return km * 3280.84;
}

// inches
function inches(km) {
    return km * 39370.1;
}

// centimeters
function cm(km) {
    return km * 100000;
}

// main function
function main() {
    var km = 5; 

    console.log("Meters: " + meters(km));
    console.log("Feet: " + feet(km));
    console.log("Inches: " + inches(km));
    console.log("Centimeters: " + cm(km));
}
// call
main();

// question 9


function calculateOvertime() {
    // Get the value from the input field
    var hours = parseInt(document.getElementById("hours").value);

    if (isNaN(hours) || hours < 0) {
        document.getElementById("result").innerText = "Please enter a valid number of hours.";
        return;
    }
  var overtimePay = 0;
    if (hours > 40) {
        overtimePay = (hours - 40) * 12;
    }

    document.getElementById("result").innerText = "Overtime Pay: Rs " + overtimePay;
}
// question 10

        function calculateNotes() {
            var amount = parseInt(prompt("Enter amount to withdraw:"));
            if (isNaN(amount) || amount < 0) {
                alert("Please enter a valid positive amount.");
                return;
            }
 var hundreds = Math.floor(amount / 100);
     amount = amount % 100;
 var fifties = Math.floor(amount / 50);
  amount = amount % 50;
var tens = Math.floor(amount / 10);
  amount = amount % 10; 
  alert(`You will have:\n${hundreds} hundred notes\n${fifties} fifty notes\n${tens} ten notes`);
        }
 calculateNotes();



