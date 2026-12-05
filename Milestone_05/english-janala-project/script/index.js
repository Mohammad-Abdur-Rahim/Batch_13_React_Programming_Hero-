// 01 Fetch Data ...
const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => display(data.data)); //actual data
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  // console.log(lessonButtons);
  lessonButtons.forEach((btn) => {
    btn.classList.remove("active");
  });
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
                    <button id='lesson-btn-${item.level_no}' onclick="loadWord(${item.level_no})" class="btn btn-outline btn-primary lesson-btn ">
                    <i class="fa-solid fa-right-from-bracket"></i> ${item.level_no} Lesson
                    </button>
              </li>
    `;
    // four append ..
    levelContainer.append(btnDiv);
  }
};

const wordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const data = await res.json();
  displayDetails(data.data);
};
const displayDetails = (details) => {
  console.log(details);

  const modalDetails = document.getElementById("details-container");
  modalDetails.innerHTML = `


 <div>
            <h2 class="text-2xl font-bold">${details.word}<i class="fa-solid fa-microphone-lines"></i>${details.pronunciation}</h2>
          </div>
           <div>
            <h2 class=" font-bold">Meaning <i class="fa-solid fa-microphone-lines"></i></h2>
            <p> ${details.meaning}</p>
          </div>
          <div>
            <h2 class=" font-bold">Example <i class="fa-solid fa-microphone-lines"></i></h2>
            <p> ${details.sentence} </p>
          </div>
          <div class="mt-5">
            <h2 class=" font-bold">Synonym <i class="fa-solid fa-microphone-lines"></i></h2>
           <span class="btn btn-primary gap-5 space-text-2">${details.synonyms}</span>
          </div>
`;
  document.getElementById("my_modal_5").showModal();
};

//Displat the load Lesson Word
const loadWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  // console.log(url);
  fetch(url)
    .then((res) => res.json())
    .then((data1) => {
      // 1st remove all active class
      removeActive();
      displayWord(data1.data);
      const clickBtn = document.getElementById(`lesson-btn-${id}`); // 2nd add korbe active class
      // console.log(clickBtn);
      clickBtn.classList.add("active");
    });
};

const displayWord = (words) => {
  // console.log(words);

  const loadContainer = document.getElementById("load-container");
  loadContainer.innerHTML = "";

  if (words.length == 0) {
    loadContainer.innerHTML = `
    <div class="text-center bg-sky-200 col-span-full px-5 py-10 rounded-xl space-y-5">
            <p class="font-bangla text-2xl"> এখনো কোন <span>Lesson Update</span> করে নি</p>
            <h2 class="text-red-400 font-bold">Select next Lesson</h2>
          </div>
    `;

    return;
  }

  //loop 2nd

  // "id": 61,
  // "level": 5,
  // "word": "Ancient",
  // "meaning": "প্রাচীন",
  // "pronunciation": "এনশিয়েন্ট"

  words.forEach((word) => {
    console.log(word);
    const wordDiv = document.createElement("div");
    wordDiv.innerHTML = `
       <div class="bg-white rounded-xl shadow-lg text-center p-10 space-y-2">
            <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
            <p class="font-semibold">Meaning/pronunciation</p>
            <p class="text-2xl font-bangla">${word.meaning ? word.meaning : "অর্থ যায়নি"}/${word.pronunciation ? word.pronunciation : "উচ্চারণ পাওয়া যায়নি"}</p>
          
            <div class="flex justify-between items-center">
              <button onclick="wordDetails('${word.id}')" class="btn btn-info hover:bg-blue-600 hover:text-white">
                <i class="fa-solid fa-circle-info"></i>
              </button>
              <button  class="btn btn-info hover:bg-blue-600 hover:text-white">
                <i class="fa-solid fa-volume"></i>
              </button>
            </div>

          </div>
      
      `;
    loadContainer.append(wordDiv);
  });
};

loadLessons();
