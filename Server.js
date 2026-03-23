const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/wallet", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// ✅ Routes
app.get("/api/dashboard", (req, res) => {
  res.json({
    balance: 45231.89,
    accounts: [
      { name: "Citi Bank", amount: 10353 },
      { name: "Axis Bank", amount: 10353 },
      { name: "Barclays Bank", amount: 10353 }
    ],
    transactions: [
      { id: 1, title: "Added to Wallet", amount: 21282, currency: "GBP", type: "credit" },
      { id: 2, title: "Withdraw", amount: 15750, currency: "USD", type: "debit" },
      { id: 3, title: "Added to Wallet", amount: 7500, currency: "EUR", type: "credit" }
    ],
    chart: [
      { month: "Jan", amount: 420 },
      { month: "Feb", amount: 300 },
      { month: "Mar", amount: 500 },
      { month: "Apr", amount: 200 },
      { month: "May", amount: 450 }
    ]
  });
});

// ✅ Start server
app.listen(5000, () => console.log("Server running on port 5000"));