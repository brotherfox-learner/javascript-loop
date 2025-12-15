// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here
for (let i = companyName.length - 1; i >= 0; i--) {
    reversedCompanyName = reversedCompanyName + companyName[i];
}

console.log(reversedCompanyName);

//let i = ตัวแปร ลบ ด้วย 1 ; i มากกว่าเท่ากับ 1 (จากปกติ ต้องน้อยกว่า) ; i-- คือไม่บวกเพิ่มแต่เป็น - ไปเลื่อย ๆ 