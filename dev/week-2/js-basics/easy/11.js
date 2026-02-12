/*
 *
 * Sort object entries by values (ascending)
 *
 * 	Input:
 * 		{ a: 3, b: 1, c: 2 }
 * 	Output:
 * 		[["b",1], ["c",2], ["a",3]]
 */

let obj = { a: 3, b: 1, c: 2 };
let arr = [ ];
for( let [ key , value ] of Object.entries( obj ) )  {
	arr = [ ...arr, [ key, value ] ];
}

for( let i = 0 ; i < arr.length -1 ; i++ ){
	for( let j = i + 1 ; j < arr.length ; j++ ) {
		if( arr[ i ][ 1 ] > arr[ j ][1]  ){
			temp = arr[i];
			arr[i] = arr[j];
			arr[j] = temp;
		} 
	}
}

console.log( arr );
