import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testDBConnection } from "./config/db.js";

dotenv.config();



const app = express();
const PORT = process.env.PORT || 4000;

//middleware globales
app.use(cors());
app.use(express.json());

//rutas
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        service: 'KronoFlow Backend',
        timestamp: new Date().toISOString()
     });
});

app.listen(PORT, async () => {
    console.log(`[dev] server running on port http://localhost:${PORT}`);
    await testDBConnection();
});