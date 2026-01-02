import React, {useState} from "react";



//create your first component
const Home = () => {
	const [inputTask, setInputTask] = useState("")

	const list = "";

	return (
		<div className="text-center">
			<h1>Todos</h1>
			<input
			 type="text"
			  value={inputTask}
			   onChange={(e)=> setInputTask(e.target.value)} 
			   />
		</div>
	);
};

export default Home;