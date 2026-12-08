import './App.css'

function App() {
  
  function handleClick(){
    alert('Clicked')
  }

  return (
    <>
      
        <div>
          <h1>Module 32 Start</h1>
          <button onClick={handleClick}>Click</button>
        </div>
        
    </>
  )
}

export default App
