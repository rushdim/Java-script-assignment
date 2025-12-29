//Coursework 3: KGL Analytics and Reporting System
//Part A: Higher Order Functions - Data Transformation 

/*
1. Create a file named 
kgl_analytics.js 
. Create an array of at least 6 procurement record
objects with this structure:
{
}
id: number,
dealerName: string,
produceType: string,
tonnageInKgs: number,
costInUgx: number,
procurementDate: Date object
*/
let procurmentRecord =[

{id: 1 ,dealerName: 'Rushdi' , produceType: 'Soyabeans', tonnageInKgs: 1000,  costInUgx: 12000, procurementDate: new Date (2025-12-29) },
{id: 2 ,dealerName: 'Mustafa' , produceType: 'Maize', tonnageInKgs: 1300,  costInUgx: 11000, procurementDate: new Date (2025-12-30) },
{id: 3 ,dealerName: 'Pual' , produceType: 'Beans', tonnageInKgs: 1500,  costInUgx: 14000, procurementDate: new Date (2025-12-28) },
{id: 4 ,dealerName: 'Rawa' , produceType: 'Tomatow', tonnageInKgs: 5000,  costInUgx: 15000, procurementDate: new Date (2025-12-20) },
{id: 5 ,dealerName: 'Hawa' , produceType: 'G-nuts', tonnageInKgs: 6000,  costInUgx: 19000, procurementDate: new Date (2025-12-23) },
{id: 6 ,dealerName: 'Nouri' , produceType: 'Rice', tonnageInKgs: 7000,  costInUgx: 18000, procurementDate: new Date (2025-12-25) },
{id: 1 ,dealerName: 'Kitsa' , produceType: 'Pusho', tonnageInKgs: 8000,  costInUgx: 16000, procurementDate: new Date (2025-12-20) },




]


/*
2. Use the .map() method to create a new array where each record includes a new calculated property 
costPerKg (costInUgx ÷ tonnageInKgs). 
The new array should have objects with the original properties PLUS the new costPerKg property.
*/
   let recorWithCost = procurmentRecord.map(record =>( {

costPerKg: record.costInUgx / record.tonnageInKgs 

   }))



console.log(recorWithCost)
/*
3. Use the .filter() method to create a new array containing only procurement records where:
tonnageInKgs >= 1000 (meeting the minimum requirement for individual dealers)
Log the filtered array and its length (
*/
let filterdProcurmentRecord = procurmentRecord.filter(record=> record.tonnageInKgs >= 1000)

    console.log(filterdProcurmentRecord.length)

/*
4. Use the .reduce() method to calculate:
The total tonnage procured across all records
The total cost (sum of all costInUgx values)
Log both totals with appropriate labels using template literals
*/

let totalTonnage = procurmentRecord.reduce((ass,acc)=> ass + acc.tonnageInKgs , 0)
let totalCost = procurmentRecord.reduce((ass,acc )=> ass + acc.costInUgx, 0)



console.log(`the total Tonnage is: ${totalTonnage} `)
console.log(` the total Cost is: ${totalCost}`)

// Part B: Sets for Unique Data Management :

/*
5. Create a function getUniqueDealers that:
Takes an array of procurement records as a parametes Uses a Set to extract all unique dealer names
Returns an array of unique dealer names (convert Set back to array)
Call the function with your procurement data and log the result 
*/

function  getUniqueDealers(records) {

    const dealerSet = new Set(records.map(record => record.dealerName));
    return Array.from(dealerSet)
    
}
const uniqueDealers = getUniqueDealers(procurmentRecord)
console.log(uniqueDealers);

/*
6. Create a Set called 
authorizedRoles
 and add these values: 'Manager' , 'Director'
Write a function isAuthorizedForProcurement that:
Takes a userRole parameter Uses the  .has()
 method to check if the role exists in the Set
Returns a Boolean
Test the function with different roles and log the results 
*/

const authorizedRoles = new Set();
authorizedRoles.add('Manager');
authorizedRoles.add('Director');

function isAuthorizedForProcurement(userRole) {
    
    return authorizedRoles.has(userRole);
}
console.log(`Is 'Manager' authorized? ${isAuthorizedForProcurement('Manager')}`)
console.log(`Is 'Director' authorized? ${isAuthorizedForProcurement('Director')}`)
console.log(`Is 'Clerk' authorized? ${isAuthorizedForProcurement('Clerk')}`)
console.log(`Is 'Guest' authorized? ${isAuthorizedForProcurement('Guest')}`)

//Part C: Maps for Price Management 
/*
7. Create a Map called 
kglPriceList
 and set the following key-value pairs:
'Beans' → 5500
'Grain Maize' → 4800
'Cow peas' → 6000
'G-nuts' → 7200
'Soybeans' → 5800 

*/
const kglPriceList = new Map([
    ['Beans', 5500],
    ['Grain Maize', 4800],
    ['Cow peas', 6000],
    ['G-nuts', 7200],
    ['Soybeans', 5800]
]);

/*
8. Write a function 
calculateSaleTotal
 that:
Takes two parameters: 
produceName (string) and tonnageInKgs(number)
Uses the Map's .get()
 method to retrieve the price per kg for that produce
If the produce doesn't exist in the Map, return "Price not found"
Otherwise, return the total sale amount (price × tonnage)
Test with multiple produce types 
*/

function calculateSaleTotal(produceName, tonnageInKgs) {
    const pricePerKg = kglPriceList.get(produceName);

    if (pricePerKg === undefined) {
        return "Price not found";
    }

    const totalSale = pricePerKg * tonnageInKgs;
    return totalSale;
}

console.log(`Total for 100kg G-nuts: UGX ${calculateSaleTotal('G-nuts', 100).toLocaleString()}`)
console.log(`Total for 50kg Beans: UGX ${calculateSaleTotal('Beans', 50).toLocaleString()}`)
console.log(`Total for Rice: ${calculateSaleTotal('Rice', 10)}`)

/*
9. Write code that:
Uses a loop to iterate over your 
kglPriceList
 Map
For each entry, logs: 
"Produce: [name], Price per Kg: [price] UgX"
Calculates and logs the highest price in the Map using .reduce() the method on the
Map values 

 
*/

kglPriceList.forEach((price, name) => {
    console.log(`Produce: ${name}, Price per Kg: ${price} UgX`)
})

const pricesArray = Array.from(kglPriceList.values());
const highestPrice = pricesArray.reduce((max, current) => (current > max ? current : max), pricesArray[0]);

console.log(`Maximum Price in Catalog: UGX ${highestPrice.toLocaleString()}`);