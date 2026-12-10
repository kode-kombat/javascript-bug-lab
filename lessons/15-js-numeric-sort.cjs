// Original standalone practice. Node.js22+. No dependencies or network.
const assert = require("node:assert/strict");

{
console.log("Ten comes before two. Why?");
const prices = [2, 10, 3];
prices.sort();
console.log(JSON.stringify(prices));
// [10,2,3]
assert.deepEqual(prices,[10,2,3]);
console.log("PASS");
}

{
console.log("The default comparison uses string order.");
const prices = [2, 10, 3];
prices.sort();
console.log(typeof prices[0]);
// "number"
// "10" sorts before "2" as text
assert.equal(typeof prices[0],"number");
console.log("PASS");
}

{
console.log("Give numbers an explicit comparison.");
const prices = [2, 10, 3];
prices.sort((a, b) => a - b);
console.log(JSON.stringify(prices));
// [2,3,10]
// (2 - 10) is -8
assert.deepEqual(prices,[2,3,10]);
console.log("PASS");
}

{
console.log("A new variable is not a new array.");
const prices = [2, 10, 3];
const ranked = prices.sort((a, b) => a - b);
console.log(prices === ranked); // true
console.log(JSON.stringify(prices));
// [2,3,10]
assert.equal(prices,ranked);assert.deepEqual(prices,[2,3,10]);
console.log("PASS");
}

{
console.log("Use a copying sort when the original must stay.");
const prices = [2, 10, 3];
const ranked = prices.toSorted((a,b) => a-b);
console.log(JSON.stringify(ranked));
// [2,3,10]
console.log(JSON.stringify(prices));
// [2,10,3]
const older = [...prices].sort((a,b) => a-b);
assert.deepEqual(prices,[2,10,3]);assert.deepEqual(ranked,[2,3,10]);assert.notEqual(prices,ranked);assert.deepEqual(older,ranked);
console.log("PASS");
}

{
console.log("Choose the order. Choose whether to mutate.");
const prices = [2, 10, 3];
const ranked = prices.toSorted(
  (a, b) => a - b
);
assert.deepEqual(prices,[2,10,3]);assert.deepEqual(ranked,[2,3,10]);
console.log("PASS");
}

// Boundary checks beyond the worked finite-number/string examples.
const objects=[{n:2},{n:1}];const sorted=objects.toSorted((a,b)=>a.n-b.n);assert.equal(sorted[0],objects[1]);
