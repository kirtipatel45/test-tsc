function optimizeWarehouseLayout(inventory, warehouseZones) {
  const products = Object.entries(inventory.products)
    .map(([id, p]) => ({ id, turnover: p.turnover || 0 }))
    .sort((a, b) => b.turnover - a.turnover);

  const sortedZones = [...warehouseZones].sort((a, b) => a.distance - b.distance);
  const mapping = {};

  products.forEach((p, i) => {
    mapping[p.id] = sortedZones[i % sortedZones.length].id;
  });

  return mapping;
}
