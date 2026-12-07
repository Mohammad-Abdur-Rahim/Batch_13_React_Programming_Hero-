
export default function Todo({task,isDone}){

    if(isDone === true){
return(

        <ol>
            <li>1. {task}</li>
        
        </ol>
    )


    }
    else{
        return(

            <li>{task}</li>

        )
    }
    
}