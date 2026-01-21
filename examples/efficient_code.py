#!/usr/bin/env python3
"""
Examples of efficient code patterns following best practices.
This file demonstrates optimized implementations.
"""

import time


def efficient_string_concatenation(n=10000):
    """
    EFFICIENT: Using join() with a list comprehension.
    Time Complexity: O(n) - single allocation and concatenation.
    """
    return ",".join(str(i) for i in range(n))


def efficient_list_membership_check(items, search_items):
    """
    EFFICIENT: Converting list to set for O(1) lookups.
    Time Complexity: O(n+m) where n is items length and m is search_items length.
    """
    items_set = set(items)  # O(n) conversion
    return [item for item in search_items if item in items_set]  # O(1) lookup per item


def efficient_duplicate_removal(items):
    """
    EFFICIENT: Using set for O(1) lookups or dict.fromkeys() to preserve order.
    Time Complexity: O(n)
    """
    # Python 3.7+ dicts maintain insertion order
    return list(dict.fromkeys(items))


def efficient_list_extension(n=1000):
    """
    EFFICIENT: Using list comprehension or extend().
    Pre-allocated or efficiently grown.
    """
    # Using list comprehension (most efficient)
    return [x for i in range(n) for x in (i, i * 2, i * 3)]


def efficient_dictionary_get(data_dict, keys):
    """
    EFFICIENT: Using dict.get() with default value.
    Cleaner and faster.
    """
    return [data_dict.get(key) for key in keys]


def efficient_file_reading(filename):
    """
    EFFICIENT: Using context manager and readlines().
    Proper resource management and buffering.
    """
    try:
        with open(filename, 'r') as file:
            return [line.strip() for line in file]
    except FileNotFoundError:
        return []


def efficient_filtering(numbers):
    """
    EFFICIENT: Using list comprehension.
    Faster and more Pythonic.
    """
    return [num * 2 for num in numbers if num % 2 == 0]


def benchmark_function(func, *args, **kwargs):
    """Helper function to benchmark execution time."""
    start = time.time()
    result = func(*args, **kwargs)
    end = time.time()
    return result, end - start


if __name__ == "__main__":
    print("=" * 60)
    print("EFFICIENT CODE EXAMPLES - Performance Benchmarks")
    print("=" * 60)
    
    # Test 1: String concatenation
    print("\n1. String Concatenation (n=10000):")
    _, elapsed = benchmark_function(efficient_string_concatenation, 10000)
    print(f"   Efficient: {elapsed:.4f} seconds")
    
    # Test 2: List membership check
    print("\n2. List Membership Check:")
    large_list = list(range(10000))
    search = list(range(5000, 15000))
    _, elapsed = benchmark_function(efficient_list_membership_check, large_list, search)
    print(f"   Efficient: {elapsed:.4f} seconds")
    
    # Test 3: Duplicate removal
    print("\n3. Duplicate Removal:")
    duplicates = [i % 100 for i in range(1000)]
    _, elapsed = benchmark_function(efficient_duplicate_removal, duplicates)
    print(f"   Efficient: {elapsed:.4f} seconds")
    
    # Test 4: List extension
    print("\n4. List Extension (n=1000):")
    _, elapsed = benchmark_function(efficient_list_extension, 1000)
    print(f"   Efficient: {elapsed:.4f} seconds")
    
    # Test 5: Dictionary access
    print("\n5. Dictionary Access:")
    test_dict = {f"key{i}": i for i in range(1000)}
    test_keys = [f"key{i}" for i in range(0, 2000, 2)]
    _, elapsed = benchmark_function(efficient_dictionary_get, test_dict, test_keys)
    print(f"   Efficient: {elapsed:.4f} seconds")
    
    # Test 6: Filtering
    print("\n6. List Filtering:")
    numbers = list(range(10000))
    _, elapsed = benchmark_function(efficient_filtering, numbers)
    print(f"   Efficient: {elapsed:.4f} seconds")
    
    print("\n" + "=" * 60)
    print("Performance improvements demonstrated!")
    print("=" * 60)
