
/*
 * Flatten object of arrays into one array
 * 	Input:
 * 		{ fruits: ["apple", "banana"], veggies: ["carrot", "pea"] }
 * 	Output:
 * 		["apple", "banana", "carrot", "pea"]
 */

let obj = { fruits: ["apple", "banana"], veggies: ["carrot", "pea"] };

let answer = [ ];

for( let val of Object.values( obj ) ){
	answer = [ ...answer, ...val ];
}

console.log( answer );

