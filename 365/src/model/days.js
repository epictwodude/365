import { todayStr } from './state.js'

export function toggleDone(state, id){
    const day = state.days.at(-1)
    if (day.doneIds.includes(id)){
        var newDoneIds = day.doneIds.filter((doneId) => doneId !== id)   
    }
    else{
        var newDoneIds = [...day.doneIds, id]
    }
    const newDay = {...day, doneIds : newDoneIds}
    const newDays = [...state.days.slice(0, -1), newDay]
    return {...state, days : newDays}  
}

export function nextDay(state){
    const yest = state.days.at(-1)
    const newDay = {
        dayId : crypto.randomUUID(), 
        dayNumber : yest.dayNumber + 1, 
        date : todayStr(),
        taskIds : state.tasks.filter((task) => !task.archived).map((task) => task.taskId), 
        doneIds : [], 
        spunTaskId : null,
        sliceIds: null
    }


    return {...state, days : [...state.days, newDay]}
}
