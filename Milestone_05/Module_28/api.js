// Api google default

const loadData = () => {
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => response.json())
    .then((data) => console.log(data));
};

const postData = () => {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((data) => displayPost(data));
};

const displayPost = (posts) => {
  // 1st Get the Container where i apply design..
  const postContainer = document.getElementById("post-container");
  postContainer.innerHTML = "";

  // Display api data post ..
  posts.forEach((post) => {
    //2nd  create Html element
    const li = document.createElement("li");
    li.innerText = post.title;

    // 3rd add li into container...
    postContainer.appendChild(li);
  });
};
