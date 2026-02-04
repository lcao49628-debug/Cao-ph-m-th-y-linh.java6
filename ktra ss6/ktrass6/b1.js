let people = ["Quý" , "Nam" , "Hùng" , "Nam"];

let students = people;



console.log("Mảng students:", students);

let daoNguoc = students.reverse();
console.log(`Mang sau khi dao nguoc la: ${daoNguoc}`);


if (students.includes("Lan")) {
  console.log("Tên Lan tồn tại trong mảng");
} else {
  console.log("Tên Lan không tồn tại trong mảng");
}


let pos = students.indexOf("Nam");
console.log(`Vi tri dau tien cua phan tu la: ${pos}`);