// Sum values in object arrays
const obj = { food: [10, 20, 30], travel: [5, 15], bills: [40, 60] }

let totalPriceObj = new Object();

for( let [key,values] of Object.entries( obj ) ) {
    
    let total = 0;

    for(let val of values){
        total  += val;
    }

    totalPriceObj[ key ] = total;
}

console.log(totalPriceObj);
