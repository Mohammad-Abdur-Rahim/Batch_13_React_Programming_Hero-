export default function Todo({ task, isDone }) {
  if (isDone === true) {
    return (

        <li>1. {task}</li>

    );
  } else {
    return <li>{task}</li>;
  }
}
