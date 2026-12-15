# Technical Summary and Reflection

**Name:** Meriem Idiri  
**Project:** Fit Track Pro

## Technical Summary

### Variables and Objects

I used `let` and `const` to store information in JavaScript. Each workout is an object containing its ID, name, date and exercises. All workouts are stored in an array.

### Functions

I used different functions in `script.js` to organize my code.

- `addWorkout()` adds a new workout.
- `addExercise()` adds an exercise to a workout.
- `deleteWorkout()` removes a workout.
- `convertWeight()` converts weight between KG and LB.
- `renderWorkouts()` displays the workout history.

### Logic and Validation

I used conditions to check the information entered by the user. The functions `validateWorkout()` and `validateExercise()` check for empty fields, invalid dates and incorrect numbers.

### DOM and Events

I used `addEventListener()` to make the forms and buttons interactive. The application updates the workout history and displays success or error messages without refreshing the page.

### Local Storage

I used `saveData()` and `loadData()` to save and retrieve workouts. I used `JSON.stringify()` and `JSON.parse()` to work with the saved information.

The `clearAllData()` function removes the application's saved data after confirmation.

### Responsive Design and Accessibility

I used CSS media queries to make the application work on desktop and mobile devices. I also added form labels and visible keyboard focus to make navigation easier.

## Reflection

### My Role as a Developer

Working on Fit Track Pro helped me understand how JavaScript connects with HTML and CSS. The most challenging part for me was managing the workout information and making sure that the data stayed saved after refreshing the page.

I also learned the importance of testing the application and listening to client feedback. For example, I changed the accent colour to red and removed the course information from the footer based on my client's request.

### My Role as a Client

As a client, my project idea was MyStyle, an outfit planner. I had to explain my idea, describe the features I wanted and communicate my preferences to the developer.

This experience helped me understand how important clear communication is between a client and a developer.

Overall, this project helped me improve my JavaScript, problem-solving and communication skills.