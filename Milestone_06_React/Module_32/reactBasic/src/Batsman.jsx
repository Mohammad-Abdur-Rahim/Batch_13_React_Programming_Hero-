
import { useState } from "react";
import "./App.css";
export default function Batsman (){

const [runs,setRuns]=useState(0);

const handleAddedSingles =()=>{
    const singles = runs + 1 ;
    setRuns(singles);
}
const handleAddedFour =()=>{
    const singles = runs + 4 ;
    setRuns(singles);
}
const handleAddedSix =()=>{
    const singles = runs + 6 ;
    setRuns(singles);
}

return (

<div className="count-section">
<h3>Player : Bangladesh Batsman</h3>
<h1>Score : {runs} </h1>
<button className="btn-count " onClick={handleAddedSingles}>Singles</button>
<button className="btn-count btn-four" onClick={handleAddedFour}>Four</button>
<button className="btn-count" onClick={handleAddedSix}>Six</button>

</div>





)
};