import React,{useState} from 'react';
function Todo(){
    const [tasks,setTasks]=useState([]);
    const [newTask, setNewTask]=useState("Eat Breakfast","brush my teeth","pack","go to work");
    function handleInputChange(event){
        setNewTask(event.target.value);
    }
    function addTask(){

    }
    function deleteTask(index){

    }
    function moveTaskUp(index){

    }
    function moveTaskDown(index){

    }
   
    return(
        <div className='to-do-list'>
            <h1>To-Do-List</h1>
            <div>
                <input 
                    type="text" 
                    placeholder="enter a task..."
                    value={newTask}
                    onChange={handleInputChange}
                    />
                    <button
                     className='add-btn'
                     onClick={addTask}>
                        Adds
                    </button>
            </div>
            <ol>
              {tasks.map((task,index)=>
              <li key={index}>
                <span className='text'>{task}</span>
                <button
                    className='delete-btn'
                    onClick={deleteTask(index)}
                >
                    Delete
                </button>
              </li>
              )}  
            </ol>
        </div>
    )
}

export default Todo;