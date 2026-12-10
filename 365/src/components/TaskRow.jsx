import { RHYTHMS } from "../model/constants.js"

function TaskRow({task, doneIds, onToggleDone, onDeleteTask, onUpdateRhythm}){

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
            <select
                className="form-select form-select-sm text-capitalize"
                style={{ width: "auto" }}
                aria-label={`Rhythm for ${task.name}`}
                value={task.rhythm}
                onChange={(e)=>onUpdateRhythm(task.taskId, e.target.value)}
            >
                {RHYTHMS.map((rhythm) => (
                    <option value={rhythm} key={rhythm}>{rhythm}</option>
                ))}
            </select>
            <span className="badge rounded-pill text-bg-light border text-capitalize">{task.label}</span>
            <button
                type="button"
                className="btn btn-sm btn-outline-danger py-0 px-2"
                aria-label={`Delete ${task.name}`}
                title="Delete task"
                onClick={()=>onDeleteTask(task.taskId)}
            >
                ×
            </button>
        </li>
    )
}

export default TaskRow
