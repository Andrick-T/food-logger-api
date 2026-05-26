const fs = require("fs");
const path = require("path");

const ordersPath = path.join(__dirname, "..", "orders.json");

function readOrders() {
  const data = fs.readFileSync(ordersPath, "utf8");
  return JSON.parse(data);
}

function writeOrders(data) {
  fs.writeFileSync(ordersPath, JSON.stringify(data, null, 2));
}

function getAllOrders() {
  return readOrders().orders;
}

function addOrder(order) {
  const data = readOrders();

  const newOrder = {
    id: data.orders.length + 1,
    customer: order.customer,
    item: order.item,
    quantity: order.quantity,
    status: "pending",
    date: new Date().toISOString().split("T")[0],
  };

  data.orders.push(newOrder);
  writeOrders(data);

  return newOrder;
}

module.exports = {
  getAllOrders,
  addOrder,
};
