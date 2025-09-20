// Time: O(n)
// Space: O(1)
// Using simple loop
// Less efficient for very large
function sum_to_n_a(n: number): number {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}



// Time: O(1)
// Space: O(1)
// Best performance
function sum_to_n_b(n: number): number {
    return (n * (n + 1)) / 2;
}


// Time: O(n)
// Space: O(n) – due to function call stack
// Worst performance
// Not memory efficient (stack grows with n)
// Can hit stack overflow for large n in environments with low recursion depth
function sum_to_n_c(n: number): number {
    if (n <= 0) return 0;
    return n + sum_to_n_c(n - 1);
}