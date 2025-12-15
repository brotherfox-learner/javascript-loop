// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore = Infinity;
// Start coding here
//1
for(let i = 0; i < scores.length; i++){
    if(scores[i] < minScore){
        minScore = scores[i]
    }
}
console.log(minScore);

// //2
// for(let score of scores){
//     if(score < minScore){
//         minScore = score
//     }
// }
// console.log(minScore);

// //3
// for(let score of scores){
//    minScore = score < minScore ? score : minScore
// }
// console.log(minScore);

// // 4
// minScore = Math.min(...scores)
// console.log(minScore);
