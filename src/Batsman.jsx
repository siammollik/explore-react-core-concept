import { useState } from "react"

export default function Batsman(){

    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    const handleSingle = () => {
        const updateRuns = runs + 1 ;
        setRuns(updateRuns);
    }

    const handleFour = () => {
        const updateRuns = runs + 4;
        setRuns(updateRuns);
    }

    const handleSix = () => {
        const updateRuns = runs + 6;
        const updateSixes = sixes + 1;
        setSixes(updateSixes);
        setRuns(updateRuns);
    }

     
    return(
        <div>
            <h1>Player: Tamim Iqbal</h1>
            <h3>Score:{runs}</h3>
            {
                runs > 50 && <p>Congratulations Your Score:50</p>
            }
            <p><small>Six:{sixes}</small></p>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>Six</button>
        </div>
        
    )
}