/**
 * Features      |       var        |      let       |     const
 * scope         |     Function     |     Block      |     Block
 * Reassingable  |       Yes        |      Yes       |      No
 * Redeclaration |       Yes        |      No        |      No
 * Hoisting      |       Yes        |    Yes(NI)     |   Yes(NI)
 * 
 * NI-->Not Initialized
 * 
 * For let and const-->Hoisting is allowed but
 * uninitialized means it lead to temporal dead zone.
 * 
 */

//automatically-->used upto version ES-5
a=10;
b=20;
console.log(a);
console.log(b);

//var--->used upto version ES-5
var a1=35;
var a2=45;
console.log(a1);
console.log(a2);

//let---->used from version ES-6
let name1="Tehi";
let age= 19;
console.log(name1);
console.log(age);

//const---->used from version ES-6
const PI=3.14;
const APT_KEY="tehiignanaraj@99887766$"
console.log(PI);
console.log(API_KEY);

/**
 * Most frequently used variable in javascript is const
 */