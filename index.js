//abdalrahman ahmed khedr --- C48 Node.js Mon&Thurs 8:30Pm (Online) ---assignment 1
//====================================

//==============part 1================

//=================q1=================

//let s="123"
//console.log(Number(s)+7);

//=================q2=================
//let falsey=false;
//let value=0
//if(falsey==value){
//    console.log("invalid");
//}
//else{
//    console.log("valid");
//    
//}
//=================q3=================
//for(let i=0;i<=10;i++){
//    if(i%2==0){
//        continue;
//    }
//    console.log(i);
//    
//}
//=================q4=================
//const arr=[1,2,3,4,5]
//const even_arr=arr.filter(check_even)
//console.log(even_arr);
//
//function check_even(n){
//    return n%2==0
//}
//=================q5=================
//const arr1=[1,2,3]
//const arr2=[4,5,6]
//const merged_arr=[...arr1,...arr2]
//console.log(merged_arr);
//
//=================q6=================
//let day=6
// switch(day){
//     case 1:
//         console.log("sunday");
//         break;
//     case 2:
//         console.log("monday");
//         break;
//     case 3:
//         console.log("tuesday");
//         break;                
//     case 4:
//         console.log("wednesday");
//         break;
//     case 5:
//         console.log("thrusday");
//         break;
//     case 6:
//         console.log("friday");
//         break;
//     case 7:
//         console.log("saturday");
//         break;
//     default:
//         console.log("enter a number between 1 and 7");
//                        
// }
//=================q7=================
// const arr=["a","ab","abc"]
// const arr_length=arr.map(get_length)
// console.log(arr_length);

// function get_length(s){
//     return s.length
// }
//=================q8=================
// let value=30
// console.log(div_by_3_and_5(value));

// function div_by_3_and_5(n){

//     if(n%3==0 && n%5==0){
//         return n + " is divisible by both"
//     }
//     else{
//         return n + " is not divisible by 3 and 5"
//     }
// }
//=================q9=================
// let sqr=(x)=>{return x*x}

// console.log(sqr(10));
//=================q10=================
// let user = {
//     name: "ahmed",
//     age: 25,
// }

// function des(x) {
//     let { name, age } = x

//     console.log(`${name} is ${age} years old`);

// }

// des(user)
//=================q11=================
// function sum(...y){
//     return y.reduce((a,b)=>{return a+b})
    
// }
// console.log(sum(2,2,2,2,2));
//=================q12=================
// function success(){
//     return new Promise((s,e)=>{
//         setTimeout(()=>{
//             s()
//         },3000)
//     })
// }

// success().then((suc)=>{
//     console.log("success");
// })
//=================q13=================
// arr=[1,2,3,4,5,6,7]
// function get_biggest(x){

//     let y=x.toSorted((a,b)=>{return b-a})
//     return y[0]
    
// }
// console.log(get_biggest(arr));
//=================q14=================
// let users={
//     name:"ahmed",
//     age:25
// }
// for (const element in users) {
//     console.log(element);
    
// }
//=================q15=================
// let essay="batman is bruce wayne"
// function splitter(x){
//     return essay.split(" ")
// }
// console.log(splitter(essay));
//=====================================
