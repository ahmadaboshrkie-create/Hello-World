#!/usr/bin/env python3
"""
Examples of inefficient code patterns that should be avoided.
This file demonstrates common performance pitfalls.
"""

import time


def inefficient_string_concatenation(n=10000):
    """
    INEFFICIENT: Using += for string concatenation in a loop.
    Time Complexity: O(n²) due to string immutability.
    """
    result = ""
    for i in range(n):
        result += str(i) + ","
    return result


def inefficient_list_membership_check(items, search_items):
    """
    INEFFICIENT: Using 'in' operator with a list.
    Time Complexity: O(n*m) where n is items length and m is search_items length.
    """
    found = []
    for item in search_items:
        if item in items:  # O(n) lookup for each item
            found.append(item)
    return found


def inefficient_duplicate_removal(items):
    """
    INEFFICIENT: Using nested loops to remove duplicates.
    Time Complexity: O(n²)
    """
    result = []
    for item in items:
        if item not in result:  # O(n) lookup for each item
            result.append(item)
    return result


def inefficient_list_extension(n=1000):
    """
    INEFFICIENT: Appending items one by one to a list.
    Multiple memory reallocations.
    """
    result = []
    for i in range(n):
        result.append(i)
        result.append(i * 2)
        result.append(i * 3)
    return result


def inefficient_dictionary_get(data_dict, keys):
    """
    INEFFICIENT: Not using dict.get() with defaults.
    Requires exception handling or checking.
    """
    results = []
    for key in keys:
        if key in data_dict:
            results.append(data_dict[key])
        else:
            results.append(None)
    return results


def inefficient_file_reading(filename):
    """
    INEFFICIENT: Reading file line by line without buffering.
    Multiple system calls.
    """
    lines = []
    try:
        file = open(filename, 'r')
        for line in file:
            lines.append(line.strip())
        file.close()
    except FileNotFoundError:
        pass
    return lines


def inefficient_filtering(numbers):
    """
    INEFFICIENT: Using manual loops instead of comprehensions.
    Slower and less readable.
    """
    result = []
    for num in numbers:
        if num % 2 == 0:
            result.append(num * 2)
    return result


def benchmark_function(func, *args, **kwargs):
    """Helper function to benchmark execution time."""
    start = time.time()
    result = func(*args, **kwargs)
    end = time.time()
    return result, end - start


if __name__ == "__main__":
    print("=" * 60)
    print("INEFFICIENT CODE EXAMPLES - Performance Benchmarks")
    print("=" * 60)
    
    # Test 1: String concatenation
    print("\n1. String Concatenation (n=10000):")
    _, elapsed = benchmark_function(inefficient_string_concatenation, 10000)
    print(f"   Inefficient: {elapsed:.4f} seconds")
    
    # Test 2: List membership check
    print("\n2. List Membership Check:")
    large_list = list(range(10000))
    search = list(range(5000, 15000))
    _, elapsed = benchmark_function(inefficient_list_membership_check, large_list, search)
    print(f"   Inefficient: {elapsed:.4f} seconds")
    
    # Test 3: Duplicate removal
    print("\n3. Duplicate Removal:")
    duplicates = [i % 100 for i in range(1000)]
    _, elapsed = benchmark_function(inefficient_duplicate_removal, duplicates)
    print(f"   Inefficient: {elapsed:.4f} seconds")
    
    # Test 4: List extension
    print("\n4. List extension (n=1000):")
    _, elapsed = benchmark_function(inefficient_list_extension, 1000)
    print(f"   Inefficient: {elapsed:.4f} seconds")
    
    # Test 5: Dictionary access
    print("\n5. Dictionary Access:")
    test_dict = {f"key{i}": i for i in range(1000)}
    test_keys = [f"key{i}" for i in range(0, 2000, 2)]
    _, elapsed = benchmark_function(inefficient_dictionary_get, test_dict, test_keys)
    print(f"   Inefficient: {elapsed:.4f} seconds")
    
    # Test 6: Filtering
    print("\n6. List Filtering:")
    numbers = list(range(10000))
    _, elapsed = benchmark_function(inefficient_filtering, numbers)
    print(f"   Inefficient: {elapsed:.4f} seconds")
    
    print("\n" + "=" * 60)
    print("See efficient_code.py for optimized implementations")
    print("=" * 60)
