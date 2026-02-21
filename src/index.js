import cors from "cors";
import express from "express";
import pool from "./config/db.js"
import todoRoute from "./routes/todoRoutes.js"

const app = express();

app.use(express.json());
app.use(cors({
	origin: ['http://localhost:5173'], 
	credentials: true
}));

app.use('/todos', todoRoute)

app.get('/', (_, res) => {
	res.send("The backend is running!👌")
})

app.listen(5000, async () => {

	console.log("The app is running at port 5000");
	const client = await pool.connect();
	console.log("PG connected successfully!👍");

})