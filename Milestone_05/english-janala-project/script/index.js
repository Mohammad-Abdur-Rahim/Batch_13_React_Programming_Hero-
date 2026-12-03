

// 01 Fetch Data ...
const loadLessons = () =>{
fetch('https://openapi.programming-hero.com/api/levels/all')
.then(res=> res.json())
.then(data => display(data.data )) //actual data 
};



// 02 Display Data ...
const display = (item) =>{

}

loadLessons();