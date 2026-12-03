

// 01 Fetch Data ...
const loadLessons = () =>{
fetch('https://openapi.programming-hero.com/api/levels/all')
.then(res=> res.json())
.then(data => display(data.data )) //actual data 
};



// 02 Display Data ...
const display = (item) =>{
// one get container & empty
// two every item ..
// three create element ..
// four append ..
}

loadLessons();