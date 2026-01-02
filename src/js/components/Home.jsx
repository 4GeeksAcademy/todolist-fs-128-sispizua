import React, { useState } from "react";
import "../../styles/list.css"



//create your first component
const Home = () => {
	const [inputTask, setInputTask] = useState("")
	const [list, setList] = useState([])

	const handleKeyUp = (e) => {
		if (e.key === "Enter") {
			if (inputTask.trim() == "") {
				alert("No escribiste ninguna tarea")
				return
			}
			setList([...list, inputTask.trim()]);
			setInputTask("");
		}

	}
	const deleteTask = (index) => {
		setList(list.filter((i, currentindex) => index != currentindex))
	}

	return (
		<div className="text-center container todoList">
			<h1>Lista de tareas</h1>
			<input
				placeholder="¿Que tareas deseas agregar?"
				className="tareas"
				type="text"
				value={inputTask}
				onChange={(e) => setInputTask(e.target.value)}
				onKeyUp={handleKeyUp}
			/>
			{
				list.map((inputTask, index) => {
					return (
						<div>
							<p className="lista">{inputTask} <i onClick={() => deleteTask(index)} className="fa-solid fa-xmark trashIcon"></i></p>

						</div>
					)

				})

			}


			<p className="pendientes">tienes {list.length} tarea pendiente</p>
		</div>
	);
};

export default Home;