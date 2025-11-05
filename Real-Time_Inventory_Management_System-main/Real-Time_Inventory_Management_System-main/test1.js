

function processTransactions(inventory, transactions) {
  const log = [];
  const updatedInventory = JSON.parse(JSON.stringify(inventory));

  for (const tx of transactions) {
    const product = updatedInventory.products[tx.productId];
    if (!product) {
      log.push({ ...tx, status: "ERROR", message: "Invalid product ID" });
      continue;
    }

    if (tx.type === "SALE") {
      if (product.quantity < tx.quantity) {
        log.push({ ...tx, status: "ERROR", message: "Insufficient stock" });
        continue;
      }
      product.quantity -= tx.quantity;
    } else if (tx.type === "PURCHASE" || tx.type === "RETURN") {
      product.quantity += tx.quantity;
    }

    log.push({ ...tx, status: "SUCCESS" });
  }

  return { inventory: updatedInventory, log };
}
