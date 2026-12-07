import "./App.css";

function App() {
  return (
    <>
      <h2>This is the App Component</h2>

      <Test />
      <Player name='Shakib' runs='100'></Player>
    </>
  );
}

function Player ({name, runs}) {
  return (

<div className="player-info">
  <h3>Name : {name}</h3>
  <p>Runs : {runs}</p>
</div>


  )
};



function Test() {
  return (
    <>
      <p>Hello World</p>
      <Students />
    </>
  );
}
function Students() {
  const fName = "John";
  const lName = "Doe";
  const age = 25;
  const isStudent = true;

return <>


<div className="student-info">
<h2>Student Info</h2>  
<p>First Name: {fName}</p>
<p>Last Name: {lName}</p>
<p>Age: {age}</p>
<p>Is Student: {isStudent ? "Yes" : "No"}</p>
</div>




</>

};
export default App;
