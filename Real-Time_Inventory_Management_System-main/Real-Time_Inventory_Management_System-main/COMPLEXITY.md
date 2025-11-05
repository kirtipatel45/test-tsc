# Complexity Analysis - Real-Time Inventory Management System

## Overview
This document provides Big-O time and space complexity analysis for each function in the inventory management system.

---

## 1. `processTransactions(inventory, transactions)`

### Time Complexity: **O(n)**
- **n** = number of transactions in the batch
- Must iterate through each transaction once: O(n)
- Each inventory update is O(1) hash map operation
- Validation checks (product ID lookup, negative stock check) are O(1) per transaction

### Space Complexity: **O(n)**
- Transaction log requires O(n) space to store all processed transactions
- Inventory updates are in-place, no additional space needed
- Worst case: if all transactions are for different products, inventory object grows by O(n)

### Notes:
- Atomic batch processing ensures all-or-nothing behavior
- Validation overhead is constant per transaction

---

## 2. `getStockAlerts(inventory, thresholds)`

### Time Complexity: **O(p)**
- **p** = number of products in inventory
- Must iterate through all products: O(p)
- Per-product operations:
  - Check if below reorder point: O(1)
  - Calculate days until stockout: O(1) if avg daily sales is pre-calculated, or O(s) if computed on-the-fly
  - Priority classification: O(1)
- **Worst case:** O(p * s) if avg daily sales must be calculated from full sales history per product
  - **s** = number of sales records per product

### Space Complexity: **O(p)**
- Output array of alerts can contain up to p items (one per product)
- Threshold lookup: O(1) space

### Notes:
- Optimize by pre-computing average daily sales rates during transaction processing

---

## 3. `optimizeWarehouseLayout(inventory, warehouseZones)`

### Time Complexity: **O(p log p + p * z)**
- **p** = number of products
- **z** = number of warehouse zones
- Calculate turnover rate for each product: O(p)
  - May require O(t) per product if computing from transaction history: **O(p * t)** worst case
  - **t** = total transactions per product
- Sort products by turnover rate: O(p log p)
- Assign products to zones (optimal assignment algorithm): O(p * z)
  - Simple greedy approach: O(p * z)
  - Optimal solution may require dynamic programming: O(p * z^2) or better

### Space Complexity: **O(p)**
- Product-to-zone mapping: O(p)
- Turnover rate calculations: O(p)
- Sorting temporary arrays: O(p)

### Notes:
- Complexity depends on optimization algorithm chosen
- Turnover calculation complexity depends on data structure used

---

## 4. `reconcileInventory(systemInventory, physicalCount)`

### Time Complexity: **O(p)**
- **p** = number of products in inventory
- Compare each product's system quantity vs physical count: O(p)
  - Hash map lookups: O(1) per product
- Generate adjustment transactions: O(d) where **d** = number of discrepancies
  - **d ≤ p**, so worst case is O(p)
- Calculate variance percentage: O(1) per discrepancy
- **Overall:** O(p)

### Space Complexity: **O(d)**
- **d** = number of discrepancies (d ≤ p)
- Discrepancy records: O(d)
- Adjustment transactions: O(d)
- Variance calculations: O(d)

### Notes:
- Space complexity is optimal as we only store discrepancies, not all products

---

## 5. `forecastRestockDate(productId, inventory, salesHistory)`

### Time Complexity: **O(n)**
- **n** = length of sales history array
- Calculate 30-day moving average: O(min(30, n)) = O(30) = **O(1)** if using last 30 days
  - If computing full average: **O(n)**
- Extract last 30 days: O(30) or O(n) depending on data structure
- Calculate sales rate: O(1)
- Predict restock date: O(1)
- **Overall:** **O(n)** worst case, **O(1)** if using optimized 30-day window

### Space Complexity: **O(1)**
- Fixed space for calculations
- No additional data structures needed

### Notes:
- Can optimize to O(1) by maintaining a running 30-day window

---

## Summary Table

| Function | Time Complexity | Space Complexity | Notes |
|----------|----------------|------------------|-------|
| `processTransactions` | O(n) | O(n) | n = transactions |
| `getStockAlerts` | O(p) to O(p×s) | O(p) | p = products, s = sales per product |
| `optimizeWarehouseLayout` | O(p log p + p×z) | O(p) | p = products, z = zones |
| `reconcileInventory` | O(p) | O(d) | p = products, d = discrepancies |
| `forecastRestockDate` | O(n) to O(1) | O(1) | n = sales history length |

---

## Overall System Complexity

### Typical Operations:
- **Single transaction processing:** O(1) per transaction
- **Batch transaction processing:** O(n) for n transactions
- **Inventory query:** O(1) for single product, O(p) for full inventory scan
- **Alert generation:** O(p) for full inventory

### Scalability Considerations:
- All functions scale linearly or sub-linearly with input size
- Warehouse optimization is the most computationally expensive due to sorting
- Consider caching turnover rates and daily sales averages for better performance
