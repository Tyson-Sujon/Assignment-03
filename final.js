/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here
valueOfArea = area / 2;
console.log(valueOfArea);

/** Problem -02 ( Cycle or Laptop ) */
var money = 25000;
//write your code here
if (money >= 25000) {
  console.log("Laptop");
} else if (money >= 10000) {
  console.log("Cycle ");
} else {
  console.log("Chocolate");
}
/** Problem -03 ( Medicine Planner ) */
var lastDay = 6;
//write your code here
for (let i = 1; i <= lastDay; i++) {
  if (i % 3 === 0) {
    console.log(String(i), "- medicine");
  } else {
    console.log(String(i), "- rest");
  }
}

/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here

let ext = fileName.split(".");
if (ext[0].includes("#") == true) {
  console.log("Store");
} else if (ext[1] == "pdf") {
  console.log("Store");
} else if (ext[1] == "docx") {
  console.log("Store");
} else {
  console.log("Delete");
}
/** Problem 05 - ( PH Email Generator )  */
var student = { name: "mewo", roll: 96, department: "cse" };
//write your code here

let emailID =
  student.name + student.roll + "." + student.department + "@ph.ac.bd";
console.log(emailID);

/** Problem 06 :  (Current Salary )  */

var experience = 3;
var startingSalary = 15000;
//write your code here

let Salary = startingSalary * (1 + 5 / 100) ** experience;
console.log(Salary.toFixed(2));
