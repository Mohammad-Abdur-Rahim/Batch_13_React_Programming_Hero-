import './App.css'

function App() {
  
  function handleClick(){
    alert('Normal Fn Call')
  }
  const handleClick2 = () =>{
    alert("Arrow FN Call");
  }

  return (
    <>
      
        <div>
          <h1>Module 32 Start</h1>
          <button className='btn' onClick={handleClick}>Normal FN</button> 
          <button className='btn' onClick={handleClick2}>Arrow FN</button>
        </div>
        
    </>
  )
}

export default App
