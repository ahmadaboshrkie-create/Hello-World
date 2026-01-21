#!/usr/bin/env node
/**
 * Examples of inefficient JavaScript code patterns.
 * These demonstrate common performance pitfalls in JavaScript.
 */

/**
 * INEFFICIENT: String concatenation using += in loops
 * Time Complexity: O(n²) in some JavaScript engines
 */
function inefficientStringConcatenation(n = 10000) {
    let result = "";
    for (let i = 0; i < n; i++) {
        result += i + ",";
    }
    return result;
}

/**
 * INEFFICIENT: Using Array.includes() in nested loops
 * Time Complexity: O(n*m)
 */
function inefficientArrayMembership(items, searchItems) {
    const found = [];
    for (const item of searchItems) {
        if (items.includes(item)) {  // O(n) lookup
            found.push(item);
        }
    }
    return found;
}

/**
 * INEFFICIENT: Manual duplicate removal
 * Time Complexity: O(n²)
 */
function inefficientDuplicateRemoval(items) {
    const result = [];
    for (const item of items) {
        if (!result.includes(item)) {  // O(n) lookup
            result.push(item);
        }
    }
    return result;
}

/**
 * INEFFICIENT: Multiple Array.push() calls
 * Can cause multiple memory reallocations
 */
function inefficientArrayBuilding(n = 1000) {
    const result = [];
    for (let i = 0; i < n; i++) {
        result.push(i);
        result.push(i * 2);
        result.push(i * 3);
    }
    return result;
}

/**
 * INEFFICIENT: Manual property access checking
 */
function inefficientObjectAccess(obj, keys) {
    const results = [];
    for (const key of keys) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            results.push(obj[key]);
        } else {
            results.push(undefined);
        }
    }
    return results;
}

/**
 * INEFFICIENT: Using for loops instead of array methods
 */
function inefficientFiltering(numbers) {
    const result = [];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            result.push(numbers[i] * 2);
        }
    }
    return result;
}

/**
 * INEFFICIENT: Accessing array length in loop condition
 */
function inefficientLoopPattern(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {  // arr.length evaluated each iteration
        sum += arr[i];
    }
    return sum;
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
    console.log("INEFFICIENT JAVASCRIPT CODE - Performance Benchmarks");
    console.log("=".repeat(60));
    
    // Test 1: String concatenation
    console.log("\n1. String Concatenation (n=10000):");
    const test1 = benchmark(inefficientStringConcatenation, 10000);
    console.log(`   Inefficient: ${test1.elapsed.toFixed(4)}ms`);
    
    // Test 2: Array membership
    console.log("\n2. Array Membership Check:");
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    const searchArray = Array.from({ length: 10000 }, (_, i) => i + 5000);
    const test2 = benchmark(inefficientArrayMembership, largeArray, searchArray);
    console.log(`   Inefficient: ${test2.elapsed.toFixed(4)}ms`);
    
    // Test 3: Duplicate removal
    console.log("\n3. Duplicate Removal:");
    const duplicates = Array.from({ length: 1000 }, (_, i) => i % 100);
    const test3 = benchmark(inefficientDuplicateRemoval, duplicates);
    console.log(`   Inefficient: ${test3.elapsed.toFixed(4)}ms`);
    
    // Test 4: Array building
    console.log("\n4. Array Building (n=1000):");
    const test4 = benchmark(inefficientArrayBuilding, 1000);
    console.log(`   Inefficient: ${test4.elapsed.toFixed(4)}ms`);
    
    // Test 5: Object access
    console.log("\n5. Object Access:");
    const testObj = Object.fromEntries(
        Array.from({ length: 1000 }, (_, i) => [`key${i}`, i])
    );
    const testKeys = Array.from({ length: 1000 }, (_, i) => `key${i * 2}`);
    const test5 = benchmark(inefficientObjectAccess, testObj, testKeys);
    console.log(`   Inefficient: ${test5.elapsed.toFixed(4)}ms`);
    
    // Test 6: Filtering
    console.log("\n6. Array Filtering:");
    const numbers = Array.from({ length: 10000 }, (_, i) => i);
    const test6 = benchmark(inefficientFiltering, numbers);
    console.log(`   Inefficient: ${test6.elapsed.toFixed(4)}ms`);
    
    // Test 7: Loop pattern
    console.log("\n7. Loop Pattern:");
    const test7 = benchmark(inefficientLoopPattern, numbers);
    console.log(`   Inefficient: ${test7.elapsed.toFixed(4)}ms`);
    
    console.log("\n" + "=".repeat(60));
    console.log("See efficient_code.js for optimized implementations");
    console.log("=".repeat(60));
}

module.exports = {
    inefficientStringConcatenation,
    inefficientArrayMembership,
    inefficientDuplicateRemoval,
    inefficientArrayBuilding,
    inefficientObjectAccess,
    inefficientFiltering,
    inefficientLoopPattern,
    benchmark
};
