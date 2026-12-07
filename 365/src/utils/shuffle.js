export function shuffle(array){
    const shuffled = [...array]
    const n = shuffled.length-1
    for(let i = n; i > 0; i--){
        let tempIdx = Math.floor(Math.random()*(i + 1))
        let temp = shuffled[i]
        shuffled[i] = shuffled[tempIdx]
        shuffled[tempIdx] = temp
    }
    return shuffled
}