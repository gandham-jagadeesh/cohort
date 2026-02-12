/*
 * Count number of keys in object
 * 	Input:
 * 		{ a: 1, b: 2, c: 3 }
 * 	Output:
 * 		3
 */

let obj = { a: 1, b: 2, c: 3 }
let keysCount = 0;
for( let key of Object.entries( obj )){
	keysCount+=1;
}
console.log( keysCount );
