function Tasks() {
    const tasksList= [
        'About Me',
        'Counter',
        'Tasks'
    ]
     return<div>
        {tasksList.map(taskName =>{
return<Task Key={taskName} name={taskName}   >
        })}
     </div>
}
export{