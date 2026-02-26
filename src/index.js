import cors from "cors";
import dotenv from "dotenv"
import express from "express";
import pool from "./config/db.js"
import todoRoute from "./routes/todoRoutes.js"

dotenv.config()

const app = express();

const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
	origin: ['https://todo-frontend-pern.onrender.com/'], 
	credentials: true
}));

app.use('/todos', todoRoute)

app.get('/', (_, res) => {
	res.send("The backend is running!👌")
})

app.listen(port, async () => {

	console.log(`The app is running at port ${port}`);
	await pool.connect();
	console.log("PG connected successfully!👍");

})
