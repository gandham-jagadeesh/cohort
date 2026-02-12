/*
 * Filter object by values > 50
 *
 *	Input:
 *		{ a: 20, b: 60, c: 40, d: 90 }
 *
 *	Outptu:
 *		{ b: 60, d: 90 }
 *
 */

let obj = { a: 20, b: 60, c: 40, d: 90 };

let filteredObjects = {};

for( let [ key, val ]  of Object.entries( obj ) ) {

	if( val > 50){

		filteredObjects[ key ] = val;
	}
}

console.log( filteredObjects );

