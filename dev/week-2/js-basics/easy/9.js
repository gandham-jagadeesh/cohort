/*
 *
 * Unique values across all object arrays
 * 	Input:
 * 		{ x: [1,2,3], y: [2,3,4], z: [4,5] }
 * 	Output:
 * 		[1,2,3,4,5]
 */

let obj = { x: [1,2,3], y: [2,3,4], z: [4,5] }
let result =  [ ];
for( let [ key , values ] of Object.entries( obj ) ){

	for( let val of values ){
		
		if( !result.includes( val) ) {
			result = [ ...result , val ]
		}
	}
}

console.log( result );


