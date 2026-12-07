import { shuffle } from '../utils/shuffle.js'

export function makeIdea(data){
    return {
        ideaId : crypto.randomUUID(),
        name : data.name,
        description : data.description ?? "",
        label : data.label,
        place : data.place ?? "any",
        minutes : 30,
        defaultRhythm : data.rhythm,
        pinDay : null,
        userId : "me"
    }
}

export function pickSlices(state){
    const ideas = state.ideas.filter((idea) => !(state.tasks.find((task) => task.ideaId === idea.ideaId)))
    const shuffled = shuffle(ideas)
    if (shuffled.length <= 12) return shuffled
    return shuffled.slice(0, 12)
}