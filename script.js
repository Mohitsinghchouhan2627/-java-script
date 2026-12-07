
//////////////////////////////////variables and declaration in javascript////////////////////////


// to learn the data we use variables in javascript. 
// Variables are used to store data values.
// In javascript we have three keywords 
// to declare variables :- var ,let ,const -line-by -line

var username = "MOHIT"; 
var a = 10;
let a = 20;
const a = 25;
 
var a;
let a;

// declaration and intialization of variable

var a; // declation of variable (if you make a variable but not assign any value to it then it is called declaration of variable)
var a = 10; // declare and intialization of variable (itialize means when you gave the first value to the variable then it is called initialization of variable) 

// the same happens with let as well )

var a = 12;
var a = 13;

// whenever we make a variable with var 
// voh usee window me add hota hay 
// function scoped hota hay
// aap firse declare kar sakte ho same name se and error nahi aayega
// let is sfaer than var 
// const ki value kabhi nahi badlegi 
// let ka name ham badal sakte hay 

// const me value badle ki koshish kari so it will gave me a error 
 
// difference between var, let and const in hinglish 

//var	Variable declare karta hai	Yes
//let	Variable declare karta hai	Yes
//const	Constant declare karta hai	No

var name = "Mohit";
name = "banna"; // Allowed

let age = 19;
age = 20; // Allowed

const country = "India";
country = "USA"; // Error

//var – Value change kar sakte ho aur same variable dobara declare kar sakte ho.

//let – Value change kar sakte ho, lekin same variable dobara declare nahi kar sakte.

//const – Value change ya reassign nahi kar sakte.

// scope a new topic in javascript. Scope ka matlab hota hai ki aapke variable ko kaha se access kiya ja sakta hai. There are two types of scope in javascript: Global scope and Local scope.

//////////////////// scope in javascript ////////////////////////
  // there ar three (global,block,function)

  // var is a functionnal scoped variable 
 var a = 123; // it is a global variable because it is declared outside of any function or block. It can be accessed from anywhere in the code.
{
 let a =12; // agar aapne variable let se banaya hay 
 //  // to yeh hota hay blocked scoope variable


// this called a block scope 
// because it is declare inside the curly braces {}. 
// It can only be accessed within this block.
}

///////////////////////// Reassignment and redeclaration of variable in javascript ////////////////////////

// reasinment matlab vapis se value dena 

var a = 11;
a = 22; // reassigning the value of variable a to 12

let b = 12;
b = 22; // reassigning the value of variable b to 13

//redclare means firse declare karna matlab 
//vapis se var ka ya let ka use karna declare kis se hota hay key woed say 
// agar aapne wapis var likh diya to app declare kar rahe ho 
// or agar aapne same name se abna diya to app redeclare kar rahe ho
// ye allowed hay java script me vra se aap firse same variable bana sakte ho 
 
var a = 233;

// lekin agar ye let se karne ki koshish kari to error aayega
let b = 233;
let b = 233; // error aayega


// to redeclaration possible with var 
// but redclaration is not possible with let 


///////////////////////////////temporal dead zone in javascript//////////////////////////
// temporal dead zone ka matlab hota hay ki aapne variable ko declare to kar diya hay 
// lekin aapne usko initialize (variable ko pehli value dena intialize ) nahi kiya hay 
// aur aap usko use karne ki koshish kar rahe ho 
// to aapko error milega , interview imp question 
 


console .log(a); // error aayega


let a = 10;


///// jab aap a banate ho with let aapka javascript ye samajhta hay ki aapne variable banaya hay lekin aapne usko initialize nahi kiya hay///
///// or yaho hay tdz (temporal dead zone ) utna area jitne mein js ko pata hai ki variable exist karta hay par wo aapko value nahi de skata///
// variable banne ke upper jitna space hay vahi temporal dead zone hay us variable ka 
// or ye sirf let aur const ke sath hota hay var ke sath nahi 




//ham iske just pehle ek console log laga rahe hay is se ham value print kar skate hay 

// is se error aayga ,duniya ki kisi bhi language me error aayga 
// kyoki error ye hoga ke error defined nahi hay not defined ka error aayga 
// kyoki aap value pehle mang rahe ho aur intialize baad me kar rahe ho
//it means bacche ka naam karan pehle hojaraha hay or baccha badd me paida ho rha
//  hame ye hi nahi pata baccha konsa hay ladka hay ladki but fir bhi naaam karan pehle ho jaraha hay 

// aap yaha pe kya keh rahe ho a ki value print karo or phir aap bata rhae ho a kon hay 
// console.log(a); // error aayega



////////////////// hoisting impact per type of variable in javascript ////////////////////////
// ek variable ko jab js me banate hay jab vo variable do hisso me tut jata hay 
// and uska declare part upar chala jata hai 
// and uska intialize part neche reh jjata hay 


var a = 12;

// variable ki line ese tutti hay 

var = undefined; // declare part upar chala gaya
a = 12; // intialize part neche reh gaya  

var -> hoist ->-> undefined 
let -> hoist ->-> temporal dead zone
const -> hoist ->-> temporal dead zone



// hoisting ka matlab hota hay ki aapne variable ko declare to kar diya hay 
// lekin aapne usko initialize (variable ko pehli value dena intialize ) nahi kiya hay
// aur aap usko use karne ki koshish kar rahe ho 
// to aapko error milega , interview imp question



/////////////////////////////////Go toward the confusion in javascript//////////////////////////

console.log(nm);
var nm = "mohit";


var nm = undefined;
console.timeLog(nm);
nm = "mohit";


///////// is me nm ki value undefined hogi /////////


console.log(age);
let age = 25;

 
let age = undefined;
console.log(age);
age = 25;

// ye aapko refrence error me resolve hoar milega 
// refrence error :- cannot accesee 'age' before intialization


////////////but here is temporal dead zone was activated/////////////


//question 3 









          