# Fit Track Pro

## Project Description

Fit Track Pro is a web application designed to help gym users organize their workouts, record exercises, weights, sets and reps, and track their workout history.

This project was assigned to me by my client, Badr Hannaoui. My own client project idea was MyStyle, an outfit planner developed by another student.

## Developer

Meriem Idiri

## Course

MTM6302 - Web Development III

## Live Website

[Fit Track Pro – GitHub Pages](https://idir0003.github.io/mtm6302-final-idir0003/)

## Main Features

- F1: Adding workouts
- F2: Adding exercises to workouts
- F3: Viewing workout history
- F4: Deleting workouts
- KG/LB weight conversion
- Local Storage
- Clear All Data

## How to Use the Application

1. Enter a workout name and select a date.
2. Click Add Workout.
3. Select a workout and enter the exercise name, sets, reps and weight.
4. Choose KG or LB.
5. Click Add Exercise.
6. View your workouts in the history section.
7. Delete a workout if you no longer need it.
8. Use Clear All Data to remove all saved workouts.

## How to Run the Project

Download or clone the repository and open the `index.html` file in a web browser. No additional installation is needed.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Local Storage
- GitHub Pages

## Data and Local Storage

All workout information comes from the user. The application does not use an external API or database.

I used Local Storage to save the workout information with the key `mtm6302-fit-track-pro`. This allows users to keep their information even after refreshing or closing the page.

The Clear All Data button removes only the information saved by this application after the user confirms.

## Project Documentation

- [Client Brief](docs/client%20Project%20Brief.pdf)
- [Application Plan and Architecture](docs/Application%20Plan%20and%20Architecture.pdf)
- [Communication Log](docs/communication-log.md)
- [Progress Note](docs/progress-note.md)
- [Testing Record](docs/testing-record.md)

## Interface Screenshots

- [Desktop Layout](docs/screenshots/desktop.png)
- [Mobile Layout](docs/screenshots/mobile.png)
- [Keyboard Focus](docs/screenshots/keyboard-focus.png)
- [Empty State](docs/screenshots/empty-state.png)
- [Success State](docs/screenshots/success-state.png)
- [Error State](docs/screenshots/error-state.png)

## Client Feedback

My client liked the overall design of the application but asked me to change the accent colour to red and remove the course information from the footer.

I made both changes based on his feedback.

## Testing

I tested the application locally to make sure the main features work correctly. I also tested invalid inputs, Local Storage, mobile responsiveness and keyboard navigation.

More information about my tests is available in the testing record.

## Known Limitations

- The application does not have a login system.
- The information is saved only in the user's browser.
- Users can delete an entire workout but cannot edit or delete individual exercises.

## Credits

- Badr Hannaoui for the client brief and feedback.
- Course materials and class examples.
