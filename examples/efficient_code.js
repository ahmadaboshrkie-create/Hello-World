#!/usr/bin/env node
/**
 * Examples of efficient JavaScript code patterns.
 * These demonstrate optimized implementations following best practices.
 */

/**
 * EFFICIENT: Using Array.join() for string concatenation
 * Time Complexity: O(n)
 */
function efficientStringConcatenation(n = 10000) {
    return Array.from({ length: n }, (_, i) => i).join(",") + ",";
}

/**
 * EFFICIENT: Using Set for O(1) lookups
 * Time Complexity: O(n+m)
 */
function efficientArrayMembership(items, searchItems) {
    const itemsSet = new Set(items);  // O(n) conversion
    return searchItems.filter(item => itemsSet.has(item));  // O(1) lookup
}

/**
 * EFFICIENT: Using Set for duplicate removal
 * Time Complexity: O(n)
 */
function efficientDuplicateRemoval(items) {
    return [...new Set(items)];
}

/**
 * EFFICIENT: Using flatMap or pre-calculated array
 * More efficient memory allocation
 */
function efficientArrayBuilding(n = 1000) {
    return Array.from({ length: n }, (_, i) => [i, i * 2, i * 3]).flat();
}

/**
 * EFFICIENT: Using optional chaining or destructuring with defaults
 */
function efficientObjectAccess(obj, keys) {
    return keys.map(key => obj[key]);
}

/**
 * EFFICIENT: Using array methods (map, filter)
 */
function efficientFiltering(numbers) {
    return numbers.filter(num => num % 2 === 0).map(num => num * 2);
}

/**
 * EFFICIENT: Using reduce() for array operations
 */
function efficientLoopPattern(arr) {
    // Best approach: use reduce
    return arr.reduce((sum, val) => sum + val, 0);
    
    // Alternative: Cache length in manual loops
    // let sum = 0;
    // const len = arr.length;
    // for (let i = 0; i < len; i++) {
    //     sum += arr[i];
    // }
    // return sum;
}

// Benchmark helper
function benchmark(fn, ...args) {
    const start = process.hrtime.bigint();
    const result = fn(...args);
    const end = process.hrtime.bigint();
    const elapsed = Number(end - start) / 1_000_000; // Convert to milliseconds
    return { result, elapsed };
}

// Run benchmarks
if (require.main === module) {
    console.log("=".repeat(60));
    console.log("EFFICIENT JAVASCRIPT CODE - Performance Benchmarks");
    console.log("=".repeat(60));
    
    // Test 1: String concatenation
    console.log("\n1. String Concatenation (n=10000):");
    const test1 = benchmark(efficientStringConcatenation, 10000);
    console.log(`   Efficient: ${test1.elapsed.toFixed(4)}ms`);
    
    // Test 2: Array membership
    console.log("\n2. Array Membership Check:");
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    const searchArray = Array.from({ length: 10000 }, (_, i) => i + 5000);
    const test2 = benchmark(efficientArrayMembership, largeArray, searchArray);
    console.log(`   Efficient: ${test2.elapsed.toFixed(4)}ms`);
    
    // Test 3: Duplicate removal
    console.log("\n3. Duplicate Removal:");
    const duplicates = Array.from({ length: 1000 }, (_, i) => i % 100);
    const test3 = benchmark(efficientDuplicateRemoval, duplicates);
    console.log(`   Efficient: ${test3.elapsed.toFixed(4)}ms`);
    
    // Test 4: Array building
    console.log("\n4. Array Building (n=1000):");
    const test4 = benchmark(efficientArrayBuilding, 1000);
    console.log(`   Efficient: ${test4.elapsed.toFixed(4)}ms`);
    
    // Test 5: Object access
    console.log("\n5. Object Access:");
    const testObj = Object.fromEntries(
        Array.from({ length: 1000 }, (_, i) => [`key${i}`, i])
    );
    const testKeys = Array.from({ length: 1000 }, (_, i) => `key${i * 2}`);
    const test5 = benchmark(efficientObjectAccess, testObj, testKeys);
    console.log(`   Efficient: ${test5.elapsed.toFixed(4)}ms`);
    
    // Test 6: Filtering
    console.log("\n6. Array Filtering:");
    const numbers = Array.from({ length: 10000 }, (_, i) => i);
    const test6 = benchmark(efficientFiltering, numbers);
    console.log(`   Efficient: ${test6.elapsed.toFixed(4)}ms`);
    
    // Test 7: Loop pattern
    console.log("\n7. Loop Pattern:");
    const test7 = benchmark(efficientLoopPattern, numbers);
    console.log(`   Efficient: ${test7.elapsed.toFixed(4)}ms`);
    
    console.log("\n" + "=".repeat(60));
    console.log("Performance improvements demonstrated!");
    console.log("=".repeat(60));
}

module.exports = {
    efficientStringConcatenation,
    efficientArrayMembership,
    efficientDuplicateRemoval,
    efficientArrayBuilding,
    efficientObjectAccess,
    efficientFiltering,
    efficientLoopPattern,
    benchmark
};
