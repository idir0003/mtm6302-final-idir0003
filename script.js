
// Fit Track Pro - Final Project

// 1. Variables and application state
const STORAGE_KEY = "mtm6302-fit-track-pro";
const KG_TO_LB = 2.20462;

const state = {
    workouts: [],
    selectedWorkoutId: "",
    weightUnit: "kg",
    feedbackMessage: "",
    storageBlocked: false
};

// 2. DOM elements
const workoutForm = document.querySelector("#workout-form");
const exerciseForm = document.querySelector("#exercise-form");
const workoutName = document.querySelector("#workout-name");
const workoutDate = document.querySelector("#workout-date");
const workoutSelect = document.querySelector("#workout-select");
const exerciseName = document.querySelector("#exercise-name");
const setsInput = document.querySelector("#sets");
const repsInput = document.querySelector("#reps");
const weightInput = document.querySelector("#weight");
const weightUnit = document.querySelector("#weight-unit");
const workoutHistory = document.querySelector("#workout-history");
const emptyState = document.querySelector("#empty-state");
const clearButton = document.querySelector("#clear-all");
const storageError = document.querySelector("#storage-error");

// 3. Get today's local date
function getToday() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Check date validity
function isValidDate(value) {
    if (typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(value + "T00:00:00Z");

    return Number.isFinite(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

// Generate a unique ID
function generateId() {
    return crypto.randomUUID();
}

// Format workout dates
function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );
}

// 4. Feedback messages
function showMessage(message, type, target) {
    state.feedbackMessage = message;

    const successElement = document.querySelector(
        `#${target}-success`
    );

    const errorElement = target === "history"
        ? storageError
        : document.querySelector(`#${target}-error`);

    successElement.hidden = true;
    errorElement.hidden = true;

    const messageElement = type === "success"
        ? successElement
        : errorElement;

    messageElement.textContent = message;
    messageElement.hidden = false;
}

function showStorageError(message) {
    storageError.textContent = message;
    storageError.hidden = false;
}

function hideMessages() {
    document.querySelectorAll(".message").forEach(function (message) {
        message.hidden = true;
    });
}

// 5. Workout validation
function validateWorkout(name, date) {
    if (name.trim() === "") {
        return "Please enter a workout name.";
    }

    if (!isValidDate(date)) {
        return "Please enter a valid workout date.";
    }

    if (date > getToday()) {
        return "Future workout dates are not allowed.";
    }

    return "";
}

// 6. Exercise validation
function validateExercise(data) {
    const workoutExists = state.workouts.some(function (workout) {
        return workout.id === data.workoutId;
    });

    if (!workoutExists) {
        return "Please select a workout.";
    }

    if (data.name.trim() === "") {
        return "Please enter an exercise name.";
    }

    if (data.sets === "" ||
        data.reps === "" ||
        data.weight === "") {
        return "Please complete all exercise fields.";
    }

    const sets = Number(data.sets);
    const reps = Number(data.reps);
    const weight = Number(data.weight);

    if (!Number.isSafeInteger(sets) || sets < 1) {
        return "Sets must be a positive whole number.";
    }

    if (!Number.isSafeInteger(reps) || reps < 1) {
        return "Reps must be a positive whole number.";
    }

    if (!Number.isFinite(weight) || weight < 0) {
        return "Weight must be zero or greater.";
    }

    if (data.unit !== "kg" && data.unit !== "lb") {
        return "Please select a valid weight unit.";
    }

    return "";
}

// 7. F1 - Add Workout
function addWorkout(event) {
    event.preventDefault();

    const name = workoutName.value.trim();
    const date = workoutDate.value;

    const error = validateWorkout(name, date);

    if (error) {
        showMessage(error, "error", "workout");
        return;
    }

    const workout = {
        id: generateId(),
        name: name,
        date: date,
        exercises: []
    };

    state.workouts.push(workout);
    state.selectedWorkoutId = workout.id;

    renderApp();

    if (saveData()) {
        workoutForm.reset();
        workoutDate.value = getToday();

        showMessage(
            "Workout added successfully!",
            "success",
            "workout"
        );
    } else {
        showMessage(
            "Workout added but not saved.",
            "error",
            "workout"
        );
    }
}

// 8. F2 - Add Exercise
function addExercise(event) {
    event.preventDefault();

    const exerciseData = {
        workoutId: workoutSelect.value,
        name: exerciseName.value.trim(),
        sets: setsInput.value,
        reps: repsInput.value,
        weight: weightInput.value,
        unit: weightUnit.value
    };

    const error = validateExercise(exerciseData);

    if (error) {
        showMessage(error, "error", "exercise");
        return;
    }

    const workout = state.workouts.find(function (item) {
        return item.id === exerciseData.workoutId;
    });

    const weightKg = convertWeight(
        Number(exerciseData.weight),
        exerciseData.unit,
        "kg"
    );

    const exercise = {
        id: generateId(),
        name: exerciseData.name,
        sets: Number(exerciseData.sets),
        reps: Number(exerciseData.reps),
        weightKg: weightKg
    };

    workout.exercises.push(exercise);

    renderApp();

    if (saveData()) {
        exerciseName.value = "";
        setsInput.value = "";
        repsInput.value = "";
        weightInput.value = "";

        showMessage(
            "Exercise added successfully!",
            "success",
            "exercise"
        );
    } else {
        showMessage(
            "Exercise added but not saved.",
            "error",
            "exercise"
        );
    }
}

// 9. KG/LB conversion
function convertWeight(weight, from, to) {
    if (from === to) {
        return weight;
    }

    if (from === "kg" && to === "lb") {
        return weight * KG_TO_LB;
    }

    return weight / KG_TO_LB;
}

function changeWeightUnit() {
    const previousUnit = state.weightUnit;
    const newUnit = weightUnit.value;
    const currentWeight = Number(weightInput.value);

    if (weightInput.value !== "" &&
        Number.isFinite(currentWeight) &&
        currentWeight >= 0) {

        const convertedWeight = convertWeight(
            currentWeight,
            previousUnit,
            newUnit
        );

        if (Number.isFinite(convertedWeight)) {
            weightInput.value = Number(
                convertedWeight.toPrecision(12)
            );
        }
    }

    state.weightUnit = newUnit;

    renderWorkouts();
}

// 10. Sort workouts from newest to oldest
function sortWorkouts() {
    return [...state.workouts].reverse().sort(function (a, b) {
        return b.date.localeCompare(a.date);
    });
}

// Distinguish duplicate workouts
function getWorkoutLabel(workout) {
    const duplicates = state.workouts.filter(function (item) {
        return item.name === workout.name &&
            item.date === workout.date;
    });

    let label = `${workout.name} - ${formatDate(workout.date)}`;

    if (duplicates.length > 1) {
        const position = duplicates.indexOf(workout) + 1;
        label += ` (#${position})`;
    }

    return label;
}

// Create DOM elements safely
function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

// 11. F3 - Render Workout History
function renderWorkouts() {
    const openIds = new Set(
        [...workoutHistory.querySelectorAll("details[open]")]
            .map(function (element) {
                return element.dataset.id;
            })
    );

    workoutHistory.replaceChildren();

    emptyState.hidden = state.workouts.length > 0;

    const sortedWorkouts = sortWorkouts();

    sortedWorkouts.forEach(function (workout, index) {

        const details = createElement(
            "details",
            "workout-item"
        );

        details.dataset.id = workout.id;

        details.open = openIds.has(workout.id) ||
            workout.id === state.selectedWorkoutId ||
            (index === 0 && openIds.size === 0);

        const summary = createElement(
            "summary",
            "",
            getWorkoutLabel(workout)
        );

        const content = createElement(
            "div",
            "workout-content"
        );

        if (workout.exercises.length === 0) {
            const message = createElement(
                "p",
                "",
                "No exercises added yet."
            );

            content.appendChild(message);
        }

        workout.exercises.forEach(function (exercise) {

            const exerciseItem = createElement(
                "div",
                "exercise-item"
            );

            const name = createElement(
                "h3",
                "",
                exercise.name
            );

            const setsAndReps = createElement(
                "p",
                "",
                `${exercise.sets} sets × ${exercise.reps} reps`
            );

            const displayedWeight = convertWeight(
                exercise.weightKg,
                "kg",
                state.weightUnit
            );

            const weight = createElement(
                "p",
                "",
                `Weight: ${Number(displayedWeight.toFixed(2))} ${state.weightUnit.toUpperCase()}`
            );

            exerciseItem.appendChild(name);
            exerciseItem.appendChild(setsAndReps);
            exerciseItem.appendChild(weight);

            content.appendChild(exerciseItem);
        });

        // Delete workout button
        const deleteButton = createElement(
            "button",
            "delete-btn",
            "Delete Workout"
        );

        deleteButton.type = "button";
        deleteButton.dataset.id = workout.id;

        content.appendChild(deleteButton);

        details.appendChild(summary);
        details.appendChild(content);

        workoutHistory.appendChild(details);
    });
}

// 12. Update workout dropdown
function updateWorkoutOptions() {
    workoutSelect.replaceChildren();

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a workout";

    workoutSelect.appendChild(defaultOption);

    sortWorkouts().forEach(function (workout) {
        const option = document.createElement("option");

        option.value = workout.id;
        option.textContent = getWorkoutLabel(workout);

        workoutSelect.appendChild(option);
    });

    const selectedExists = state.workouts.some(function (workout) {
        return workout.id === state.selectedWorkoutId;
    });

    if (!selectedExists) {
        state.selectedWorkoutId = "";
    }

    workoutSelect.value = state.selectedWorkoutId;

    const noWorkouts = state.workouts.length === 0;

    exerciseForm.querySelectorAll(
        "input, button, #workout-select"
    ).forEach(function (element) {
        element.disabled = noWorkouts || state.storageBlocked;
    });
}

// 13. F4 - Delete Workout
function deleteWorkout(id) {
    const workout = state.workouts.find(function (item) {
        return item.id === id;
    });

    if (!workout) {
        return;
    }

    const confirmed = window.confirm(
        `Delete "${workout.name}" and all its exercises?`
    );

    if (!confirmed) {
        return;
    }

    state.workouts = state.workouts.filter(function (item) {
        return item.id !== id;
    });

    if (state.selectedWorkoutId === id) {
        state.selectedWorkoutId = "";
    }

    renderApp();

    if (saveData()) {
        showMessage(
            "Workout deleted successfully!",
            "success",
            "history"
        );
    } else {
        document.querySelector("#history-success").hidden = true;
    }

    workoutName.focus();
}

// 14. Local Storage - Save Data
function saveData() {
    try {
        if (state.storageBlocked) {
            throw new Error("Saved data is protected.");
        }

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state.workouts)
        );

        storageError.hidden = true;

        return true;

    } catch (error) {
        showStorageError(
            "Changes are visible but not saved. Refreshing may lose them."
        );

        return false;
    }
}

// 15. Validate saved data
function validateSavedData(data) {
    if (!Array.isArray(data)) {
        return false;
    }

    const ids = new Set();

    function validId(id) {
        if (typeof id !== "string" ||
            id === "" ||
            ids.has(id)) {
            return false;
        }

        ids.add(id);
        return true;
    }

    return data.every(function (workout) {
        return workout &&
            validId(workout.id) &&
            typeof workout.name === "string" &&
            workout.name.trim() !== "" &&
            isValidDate(workout.date) &&
            Array.isArray(workout.exercises) &&

            workout.exercises.every(function (exercise) {
                return exercise &&
                    validId(exercise.id) &&
                    typeof exercise.name === "string" &&
                    exercise.name.trim() !== "" &&
                    Number.isFinite(exercise.weightKg) &&
                    exercise.weightKg >= 0 &&
                    Number.isSafeInteger(exercise.sets) &&
                    exercise.sets > 0 &&
                    Number.isSafeInteger(exercise.reps) &&
                    exercise.reps > 0;
            });
    });
}

// 16. Local Storage - Restore Data
function loadData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData === null) {
            state.workouts = [];
            return;
        }

        const parsedData = JSON.parse(savedData);

        if (!validateSavedData(parsedData)) {
            throw new Error("Invalid saved data.");
        }

        state.workouts = parsedData;

    } catch (error) {
        state.storageBlocked = true;

        showStorageError(
            "Saved data could not be read. Use Clear All Data to reset it."
        );
    }
}

// 17. Clear All Data
function clearAllData() {
    const confirmed = window.confirm(
        "Are you sure you want to clear all workout data? This cannot be undone."
    );

    if (!confirmed) {
        return;
    }

    try {
        localStorage.removeItem(STORAGE_KEY);

    } catch (error) {
        showStorageError("Unable to clear saved data.");
        return;
    }

    state.workouts = [];
    state.selectedWorkoutId = "";
    state.weightUnit = "kg";
    state.storageBlocked = false;
    state.feedbackMessage = "";

    workoutForm.reset();
    exerciseForm.reset();

    workoutDate.value = getToday();

    hideMessages();
    renderApp();

    showMessage(
        "All workout data cleared successfully.",
        "success",
        "history"
    );

    workoutName.focus();
}

// 18. Update the complete interface
function renderApp() {
    renderWorkouts();
    updateWorkoutOptions();

    weightUnit.value = state.weightUnit;

    clearButton.disabled =
        state.workouts.length === 0 &&
        !state.storageBlocked;

    workoutForm.querySelectorAll(
        "input, button"
    ).forEach(function (element) {
        element.disabled = state.storageBlocked;
    });
}

// 19. Initialize application
function initializeApp() {
    // Use custom validation messages
    workoutForm.noValidate = true;
    exerciseForm.noValidate = true;

    // Prevent future workout dates
    workoutDate.max = getToday();
    workoutDate.value = getToday();

    // Restore saved workouts
    loadData();

    // Display current application state
    renderApp();

    // Form events
    workoutForm.addEventListener("submit", addWorkout);
    exerciseForm.addEventListener("submit", addExercise);

    // Workout selection
    workoutSelect.addEventListener("change", function () {
        state.selectedWorkoutId = workoutSelect.value;
    });

    // Weight unit conversion
    weightUnit.addEventListener("change", changeWeightUnit);

    // Event delegation for delete buttons
    workoutHistory.addEventListener("click", function (event) {
        const button = event.target.closest(".delete-btn");

        if (button) {
            deleteWorkout(button.dataset.id);
        }
    });

    // Reset application
    clearButton.addEventListener("click", clearAllData);
}

// Start the application
initializeApp();
