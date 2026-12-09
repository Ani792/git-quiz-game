# Testing

For each feature: what you checked by hand, what happened, and any bugs you found and fixed.

## Feature 1: Quiz Questions & Logic (tested by Ani792)

| What I checked | Expected | What happened | OK? |
| --- | --- | --- | --- |
| Opened `index.html` and loaded quiz questions and answer choices from `features/feature1.js` | Questions and answer choices display properly | Questions and choices appeared as expected | Yes |
| Selected a valid answer option | Answer is validated properly | Answer validation worked as expected | Yes |
| Selected an incorrect answer option and checked browser console (F12) | Handled cleanly without errors | No console or runtime errors occurred | Yes |

## Feature 2: Timer (tested by Iveta)

| What I checked | Expected | What happened | OK? |
| --- | --- | --- | --- |
| Timer countdown | Timer goes from 15 to 0 | Timer decreased every second | Yes |
| Time is up | Wrong answer is counted when time is 0 | Showed "Time is up!" | Yes | 

## Feature 3: Results Display (tested by Marieta Shahvaladyan)

| What I checked | Expected | What happened | OK? |
| --- | --- | --- | --- |
| Final score | Shows score out of 100 | Score displayed correctly | Yes |
| Result message | Shows a message based on score | Message displayed correctly | Yes |
| Play Again button | Restarts the quiz | Quiz restarted | Yes |



## Checked in both places

- [x] Works on the live link (GitHub Pages)
- [x] Works by double-clicking `index.html` on a laptop
