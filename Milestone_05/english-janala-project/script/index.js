// 01 Fetch Data ...
const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => display(data.data)); //actual data
};

// 02 Display Data ...
const display = (items) => {
  // one get container & empty
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  // two every item ..
  for (let item of items) {
    console.log(item);
    // three create element ..
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
                    <button class="btn btn-outline btn-primary">
                    <i class="fa-solid fa-right-from-bracket"></i> ${item.level_no} Lesson
                    </button>
              </li>
    `;
    // four append ..
    levelContainer.append(btnDiv);
  }
};

loadLessons();
