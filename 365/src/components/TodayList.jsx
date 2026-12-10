import TaskRow from './TaskRow.jsx'

function TodayList({tasks, doneIds, onToggleDone, onDeleteTask, onUpdateRhythm}){
    if (tasks.length === 0) {
        return <p className="text-muted small">No tasks yet. Spin the wheel or add one below.</p>
    }

    return (
        <ul className="list-group mb-3">
            {tasks.map((task)=>(
                <TaskRow task={task} key={task.taskId} doneIds = {doneIds} onToggleDone={onToggleDone} onDeleteTask={onDeleteTask} onUpdateRhythm={onUpdateRhythm}/>
            ))}
        </ul>
    )
}

export default TodayList
