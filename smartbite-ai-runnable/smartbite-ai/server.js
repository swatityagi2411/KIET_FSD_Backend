require("dotenv").config();

const express = require("express");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SmartBite AI backend is running"
  });
});

app.use("/api/ai", aiRoutes);

// Handle invalid JSON bodies.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body"
    });
  }
  next(err);
});

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`SmartBite server running at http://localhost:${PORT}`);
});
