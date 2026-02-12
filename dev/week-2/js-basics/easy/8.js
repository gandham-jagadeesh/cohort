/*
 * Find student with highest average mark
 *
 * 	Input:
 * 		{ A: [80, 90], B: [70, 75, 85] }
 * 	Output:
 * 		A
 */

let studentsMarks = { A: [80, 90], B: [70, 75, 85] }

let highestAvgMarkStd = null;
let highestAvg = 0;

for( let [ std , marks ]  of Object.entries( studentsMarks ) ) {
	
	const noOfSubjects = marks.length;
	const total = Math.max( ...marks );
	const avg  = total / noOfSubjects;

	if( highestAvg < avg ) {

		highestAvgMarkStd = std;
		highestAvg = avg;
	}
}

console.log( highestAvgMarkStd );

