import { use } from "react"

export default function Friends({friendsPromise}){
    const friends = use(friendsPromise)
    return (

        <div className="card">
            <h1>Friends List :{friends.length}</h1>
        </div>

    )
};