/*
 *
 * Count word occurrences in array
 * 
 * input:
 *
 * ["apple", "banana", "apple", "orange", "banana", "apple"]
 *
 * Output:
 *
 * { apple: 3, banana: 2, orange: 1 }
 *
 */

const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

let fruitCounter = {};

for( let fruit of fruits ){
	if( fruit in fruitCounter ){
		fruitCounter[ fruit ] = fruitCounter[ fruit ] +  1;
	}

	else{
		fruitCounter [ fruit ] = 1;
	}
}

console.log( fruitCounter);

