// console.log("Welcome to Apna College !");
// console.log("Parineeti Jain !");
// console.log("I love java script !");
// fullName="Parineeti Jain";
// fullname123="Shruti Jain"
// age=24;
// price =99.9;
// x=null;
// y= undefined;
// radius=14;
// isfollow=false;
// console.log(fullName)
// console.log(age)
// console.log(price)
// console.log(x)
// console.log(y)
// console.log(radius)
// console.log(isfollow)
// console.log(fullname)
// let fullName ="tony statrk"; 
// let age =24;
// let totalprice = 1000;
// console.log(fullName);
// //  var use nhi  krte hai purana bhi hai let use krte hai or const use krte h let me redeclared to nhi krte hai lekin update kr sakte hai lekin const mein dono nhi kr sakte h
// const a =10;
// console.log(a);
// //  var ko global scope variable melikh sakte hai lekin let and const jo hota ahi bo block scope var hota hai block scope var curly brcakets hote iske undre hi likhte or ek block ke nader ek hi value de sakte usse jyada mein error aata ahain or new value ke liye new block bana saktee hai
//  {
//     let a= 5;
//     console.log(a)
//  }
// let age = 24;//number
// let price = 100;// when we inspect it in the output page so after typing age it will reflect the age and also teel the "typeof age" like number
// let fullName ="Parineeti Jain"//string
// isFollow = t="True";//boolean
// let x = "null";//object 
// let x;//undefined
// console.log(x);//undefined
//bigint let x= BigInt ("123")ouput mei end mein n aata hai
//symbol let y = Symbol("Hello");
// const student = {// you cant change anything in constanat you can only change the keys , we can only update the obj key and let can also update but not the const 
//    fullName : "Pari Jain",
//    age : 19,
//    cgpa : 7.5,
//    isPass : true
// };
// student["age"]=student["age"] +1
// console .log (student["age"])//get dircet output of perticular value

//problem no 1
// const product = {
//    title: " Ball Pen",
//    rating:4,
//    offer: 5,
//    price:270
// };
// console.log(product);
// console.log("hello world");
// console.log("helllo world");
let boxes = document.querySelectorAll(".box");
let resetBtn= document.querySelector("#reset-btn");

let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-Container");
let msg = document.querySelector("#msg");
let turnO =true; // player x ,player y
// let arr =["apple","banana","grapes"];
// //2d array
// let arr2 =[
//     ["apple","banana","grapes"],
//      ["potato","tomato","mashroom"],
//      ["pants","shirts" ,"shorts" ]
//     ];
 const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
 ];
 const resetGame = ()=>{
    turnO =true;
    enableBoxes();
    msgContainer.classList.add("hide");

 }
 boxes.forEach((box)=>
 {
 box.addEventListener("click",() => {
    console.log("box was clicked");
    if(turnO) { //playero
        box.innerText = "O";
        turnO = false;
    } else {//playerx
         box.innerText = "X";
         turnO = true;
    }
    box.disabled = true;
    checkWinner();
 });
});
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
    const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

 const checkWinner = () => {
    for( let pattern of winPatterns){
        //  console.log(pattern[0],pattern[1],pattern[2]);
        // console.log(boxes[pattern[0]].innerText,
        //     boxes[pattern[1]].innerText,
        //     boxes[pattern[2]].innerText);
    
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
    if(pos1Val !="" && pos2Val !="" && pos3Val !=""  ){
    if(pos1Val === pos2Val && pos2Val === pos3Val){
        console.log("winner",pos1Val);
        showWinner(pos1Val);
         }
       }
    }
 };
 newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);