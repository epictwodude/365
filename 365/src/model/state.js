import bank from "./bank.json";
import { VERSION } from "./constants.js"

const KEY = "365-wheel-v1";

export function todayStr(){ 
    const today = new Date();
    const date = String(today.getDate()).padStart(2, "0") 
    const month = String(today.getMonth() + 1).padStart(2, "0")
    const year = String(today.getFullYear())
    return `${year}-${month}-${date}`
 }

export function freshState(){
    return {
        version: VERSION,
        screen : "today",
        ideas : [...bank],
        tasks : [{ taskId: "t1", ideaId: "ff6d1c1c-8df3-416c-8a16-9ef6847bfeb3", rhythm: "locked", added: todayStr(), lastSeen: null, source: "me", pinDay: null, onDate: null, archived: false }],
        days : [{"dayId" : "d1", "dayNumber" : 1, "date" : todayStr(), "taskIds" : ["t1"], "doneIds" : [], "spunTaskId" : null, sliceIds: null}]
    }
}

export function loadState() {
    const text = localStorage.getItem(KEY)
    if (text === null) return freshState()
    let parsed
    try {
        parsed = JSON.parse(text);            
    } 
    catch (err) {
        console.warn("Saved Data Broken, using fresh state", err)
        return freshState()
    }
    return migrate(parsed)
}

export function saveState(state){
    localStorage.setItem(KEY, JSON.stringify(state))
}

export function migratev2(state){
    const oldTasks = state.tasks
    const newTasks = oldTasks.map((task) => {return {pinDay : null, onDate : null, lastSeen : null, archived : false, ...task}})
    const oldDays = state.days
    const newDays = oldDays.map((day)=>{return {sliceIds : null, ...day}})
    
    return {
        version : 2,
        screen : state.screen,
        ideas : [...state.ideas],
        tasks : newTasks,
        days : newDays
    }   
}

export function migrate(parsed){
    let fs = parsed
    if ((fs.version ?? 1) < 2) fs = migratev2(fs)
    return fs
}