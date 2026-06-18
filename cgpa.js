function calculateCGPA() {

 let sem1 = Number(document.getElementById("sem1").value);
let sem2 = Number(document.getElementById("sem2").value);
let sem3 = Number(document.getElementById("sem3").value);
let sem4 = Number(document.getElementById("sem4").value);
let sem5 = Number(document.getElementById("sem5").value);
let sem6 = Number(document.getElementById("sem6").value);
let sem7 = Number(document.getElementById("sem7").value);
let sem8 = Number(document.getElementById("sem8").value);

let cgpa = (sem1 + sem2 + sem3 + sem4 + sem5 + sem6 + sem7 + sem8) / 4;

document.getElementById("result").innerText ="Your CGPA is: " + cgpa.toFixed(2);

}