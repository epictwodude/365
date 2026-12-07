function TaskRow({task, doneIds, onToggleDone}){

    const done = doneIds.find((doneId) => doneId === task.taskId)
    const inputId = `task-${task.taskId}`

    return (
        <li className="list-group-item d-flex align-items-center gap-2">
            <input
                className="form-check-input mt-0"
                type="checkbox"
                id={inputId}
                checked = {done ? true : false}
                onChange={()=>onToggleDone(task.taskId)}
            />
            <label className={`form-check-label flex-grow-1 ${done ? "text-decoration-line-through text-muted" : ""}`} htmlFor={inputId}>
                {task.name}
            </label>
            <span className="badge rounded-pill text-bg-light border text-capitalize">{task.label}</span>
        </li>
    )
}

export default TaskRow
