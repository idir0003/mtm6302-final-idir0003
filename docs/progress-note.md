# Milestone 3 – Progress Note

**Project:** Fit Track Pro  
**Developer:** Meriem Idiri  
**Client:** Badr Hannaoui  
**Course:** MTM6302 – Web Development III  
**Date:** December 1, 2026

## 1. Completed Interface Work

I completed the HTML and CSS interface for Fit Track Pro. The website includes:

- F1: Add Workout form.
- F2: Add Exercise form.
- F3: Workout History with expandable workout details.
- F4: Delete Workout buttons.
- KG/LB weight unit selector.
- Clear All Data button.
- Empty, success and error messages.
- Responsive desktop and mobile layouts.
- Accessible form labels and visible keyboard focus.

I added sample workout data to demonstrate how the application will look when it is functional.

The workout history can expand and collapse using HTML details and summary elements. The remaining interactions are planned in the JavaScript file but are not implemented yet.

## 2. Changes from the Original Plan

I kept the main structure of my low-fidelity wireframes, with the forms on the left and workout history on the right for desktop screens.

On mobile screens, the sections are displayed vertically.

I made the following improvements:

- Added a separate Add Workout form to cover F1.
- Added a date input and weight unit selector.
- Used a neutral beige background, charcoal text and green accents to create a modern fitness design.
- Improved the dropdown arrows, spacing and button styles.
- Added visual feedback for success, error and empty states.

These changes improve the appearance and usability without changing the main application requirements.

## 3. JavaScript Plan

I created a detailed JavaScript plan in script.js using comments.

Following the feedback from Milestone 2, I included more specific information about the application state, workout objects, exercise objects, data types, validation and function responsibilities.

The remaining development tasks are:

1. Initialize the application state and select DOM elements.
2. Implement workout validation and unique IDs.
3. Implement adding workouts.
4. Implement adding exercises.
5. Implement KG/LB weight conversion.
6. Display and sort workout history.
7. Implement workout deletion with confirmation.
8. Save and restore data using Local Storage.
9. Implement Clear All Data with confirmation.
10. Display success and error messages.
11. Test all interactions and fix any issues.

## 4. Interface Inspection and Testing

I inspected the website using Live Server and Chrome Developer Tools.

The following checks were performed:

- Desktop two-column layout.
- Mobile layout at 375px.
- Readability of text and form labels.
- Visible focus outline on the workout name input.
- Display of expandable workout details.
- Empty, success and error message styles.
- Console inspection during interface state demonstrations.

No visible Console errors appeared during the state demonstrations.

### Screenshots

- [Desktop layout](screenshots/desktop.png)
- [Mobile layout](screenshots/mobile.png)
- [Keyboard focus](screenshots/keyboard-focus.png)
- [Empty state](screenshots/empty-state.png)
- [Success state](screenshots/success-state.png)
- [Error state](screenshots/error-state.png)

## 5. Interface States

The normal prototype displays representative workout data.

I prepared the alternative states using hidden HTML elements and CSS styles.

To inspect these states, I used temporary commands in the browser Console.

### Empty State

I hid the workout history, displayed the empty-state message and disabled the exercise controls and Clear All Data button.

### Success State

I removed the hidden attribute from the workout success message.

### Error State

I removed the hidden attribute from the workout error message.

The page was refreshed between demonstrations to restore the normal interface.

These demonstrations only test the visual appearance. They do not represent completed JavaScript functionality.

A loading state is not required because the application does not use an external API.

## 6. Client Communication

I followed the client's previous requirements and clarifications, including:

- KG/LB weight conversion.
- Allowing duplicate workout names and dates.
- Displaying the most recent workouts first.
- Using a beige background and dark text.

I added green accents as a visual design refinement. Feedback on the updated interface is still pending.

## 7. Known Issues and Remaining Work

The HTML and CSS interface is complete for this milestone. However, adding workouts, adding exercises, converting weights, deleting workouts and saving data are not functional yet.

The JavaScript file currently contains implementation steps for these features.

Final responsive checks, complete keyboard navigation testing and verification of the published GitHub Pages website are still required.

## 8. Conclusion

For Milestone 3, I focused on creating a complete responsive interface and preparing a detailed JavaScript implementation plan.

The next step is to implement the planned JavaScript functionality and test the complete application for the final submission.