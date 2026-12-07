import "./App.css";
import Todo from "./Todo";

function App() {
  return (
    <>
      <h2>This is the App Component</h2>
    <Todo task='React Full Stack' task2='Mern_Stack' task3='Web Engineer' isdone={true}></Todo>
    <Todo task='Conditional Rendaring' isdone={false}></Todo>
    </>
  );
}

export default App;
