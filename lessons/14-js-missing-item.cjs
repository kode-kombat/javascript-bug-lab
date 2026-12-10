// Original standalone practice. Node.js22+. No dependencies or network.
const assert = require("node:assert/strict");

{
console.log("The item was missing. Bread disappeared.");
const items = ["Milk", "Bread"];
const position = items.indexOf("Eggs");
items.splice(position, 1);
console.log(JSON.stringify(items));
// ["Milk"]
assert.deepEqual(items,["Milk"]);
console.log("PASS");
}

{
console.log("Two methods. Two meanings for minus one.");
const items = ["Milk", "Bread"];
console.log(items.indexOf("Milk")); // 0
console.log(items.indexOf("Bread")); // 1
console.log(items.indexOf("Eggs")); // -1
// splice(-1, 1) starts at the last item
assert.equal(items.indexOf("Eggs"),-1);
console.log("PASS");
}

{
console.log("Check the search result before mutating.");
const items = ["Milk", "Bread"];
const position = items.indexOf("Eggs");
if (position !== -1) {
  items.splice(position, 1);
}
console.log(JSON.stringify(items));
// ["Milk","Bread"]
assert.deepEqual(items,["Milk","Bread"]);
console.log("PASS");
}

{
console.log("A truthiness check fails in both directions.");
const items = ["Milk", "Bread"];
const position = items.indexOf("Eggs");
// Deliberately incorrect guard:
if (position) {
  items.splice(position, 1);
}
// Boolean(0) is false
// Boolean(-1) is true
assert.deepEqual(items,["Milk"]); assert.equal(Boolean(0),false); assert.equal(Boolean(-1),true);
console.log("PASS");
}

{
console.log("First match or every matching value?");
const items = ["Milk", "Milk", "Bread"];
const firstOnly = [...items];
const position = firstOnly.indexOf("Milk");
if (position !== -1) firstOnly.splice(position, 1);
const everyMatch = items.filter(
  item => item !== "Milk"
);
// firstOnly: ["Milk","Bread"]
// everyMatch: ["Bread"]
assert.deepEqual(firstOnly,["Milk","Bread"]);assert.deepEqual(everyMatch,["Bread"]);assert.deepEqual(items,["Milk","Milk","Bread"]);
console.log("PASS");
}

{
console.log("Test the first item and the absent item.");
const items = ["Milk", "Bread"];
const value = "Eggs";
const position = items.indexOf(value);
if (position !== -1) {
  items.splice(position, 1);
}
assert.deepEqual(items,["Milk","Bread"]);
console.log("PASS");
}

// Boundary checks beyond the worked finite-number/string examples.
for (const value of ["Milk","Eggs"]) { const a=["Milk","Bread"];const i=a.indexOf(value);if(i!==-1)a.splice(i,1);assert.deepEqual(a,value==="Milk"?["Bread"]:["Milk","Bread"]);}
