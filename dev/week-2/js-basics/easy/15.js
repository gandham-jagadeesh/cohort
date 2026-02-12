/*
 * Count even and odd numbers in array
 * 	Input:
 * 		[1,2,3,4,5,6]
 * 	Output:
 * 		{ even: 3, odd: 3 }
 */

let arr = [1,2,3,4,5,6];
let obj = {};

let evenCount = 0;
let oddCount = 0;

for( let i = 0  ; i < arr.length ; i++ ){
	if( arr[ i ] % 2 === 0){
		evenCount++;
	}
	else{	oddCount++;

	}
}

obj["even"] = evenCount;
obj["odd"] = oddCount;

console.log( obj );

