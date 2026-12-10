import {makeIdea} from './ideas.js'
import { todayStr } from './state.js'
import { RHYTHMS } from './constants.js'

export function taskRows(state, day){
    const todayTasks = day.taskIds
    const tasks = new Map(state.tasks.map((task) => [task.taskId, task]))
    const ideas = new Map(state.ideas.map((idea) => [idea.ideaId, idea]))

    const taskRows = todayTasks.map((taskId) => {
        const task = tasks.get(taskId)
        if (!task) return null
        const idea = ideas.get(task.ideaId)
        return idea ? {...idea, ...task} : null
    }).filter((item) => item !== null)

    return taskRows
}

export function taskIdea(state, taskId){
    const task = state.tasks.find((task) => task.taskId === taskId)
    if (!task) return null
    const idea = state.ideas.find((idea) => idea.ideaId === task.ideaId)
    if (!idea) return null
    return {...idea, ...task}
}

export function addTask(state, data){
    const idea = makeIdea(data)
    
    const newTask = {
        taskId : crypto.randomUUID(),
        ideaId : idea.ideaId,
        rhythm : data.rhythm,
        added : todayStr(),
        source : "me",
        userId : "me",
        pinDay: null, 
        onDate: null, 
        lastSeen: null, 
        archived: false
    }

    const newIdeas = [...state.ideas, idea]
    const newTasks = [...state.tasks, newTask]
    const todayTasks = [...state.days.at(-1).taskIds, newTask.taskId]
    const newDay = {...state.days.at(-1), taskIds : todayTasks}
    const newDays = [...state.days.slice(0, -1),  newDay]

    return {...state, ideas : newIdeas, tasks : newTasks, days : newDays}
}

export function spinTask(state, winnerId){
    const today = state.days.at(-1)
    if (today.spunTaskId) return state
    const idea = state.ideas.find((idea) => idea.ideaId === winnerId) 
    if (!idea) return state

    const newTask = {
        taskId : crypto.randomUUID(),
        ideaId : idea.ideaId,
        rhythm : idea.defaultRhythm,
        added : todayStr(),
        source : "spin",
        userId : "me",
        pinDay: null, 
        onDate: null, 
        lastSeen: null, 
        archived: false
    }

    const newTasks = [...state.tasks, newTask]
    const todayTasks = [...today.taskIds, newTask.taskId]
    const newDay = {...today, taskIds : todayTasks, spunTaskId : newTask.taskId}
    const newDays = [...state.days.slice(0, -1), newDay]
    return {...state, tasks : newTasks, days : newDays}
}

export function deleteTask(state, taskId){
    const task = state.tasks.find((task) => task.taskId === taskId)
    if (!task) return state
    const updatedTask = {...task, archived : true}
    const newTasks = [...state.tasks.filter((task) => task.taskId !== taskId), updatedTask]
    const newDay = {...state.days.at(-1), taskIds : state.days.at(-1).taskIds.filter((task) => task !== taskId), doneIds : state.days.at(-1).doneIds.filter((task) => task !== taskId)}
    const newDays = [...state.days.slice(0, -1), newDay]
    return {...state, tasks: newTasks, days : newDays}
}

export function updateRhythm(state, taskId, rhythm){
    if (!RHYTHMS.includes(rhythm)){
        console.warn("Unknown Rhythm")
        return state
    }
    const tasks = state.tasks.map((task) => {
        return (task.taskId === taskId) ?  {...task, rhythm : rhythm} :  task
    })
    return {...state, tasks : tasks}
}