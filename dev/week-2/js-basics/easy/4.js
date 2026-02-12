/*
 *
 * Question: Find the largest value key
 * 	Input:
 * 		{ a: 10, b: 50, c: 20 }
 * 	Output:
 * 		b
 */

let obj = { a: 10, b: 50, c: 20 }
let biggestVal = 0;
let biggestKey = null;
for( let [ key , val ] of Object.entries( obj ) ){
	if( val > biggestVal ){
		biggestKey = key;
		biggestVal = val;
	}
}
console.log( biggestKey );

