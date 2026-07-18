const body = document.body;

let updateTheme = () => {

    const hour = new Date().getHours();
    body.classList.remove(
      "morning",
      "afternoon",
      "evening",
      "night"
    );

    if(hour >= 5 && hour < 11){
      body.classList.add("morning");
    }
    else if(hour >= 11 && hour < 17){
      body.classList.add("afternoon");
    }
    else if(hour >= 17 && hour < 20){
      body.classList.add("evening");
    }
    else{
      body.classList.add("night");
    };
};

updateTheme();

setInterval(updateTheme,60000);

// <-----------------------------Theme------------------------------------->
const themeBtn = document.querySelector(".theme-btn");
const icon = document.querySelector("i");
const text = document.querySelector(".theme-btn span");

const updateThemeIcon = () => {

  if (body.classList.contains("dark-theme")) {
    icon.classList.replace("ri-moon-line", "ri-sun-line");
    text.textContent = "Light";
  } else {
    icon.classList.replace("ri-sun-line", "ri-moon-line");
    text.textContent = "Dark";
  }

};

const savedTheme = localStorage.getItem("theme");

// If user has already selected a theme
if (savedTheme) {
    body.classList.add(savedTheme);
} else {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        body.classList.add("dark-theme");
    } else {
        body.classList.add("light-theme");
    }
}

// Change icon
updateThemeIcon();

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
  body.classList.toggle("light-theme");

  localStorage.setItem("theme",body.classList.contains("dark-theme")  ? "dark-theme"  : "light-theme");

  updateThemeIcon();
});

console.log(body.className);



{/* <--------------------------Widget-------------------------------------> */}
const day = document.querySelector("#day");
const date = document.querySelector("#date");
const time = document.querySelector("#time");

function updateDateTime() {
    const now = new Date();

    // Get day name
    const dayName = now.toLocaleDateString("en-US", {
        weekday: "long"
    });

    // Get date
    const dateValue = now.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    // Get time
    const timeValue = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    day.textContent = dayName;
    date.textContent = dateValue;
    time.textContent = timeValue;
}

// Update every second
setInterval(updateDateTime, 1000);

updateDateTime();

{/* <--------------------------Weather-------------------------------------> */}
// const API_KEY = "YOUR_API_KEY";

const locationName = document.querySelector("#location");
const temperature = document.querySelector("#temperature");
const condition = document.querySelector("#condition");
const humidity = document.querySelector("#humidity");
const precipitation = document.querySelector("#precipitation");
const wind = document.querySelector("#wind");


// let getWeather = async (lat, lon) => {
//   locationName.textContent = "Loading...";
//   temperature.textContent = "--°C";
//   condition.textContent = "Fetching weather...";
    
//   try {
//     const response = await fetch(
//       `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
//     );

//     if (!response.ok) {
//       throw new Error("Weather API failed");
//     };

//     const data = await response.json();
//     locationName.textContent = data.name;
//     temperature.textContent = `${Math.round(data.main.temp)}°C`;
//     condition.textContent = data.weather[0].description;
//     humidity.textContent =`${data.main.humidity}%`;
//     wind.textContent = `${data.wind.speed} km/h`;

//     if (data.rain) {
//       precipitation.textContent = `${data.rain["1h"]} mm`;
//     } else {
//       precipitation.textContent = "0 mm";
//     };
//   } catch(error) {
//     locationName.textContent = "Unable to load weather";
//     condition.textContent = "Please try again later";
//     console.log(error);
//   };

// };

// navigator.geolocation.getCurrentPosition((position)=>{
//       const latitude = position.coords.latitude;
//       const longitude = position.coords.longitude;
      
//       getWeather(latitude, longitude);
//     },

//     ()=>{
//       getWeather(28.9845, 77.7064); // Meerut
//     }
// );

{/* <--------------------------Todo-Card----------------------------------> */}
const main = document.querySelector("main");
const todoCard = document.querySelector(".todo-card");
const todo = document.querySelector(".todo");
const todoCrossBtn = document.querySelector("#todo-cross");

const taskInp = document.querySelector("#task-input");
const descInp = document.querySelector("#desc-input");
const addBtn = document.querySelector("#add-task");
const todoBottom = document.querySelector(".bottom");

const todoList = document.createElement("div");
todoList.classList.add("todo-list");
todoBottom.appendChild(todoList);

todoCard.addEventListener("click", () => {
  todo.style.display = "flex";
});
todoCrossBtn.addEventListener("click", () => {
  todo.style.display = "none";
});

const todoArray = JSON.parse(localStorage.getItem("todolist")) || [];
let updateIndex = null;

const todoUI = () => {
  todoList.innerHTML = "";
  todoArray.forEach((elem, index) => {
    todoList.innerHTML += `
    <div class="li ${elem.important ? "important-task" : ""}">
      <h3 class="text">${elem.task}</h3>
      <div class="todo-css">
        <label id="important">
          <input onclick="importantTodo(${index})" type="checkbox" class="checkbox" ${elem.important ? "checked" : ""} />
          <span>Mark as important</span>
        </label>
        <div class="buttons">
          <button onclick="updateProduct(${elem.id})" id="edit">Edit</button>
          <button onclick="deleteProduct(${index})" id="delete">Delete</button>
        </div>
      </div>
    </div>
  `;
  });
};

todoUI();

addBtn.addEventListener("click", () => {
  let inp1 = taskInp.value;

  if (inp1.trim() === "") {
    alert("Please enter a task");
    return;
  }
  let todoObj = {
    id: Date.now(),
    task: inp1,
    important: false,
  };
  if (updateIndex !== null) {
    todoArray[updateIndex] = todoObj;
    updateIndex = null;
    localStorage.setItem("todolist", JSON.stringify(todoArray));
  } else {
    todoArray.push(todoObj);
    localStorage.setItem("todolist", JSON.stringify(todoArray));
  }

  todoUI();

  console.log(todoList);
  taskInp.value = "";
});

const updateProduct = (id) => {
  let todoEl = todoArray.find((elem) => elem.id === id);
  taskInp.value = todoEl.task;
  updateIndex = todoArray.indexOf(todoEl);
};

const deleteProduct = (index) => {
  todoArray.splice(index, 1);
  todoUI();
};
const importantTodo = (index) => {
  todoArray[index].important = !todoArray[index].important;
  localStorage.setItem("todolist", JSON.stringify(todoArray));
  todoUI();
};


/* <----------------------Planner-Card----------------------------------> */


const plannerCard = document.querySelector(".planner-card");
const planner = document.querySelector(".planner");
const addPanBtn = document.querySelector("#add-plan");
const startInput = document.querySelector("#start-time");
const endInput = document.querySelector("#end-time");
const planInput = document.querySelector("#plan-inp");
const plannerBottom = document.querySelector(".planner-bottom");

const outerList = document.createElement("div");
outerList.classList.add("outer-plan-list");
plannerBottom.appendChild(outerList);

plannerCard.addEventListener("click", () => {
  planner.style.display = "flex";
});
const plannerCrossBtn = document.querySelector("#planner-cross");
plannerCrossBtn.addEventListener("click", () => {
  planner.style.display = "none";
});

let planArray = JSON.parse(localStorage.getItem("planlist")) || [];
let planIndex = null;
let complIndex = null;
let planCurrentColor = null;

const plannerUI = () => {
  outerList.innerHTML = "";
  planArray.forEach((elem, index) => {
    outerList.innerHTML += `
     <div class = "outer-plan-list">
       <div class="plan-list"style="background-color: ${elem.completed ? "#869779" : "#92a46f"}">
         <div class="plan-details">
           <div class="plan-time">
             <h3>${elem.start}-</h3>
             <h3>${elem.end}</h3>
           </div>
           <h3>${elem.plan}</h3>
         </div>
         <div class="plan-buttons">
           ${
             !elem.completed
               ? `<button onclick="updatePlan(${index})" class="edit">Edit</button>`
               : ""
           }${
             !elem.completed
               ? `<button onclick="completePlan(${index})" class="complete">Complete</button>`
               : `<button class="complete" disabled>Completed</button>`
           }
           <button onclick="deletePlan(${index})" class="del">Delete</button>
          </div>
        </div>
     </div>
  `;
  });
};

plannerUI();

addPanBtn.addEventListener("click", () => {
  let val1 = startInput.value;
  let val2 = endInput.value;
  let val3 = planInput.value;
  console.log(val1);
  console.log(val2);
  console.log(val3);

  if (val1.trim() === "" || val2.trim() === "" || val3.trim() === "") {
    alert("Please fill all the fields");
    return;
  }

  let planObj = {
    id: Date.now(),
    start: val1,
    end: val2,
    plan: val3,
    completed: false,
  };

  if (updateIndex !== null) {
    planArray[updateIndex] = planObj;
    updateIndex = null;
    localStorage.setItem("planlist", JSON.stringify(planArray));
  } else {
    planArray.push(planObj);
    localStorage.setItem("planlist", JSON.stringify(planArray));
  }
  if (planCurrentColor === "#869779") {
    planCurrentColor = "black";
    planCurrentColor = null;
    localStorage.setItem("planlist", JSON.stringify(planArray));
  }

  plannerUI();

  // console.log(planArray);
  startInput.value = "";
  endInput.value = "";
  planInput.value = "";
});

const updatePlan = (id) => {
  let planEl = planArray.find((elem) => elem.id === id);
  startInput.value = planEl.start;
  endInput.value = planEl.end;
  planInput.value = planEl.plan;
  updateIndex = planArray.indexOf(planEl);
};

const deletePlan = (index) => {
  planArray.splice(index, 1);
  plannerUI();
};

const planList = document.querySelectorAll(".plan-list");

const completePlan = (index) => {
  planArray[index].completed = !planArray[index].completed;
  localStorage.setItem("planlist", JSON.stringify(planArray));
  plannerUI();
};

/* <-------------------------Goal-Card-------------------------------------> */
const goalCard = document.querySelector(".goal-card");
const goal = document.querySelector(".goal");
const goalInput = document.querySelector("#goal-inp");
const addGoalBtn = document.querySelector("#add-goal");
const goalBottom = document.querySelector(".goal-bottom");
const tgCount = document.querySelector("#tg-count");
const completedCount = document.querySelector("#completed-count");
const progressCount = document.querySelector("#progress-count");

const outerGoalList = document.createElement("div");
outerGoalList.classList.add("outer-goal-list");
goalBottom.appendChild(outerGoalList);

goalCard.addEventListener("click", () => {
  goal.style.display = "flex";
});

const goalCrossBtn = document.querySelector("#goal-cross");
goalCrossBtn.addEventListener("click", () => {
  goal.style.display = "none";
});

let goalArray = JSON.parse(localStorage.getItem("goallist")) || [];
let goalIndex = null;
let complGoalIndex = null;

const updateProgress = () => {
  const total = goalArray.length;
  const completed = goalArray.filter(goal => goal.completed).length;

  tgCount.textContent = total;
  completedCount.textContent = completed;

  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  progressCount.textContent = `${percentage}%`;
};

const goalUI = () => {
  outerGoalList.innerHTML = "";
  goalArray.forEach((elem, index) => {
    outerGoalList.innerHTML += `
     <div class = "outer-goal-list">
       <div class="goal-list">
         <div class="goal-details">
           <h3>${elem.goal}</h3>
         </div>
         <div class="goal-buttons">
           <button onclick="completeGoal(${index})" class="complete">${elem.completed ? "Completed" : "Uncompleted"}</button>
           <button onclick="deleteGoal(${index})" class="del">Delete</button>
          </div>
        </div>
     </div>
  `;

  });
  updateProgress();
};

goalUI();

addGoalBtn.addEventListener("click", () => {
  let goalVal = goalInput.value;

  if (goalVal.trim() === "") {
    alert("Please fill all the fields");
    return;
  }

  let goalObj = {
    id: Date.now(),
    goal: goalVal,
    completed: false,
  };

  if (updateIndex !== null) {
    goalArray[updateIndex] = goalObj;
    updateIndex = null;
    localStorage.setItem("goallist", JSON.stringify(goalArray));
  } else {
    goalArray.push(goalObj);
    localStorage.setItem("goallist", JSON.stringify(goalArray));
  }
  if (complIndex !== null) {
    complIndex = null;
  }

  goalUI();

  // console.log(goalArray);
  goalInput.value = "";
});



const completeGoal = (index) => {
  if (!goalArray[index].completed) {
    goalArray[index].completed = true;
    localStorage.setItem("goallist", JSON.stringify(goalArray));
    goalUI();
  }
};

const deleteGoal = (index) => {
  goalArray.splice(index, 1);
  goalUI();
};


/* <-------------------------Motivation-Card-------------------------------------> */


const motivationCard = document.querySelector(".motivation-card");
const motivation = document.querySelector(".motivation");

const quoteText = document.querySelector("#quote");
const authorText = document.querySelector("#author");
const newQuoteBtn = document.querySelector("#new-quote");

const API_KEY = "4ZkOKbM16AwBg2eD8Tm5ZaoyG5m90NHIboUnk4jb"; // Replace with your API Ninjas API key

// Open motivation popup
motivationCard.addEventListener("click", () => {
  motivation.style.display = "flex";
});

// Close motivation popup
const motivationCrossBtn = document.querySelector("#motivation-cross");
motivationCrossBtn.addEventListener("click", () => {
  motivation.style.display = "none";
});

// Fetch a quote
async function getQuote() {
  quoteText.textContent = "Loading...";
  authorText.textContent = "";
  newQuoteBtn.disabled = true;

  try {
    const response = await fetch("https://api.api-ninjas.com/v1/quotes", {
      headers: {
        "X-Api-Key": API_KEY
      }
    });

    if (!response.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await response.json();

    quoteText.textContent = `"${data[0].quote}"`;
    authorText.textContent = `— ${data[0].author}`;
  } catch (error) {
    quoteText.textContent = "Unable to load a quote. Please try again.";
    authorText.textContent = "";
    console.error(error);
  } finally {
    newQuoteBtn.disabled = false;
  }
}

// Get a new quote when the button is clicked
newQuoteBtn.addEventListener("click", getQuote);

// Optional: Load a quote when the page opens
getQuote();

/* <---------------------------Pomodoro-Card-------------------------------------> */
const pomodoroCard = document.querySelector(".pomodoro-card");
const pomodoro = document.querySelector(".pomodoro");

pomodoroCard.addEventListener("click", () => {
  pomodoro.style.display = "flex";
});
const pomodoroCrossBtn = document.querySelector("#pomodoro-cross");
pomodoroCrossBtn.addEventListener("click", () => {
  pomodoro.style.display = "none";
});


const startBtn = document.querySelector("#start-btn");
const pauseBtn = document.querySelector("#pause-btn");
const resetBtn = document.querySelector("#reset-btn");
const timerDiv = document.querySelector("#timer");

let timer;
let isRunning = false;
let timeLeft = 25 * 60; // 25 minutes in seconds

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  timerDiv.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

    localStorage.setItem("timeLeft", timeLeft);
}

// Start timer
startBtn.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;

    timer = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimer();
      } else {
        clearInterval(timer);
        isRunning = false;
        alert("Time's up!");
      }
    }, 1000);
  }
});

// Pause timer
pauseBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});

// Reset timer
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  timeLeft = 25 * 60;
  localStorage.removeItem("timeLeft");
  updateTimer();
});

// Show initial time
updateTimer();