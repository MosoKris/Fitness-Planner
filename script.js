// script.js

const workoutPlans = {
  beginner: [
    "Full Body Basics: Squats 3x12, Push-ups 3x8, Plank 3x20s",
    "Cardio + Core: 20 min brisk walk, Crunches 3x15, Leg Raises 3x10",
    "Lower Body: Lunges 3x10/leg, Glute Bridges 3x12, Calf Raises 3x15",
    "Active Recovery: Light stretching + 20 min walk",
    "Upper Body: Incline Push-ups 3x10, Band Rows 3x12, Shoulder Taps 3x12",
    "Cardio: 25 min cycling/jogging at easy pace",
    "Recovery Day: Mobility + full body stretch 15 min"
  ],
  intermediate: [
    "Strength A: Squats 4x10, Push-ups 4x12, Plank 4x30s",
    "HIIT: 30s work/30s rest x 12 rounds (burpees, mountain climbers, jump squats)",
    "Pull + Core: Rows 4x12, Dead bugs 3x12, Russian twists 3x20",
    "Leg Day: Split squats 4x10, RDL 4x10, Wall sit 3x45s",
    "Upper Mix: Dips 3x10, Pike push-ups 3x8, Bicep curls 3x12",
    "Conditioning: 30 min run/cycle + 10 min core",
    "Recovery: Stretch + foam rolling 20 min"
  ],
  advanced: [
    "Power Day: Barbell squats 5x5, Bench press 5x5, Plank 4x60s",
    "HIIT Pro: 40s work/20s rest x 16 rounds",
    "Pull Strength: Deadlift 5x5, Pull-ups 4x8, Hanging leg raises 4x12",
    "Athletic Legs: Front squats 4x6, Jump lunges 4x12, Sled pushes",
    "Upper Power: Overhead press 5x5, Weighted dips 4x8, Rows 4x10",
    "Endurance: 40-50 min run/cycle/swim at moderate-hard pace",
    "Recovery + Mobility: 30 min deep mobility work"
  ]
};

let selectedLevel = null;
let selectedDayIndex = null;

const levelButtons = Array.from(document.querySelectorAll("[data-level]"));
const dayButtons = Array.from(document.querySelectorAll("[data-day]"));

const workoutResultEl = document.getElementById("workoutResult");
const heightInput = document.getElementById("heightInput");
const weightInput = document.getElementById("weightInput");
const bmiBtn = document.getElementById("bmiBtn");
const bmiResult = document.getElementById("bmiResult");

function setActive(buttons, activeButton) {
  buttons.forEach((btn) => btn.classList.remove("active"));
  if (activeButton) activeButton.classList.add("active");
}

function renderWorkout() {
  if (!selectedLevel || selectedDayIndex === null) {
    workoutResultEl.textContent = "Select a level and a day to see workouts";
    return;
  }

  workoutResultEl.textContent = workoutPlans[selectedLevel][selectedDayIndex];
}

levelButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedLevel = btn.dataset.level;
    setActive(levelButtons, btn);
    renderWorkout();
  });
});

dayButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedDayIndex = Number(btn.dataset.day);
    setActive(dayButtons, btn);
    renderWorkout();
  });
});

function calculateBMI() {
  const heightCm = Number(heightInput.value);
  const weightKg = Number(weightInput.value);

  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
    bmiResult.textContent = "Please enter valid height and weight.";
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal weight";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";

  bmiResult.textContent = `Your BMI is ${bmi.toFixed(1)} (${category})`;
}

bmiBtn.addEventListener("click", calculateBMI);
