#!/usr/bin/env node
/**
 * Performance comparison script for JavaScript implementations.
 * Demonstrates the speed improvements between inefficient and efficient code.
 */

const inefficient = require('./inefficient_code.js');
const efficient = require('./efficient_code.js');

function calculateSpeedup(inefficientTime, efficientTime) {
    if (efficientTime === 0) return "N/A";
    const speedup = ((inefficientTime - efficientTime) / inefficientTime) * 100;
    return `${speedup.toFixed(1)}%`;
}

function compareImplementations() {
    console.log("=".repeat(80));
    console.log(" ".repeat(20) + "JAVASCRIPT PERFORMANCE COMPARISON");
    console.log("=".repeat(80));
    console.log("\nComparing inefficient vs efficient code implementations...\n");
    
    const results = [];
    
    // Test 1: String Concatenation
    console.log("[1/7] Testing String Concatenation (n=10000)...");
    const test1i = inefficient.benchmark(inefficient.inefficientStringConcatenation, 10000);
    const test1e = efficient.benchmark(efficient.efficientStringConcatenation, 10000);
    results.push(["String Concatenation", test1i.elapsed, test1e.elapsed]);
    
    // Test 2: Array Membership
    console.log("[2/7] Testing Array Membership Check...");
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    const searchArray = Array.from({ length: 10000 }, (_, i) => i + 5000);
    const test2i = inefficient.benchmark(inefficient.inefficientArrayMembership, largeArray, searchArray);
    const test2e = efficient.benchmark(efficient.efficientArrayMembership, largeArray, searchArray);
    results.push(["Array Membership", test2i.elapsed, test2e.elapsed]);
    
    // Test 3: Duplicate Removal
    console.log("[3/7] Testing Duplicate Removal...");
    const duplicates = Array.from({ length: 1000 }, (_, i) => i % 100);
    const test3i = inefficient.benchmark(inefficient.inefficientDuplicateRemoval, duplicates);
    const test3e = efficient.benchmark(efficient.efficientDuplicateRemoval, duplicates);
    results.push(["Duplicate Removal", test3i.elapsed, test3e.elapsed]);
    
    // Test 4: Array Building
    console.log("[4/7] Testing Array Building (n=1000)...");
    const test4i = inefficient.benchmark(inefficient.inefficientArrayBuilding, 1000);
    const test4e = efficient.benchmark(efficient.efficientArrayBuilding, 1000);
    results.push(["Array Building", test4i.elapsed, test4e.elapsed]);
    
    // Test 5: Object Access
    console.log("[5/7] Testing Object Access...");
    const testObj = Object.fromEntries(
        Array.from({ length: 1000 }, (_, i) => [`key${i}`, i])
    );
    const testKeys = Array.from({ length: 1000 }, (_, i) => `key${i * 2}`);
    const test5i = inefficient.benchmark(inefficient.inefficientObjectAccess, testObj, testKeys);
    const test5e = efficient.benchmark(efficient.efficientObjectAccess, testObj, testKeys);
    results.push(["Object Access", test5i.elapsed, test5e.elapsed]);
    
    // Test 6: Filtering
    console.log("[6/7] Testing Array Filtering...");
    const numbers = Array.from({ length: 10000 }, (_, i) => i);
    const test6i = inefficient.benchmark(inefficient.inefficientFiltering, numbers);
    const test6e = efficient.benchmark(efficient.efficientFiltering, numbers);
    results.push(["Array Filtering", test6i.elapsed, test6e.elapsed]);
    
    // Test 7: Loop Pattern
    console.log("[7/7] Testing Loop Pattern...");
    const test7i = inefficient.benchmark(inefficient.inefficientLoopPattern, numbers);
    const test7e = efficient.benchmark(efficient.efficientLoopPattern, numbers);
    results.push(["Loop Pattern", test7i.elapsed, test7e.elapsed]);
    
    // Print results
    console.log("\n" + "=".repeat(80));
    console.log("Test Case".padEnd(30) + "Inefficient".padStart(15) + "Efficient".padStart(15) + "Improvement".padStart(15));
    console.log("=".repeat(80));
    
    let totalIneff = 0;
    let totalEff = 0;
    
    for (const [name, timeIneff, timeEff] of results) {
        const speedup = calculateSpeedup(timeIneff, timeEff);
        console.log(
            name.padEnd(30) + 
            `${timeIneff.toFixed(4)}ms`.padStart(15) + 
            `${timeEff.toFixed(4)}ms`.padStart(15) + 
            speedup.padStart(15)
        );
        totalIneff += timeIneff;
        totalEff += timeEff;
    }
    
    console.log("=".repeat(80));
    const overallSpeedup = calculateSpeedup(totalIneff, totalEff);
    console.log(
        "TOTAL".padEnd(30) + 
        `${totalIneff.toFixed(4)}ms`.padStart(15) + 
        `${totalEff.toFixed(4)}ms`.padStart(15) + 
        overallSpeedup.padStart(15)
    );
    console.log("=".repeat(80));
    
    console.log("\n" + "=".repeat(80));
    console.log("SUMMARY");
    console.log("=".repeat(80));
    console.log(`Overall performance improvement: ${overallSpeedup}`);
    console.log(`Total time saved: ${(totalIneff - totalEff).toFixed(4)}ms`);
    console.log("\nKey Takeaways:");
    console.log("1. Use Sets for membership testing (O(1) vs O(n))");
    console.log("2. Use Array.join() instead of string concatenation in loops");
    console.log("3. Leverage built-in array methods (map, filter, reduce)");
    console.log("4. Cache array length in loops when possible");
    console.log("5. Use spread operator with Sets for duplicate removal");
    console.log("=".repeat(80));
}

if (require.main === module) {
    compareImplementations();
}
