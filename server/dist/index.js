import express from "express";
import "dotenv/config";
const app = express();
const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
    return res.send("Server is working...");
});
app.listen(PORT, () => {
    console.log(`Server is runing on port-${PORT}`);
});
