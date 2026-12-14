export default function Friend({friend}){
    const {name,email,phone}=friend;
    return(

        <div className="card">
            <h1>Name : {name}</h1>
            <p>Email : {email}</p>
            <p>Phone : {phone}</p>
        </div>
    )
}