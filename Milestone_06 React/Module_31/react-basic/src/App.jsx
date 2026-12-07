import "./App.css";
// import Todo from "./Todo";
import Player from "./Player";  

function App() {

const players = ['Tamim','Shakib','Musfiq','Riad','Masrafe'];

  return (
    <>

    {
      players.map(player => <Player player={player} ></Player>)
    }


      {/* <h2>This is the App Component</h2>
    <Todo task='React Full Stack' task2='Mern_Stack' task3='Web Engineer' isdone={true}></Todo>
    <Todo task='Conditional Rendaring' isdone={false}></Todo> */}

    </>
  );
}

export default App;
