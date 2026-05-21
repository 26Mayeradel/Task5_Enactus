// Get student information from user input
let studentName = String(prompt("Enter name:"));
let studentAge = Number(prompt("Enter age:"));
let studentGrade = Number(prompt("Enter grade:"));
let favoriteSubject = String(prompt("Enter favorite subject:"));

if(studentAge >=18){
    document.getElementById("state").innerHTML = "Status: You are an adult.";
} else{
    document.getElementById("state").innerHTML = "Status: You are a minor.";
}

document.getElementById("name").innerHTML = studentName;
document.getElementById("age").innerHTML = "Age: "+studentAge;
document.getElementById("grade").innerHTML = "Grade: "+studentGrade;
document.getElementById("fav-subj").innerHTML = "Favorite Subject: "+favoriteSubject;

// Using Operations

document.getElementById("op1").innerHTML = "(5 + 3) = " + (5 + 3);
document.getElementById("op2").innerHTML = "(10 - 4) = " + (10 - 4);
document.getElementById("op3").innerHTML = "(6 * 7) = " + (6 * 7);
document.getElementById("op4").innerHTML = "(20 / 5) = " + (20 / 5);
document.getElementById("op5").innerHTML = "(20 % 5) = " + (20 % 5);
document.getElementById("op6").innerHTML = "(10 > 5) = " + (10 > 5);
document.getElementById("op7").innerHTML = "(10 < 5) = " + (10 < 5);
document.getElementById("op8").innerHTML = "(10 === 10) = " + (10 === 10);
document.getElementById("op9").innerHTML = "(10 == '10') = " + (10 == "10");
document.getElementById("op10").innerHTML = "(10 === '10') = " + (10 === "10");
document.getElementById("op11").innerHTML = "(10 !== 5) = " + (10 !== 5);
document.getElementById("op12").innerHTML = "(true && false) = " + (true && false);
document.getElementById("op13").innerHTML = "(true || false) = " + (true || false);

// Using typeof operator & Console.log

console.log("Type of studentName: " + typeof studentName);
console.log("Type of studentAge: " + typeof studentAge);
console.log("Type of studentGrade: " + typeof studentGrade);
console.log("Type of favoriteSubject: " + typeof favoriteSubject);

// Button alert

document.getElementById("Click").addEventListener("click", function() {
    alert("Keep Going!");
});