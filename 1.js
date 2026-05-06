// double
// let a=12;
// console.log(a==12);

 //array
//  let a=[12,14,13,"vishal","ram"];
//  console.table(a);

//object
// let obj={
//     "name":"vishal" ,//jsonformet
//     "age":"12"
// }
//  console.table(obj);

//function
// const Add = function(a,b){
//     console.log("i am vishal");
//     return a+b;
// }

// console.log(Add(12,17));

let i = 1;
while (i <= 5) {
    let space = 1;
    let pattern = "";

    while (space <= 5 - i) {
        pattern += " ";
        space++;
    }

    let star = 1;
    while (star <= (2 * i - 1)) {
        pattern += "*";
        star++;
    }

    console.log(pattern);
    i++;
}
 
