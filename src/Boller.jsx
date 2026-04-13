import { useState } from "react"

export default function Boller(){
    const [runs, setRuns] = useState(0)

    const handleSingle = () => {
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }
    const handleSix = () => {
        const updateRuns = runs + 6;
        setRuns(updateRuns);
    }
    const handleFour = () => {
        const updateRuns = runs + 4;
        setRuns(updateRuns);
    }
    const handleWide = () => {
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }
    const handleno = () => {
        alert('No ball + 1 Run')
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }
    const handleDot = () => {
        alert('Dot ball')
    }
    return(
        <div>
            <h1>Boller Name: Nahid Rana</h1>
            <h3>TotalRuns:{runs}</h3>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleDot}>Dot</button>
            <button onClick={handleno}>No</button>
            <button onClick={handleSix}>Six</button>
            <button onClick={handleWide}>Wide</button>
            <button onClick={handleFour}>Four</button>
        </div>
    )
}