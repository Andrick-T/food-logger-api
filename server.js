require("dotenv").config();

const express = require("express");
const fs = require("fs");
const path = require("path");
const { getAllOrders, addOrder } = require("./utils/orderStore");

const app = express();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Food Order Logger API";
const NODE_ENV = process.env.NODE_ENV || "development";
const LOG_FILE = process.env.LOG_FILE || "orders.log";

const logPath = path.join(__dirname, LOG_FILE);

app.use(express.json());

app.use((req, res, next) => {
  res.on("finish", () => {
    const timestamp = new Date().toISOString();
    const logLine = `[${timestamp}] ${req.method} ${req.originalUrl} → ${res.statusCode}\n`;

    fs.appendFile(logPath, logLine, (err) => {
      if (err) {
        console.error("Error writing log file");
      }
    });
  });

  next();
});

app.get("/", (req, res) => {
  res.json({
    app: APP_NAME,
    version: "1.0.0",
    environment: NODE_ENV,
    status: "running",
    uptime: process.uptime(),
  });
});

app.get("/orders", (req, res) => {
  const orders = getAllOrders();
  const { status } = req.query;

  if (status) {
    const filteredOrders = orders.filter(
      (order) => order.status.toLowerCase() === status.toLowerCase(),
    );

    return res.json(filteredOrders);
  }

  res.json(orders);
});

app.post("/orders", (req, res) => {
  const { customer, item, quantity } = req.body;

  if (!customer || !item || !quantity) {
    return res.status(400).json({
      error:
        "Missing required fields: customer, item and quantity are required",
    });
  }

  const newOrder = addOrder({
    customer,
    item,
    quantity,
  });

  res.status(201).json({
    message: "Order created successfully",
    order: newOrder,
  });
});

app.get("/config", (req, res) => {
  res.json({
    port: PORT,
    environment: NODE_ENV,
    appNameLoaded: !!process.env.APP_NAME,
    logFileLoaded: !!process.env.LOG_FILE,
  });
});

app.get("/logs", (req, res) => {
  if (!fs.existsSync(logPath)) {
    return res.json([]);
  }

  const logs = fs.readFileSync(logPath, "utf8");
  const lines = logs.split("\n").filter((line) => line.trim() !== "");

  res.json(lines);
});

app.delete("/logs", (req, res) => {
  fs.writeFile(logPath, "", (err) => {
    if (err) {
      return res.status(500).json({
        error: "Could not clear log file",
      });
    }

    res.json({
      message: "Logs cleared successfully",
    });
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} is running on port ${PORT}`);
  console.log(`Environment loaded: ${!!process.env.NODE_ENV}`);
});
