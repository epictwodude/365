import bank from "./bank.json";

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
        screen : "today",
        ideas : [...bank],
        tasks : [{ taskId: "t1", ideaId: "ff6d1c1c-8df3-416c-8a16-9ef6847bfeb3", rhythm: "locked", added: todayStr(), lastSeen: null, source: "me" }],
        days : [{"dayId" : "d1", "dayNumber" : 1, "date" : todayStr(), "taskIds" : ["t1"], "doneIds" : [], "spunTaskId" : null}]
    }
}

export function loadState() {
    const text = localStorage.getItem(KEY)
    if (text === null) return freshState()
    try {
        return JSON.parse(text);                
    } 
    catch (err) {
        console.warn("Saved Data Broken, using fresh state", err)
        return freshState()
    }
}

export function saveState(state){
    localStorage.setItem(KEY, JSON.stringify(state))
}
