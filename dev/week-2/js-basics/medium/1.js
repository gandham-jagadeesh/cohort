/*
 * Sum all transactions per user
 * 	Input:
 * 
 * 	[
 * 		{ user: "A", amount: 100 },
 * 		{ user: "B", amount: 200 },
 * 		{ user: "A", amount: 50 }
 *	]
 *
 *
 *
 * 	Output:
 *
 *
 * 		{ A: 150, B: 200 }
 */

let transactions = [
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
]

let totalTransactionsPerUser = {};
for( let transaction of transactions ){
	if( transaction.user in totalTransactionsPerUser ){
		totalTransactionsPerUser[ transaction.user ] += transaction.amount;
	}
	else{
		totalTransactionsPerUser[ transaction.user ] = transaction.amount;
	}
}
console.log( totalTransactionsPerUser );
