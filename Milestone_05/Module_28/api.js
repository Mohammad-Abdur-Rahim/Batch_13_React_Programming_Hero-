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
  const postContainer = document.getElementById('post-container');
  console.log(postContainer);
  const displayPost = (posts)=>{
    // Get the Container where i apply design..
    posts.forEach(post=>{
        console.log(post);
    })
   
  }
