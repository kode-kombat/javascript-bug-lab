// Original standalone practice. Node.js22+. No dependencies or network.
const assert = require("node:assert/strict");

{
console.log("A copied object. A changed original.");
const profile = {
  name: "Watson",
  address: { city: "London" }
};
const draft = { ...profile };
draft.address.city = "York";
console.log(profile.address.city); // York
assert.equal(profile.address.city,"York");
console.log("PASS");
}

{
console.log("Different outer objects. One inner object.");
const profile = {
  name: "Watson",
  address: { city: "London" }
};
const draft = { ...profile };
console.log(profile === draft); // false
console.log(
  profile.address === draft.address
); // true
assert.notEqual(profile,draft);assert.equal(profile.address,draft.address);
console.log("PASS");
}

{
console.log("Replacing a top-level property is different.");
const profile = {
  name: "Watson",
  address: { city: "London" }
};
const draft = { ...profile };
draft.name = "Holmes";
console.log(profile.name); // Watson
console.log(draft.name);   // Holmes
assert.equal(profile.name,"Watson");assert.equal(draft.name,"Holmes");
console.log("PASS");
}

{
console.log("Copy every level along the changed path.");
const profile = {
  name: "Watson",
  address: { city: "London" }
};
const draft = {
  ...profile,
  address: { ...profile.address, city: "York" }
};
// profile: London; draft: York
assert.equal(profile.address.city,"London");assert.equal(draft.address.city,"York");assert.notEqual(profile.address,draft.address);
console.log("PASS");
}

{
console.log("Deep copying is a separate requirement.");
const profile = {
  name: "Watson",
  address: { city: "London" }
};
const draft = structuredClone(profile);
draft.address.city = "York";
console.log(profile.address.city); // London
assert.equal(profile.address.city,"London");assert.equal(draft.address.city,"York");assert.notEqual(profile.address,draft.address);
console.log("PASS");
}

{
console.log("Ask which object the edit reaches.");
const profile = {
  address: { city: "London" }
};
const next = {
  ...profile,
  address: { ...profile.address, city: "York" }
};
assert.equal(profile.address.city,"London");assert.equal(next.address.city,"York");
console.log("PASS");
}

// Boundary checks beyond the worked finite-number/string examples.
assert.throws(()=>structuredClone({fn(){}}),{name:"DataCloneError"});
