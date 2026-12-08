import './App.css'
import Counter from './Counter';
import Batsman from './Batsman';

function App() {
  
  function handleClick(){
    alert('Normal Fn Call')
  };
  const handleClick2 = () =>{
    alert("Arrow FN Call");
  };


  const handleAdd5 =(num)=>{
    const newNum = num + 5 ;
    alert("Total Number : "+ newNum);
  };

  return (
    <>
      
        <div>
          <h1>Module 32 Start</h1>
          <button className='btn' onClick={handleClick}>Normal FN</button> 
          <button className='btn' onClick={handleClick2}>Arrow FN</button>

          <button className='btn' onClick={()=>handleAdd5(13)}>Added 5</button>

        </div><br></br>

        <Counter></Counter>

        <br />
        <Batsman></Batsman>
        
    </>
  )
}

export default App
