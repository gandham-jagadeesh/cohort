/*
 *
 *Find common keys between two objects
 *	Input:
 *		{ a: 1, b: 2, c: 3 }, { b: 4, c: 5, d: 6 }
 *	Output:
 *		["b","c"]
 */

let obj1 = { a: 1, b: 2, c: 3 };
let obj2 = { b: 4, c: 5, d: 6 };
let commonKeys = [ ];
for( let key of Object.keys( obj1 )){
	if( key in obj2 ) {
		commonKeys.push( key );
	}
}

console.log( commonKeys );
