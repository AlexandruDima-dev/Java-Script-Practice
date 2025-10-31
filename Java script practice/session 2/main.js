// //changing data to an HTML file

// let full_name = "Alexandru Dima";
// let age = 17;
// let enrolled_status = true;
// let enrolled = "";

// //If stament checks if the student is enrolled into a school

// if(enrolled_status === true){
//     enrolled = "You are enrolled into school";
// } else{
//     enrolled = "You are nott into school";
// }


// // this copde is used to append the data to the HTML file

// document.getElementById('name').textContent = `Name#: ${full_name}`
// document.getElementById('age').textContent = `Age: ${age}`
// document.getElementById('school').textContent = `Enrolled Status: ${enrolled}`




//==================================================================================

//ARITHMETIC OPERATORS

//=================================================================================

// let students = 30;

// students = students + 1;  -- Addition
// students = students - 1; -- Subtraction
// students = students * 2; -- Multiplacation
// students = students / 2; -- Divison
// students = students ** 2; -- Square
// students = students % 2; -- Modulus
// students == students ++ 1; -- increment
//students == students -- 1; -- decremnt  (Can do tghe same with dividing and also multiplication)

//NOTE- JAVA SCRIPT USES BIDMASS


//====================================================================================

//USER INPUT

//===================================================================================

// Easy Way

// let usernmae;
// username = window.prompt("Please Import Your username") // this variable now stores the input
// document.getElementById('name').textContent = `Your username: ${username}` // Stores nand shows, the varibl,e on the HTML file

//Profesinal way

// let username;

// document.getElementById("mySubmit").onclick=function(){
//     username = document.getElementById("myText").value;
//     document.getElementById('welcome_message').textContent = `Welcome ${username}`;

// }


//==============================================================================================================================
//Type Conversion
//==============================================================================================================================

let age = window.prompt("How old are you?")
age = Number()
