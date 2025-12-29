//Coursework 2: KGL Inventory Processing System

//Part A:  Function Implementation:
/*
Create a file named 
kgl_functions.js 
1. Write a function named
calculateProcurementCost
 that:
Takes two parameters:
tonnageInKg  and pricePerKg
Returns the total cost (tonnage × price)

If either parameter is not a number or is less than 0, return the string "Invalid input" 

*/

function calculateProcurmentCost(tonnageInkg,pricePerkg){



if(typeof tonnageInkg  && typeof pricePerkg !== Number  || tonnageInkg && pricePerkg < 0  ){
    return "Invaild input"

}
return tonnageInkg*pricePerkg
}
/*
2. Write an arrow function named 
validateBuyerName
 that:
Takes one parameter: 
buyerName
Returns 
true
 if the name length is >= 2 and the name is not empty
Returns 
false
 otherwise 
*/

const validedBuyerName = (buyerName) => {

return typeof buyerName === 'string' && buyerName.trim().length >=2;



};
/*
3. Create a function named 
checkUserAuthorization
 that:
Takes one parameter: 
role
Uses a 
switch
 statement to check the role
Returns "procurement_and_sales" for 'Manager'
Returns "sales_only" for 'Sales Agent'
Returns "view_aggregations" for 'Director'
Returns "unauthorized" for any other role 
*/

function checkUserAuthorization(role) {

    switch(role){
        case 'Manager':
            return 'procurment_and_sales'
break;
case 'Sales Agent':
    return 'Sales_only';
    break;
    case 'Dirctor':
      return 'Veiw_aggregation';
break;

default :'unauthorized';

    }
    
}

// Part B:  Object Creation and Manipulation 

//4. Create a function createSalesRecord that takes four parameters (tonnage , buyerName , produceName ,amountPaid) and returns an object with the following structure

function createSalesRecord(produceName,tonnage,buyerName,amountPaid){

return{
     id: Math.floor(1000 + Math.random() * 9000),
        produceName: produceName,
        tonnageInKgs: tonnage,
        buyerName: buyerName,
        amountPaid: amountPaid,
        saleDate: new Date(),
        isCreditSale: false
    };
}

/*
5. Create a sales record object by calling your function with test data. Then:
Add a new property 
branch
 with value "Maganjo" using dot notation
Modify the 
isCreditSale
 property to 
Add a 
true
dueDate
 property using bracket notation Use Object.keys()to get all property names and log them
*/
let salesRecord = createSalesRecord(200,'Maize','Beans')
salesRecord.branch = 'Maganjo'

salesRecord["isCreditSale"] = true;
salesRecord["dueDate"] = "2025-27-12";

console.log("proparty names", Object.keys(salesRecord))
/*
6. Write a 
for...in
 loop that iterates over your sales record object and logs each property
name and value in the format: 
"Property: [name], Value: [value]"
*/
    for (let key in salesRecord) {
    console.log(`Property: ${key}, Value: ${salesRecord[key]}`)
}

// //Part C: Loop Implementation and Data Processing 
// 7. Create an array of daily procurement tonnages for a week

let weeklyTonnage = [
    1200,1500,980,2000,1100,1800,1300
];

/*
Write code using a traditional 
for
 loop that:
Calculates the total tonnage for the week
Calculates the average daily tonnage Logs both results
*/
let totalTonnage = 0;
for(let i = 0; i < weeklyTonnage.length;i++){
    totalTonnage += weeklyTonnage[i]
}
let averageTonnage = totalTonnage / weeklyTonnage.length;

console.log("Total Tonnage for the week:", totalTonnage);
console.log("Average Daily Tonnage:", averageTonnage);

/*
s)
8. Create an array of sales records (use your 
createSalesRecord
 function to create at least 5
records with varying data). Write code using a 
for...of
 loop that:
Counts how many credit sales exist (
isCreditSale === true 
)
Uses the 
continue
 statement to skip non-credit sales
Logs "Total credit sales: [count]" 
*/
const salesRecords = [
    createSalesRecord(1200, "Paul Jhonathan", "Beans", 3000000),
    createSalesRecord(800, "Rushdi", "Maize", 1200000),
    createSalesRecord(1500, "Mustafa Yousif", "Soybeans", 4500000),
    createSalesRecord(2000, "Kitsa Daneil", "Rice", 5000000),
    createSalesRecord(500, "Zahra Ibrahim", "Wheat", 1000000)
];
salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

let creditCount = 0;
for(const record of salesRecords){
    if(record.isCreditSale !== true){
        continue;
    }

}

createSalesRecord++;
console.log(`Total credit sales: ${creditCount}`);

/*
9. Simulate a stock check: Create an inventory array:
let inventory = [
{name: 'Beans', tonnage: 500},
{name: 'Maize', tonnage: 0},
{name: 'G-nuts', tonnage: 300}
];
Use a for loop with a break statement to:
Search for the first item with tonnage === 0
When found, log "Manager Alert: [produce name] is out of stock" and exit the loop immeaditly

*/
let inventory = [
    {name: 'Beans', tonnage:500},
    {name: 'Maize', tonnage: 0},
{name: 'G-nuts', tonnage: 300}
];

for (let i = 0; i < inventory.length; i++) {
  if (inventory[i].tonnage === 0) {
    console.log(`Manager Alert: ${inventory[i].name} is out of stock`);
    break;
  }
}