import { useState } from 'react'

function NextDay({dayNumber, onNextDay}){
    const [confirm, setConfirm] = useState(false)

    if (!confirm) {
        return (
            <button className="btn btn-outline-secondary w-100" onClick={()=>setConfirm(true)}>
                Start Day {dayNumber + 1}
            </button>
        )
    }

    return (
        <div className="card border-primary">
            <div className="card-body">
                <p className="mb-2">Start Day {dayNumber + 1}? Today's ticks and spin reset.</p>
                <div className="d-flex gap-2">
                    <button className="btn btn-primary" onClick={()=>{
                        setConfirm(false)
                        onNextDay()
                    }}>Yes, start Day {dayNumber + 1}</button>
                    <button className="btn btn-outline-secondary" onClick={()=>setConfirm(false)}>Not yet</button>
                </div>
            </div>
        </div>
    )
}

export default NextDay
