import React, { useEffect, useState } from "react";
import "./Todo.css";
import axios from "axios";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import ChecklistIcon from '@mui/icons-material/Checklist';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

export const Todo = () => {
    const [onetask, setOneTask] = useState("");
    const [alltasks, setAllTasks] = useState([]);
    const [errmsg, setErrMsg] = useState("");
    const [editindex, setEditIndex] = useState(null);
    const [filter, setFilter] = useState("all");

    const fetchTodos = async () => {
        try {
            const response = await axios.get("http://localhost:4000/todos");
            setAllTasks(response.data);
        } catch (error) {
            console.log(error);
        }
    }

    const addTask = async () => {
        if (onetask.trim() === "") {
            setErrMsg("Input Can't Be Empty");
        }
        else {
            try {
                const response = await axios.post("http://localhost:4000/todos", {
                    task: onetask,
                    completed: false
                })
                console.log(response.data);
                // setAllTasks([...alltasks, response.data])
                fetchTodos();
                setOneTask("");
                setErrMsg("");
            }
            catch (error) {
                console.log(error);

            }
        }

    }

    const deleteTask = async (deleteIndex) => {
        try {
            const response = await axios.delete("http://localhost:4000/todos/" + deleteIndex._id);
            fetchTodos();
        } catch (error) {
            console.log(error);

        }

    }

    const clearAll = async() => {
        try {
            const response = await axios.delete("http://localhost:4000/todos");
            fetchTodos();
        } catch (error) {
            console.log(error);

        }
    }

    const editTask = async (editValue, editingIndex) => {

        setOneTask(editValue.task);
        setEditIndex(editValue._id);
        console.log(editValue);
        console.log(editingIndex);
    }

    const updateTask = async () => {
        try {
            const response = await axios.put("http://localhost:4000/todos/" + editindex, {
                task: onetask
            })
            fetchTodos();
            setOneTask("");
            setEditIndex(null);
        } catch (error) {
            console.log(error);
        }

    }


    const finishTask = async (taskIndex, task) => {

        try {
            const response = await axios.put("http://localhost:4000/todos/" + task._id, {
                completed: !task.completed
            })
            fetchTodos();
            setOneTask("");
            setEditIndex(null);
        } catch (error) {
            console.log(error);
        }


    }




    const completeTask = () => {
        console.log("COMPLETE TASK CLICKED");
        setFilter("complete");
    }

    const incompleteTask = () => {
        console.log("PENDING TASK CLICKED");
        setFilter("incomplete");
    }

    const overallTask = () => {
        console.log("ALL TASK CLICKED");
        setFilter("all");
    }



    let tasksToShow = alltasks;
    let emptymessage = "";

    if (filter === "complete") {
        emptymessage = "No Completed Task";
        tasksToShow = alltasks.filter((value, index) => {
            console.log(value);
            return value.completed;
        });
    }

    if (filter === "incomplete") {
        emptymessage = "No Active Task";
        tasksToShow = alltasks.filter((value, index) => {
            console.log(value);
            return !value.completed;
        })
    }

    if (filter === "all") {
        emptymessage = "🥱 No Task";
    }
 

    useEffect(() => {
        fetchTodos();
    }, [])


    return (
        <div className="todo-container">
            <div className="header">
                <div className="logo-box">
                    <span className="logo"></span> <h1><PendingActionsIcon />  Todo-App</h1>
                    <p>Organize Your Tasks & Get Things Done</p>
                </div>
            </div>


            <div className="task-input">
                <input type="text" placeholder="Enter Your Task..."
                    value={onetask}
                    onChange={(e) => {
                        setOneTask(e.target.value);
                        setErrMsg("")
                    }
                    }
                />
                <button onClick={editindex == null ? addTask : updateTask}>{editindex == null ? "+ ADD TASK" : "UPDATE TASK"} </button>
            </div>
            {errmsg === "" ? "" : <p className="input-error"> {errmsg}</p>}
            {/* {isempty && <p>{errmsg}</p>} */}

            <div className="main-container">

                <div className="task-container">

                    <div className="task-states">

                        <div className="states">
                            <h4 className={filter === "all" ? "active-filter" : ""} onClick={overallTask}><ChecklistIcon />ALL</h4>
                            <h4 className={filter === "incomplete" ? "active-filter" : ""} onClick={incompleteTask}><PendingActionsIcon />ACTIVE</h4>
                            <h4 className={filter === "complete" ? "active-filter" : ""} onClick={completeTask}><TaskAltIcon />COMPLETED</h4>
                        </div>

                        <div className="clear">
                            <h3 onClick={clearAll}>🗑️CLEAR ALL</h3>
                        </div>

                    </div>

                    <div className="tasks">
                        {
                            tasksToShow.length === 0 ? <p className="no-task">{emptymessage}</p> :
                                tasksToShow.map((value, key) => {
                                    return <li key={key}>
                                        <div className="left">
                                            <button className={value.completed ? "complete-btn" : "circle-btn"} onClick={() => finishTask(key, value)}>{value.completed ? "✓" : ""}</button>
                                            <span className={value.completed ? "completed-task" : ""}>
                                                {value.task}
                                            </span>


                                        </div>
                                        <div className="right">
                                            <button className="edit" onClick={() => editTask(value, key)}><EditIcon /></button><button className="delete" onClick={() => deleteTask(value)}><DeleteIcon /></button>
                                        </div>
                                    </li>
                                })


                        }


                    </div>


                    <div className="task-total">
                        <p>
                            Total : {tasksToShow.length} <span className="line">|</span>
                        </p>

                        <p>
                            Completed : {alltasks.filter((value, index) => {
                                console.log(value);
                                return value.completed;
                            }).length
                            }
                            <span className="line">|</span>
                        </p>
                        <p>
                            Remaining : {alltasks.filter((value, index) => {
                                return !value.completed;
                            }).length
                            }
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Todo;
