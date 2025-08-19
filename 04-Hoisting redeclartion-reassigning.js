/**
 * Why use or Avoid var?
 * var is considered less safe than let vor const due
 * to its function scope and re-declaration ability.
 * 
 */

//Redeclaration and Re-assigning
var data;//declaration
data="info1";//assigning
var data;//redeclaration
data="info2";//reassigning
console.log(data);

let a;//declaration
//let a//redeclaration
a=12;//assigning
a=98;//reassigning

const PI=3.14;
//const PI=3.14;


//Hoisting
console.log(name1);//undefined
var name1;
console.log(name1);

let name2="Alan"
console.log(name2);

const PI1=3.14;

//Function scope and Block scope
/**
 * Function scope:
 * Syntax:
 * Function function_name(){
 *       statement; 
 * }
 * function_name();-->function call
 * 
 * Block scope:
 * Syntax:
 * function function_name(){
 *       if(condition){
 *      statement;----->block scope
 *     }
 * }
 */

//Hoisting with function
greet();
function greet(){
    console.log("Hello");
}

//Hoisting with Function Expression
//sayHello();//uncaugth TypeError: sayHello
var sayHello=function(){
    console.log("Function Expression")
}
sayHello();

//Real-Time example
function processData(){
    if(true){
        console.log(data);//undefined
        var data="Data Loaded";
        console.log(data);//Data Loaded
    }
}
processData();

//Re-Declaration with function scope
function test(){
    var data1=25;
    var data2=35;
    console.log(data1);
}
test();

//Re-declaration with Different scope
let num1=10;
{
    let num1=20;
    console.log(num1);
}
console.log(num1);//10

//re-assigning in array using const
const arr=[1,2,3];
arr[0]=10;
console.log(arr);//[10,2,3]

//Reassigning properties in const objects
const obj={name: "Tehi",age: 19};
obj.age=20;
console.log(obj);

//Reasasigning in loops
let sum=0;
for(i=1;i<=5;i++){
    sum+=i;//reassign sum in each iteration
}
console.log(sum);//15











































