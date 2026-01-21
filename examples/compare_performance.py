#!/usr/bin/env python3
"""
Performance comparison script that demonstrates the speed improvements
between inefficient and efficient code implementations.
"""

import time
import sys
import os

# Add the current directory to path to import our modules
sys.path.insert(0, os.path.dirname(__file__))

from inefficient_code import (
    inefficient_string_concatenation,
    inefficient_list_membership_check,
    inefficient_duplicate_removal,
    inefficient_list_extension,
    inefficient_dictionary_get,
    inefficient_filtering
)

from efficient_code import (
    efficient_string_concatenation,
    efficient_list_membership_check,
    efficient_duplicate_removal,
    efficient_list_extension,
    efficient_dictionary_get,
    efficient_filtering
)


def benchmark_function(func, *args, **kwargs):
    """Benchmark a function and return result and elapsed time."""
    start = time.time()
    result = func(*args, **kwargs)
    end = time.time()
    return result, end - start


def calculate_speedup(inefficient_time, efficient_time):
    """Calculate and format the speedup percentage."""
    if efficient_time == 0:
        return "N/A"
    speedup = ((inefficient_time - efficient_time) / inefficient_time) * 100
    return f"{speedup:.1f}%"


def compare_implementations():
    """Run and compare all implementations."""
    print("=" * 80)
    print(" " * 20 + "PERFORMANCE COMPARISON REPORT")
    print("=" * 80)
    print("\nComparing inefficient vs efficient code implementations...\n")
    
    results = []
    
    # Test 1: String Concatenation
    print("[1/6] Testing String Concatenation (n=10000)...")
    _, time_ineff = benchmark_function(inefficient_string_concatenation, 10000)
    _, time_eff = benchmark_function(efficient_string_concatenation, 10000)
    results.append(("String Concatenation", time_ineff, time_eff))
    
    # Test 2: List Membership Check
    print("[2/6] Testing List Membership Check...")
    large_list = list(range(10000))
    search = list(range(5000, 15000))
    _, time_ineff = benchmark_function(inefficient_list_membership_check, large_list, search)
    _, time_eff = benchmark_function(efficient_list_membership_check, large_list, search)
    results.append(("List Membership Check", time_ineff, time_eff))
    
    # Test 3: Duplicate Removal
    print("[3/6] Testing Duplicate Removal...")
    duplicates = [i % 100 for i in range(1000)]
    _, time_ineff = benchmark_function(inefficient_duplicate_removal, duplicates)
    _, time_eff = benchmark_function(efficient_duplicate_removal, duplicates)
    results.append(("Duplicate Removal", time_ineff, time_eff))
    
    # Test 4: List Extension
    print("[4/6] Testing List Extension (n=1000)...")
    _, time_ineff = benchmark_function(inefficient_list_extension, 1000)
    _, time_eff = benchmark_function(efficient_list_extension, 1000)
    results.append(("List Extension", time_ineff, time_eff))
    
    # Test 5: Dictionary Access
    print("[5/6] Testing Dictionary Access...")
    test_dict = {f"key{i}": i for i in range(1000)}
    test_keys = [f"key{i}" for i in range(0, 2000, 2)]
    _, time_ineff = benchmark_function(inefficient_dictionary_get, test_dict, test_keys)
    _, time_eff = benchmark_function(efficient_dictionary_get, test_dict, test_keys)
    results.append(("Dictionary Access", time_ineff, time_eff))
    
    # Test 6: List Filtering
    print("[6/6] Testing List Filtering...")
    numbers = list(range(10000))
    _, time_ineff = benchmark_function(inefficient_filtering, numbers)
    _, time_eff = benchmark_function(efficient_filtering, numbers)
    results.append(("List Filtering", time_ineff, time_eff))
    
    # Print results table
    print("\n" + "=" * 80)
    print(f"{'Test Case':<30} {'Inefficient':<15} {'Efficient':<15} {'Improvement':<15}")
    print("=" * 80)
    
    total_ineff = 0
    total_eff = 0
    
    for test_name, time_ineff, time_eff in results:
        speedup = calculate_speedup(time_ineff, time_eff)
        print(f"{test_name:<30} {time_ineff:>10.4f}s    {time_eff:>10.4f}s    {speedup:>10}")
        total_ineff += time_ineff
        total_eff += time_eff
    
    print("=" * 80)
    overall_speedup = calculate_speedup(total_ineff, total_eff)
    print(f"{'TOTAL':<30} {total_ineff:>10.4f}s    {total_eff:>10.4f}s    {overall_speedup:>10}")
    print("=" * 80)
    
    print("\n" + "=" * 80)
    print("SUMMARY")
    print("=" * 80)
    print(f"Overall performance improvement: {overall_speedup}")
    print(f"Total time saved: {total_ineff - total_eff:.4f} seconds")
    print("\nKey Takeaways:")
    print("1. Use appropriate data structures (sets for membership tests)")
    print("2. Leverage built-in functions and methods (join, comprehensions)")
    print("3. Avoid repeated string concatenations in loops")
    print("4. Use list comprehensions instead of manual loops")
    print("5. Proper resource management with context managers")
    print("=" * 80)


if __name__ == "__main__":
    compare_implementations()
