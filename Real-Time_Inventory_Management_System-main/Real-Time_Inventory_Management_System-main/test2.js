function getStockAlerts(inventory, thresholds = {}) {
  const alerts = [];

  for (const [id, p] of Object.entries(inventory.products)) {
    const avgSales = thresholds[id]?.avgDailySales || 5;
    const daysLeft = Math.floor(p.quantity / avgSales);

    let level = "info";
    if (p.quantity <= p.reorderPoint) level = "critical";
    else if (p.quantity <= p.reorderPoint * 1.2) level = "warning";

    alerts.push({ productId: id, level, daysLeft });
  }

  return alerts.sort((a, b) => a.daysLeft - b.daysLeft);
}
