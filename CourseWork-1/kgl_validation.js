// Coursework 1: KGL Data Validation System

//Part A Variable Declaration and Type Checking
/*1-   Create a file named kgl_validation.js . Declare the following variables using appropriate
 keywords (const let)*/

const companyName = "Karibu Groceries LTD";

let minimumTonnage = 1000;

let isOperational = true;

let mangerName;
const closedBranches = null;
//2. Use the typeof  operator to check and log the data type of each variable.

console.log(typeof companyName);
console.log(typeof minimumTonnage);
console.log(typeof isOperational);
console.log(typeof mangerName);
console.log(typeof closedBranches); 
//. Write comments (single-line and multiline) explaining why you chose let or const for each variable.


// I have used const in acompanyName becouse The company couldnot change 

/*
 I have used let becouse the varibule can change
*/




//Part B  String Manipulation and Validation (25 marks)
// 4. Declare a variable dealerNameInput with the value " james BOND "(note the extra spaces and capatization)
// 5. write code that:
let dealerNameInput = " james BOND "
//Removes the leading and trailing whitespace
let trimmedName = dealerNameInput.trim()

 console.log(trimmedName);
 //Converts the cleaned name to proper title case (first letter of each word capitalized)

 let cleanDealerName = trimmedName
  .toLowerCase() 
  .split(' ')     
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))  
  .join(' ');    

// Stores the result in a new variable cleanDealerName


//Logs the result using a template literal: "Cleaned Dealer Name: [name]"
console.log(`Cleaned Dealer Name: ${cleanDealerName}`);
console.log(dealerNameInput.split(' '))
// . Write a validation check using comparison operators to verify that cleanDealerName:
// Has a length of not less than 2 characters
// Is not empty
// Log "Valid dealer name" or "Invalid dealer name" based on the result 

if(cleanDealerName.length >2 && cleanDealerName !== "")  {

    
console.log("Valid dealer name")
}
else {

console.log("Invalid dealer name")

}

console.log(`cleandelear name = "${}`)



// Part C Conditional Logic and Business Rules:
//7. Create variables for a procurement record:

let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let productType = 'Beans';
let costInUgx = '50000'
// . Implement the following KGL business rules using if...else if...else statements:
/* Rule 1: No sales agent is allowed to record any produce entry. If userRoleis 'Sales Agent', 
log an error message and do NOT proceed with the other checks. 

Rule 2: For individual dealers, tonnage must be not less than 1000kg. Check if
procurementTonnage >= 1000 

Rule 3: The cost must be not less than 5 digits. First convert 
type, then check if it's >= 10000. 

9. Use the logical AND (costInUgx to a Number &&) operator to create a single Boolean expression that checks if
BOTH tonnage and cost conditions are met, and log "Procurement record valid" or
"Procurement record invalid".
 */
if(userRole === 'Sales Agent') {
    console.log("Erorr: sales Agent are not authorised")
}
else {
      let numericCost = Number(costInUgx);

      if(procurementTonnage >= 1000){

        console.log("Procurment Tonnage is Vaild")
      }
      else if(numericCost >= 10000){
        console.log("The cost is = 5 digits")
      }

      else {
        if(procurementTonnage >=1000 && Number (costInUgx )){

            console.log(" Prourment Record is Vaild ")
        }
        else {
            console.log("Proucerment message is Invaild")
        }
      }
}




//Part D: Arrays and Produce Management:
/*10. Create an array named 
kglProduce
 containing the five types of produce: [
'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'
'Beans']*/
let kglProduce = [
    'Beans', 
    'Grean Maize',
    'Cow peas',
    'G-nuts',
    'Soyabeans'
]

// 11. Write code that:

//. Adds a new produce type "Green Peas" to the end of the array
kglProduce.push("Green Peas")

// .. Removes the first item from the array (simulate oldest stock being sold)

kglProduce.shift(0)
//. Checks if "G-nuts" exists in the array using an appropriate array method
kglProduce.includes('G-nuts')
console.log(kglProduce)
//. Logs the final array and its length
console.log(kglProduce.length)
/*
12. Create a second array 
branch2Produce
 with values 
['Maize', 'Beans'] 
. Use the
.concat()
 method to merge kglProduce and allProduce branch2Produce into a new array called
*/
const branch2Produce = [
    'Maize',
    'Beans'
]

let allProduce = kglProduce.concat(branch2Produce)

console.log(allProduce)