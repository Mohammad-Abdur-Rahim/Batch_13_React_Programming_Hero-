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
  // 1. get the container and empty the value
  const postContainer = document.getElementById("post-container");
  postContainer.innerHTML = "";

  posts.forEach((post) => {
    // 2 create element
    const postCard = document.createElement("div");
    postCard.innerHTML = `
 <div class="post-card">
            <h4>${post.id}</h4>
            <h2>${post.title}</h2>
            <p>${post.body}</p>
        </div>
`;

    // appand div
    postContainer.appendChild(postCard);
  });
};
