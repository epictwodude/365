import {useState} from 'react'
import {LABELS, RHYTHMS} from '../model/constants.js'
import { toTitleCase } from '../utils/format.js'

function AddTaskForm({onAddTask}){

    const [open, setOpen] = useState(false)
    const [addedTask, setAddedTask] = useState("")
    const [taskLabel, setTaskLabel] = useState(LABELS[0])
    const [rhythmLabel, setRhythmLabel] = useState(RHYTHMS[0])
    

    function handleSubmit(e){
        e.preventDefault()
        const clean = addedTask.trim()
        if (!clean) return
        onAddTask({name : clean, label : taskLabel, rhythm : rhythmLabel})
        setAddedTask("")
        setOpen(false)
    }

    if (!open) {
        return <button className="btn btn-outline-primary btn-sm" onClick={()=>setOpen(true)}>+ Add task</button>
    }

    return(
        <form onSubmit={handleSubmit} className="vstack gap-2">
            <input
                type="text"
                className="form-control"
                placeholder='Enter new task name'
                value={addedTask}
                onChange={(e)=>setAddedTask(e.target.value)}
                autoFocus
            />

            <div className="d-flex gap-2">
                <select className="form-select" aria-label="Label" value={taskLabel} onChange={(e)=>setTaskLabel(e.target.value)}>
                    {[...LABELS].map((label) => (
                        <option value={label} key={label}>{toTitleCase(label)}</option>
                    ))}
                </select>

                <select className="form-select" aria-label="Rhythm" value={rhythmLabel} onChange={(e)=>setRhythmLabel(e.target.value)}>
                    {[...RHYTHMS].map((rhythm) => (
                        <option value={rhythm} key={rhythm}>{toTitleCase(rhythm)}</option>
                    ))}
                </select>
            </div>

            <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">Add</button>
                <button type="button" className="btn btn-link text-muted" onClick={()=>setOpen(false)}>Cancel</button>
            </div>
        </form>
    )
}

export default AddTaskForm
