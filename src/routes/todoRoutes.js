import {Router} from "express";
import pool from "../config/db.js"

const todoRoute = Router();

// get all todos
todoRoute.get('/', async (_, res) => {
	try {
		const result = await pool.query('SELECT * FROM todo')
		console.log(result.rows)
		res.send(result.rows)
	} catch(err) {
		console.log(err)
	}

})

// create todo
todoRoute.post('/create', async (req, res) => {
	try {
		const { description } = req.body;
		const result = await pool.query('INSERT INTO todo (description) VALUES ($1) RETURNING *', [description]);
		res.send(result)
	} catch(err) {
		console.log(err)
	}
})

// update todo
todoRoute.put('/:todoId', async (req, res) => {
	try {
		const { todoId } = req.params;
		const { description, completed } = req.body;
		const result = await pool.query('UPDATE todo SET description = $1, completed = $2 WHERE todoid = $3', [description, completed, todoId])
		res.send({result, message: "Todo was updated!"})
	} catch(err) {
		console.log(err)
	}

})

// delete todo
todoRoute.delete('/:todoId', async (req, res) => {
	try {
		const { todoId } = req.params;
		const result = pool.query('DELETE FROM todo where todoid = $1', [todoId]);

		res.json({result, message: "Todo is deleted!"})
	} catch(err) {
		console.log(err)
	}

})

export default todoRoute;