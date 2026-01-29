import express from "express";
import cors from "cors";

const app = express();

// 🔹 পুরো frontend কে allow করতে
app.use(cors({
  origin: "http://localhost:5173", // এখানে তোমার frontend URL দিন
  methods: ["GET", "POST", "PUT", "DELETE"], // প্রয়োজনমতো
  credentials: true // যদি cookie পাঠাতে হয়
}));

// 🔹 JSON support
app.use(express.json());

// 🔹 Example route
app.get("/api/students", (req, res) => {
  res.json([{ name: "Sabikun" }, { name: "Doli" }]);
});

app.listen(5000, () => console.log("Server running on 5000"));

