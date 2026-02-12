/*
 *
 * Check if all values in object are numbers
 * 	Input:
 * 		{ a: 1, b: "hello", c: 3 }
 * 	Output:
 * 		false
 */

let obj = { a: 1, b: "hello", c: 3 }
let result = true;
for( let key of Object.entries( obj )) {
	if( typeof obj.key != "number"){
		result = false;
	}
}
console.log( result );

