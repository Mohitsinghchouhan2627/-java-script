
//JavaScript keywords woh special words hain jinka JavaScript mein pehle se ek fixed meaning aur purpose hota hai.

//Neeche har keyword ka simple Hinglish meaning aur use diya hai.
//1. Variables (Data store karna)//
//Keyword	Hinglish meaning/
//var	Variable banana (old method)//
//let	Aisa variable banana jiski value badal sakte hain//
//const	Aisa variable banana jise dobara reassign nahi kar sakte//

//2. Conditional Statements (Condition check karna)
//Keyword	Hinglish meaning
//if	Agar condition true hai
//else	Agar condition false hai
//switch	Multiple conditions mein se ek choose karna
//case	Switch ke andar ek particular condition
//default	Jab koi bhi case match na ho

//Example:
//let age = 19;

if (age >= 18) {
  console.log("You can vote");
} else {
    console.log("You cannot vote");
}


//3. Loops (Code ko baar-baar chalana)
//Keyword	Hinglish meaning
//for	Code ko fixed ya controlled repetitions mein chalana
//while	Jab tak condition true hai, code chalate rehna
//do	Pehle code execute karna, phir condition check karna
//break	Loop ko turant rok dena
//continue	Current round skip karke next round par jaana

//4. Functions (Reusable code banana)
//Keyword	Hinglish meaning
//function	Function banana
//return	Function se result wapas bhejna
//async	Asynchronous function declare karna
//await	Promise ke result ka wait karna

//Example:
//function add(a, b) {
//    return a + b;
//}

//console.log(add(10, 20));


//Output: 30
//5. Error Handling (Code ki errors handle karna)
//Keyword	Hinglish meaning
//try	Jis code mein error aa sakta hai, use test karna
//catch	Error aane par use handle karna
//finally	Error aaye ya na aaye, ye block execute hota hai
//throw	Khud se error generate karna

//6. Objects and Classes (Structured data aur blueprints)
//Keyword	Hinglish meaning
//class	Objects banane ka blueprint
//extends	Ek class ko doosri class se inherit karwana
//constructor	Object create hote waqt initialize karne wala special methods/uper	Parent class ke constructor ya methods ko access karna
//new	Naya object ya instance banana
//this	Current object ya execution context ko refer karna

//7. Modules (Code ko different files mein organize karna)
//Keyword	Hinglish meaning
//import	Doosri file se code lana
//export	Apni file ka code doosri files ke liye available karna
//from	Kis file ya module se code lana hai
//as	Kisi imported ya exported name ko doosra naam dena

//8. Other Important Keywords
//Keyword	Hinglish meaning
//delete	Object ki property delete karna
//in	Check karna ki object mein property exist karti hai ya nahi
//instanceof	Check karna ki object kisi particular class ka instance hai ya nahi
//typeof	Value ka data type check karna
//void	Expression execute karna, lekin result undefined dena
//yield	Generator function ko temporarily pause karna
//with	Object ki properties ko scope mein use karna; modern code mein avoid karein
//debugger	Code execution ko debugging ke liye pause karna
//static	Class ka static method ya property banana////