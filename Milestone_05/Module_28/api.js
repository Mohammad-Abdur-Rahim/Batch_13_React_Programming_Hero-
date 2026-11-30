// Api google default

const loadData =()=>{
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then((response) => response.json())
  .then((data) => console.log(data));
};

  const postData=()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res)=> res.json())
    .then((data)=> displayPost(data));
  };

  // Display api data post ..

  const displayPost = (posts)=>{
    // posts.forEach(post=>{
    //     console.log(post);
    // })
    // for(let post of posts){
    //     console.log(post);
    // }
    for(let i=0;i<posts.length;i++){
        console.log(posts[i]);
    }
   
  }
