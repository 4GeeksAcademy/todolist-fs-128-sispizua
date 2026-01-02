import React, { useState } from "react";
import "../../styles/list.css"



//create your first component
const Home = () => {
	const [inputTask, setInputTask] = useState("")
	const [list, setList] = useState([])

	const handleClick = () => {
		if (inputTask.trim() == "") {
			alert("No escribiste ninguna tarea")
			return
		}
		setList([...list, inputTask.trim()]);
		setInputTask("");
	}

	return (
		<div className="text-center container todoList">
			<h1>Todos</h1>
			<input
				className="tareas"
				type="text"
				value={inputTask}
				onChange={(e) => setInputTask(e.target.value)}
			/>
			<button onClick={handleClick}>Agregar tarea</button>
			<div className="">
				{
					list.map((inputTask) => {
						return (
							<div>
								<p className="lista">{inputTask} </p>

							</div>
						)

					})

				}

			</div>
		</div>
	);
};

export default Home;