// let i=1;
// while(i<=10){
//     console.log(i);
//     i++;
// }
// do while loop

//sum 
// let i=1;
// let sum=0;
// while(i<=100){
//     sum=sum+i;
//     i++;
    
// }
//  console.log(sum);

//factorial of 5
// let fact=1;
// let i=1;
// while(i<=5){
//     fact=fact*i;
//     i++;
// }
// console.log(fact);

//right trangle star
// let i=1;
// while(i<=5){
//     let star=" ";
//     let j=1;
//     while(j<=i){
//         j++;
//         star=star+"* ";
//     }
//     console.log(star);
//      i++;
    
// }


//reverse trangle star
// let i=5;
// while(i>=1){
//     let star=" ";
//     let j=1;
//     while(j<=i){
//         j++;
//         star=star+"* ";
//     }
//     console.log(star);
//      i--;
    
// }

//center trangle star
let i=1;
while(i<=5){
    let star=" ";
    let j=1;
    while(j<=5-i){
        j++;
        star=star+" ";
    }
    let k=1;
    while(k<=(2 * i - 1)){
        star=star+"* "
        k++;
    }
    console.log(star);
    i++;
    
}