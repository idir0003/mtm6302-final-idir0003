
// Fit Track Pro
// MTM6302 - Web Development III
// Milestone 3: Interface Prototype and JavaScript Plan

// This file contains the planned JavaScript behaviour.
// The full functionality will be implemented in the final project.


// ========================================
// 1. VARIABLES AND APPLICATION STATE
// ========================================

// Create the Local Storage key:
// const STORAGE_KEY = "mtm6302-fit-track-pro";

// Create the conversion factor:
// const KG_TO_LB = 2.20462;

// Define the initial application state:
// const state = {
//     workouts: [],
//     selectedWorkoutId: "",
//     weightUnit: "kg",
//     feedbackMessage: ""
// };

// The workouts array stores all workouts and exercises.
// The selectedWorkoutId identifies the selected workout.
// The weightUnit controls the displayed weight unit.
// The feedbackMessage stores the current feedback message.

// Only the workouts array will be saved in Local Storage.


// ========================================
// 2. DATA OBJECTS
// ========================================

// Example of a workout object:
//
// const workout = {
//     id: "w1",
//     name: "Leg Day",
//     date: "2026-11-24",
//     exercises: [
//         {
//             id: "e1",
//             name: "Squats",
//             weightKg: 40,
//             sets: 3,
//             reps: 12
//         },
//         {
//             id: "e2",
//             name: "Leg Press",
//             weightKg: 60,
//             sets: 4,
//             reps: 10
//         }
//     ]
// };

// Workout properties:
// id: string
// name: string
// date: string in YYYY-MM-DD format
// exercises: array of exercise objects

// Exercise properties:
// id: string
// name: string
// weightKg: number
// sets: positive integer
// reps: positive integer

// Each workout and exercise will have a unique ID.
// Duplicate workout names and dates are allowed.
// All weights will be stored in kilograms.
// The sample object is an example, not initial saved data.


// ========================================
// 3. SELECT DOM ELEMENTS
// ========================================

// Use document.querySelector() to select:

// Workout form:
// #workout-form
// #workout-name
// #workout-date

// Exercise form:
// #exercise-form
// #workout-select
// #exercise-name
// #sets
// #reps
// #weight
// #weight-unit

// History and reset:
// #workout-history
// #empty-state
// #clear-all

// Feedback messages:
// #workout-success
// #workout-error
// #exercise-success
// #exercise-error
// #history-success
// #storage-error

// Use event delegation on #workout-history
// to handle dynamically created .delete-btn buttons.


// ========================================
// 4. STARTUP - initializeApp()
// ========================================

// 1. Initialize the application state.
// 2. Select all required DOM elements.
// 3. Set the maximum workout date to today's local date.
// 4. Call loadData() to check Local Storage.
// 5. Restore saved workouts if valid data exists.
// 6. If no saved data exists, use an empty array.
// 7. If loading fails, display a storage error.
// 8. Do not overwrite unreadable saved data.
// 9. Replace the static sample workouts with actual data.
// 10. Call renderApp() to update the interface.
// 11. Attach all event listeners.

// Input: none.
// Output: initialized application.


// ========================================
// 5. EVENT LISTENERS
// ========================================

// Listen for the submit event on the workout form.
// Call addWorkout(event).

// Listen for the submit event on the exercise form.
// Call addExercise(event).

// Listen for the change event on the workout selector.
// Update state.selectedWorkoutId.

// Listen for the change event on the weight unit selector.
// Convert the current weight input when valid.
// Update state.weightUnit and refresh displayed weights.

// Listen for clicks inside the workout history.
// Check if the clicked element is a delete button.
// Read its data-id and call deleteWorkout(id).

// Listen for clicks on the Clear All Data button.
// Call clearAllData().


// ========================================
// 6. F1 - ADD WORKOUT
// ========================================

// Function: validateWorkout(name, date)

// 1. Check that the trimmed workout name is not empty.
// 2. Check that the date is present and valid.
// 3. Compare the date with today's local date.
// 4. Reject future dates.
// 5. Return an error message if validation fails.
// 6. Otherwise, return a valid result.

// Function: generateId()

// Generate and return a unique string ID
// using crypto.randomUUID().

// Function: addWorkout(event)

// 1. Prevent the form from reloading the page.
// 2. Read and trim the workout name.
// 3. Read the selected workout date.
// 4. Call validateWorkout().
// 5. If validation fails, show an error and stop.
// 6. Generate a unique workout ID.
// 7. Create a workout object with:
//    id, name, date and an empty exercises array.
// 8. Add the new object to the workouts array.
// 9. Set selectedWorkoutId to the new workout ID.
// 10. Call renderApp() to update history and options.
// 11. Call saveData() to save the updated array.
// 12. If saving fails, show an error instead of success.
// 13. If saving succeeds, reset the workout form.
// 14. Display "Workout added successfully!".

// Duplicate workout names and dates are accepted.
// Invalid input must not change the workouts array.


// ========================================
// 7. F2 - ADD EXERCISE
// ========================================

// Function: validateExercise(exerciseData)

// 1. Check that the selected workout ID exists.
// 2. Check that the exercise name is not empty.
// 3. Check that weight, sets and reps are not empty.
// 4. Convert numeric inputs into numbers.
// 5. Check that all numeric values are finite.
// 6. Check that weight is zero or greater.
// 7. Check that sets and reps are positive integers.
// 8. Check that the unit is kg or lb.
// 9. Return an error message or a valid result.

// Function: addExercise(event)

// 1. Prevent the form from reloading the page.
// 2. Read the selected workout ID.
// 3. Read and trim the exercise name.
// 4. Read weight, sets, reps and weight unit.
// 5. Call validateExercise().
// 6. If validation fails, display an error and stop.
// 7. Find the selected workout using its unique ID.
// 8. Convert the weight to kilograms if entered in LB.
// 9. Generate a unique exercise ID.
// 10. Create an exercise object containing:
//     id, name, weightKg, sets and reps.
// 11. Add the exercise to the selected workout's array.
// 12. Call renderApp() to update the workout history.
// 13. Call saveData() to save the changes.
// 14. If saving fails, display an error.
// 15. If saving succeeds, clear the exercise inputs.
// 16. Keep the selected workout and weight unit.
// 17. Display "Exercise added successfully!".


// ========================================
// 8. KG/LB WEIGHT CONVERSION
// ========================================

// Function: convertWeight(weight, from, to)

// 1. If both units are the same, return the weight.
// 2. To convert KG to LB, multiply by 2.20462.
// 3. To convert LB to KG, divide by 2.20462.
// 4. Return the converted number.

// When the weight unit changes:
// 1. Read the previous unit and the new unit.
// 2. If the weight input contains a valid number,
//    convert it to the new unit.
// 3. Update state.weightUnit.
// 4. Call renderWorkouts() to update displayed weights.
// 5. Always calculate history weights from stored weightKg.
// 6. Round displayed weights to two decimal places.
// 7. Never change stored weightKg during display conversion.

// Example:
// 100 KG = approximately 220.46 LB.


// ========================================
// 9. F3 - WORKOUT HISTORY
// ========================================

// Function: renderWorkouts(workouts)

// 1. Clear the existing workout history content.
// 2. Check if the workouts array is empty.
// 3. If empty, show the empty-state message.
// 4. If workouts exist, hide the empty-state message.
// 5. Create a copy of the workouts array.
// 6. Sort the copy by date, newest first.
// 7. Loop through the sorted workouts.
// 8. Create a details element for each workout.
// 9. Create a summary containing its name and date.
// 10. Loop through the workout's exercises.
// 11. Display each exercise name, sets and reps.
// 12. Display its weight in the selected unit.
// 13. If a workout has no exercises, show:
//     "No exercises added yet."
// 14. Create a Delete Workout button with its data-id.
// 15. Append the workout to the history container.

// Use createElement() and textContent to display
// user-entered information safely.

// The details and summary elements allow users
// to expand and collapse workouts without JavaScript.


// ========================================
// 10. UPDATE WORKOUT SELECTOR
// ========================================

// Function: updateWorkoutOptions(workouts)

// 1. Clear the existing workout options.
// 2. Add the default "Select a workout" option.
// 3. Loop through the workouts array.
// 4. Create an option for each workout.
// 5. Use the unique workout ID as the option value.
// 6. Display the workout name and date.
// 7. Add a distinguishing label for duplicate entries.
// 8. Restore the selected workout if it still exists.
// 9. If the selected workout was deleted, reset selection.
// 10. Disable the exercise form controls if no workouts exist.
// 11. Enable them when a workout is available.


// ========================================
// 11. F4 - DELETE WORKOUT
// ========================================

// Function: deleteWorkout(id)

// 1. Find the workout using its unique ID.
// 2. If the workout does not exist, show an error.
// 3. Ask the user to confirm the deletion.
// 4. Explain that its exercises will also be deleted.
// 5. If the user cancels, leave everything unchanged.
// 6. If confirmed, use filter() to remove the workout.
// 7. Reset selectedWorkoutId if necessary.
// 8. Call renderApp() to update the interface.
// 9. Call saveData() to save the updated array.
// 10. If saving succeeds, show "Workout deleted".
// 11. If saving fails, display a storage error.

// Individual exercise editing and deletion
// are outside the current planned scope.


// ========================================
// 12. LOCAL STORAGE - SAVE DATA
// ========================================

// Function: saveData(workouts)

// 1. Convert the workouts array into JSON
//    using JSON.stringify().
// 2. Use localStorage.setItem() with STORAGE_KEY.
// 3. Use try/catch to handle storage errors.
// 4. Return true if saving succeeds.
// 5. Return false and display an error if saving fails.

// Do not claim that changes are saved if storage fails.
// Keep unsaved changes visible and warn the user.
// If existing stored data could not be read at startup,
// block overwriting it until the user confirms a reset.


// ========================================
// 13. LOCAL STORAGE - RESTORE DATA
// ========================================

// Function: loadData()

// 1. Read saved data using localStorage.getItem().
// 2. If the key does not exist, return an empty array.
// 3. Convert saved JSON using JSON.parse().
// 4. Check that the result is an array.
// 5. Check that each workout has valid properties.
// 6. Check that each exercises property is an array.
// 7. Validate exercise fields and numeric values.
// 8. Restore valid data into state.workouts.
// 9. Use try/catch to handle invalid JSON or storage errors.
// 10. If loading fails, show an error and protect saved data.

// Saved workouts should remain available
// after refreshing or reopening the website.


// ========================================
// 14. CLEAR ALL DATA
// ========================================

// Function: clearAllData()

// 1. Ask the user to confirm clearing all workout data.
// 2. If the user cancels, stop without making changes.
// 3. Remove only STORAGE_KEY using localStorage.removeItem().
// 4. If removing the key fails, show an error and stop.
// 5. Reset state.workouts to an empty array.
// 6. Reset selectedWorkoutId to an empty string.
// 7. Reset weightUnit to "kg".
// 8. Reset both forms and feedback messages.
// 9. Call renderApp() to update the interface.
// 10. Display "No workouts yet".
// 11. Display "All workout data cleared successfully."
// 12. Do not immediately recreate the removed storage key.


// ========================================
// 15. INTERFACE FEEDBACK
// ========================================

// Function: showMessage(message, type, target)

// 1. Select the feedback element for the relevant section.
// 2. Hide previous success and error messages in that section.
// 3. Set the message using textContent.
// 4. Apply the appropriate success or error class.
// 5. Remove the hidden attribute.
// 6. Use accessible status or alert messages.

// Success examples:
// "Workout added successfully!"
// "Exercise added successfully!"
// "Workout deleted successfully!"
// "All workout data cleared successfully."

// Error examples:
// "Please enter a workout name."
// "Future workout dates are not allowed."
// "Please select a workout."
// "Sets and reps must be positive whole numbers."
// "Weight cannot be negative."
// "Unable to save workout data."

// Empty state:
// "No workouts yet. Add your first workout to get started."

// No loading state is required because
// this application does not use an external API.


// ========================================
// 16. UPDATE THE COMPLETE INTERFACE
// ========================================

// Function: renderApp()

// 1. Call renderWorkouts(state.workouts).
// 2. Call updateWorkoutOptions(state.workouts).
// 3. Update the empty-state visibility.
// 4. Update the selected weight unit.
// 5. Disable Clear All Data when there is nothing to clear,
//    unless unreadable saved data needs to be removed.
// 6. Keep the interface consistent with the application state.


// ========================================
// 17. REMAINING BUILD ORDER
// ========================================

// 1. Create application state and DOM references.
// 2. Implement workout validation and unique IDs.
// 3. Implement adding workouts (F1).
// 4. Implement adding exercises (F2).
// 5. Implement KG/LB conversion.
// 6. Implement workout history rendering (F3).
// 7. Implement workout deletion (F4).
// 8. Implement saving and restoring data.
// 9. Implement Clear All Data.
// 10. Implement feedback messages.
// 11. Test all required interactions.
// 12. Fix issues and update documentation.


// ========================================
// 18. PLANNED TESTING
// ========================================

// Test adding a valid workout.
// Test empty names and future dates.
// Test duplicate workout names and dates.
// Test adding multiple exercises to one workout.
// Test missing exercise information.
// Test zero and negative weights.
// Test invalid sets and repetitions.
// Test KG/LB conversion in both directions.
// Test repeated unit changes.
// Test newest-first workout history.
// Test confirming and cancelling workout deletion.
// Test restoring data after refreshing.
// Test invalid saved JSON.
// Test confirming and cancelling Clear All Data.
// Test keyboard navigation and visible focus.
// Test mobile and desktop layouts.

// These JavaScript tests are planned for the final project.
// They have not been completed at Milestone 3.


// End of JavaScript implementation plan.
