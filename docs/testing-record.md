# Testing Record

**Name:** Meriem Idiri  
**Project:** Fit Track Pro  
**Date:** December 15, 2026

## Test 1 – Adding workouts and exercises

I started by adding a workout and then adding an exercise with sets, reps and weight. I wanted to make sure that the information appeared in the workout history. Everything worked as expected.

**Result:** Pass

## Test 2 – Input validation

I tested the forms by leaving the workout name empty, selecting a future date and entering negative numbers. I also tried entering 0 and 2.5 for the sets.

I expected the application to show an error message and not save the incorrect information. It worked correctly. I also tested a weight of 0 KG, which was accepted.

**Result:** Pass

## Test 3 – Duplicate workouts

I added two workouts with the same name and date to make sure the application accepts duplicates. Both workouts appeared in the history.

**Result:** Pass

## Test 4 – Local Storage

After adding a workout and an exercise, I refreshed the page to see if my information would disappear. The information was still there after refreshing.

**Result:** Pass

## Test 5 – Clear All Data

I clicked on Clear All Data and cancelled the confirmation. My workouts were still there. Then I clicked again and confirmed. All my workouts disappeared, and the history stayed empty after refreshing the page.

**Result:** Pass

## Test 6 – Workout history

I added three workouts with different dates to check if they appeared from the newest to the oldest. The workouts appeared in the correct order, even after refreshing the page.

**Result:** Pass

## Test 7 – Responsive design

I used the mobile preview in Chrome to check how my application looks on a smaller screen. The layout was good, the text was readable, and I could still use the forms without any problems.

**Result:** Pass

## Test 8 – Keyboard accessibility

I used the Tab, Shift + Tab and Enter keys to navigate the application without using my mouse. I was able to move between the fields and use the buttons.

**Result:** Pass

## Client Feedback

My client Badr liked the design but preferred red instead of the previous accent colour. He also asked me to remove the course information from the footer. I made both changes.

## GitHub Pages Testing

After publishing my final application on GitHub Pages, I tested it again to make sure everything worked online.

I tested adding workouts and exercises, KG/LB conversion, refreshing the page, deleting workouts, clearing saved data and the mobile layout.

I also checked that the new red design was displayed correctly. Everything worked as expected.

**Result:** Pass

## Conclusion

I tested the main features of my application locally, and everything I tested worked correctly. I still need to check the published version and send it to my client for final feedback.