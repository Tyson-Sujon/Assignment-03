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
