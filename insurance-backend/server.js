require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { sendMessage } = require("./services/evolution");

const webhookRoutes = require("./routes/webhook");
const adminRoutes = require("./routes/admin");

const app = express();

app.set("view engine", "ejs");

app.use(cors());
app.use(express.json());

app.use("/webhook", webhookRoutes);
app.use("/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("Insurance Funnel API Running");
});

// TEST ROUTE
app.get("/test", async (req, res) => {

  await sendMessage(
    "914534654644", // Replace with the actual phone number you want to send the message to
    "🚗 Insurance Funnel Connected Successfully"
  );

  res.send("Message sent");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});