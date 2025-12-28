
let procurmentRecord =[

{id: 1 ,dealerName: 'Rushdi' , produceType: 'Soyabeans', tonnageInKgs: 1000,  costInUgx: 12000, procurementDate: new Date (2025-12-29) },
{id: 2 ,dealerName: 'Mustafa' , produceType: 'Maize', tonnageInKgs: 1300,  costInUgx: 11000, procurementDate: new Date (2025-12-30) },
{id: 3 ,dealerName: 'Pual' , produceType: 'Beans', tonnageInKgs: 1500,  costInUgx: 14000, procurementDate: new Date (2025-12-28) },
{id: 4 ,dealerName: 'Rawa' , produceType: 'Tomatow', tonnageInKgs: 5000,  costInUgx: 15000, procurementDate: new Date (2025-12-20) },
{id: 5 ,dealerName: 'Hawa' , produceType: 'G-nuts', tonnageInKgs: 6000,  costInUgx: 19000, procurementDate: new Date (2025-12-23) },
{id: 6 ,dealerName: 'Nouri' , produceType: 'Rice', tonnageInKgs: 7000,  costInUgx: 18000, procurementDate: new Date (2025-12-25) },
{id: 1 ,dealerName: 'Kitsa' , produceType: 'Pusho', tonnageInKgs: 8000,  costInUgx: 16000, procurementDate: new Date (2025-12-20) },




]


    
   let recorWithCost = procurmentRecord.map(record =>( {

costPerKg: record.costInUgx / record.tonnageInKgs 

   }))



console.log(recorWithCost)

let filterdProcurmentRecord = procurmentRecord.filter(record=> record.tonnageInKgs >= 1000)

    console.log(filterdProcurmentRecord.length)



let totalTonnage = procurmentRecord.reduce((ass,acc)=> ass + acc.tonnageInKgs , 0)
let totalCost = procurmentRecord.reduce((ass,acc )=> ass + acc.costInUgx, 0)



console.log(`the total Tonnage is: ${totalTonnage} `)
console.log(` the total Cost is: ${totalCost}`)

function  getUniqueDealers(records) {

    const dealerSet = new Set(records.map(record => record.dealerName));
    return Array.from(dealerSet)
    
}
const uniqueDealers = getUniqueDealers(procurmentRecord)
console.log(uniqueDealers);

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

//Part C:
const kglPriceList = new Map([
    ['Beans', 5500],
    ['Grain Maize', 4800],
    ['Cow peas', 6000],
    ['G-nuts', 7200],
    ['Soybeans', 5800]
]);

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



kglPriceList.forEach((price, name) => {
    console.log(`Produce: ${name}, Price per Kg: ${price} UgX`)
})

const pricesArray = Array.from(kglPriceList.values());
const highestPrice = pricesArray.reduce((max, current) => (current > max ? current : max), pricesArray[0]);

console.log(`Maximum Price in Catalog: UGX ${highestPrice.toLocaleString()}`);