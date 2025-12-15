// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// // Start coding here 
for(let char of companyName){
    reversedCompanyName = char + reversedCompanyName
}
console.log(reversedCompanyName);

// //2
// for(let i = companyName.length - 1; i >= 0; i--){
//     reversedCompanyName += companyName[i] 
// }
// console.log(reversedCompanyName);

// //3
// let reversedCompanyName = companyName.split('').reverse().join('');

// //4
// reversedCompanyName = companyName.split('').reduce((total, cur)=>cur + total,'')
// console.log(reversedCompanyName);

