const assert = require("assert");

// Test the core date/filter logic from stale-branch-cleanup
function isStale(commitDateStr, cutoffDays) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - cutoffDays);
  return new Date(commitDateStr) < cutoff;
}

function isProtected(branchName, protectedList) {
  return protectedList.includes(branchName.toLowerCase());
}

let pass = 0;
let fail = 0;

function test(name, fn) {
  try { fn(); pass++; console.log(`  PASS: ${name}`); }
  catch (e) { fail++; console.log(`  FAIL: ${name} — ${e.message}`); }
}

const PROTECTED = ["main", "master", "develop", "staging", "production"];

console.log("=== isStale ===");

test("old date is stale at 90 days", () => {
  assert(isStale("2020-01-01T00:00:00Z", 90));
});

test("today is not stale", () => {
  assert(!isStale(new Date().toISOString(), 90));
});

test("yesterday is not stale at 90 days", () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  assert(!isStale(d.toISOString(), 90));
});

test("91 days ago is stale at 90 days", () => {
  const d = new Date();
  d.setDate(d.getDate() - 91);
  assert(isStale(d.toISOString(), 90));
});

console.log("\n=== isProtected ===");

test("main is protected", () => {
  assert(isProtected("main", PROTECTED));
});

test("feature branch is not protected", () => {
  assert(!isProtected("feature/add-auth", PROTECTED));
});

test("case insensitive match", () => {
  assert(isProtected("MAIN", PROTECTED));
  assert(isProtected("Master", PROTECTED));
});

test("develop is protected", () => {
  assert(isProtected("develop", PROTECTED));
});

console.log(`\nResults: ${pass}/${pass + fail} passed, ${fail} failed`);
if (fail > 0) process.exit(1);
