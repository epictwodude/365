import { useState } from 'react'

// Alternating blue and light blue slices. A third shade avoids two equal colours touching when the count is odd.
const SLICE_STYLES = [
    { bg: "#0d6efd", text: "#ffffff" },
    { bg: "#cfe2ff", text: "#052c65" },
    { bg: "#9ec5fe", text: "#052c65" },
]

function sliceStyle(index, count){
    if (count % 2 === 1 && index === count - 1 && count > 1) return SLICE_STYLES[2]
    return SLICE_STYLES[index % 2]
}

function SpinCard({ slices, hasSpun, spunName, onSpin }){
    const [rotation, setRotation] = useState(0)
    const [spinning, setSpinning] = useState(false)
    const [winner, setWinner] = useState(null)

    if (hasSpun) {
        return (
            <section className="card shadow-sm mb-3">
                <div className="card-body text-center">
                    <div className="small text-muted">Today's spin</div>
                    <div className="fs-4 fw-semibold text-primary">{spunName}</div>
                    <div className="small text-muted">Added to today's list. Next spin tomorrow.</div>
                </div>
            </section>
        )
    }

    if (slices.length === 0) {
        return (
            <section className="card shadow-sm mb-3">
                <div className="card-body text-center text-muted">
                    No ideas left to spin. Add some new ideas first.
                </div>
            </section>
        )
    }

    const count = slices.length
    const sliceAngle = 360 / count

    // conic-gradient starts at the top and goes clockwise, one colour band per slice
    const gradient = slices
        .map((slice, i) => `${sliceStyle(i, count).bg} ${i * sliceAngle}deg ${(i + 1) * sliceAngle}deg`)
        .join(", ")

    function handleSpinClick(){
        if (spinning) return
        const index = Math.floor(Math.random() * count)
        const sliceCentre = (index + 0.5) * sliceAngle
        // Turn the wheel so that slice's centre ends up under the pointer at the top,
        // plus 5 full turns so it actually looks like a spin
        const fullTurnsSoFar = rotation - (rotation % 360)
        setRotation(fullTurnsSoFar + 360 * 5 + (360 - sliceCentre))
        setWinner(slices[index])
        setSpinning(true)
    }

    function handleSpinEnd(){
        if (!spinning || !winner) return
        setSpinning(false)
        onSpin(winner.ideaId)
    }

    return (
        <section className="card shadow-sm mb-3">
            <div className="card-body">
                <h2 className="h5 mb-3">Spin for today's new task</h2>

                <div className="wheel-wrap mb-3">
                    <div className="wheel-pointer" aria-hidden="true"></div>
                    <div
                        className="wheel"
                        style={{ background: `conic-gradient(${gradient})`, transform: `rotate(${rotation}deg)` }}
                        onTransitionEnd={handleSpinEnd}
                        aria-hidden="true"
                    >
                        {slices.map((slice, i) => (
                            <span
                                key={slice.ideaId}
                                className="wheel-label"
                                style={{ transform: `rotate(${(i + 0.5) * sliceAngle - 90}deg)`, color: sliceStyle(i, count).text }}
                            >
                                {slice.name}
                            </span>
                        ))}
                    </div>
                    <div className="wheel-hub" aria-hidden="true"></div>
                </div>

                <div className="text-center">
                    <button className="btn btn-primary px-5" onClick={handleSpinClick} disabled={spinning}>
                        {spinning ? "Spinning..." : "Spin"}
                    </button>
                </div>
            </div>
        </section>
    )
}

export default SpinCard
