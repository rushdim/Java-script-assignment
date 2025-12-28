
//Part A:

function calculateProcurmentCost(tonnageInkg,pricePerkg){



if(typeof tonnageInkg  && typeof pricePerkg !== Number  || tonnageInkg && pricePerkg < 0  ){
    return "Invaild input"

}
return tonnageInkg*pricePerkg
}

const validedBuyerName = (buyerName) => {

return typeof buyerName === 'string' && buyerName.trim().length >=2;



};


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

// Part B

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

let salesRecord = createSalesRecord(200,'Maize','Beans')
salesRecord.branch = 'Maganjo'

salesRecord["isCreditSale"] = true;
salesRecord["dueDate"] = "2025-27-12";

console.log("proparty names", Object.keys(salesRecord))

    for (let key in salesRecord) {
    console.log(`Property: ${key}, Value: ${salesRecord[key]}`)
}


let weeklyTonnage = [
    1200,1500,980,2000,1100,1800,1300
];
let totalTonnage = 0;
for(let i = 0; i < weeklyTonnage.length;i++){
    totalTonnage += weeklyTonnage[i]
}
let averageTonnage = totalTonnage / weeklyTonnage.length;

console.log("Total Tonnage for the week:", totalTonnage);
console.log("Average Daily Tonnage:", averageTonnage);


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