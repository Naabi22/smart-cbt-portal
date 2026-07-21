// 1. SECURITY & ACCESS CREDENTIALS DATABASE
const ADMIN_PASSCODE = "ADMIN123"; // Change this to your preferred admin password!

const VALID_CANDIDATES = {
  "2024/001": "EXAM101",
  "2024/002": "EXAM202",
  "2024/003": "EXAM303",
};

// 2. MULTI-SUBJECT QUESTIONS DATABASE
const DEFAULT_QUESTIONS = [
  {
    id: 1,
    subject: "MTH",
    question: "If 3x + 7 = 22, calculate the value of x.",
    options: ["3", "5", "6", "4"],
    correct: 1,
    image: null,
  },
  {
    id: 2,
    subject: "ENG",
    question: "Choose the option opposite in meaning to: 'BENEVOLENT'.",
    options: ["Malevolent", "Generous", "Kind", "Selfless"],
    correct: 0,
    image: null,
  },
  {
    id: 3,
    subject: "PHY",
    question: "What is the S.I. unit of Electrical Resistance?",
    options: ["Ampere", "Volt", "Ohm", "Watt"],
    correct: 2,
    image: null,
  },
  {
    id: 4,
    subject: "CHM",
    question: "What is the chemical formula of Table Salt?",
    options: ["KCl", "NaCl", "Na2CO3", "HCl"],
    correct: 1,
    image: null,
  },
  {
    id: 5,
    subject: "MTH",
    question:
      "Evaluate the hypotenuse of a right-angled triangle with sides 6cm and 8cm.",
    options: ["10cm", "12cm", "14cm", "15cm"],
    correct: 0,
    image: null,
  },
  {
    id: 6,
    subject: "ENG",
    question: "Identify the correct spelled word below.",
    options: ["Embarass", "Embarrass", "Emberass", "Embaras"],
    correct: 1,
    image: null,
  },
  {
    id: 7,
    subject: "PHY",
    question: "Calculate force required to accelerate a 5kg mass at 3 m/s².",
    options: ["8 N", "15 N", "1.6 N", "45 N"],
    correct: 1,
    image: null,
  },
  {
    id: 8,
    subject: "CHM",
    question:
      "Which gas is liberated when an acid reacts with an active metal?",
    options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Nitrogen"],
    correct: 2,
    image: null,
  },
  {
    id: 9,
    subject: "MTH",
    question: "What is the log10 of 1000?",
    options: ["1", "2", "3", "4"],
    correct: 2,
    image: null,
  },
  {
    id: 10,
    subject: "ENG",
    question:
      "Complete the sentence: 'Neither of the boys _____ present yesterday.'",
    options: ["were", "was", "are", "have been"],
    correct: 1,
    image: null,
  },
  {
    id: 11,
    subject: "PHY",
    question: "Speed of light in vacuum is approximately equal to:",
    options: [
      "3 x 10^8 m/s",
      "3 x 10^6 m/s",
      "1.5 x 10^8 m/s",
      "3 x 10^10 m/s",
    ],
    correct: 0,
    image: null,
  },
  {
    id: 12,
    subject: "CHM",
    question: "What is the pH of pure neutral water at 25°C?",
    options: ["0", "7", "14", "1"],
    correct: 1,
    image: null,
  },
  {
    id: 13,
    subject: "MTH",
    question: "Solve for area of a circle with radius 7cm (Take π = 22/7).",
    options: ["154 cm²", "44 cm²", "88 cm²", "308 cm²"],
    correct: 0,
    image: null,
  },
  {
    id: 14,
    subject: "ENG",
    question: "A person who writes dictionaries is called a:",
    options: ["Biographer", "Lexicographer", "Cartographer", "Calligrapher"],
    correct: 1,
    image: null,
  },
  {
    id: 15,
    subject: "PHY",
    question: "Which instrument is used to measure atmospheric pressure?",
    options: ["Thermometer", "Barometer", "Hydrometer", "Manometer"],
    correct: 1,
    image: null,
  },
  {
    id: 16,
    subject: "CHM",
    question: "Atomic mass number of an element is equal to number of:",
    options: [
      "Protons only",
      "Protons + Neutrons",
      "Electrons + Protons",
      "Neutrons only",
    ],
    correct: 1,
    image: null,
  },
  {
    id: 17,
    subject: "MTH",
    question: "Find 25% of 400.",
    options: ["50", "100", "150", "200"],
    correct: 1,
    image: null,
  },
  {
    id: 18,
    subject: "ENG",
    question: "Choose the synonym for 'ABUNDANT'.",
    options: ["Scarce", "Plentiful", "Meager", "Small"],
    correct: 1,
    image: null,
  },
  {
    id: 19,
    subject: "PHY",
    question:
      "Which law states that action and reaction are equal and opposite?",
    options: [
      "Newton's 1st Law",
      "Newton's 2nd Law",
      "Newton's 3rd Law",
      "Hooke's Law",
    ],
    correct: 2,
    image: null,
  },
  {
    id: 20,
    subject: "CHM",
    question: "What is the main constituent of natural gas?",
    options: ["Ethane", "Methane", "Propane", "Butane"],
    correct: 1,
    image: null,
  },
  {
    id: 21,
    subject: "MTH",
    question: "The median of numbers 2, 8, 5, 3, 9 is:",
    options: ["3", "5", "8", "9"],
    correct: 1,
    image: null,
  },
  {
    id: 22,
    subject: "ENG",
    question: "Choose the correct past participle of 'SWIM'.",
    options: ["Swam", "Swimmed", "Swum", "Swimming"],
    correct: 2,
    image: null,
  },
  {
    id: 23,
    subject: "PHY",
    question:
      "What type of lens is used to correct Short-sightedness (Myopia)?",
    options: [
      "Convex Lens",
      "Concave Lens",
      "Bifocal Lens",
      "Cylindrical Lens",
    ],
    correct: 1,
    image: null,
  },
  {
    id: 24,
    subject: "CHM",
    question: "Hydrocarbons containing double bonds are called:",
    options: ["Alkanes", "Alkenes", "Alkynes", "Alkanols"],
    correct: 1,
    image: null,
  },
  {
    id: 25,
    subject: "MTH",
    question: "Convert 0.75 into a fraction in its lowest term.",
    options: ["1/2", "3/4", "2/3", "4/5"],
    correct: 1,
    image: null,
  },
];

// STATE VARIABLES
let masterQuestions =
  JSON.parse(localStorage.getItem("cbt_questions_v2")) || DEFAULT_QUESTIONS;
let randomizedQuestions = [];
let currentQuestionIndex = 0;
let studentAnswers = {};
let flaggedQuestions = {};
let activeCandidateMatric = null;
let examTimerInterval = null;
let timeLeft = 20 * 60;
let currentUploadedImageBase64 = null;
let isAdminAuthenticated = false;

document.addEventListener("DOMContentLoaded", () => {
  populateAdminQuestionsList();
  selectAdminQuestion(0);
});

/* ==========================================
   ADMIN SECURITY GATE
   ========================================== */
function requestAdminAccess() {
  if (examTimerInterval) {
    alert("⚠️ Cannot switch to Admin during an active examination session!");
    return;
  }

  if (isAdminAuthenticated) {
    switchView("admin");
  } else {
    document.getElementById("admin-passcode-input").value = "";
    document.getElementById("admin-auth-error").classList.add("hidden");
    document.getElementById("admin-auth-modal").classList.remove("hidden");
  }
}

function verifyAdminPasscode() {
  const enteredPass = document
    .getElementById("admin-passcode-input")
    .value.trim();
  if (enteredPass === ADMIN_PASSCODE) {
    isAdminAuthenticated = true;
    closeAdminAuthModal();
    switchView("admin");
  } else {
    document.getElementById("admin-auth-error").classList.remove("hidden");
  }
}

function closeAdminAuthModal() {
  document.getElementById("admin-auth-modal").classList.add("hidden");
}

function lockAdmin() {
  isAdminAuthenticated = false;
  alert("Admin session locked.");
  switchView("student");
}

function switchView(view) {
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document
    .querySelectorAll(".view-panel")
    .forEach((panel) => panel.classList.remove("active"));

  if (view === "student") {
    document.getElementById("tab-student").classList.add("active");
    document.getElementById("student-view").classList.add("active");
  } else if (view === "admin") {
    document.getElementById("tab-admin").classList.add("active");
    document.getElementById("admin-view").classList.add("active");
  }
}

/* ==========================================
   STUDENT AUTHENTICATION
   ========================================== */
function handleLogin(event) {
  event.preventDefault();
  const matric = document.getElementById("matric-input").value.trim();
  const pin = document.getElementById("pin-input").value.trim();
  const errorBox = document.getElementById("login-error");

  if (VALID_CANDIDATES[matric] && VALID_CANDIDATES[matric] === pin) {
    activeCandidateMatric = matric;
    errorBox.classList.add("hidden");
    document.getElementById("candidate-display").textContent = matric;
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("welcome-screen").classList.remove("hidden");
  } else {
    errorBox.classList.remove("hidden");
  }
}

/* ==========================================
   EXAM ENGINE
   ========================================== */
function shuffle(array) {
  let arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startExam() {
  document.getElementById("welcome-screen").classList.add("hidden");
  document.getElementById("exam-workspace").classList.remove("hidden");

  randomizedQuestions = shuffle(masterQuestions);
  currentQuestionIndex = 0;
  studentAnswers = {};
  flaggedQuestions = {};
  timeLeft = 20 * 60;

  buildMapGrid();
  loadQuestion(0);
  startTimer();
}

function startTimer() {
  clearInterval(examTimerInterval);
  examTimerInterval = setInterval(() => {
    timeLeft--;
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;

    document.getElementById("exam-timer").textContent =
      `Time Left: ${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;

    if (timeLeft <= 0) {
      clearInterval(examTimerInterval);
      alert("⚠️ 20 Minutes elapsed! Auto-submitting assessment now.");
      submitExam();
    }
  }, 1000);
}

function loadQuestion(index) {
  currentQuestionIndex = index;
  const q = randomizedQuestions[index];

  const calc = document.getElementById("calculator-modal");
  if (q.subject === "MTH" || q.subject === "PHY") {
    calc.classList.remove("hidden");
  } else {
    calc.classList.add("hidden");
  }

  document.getElementById("subject-badge").textContent = q.subject;
  document.getElementById("exam-progress").style.width =
    `${((index + 1) / randomizedQuestions.length) * 100}%`;
  document.getElementById("question-number-badge").textContent =
    `Question ${index + 1} of ${randomizedQuestions.length}`;
  document.getElementById("student-question-text").textContent = q.question;

  const imgElement = document.getElementById("student-question-image");
  const imgContainer = document.getElementById("student-image-container");
  if (q.image) {
    imgElement.src = q.image;
    imgContainer.classList.remove("hidden");
  } else {
    imgContainer.classList.add("hidden");
  }

  const container = document.getElementById("options-container");
  container.innerHTML = "";
  q.options.forEach((opt, optIdx) => {
    const isSelected = studentAnswers[index] === optIdx;
    const card = document.createElement("div");
    card.className = `option-card ${isSelected ? "selected" : ""}`;
    card.onclick = () => selectOption(optIdx);
    card.innerHTML = `<input type="radio" name="opt" ${isSelected ? "checked" : ""}><label>${opt}</label>`;
    container.appendChild(card);
  });

  document.getElementById("prev-btn").style.visibility =
    index === 0 ? "hidden" : "visible";
  if (index === randomizedQuestions.length - 1) {
    document.getElementById("next-btn").classList.add("hidden");
    document.getElementById("submit-exam-btn").classList.remove("hidden");
  } else {
    document.getElementById("next-btn").classList.remove("hidden");
    document.getElementById("submit-exam-btn").classList.add("hidden");
  }

  updateMapGrid();
}

function selectOption(optIndex) {
  studentAnswers[currentQuestionIndex] = optIndex;
  loadQuestion(currentQuestionIndex);
}

function nextQuestion() {
  if (currentQuestionIndex < randomizedQuestions.length - 1)
    loadQuestion(currentQuestionIndex + 1);
}
function prevQuestion() {
  if (currentQuestionIndex > 0) loadQuestion(currentQuestionIndex - 1);
}
function skipQuestion() {
  nextQuestion();
}

function buildMapGrid() {
  const map = document.getElementById("questions-grid-map");
  map.innerHTML = "";
  for (let i = 0; i < randomizedQuestions.length; i++) {
    const btn = document.createElement("button");
    btn.className = "map-btn";
    btn.id = `map-btn-${i}`;
    btn.textContent = i + 1;
    btn.onclick = () => loadQuestion(i);
    map.appendChild(btn);
  }
}

function updateMapGrid() {
  for (let i = 0; i < randomizedQuestions.length; i++) {
    const btn = document.getElementById(`map-btn-${i}`);
    if (!btn) continue;

    if (i === currentQuestionIndex) {
      btn.className = "map-btn current";
    } else if (flaggedQuestions[i]) {
      btn.className = "map-btn flagged";
    } else if (i in studentAnswers) {
      btn.className = "map-btn answered";
    } else {
      btn.className = "map-btn";
    }
  }
}

/* ==========================================
   FLAG QUESTION FUNCTIONALITY
   ========================================== */
function openFlagModal() {
  document.getElementById("flag-modal").classList.remove("hidden");
}
function closeFlagModal() {
  document.getElementById("flag-modal").classList.add("hidden");
}

function submitQuestionFlag() {
  const reason = document.getElementById("flag-reason-text").value.trim();
  if (!reason) {
    alert("Please type a reason for flagging.");
    return;
  }

  flaggedQuestions[currentQuestionIndex] = reason;
  alert(`Question ${currentQuestionIndex + 1} flagged successfully.`);
  document.getElementById("flag-reason-text").value = "";
  closeFlagModal();
  updateMapGrid();
}

/* ==========================================
   BUILT-IN CALCULATOR LOGIC
   ========================================== */
function toggleCalculator() {
  document.getElementById("calculator-modal").classList.toggle("hidden");
}
function calcInput(val) {
  const disp = document.getElementById("calc-display");
  disp.value = disp.value === "0" ? val : disp.value + val;
}
function calcClear() {
  document.getElementById("calc-display").value = "0";
}
function calcBack() {
  const disp = document.getElementById("calc-display");
  disp.value = disp.value.slice(0, -1) || "0";
}
function calcEquals() {
  try {
    document.getElementById("calc-display").value = eval(
      document.getElementById("calc-display").value,
    );
  } catch {
    document.getElementById("calc-display").value = "Error";
  }
}

/* ==========================================
   SUBMIT & RESET
   ========================================== */
function triggerSubmitExam() {
  if (confirm("Are you sure you want to finish and submit your exam?"))
    submitExam();
}

function submitExam() {
  clearInterval(examTimerInterval);
  let score = 0;
  randomizedQuestions.forEach((q, idx) => {
    if (studentAnswers[idx] === q.correct) score++;
  });

  document.getElementById("exam-workspace").classList.add("hidden");
  document.getElementById("calculator-modal").classList.add("hidden");
  document.getElementById("results-screen").classList.remove("hidden");
  document.getElementById("final-score").textContent =
    `${score} / ${randomizedQuestions.length}`;

  const pct = (score / randomizedQuestions.length) * 100;
  document.getElementById("performance-feedback").textContent =
    pct >= 50 ? "Pass standard met!" : "Needs Improvement.";
}

function resetExamSession() {
  clearInterval(examTimerInterval);
  document.getElementById("exam-workspace").classList.add("hidden");
  document.getElementById("results-screen").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  document.getElementById("matric-input").value = "";
  document.getElementById("pin-input").value = "";
}
function restartExam() {
  resetExamSession();
}

/* ==========================================
   ADMIN PANEL EDITING
   ========================================== */
function populateAdminQuestionsList() {
  const list = document.getElementById("admin-questions-list");
  list.innerHTML = "";
  masterQuestions.forEach((q, idx) => {
    const div = document.createElement("div");
    div.className = "admin-item";
    div.id = `admin-item-${idx}`;
    div.textContent = `[${q.subject}] Q${idx + 1}: ${q.question}`;
    div.onclick = () => selectAdminQuestion(idx);
    list.appendChild(div);
  });
}

function selectAdminQuestion(idx) {
  document
    .querySelectorAll(".admin-item")
    .forEach((i) => i.classList.remove("active"));
  document.getElementById(`admin-item-${idx}`).classList.add("active");

  const q = masterQuestions[idx];
  document.getElementById("edit-index").value = idx;
  document.getElementById("edit-subject").value = q.subject;
  document.getElementById("edit-text").value = q.question;
  document.getElementById("edit-opt-0").value = q.options[0];
  document.getElementById("edit-opt-1").value = q.options[1];
  document.getElementById("edit-opt-2").value = q.options[2];
  document.getElementById("edit-opt-3").value = q.options[3];
  document.getElementById("edit-correct").value = q.correct;

  const preview = document.getElementById("edit-image-preview");
  const previewContainer = document.getElementById(
    "edit-image-preview-container",
  );
  if (q.image) {
    preview.src = q.image;
    previewContainer.classList.remove("hidden");
    currentUploadedImageBase64 = q.image;
  } else {
    previewContainer.classList.add("hidden");
    currentUploadedImageBase64 = null;
  }
}

function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = (evt) => {
    currentUploadedImageBase64 = evt.target.result;
    document.getElementById("edit-image-preview").src =
      currentUploadedImageBase64;
    document
      .getElementById("edit-image-preview-container")
      .classList.remove("hidden");
  };
  r.readAsDataURL(file);
}

function removeCurrentImage() {
  currentUploadedImageBase64 = null;
  document
    .getElementById("edit-image-preview-container")
    .classList.add("hidden");
}

function saveEditedQuestion(e) {
  e.preventDefault();
  const idx = parseInt(document.getElementById("edit-index").value);
  masterQuestions[idx] = {
    id: masterQuestions[idx].id,
    subject: document.getElementById("edit-subject").value,
    question: document.getElementById("edit-text").value.trim(),
    options: [
      document.getElementById("edit-opt-0").value.trim(),
      document.getElementById("edit-opt-1").value.trim(),
      document.getElementById("edit-opt-2").value.trim(),
      document.getElementById("edit-opt-3").value.trim(),
    ],
    correct: parseInt(document.getElementById("edit-correct").value),
    image: currentUploadedImageBase64,
  };
  localStorage.setItem("cbt_questions_v2", JSON.stringify(masterQuestions));
  populateAdminQuestionsList();
  alert(`Saved changes to Question ${idx + 1}!`);
}
