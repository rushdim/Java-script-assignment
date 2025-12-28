//Part A

const companyName = "Karibu Groceries LTD";

let minimumTonnage = 1000;

let isOperational = true;

let mangerName;
const closedBranches = null;

console.log(typeof companyName);
console.log(typeof minimumTonnage);
console.log(typeof isOperational);
console.log(typeof mangerName);
console.log(typeof closedBranches);
// I have used const in acompanyName becouse The company couldnot change 

/*
 I have used let becouse the varibule can change
*/




//Part B

let dealerNameInput = " james BOND "

let trimmedName = dealerNameInput.trim()

 console.log(trimmedName);

 let cleanDealerName = trimmedName
  .toLowerCase() 
  .split(' ')     
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))  
  .join(' ');    


console.log(`Cleaned Dealer Name: ${cleanDealerName}`);
console.log(dealerNameInput.split(' '))
if(cleanDealerName.length >2 && cleanDealerName !== "")  {

    
console.log("Valid dealer name")
}
else {

console.log("Invalid dealer name")

}





// Part C

let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let productType = 'Beans';
let costInUgx = '50000'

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




//Part D:

let kglProduce = [
    'Beans', 
    'Grean Maize',
    'Cow peas',
    'G-nuts',
    'Soyabeans'
]
kglProduce.push("Green Peas")

kglProduce.shift(0)

kglProduce.includes('G-nuts')
console.log(kglProduce)

console.log(kglProduce.length)

const branch2Produce = [
    'Maize',
    'Beans'
]

let allProduce = kglProduce.concat(branch2Produce)

console.log(allProduce)