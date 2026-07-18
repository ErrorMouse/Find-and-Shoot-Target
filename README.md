# Find and Shoot Target 🎯

Welcome to **Find and Shoot Target**, a fun, fast-paced minigame built with vanilla HTML, CSS, and JavaScript! Test your reflexes and accuracy by finding a hidden moving target in the dark and shooting it before you run out of ammo.

## 🎮 How to Play

1. Click on **PLAY GAME** to start.
2. Once the game starts, the screen goes dark. Your mouse cursor acts as a **flashlight** revealing a small area around it.
3. Move your mouse to find the moving target.
4. **Click** to shoot! 
5. You have a total of **10 shots**. Make them count!
6. The game ends when you run out of shots. Try to get the highest score possible.

## 🎯 Scoring System

The target consists of multiple concentric rings. Hitting closer to the center gives you more points:
- **White Ring (Outer):** 20 points
- **Dark Ring:** 40 points
- **White Ring (Inner):** 60 points
- **Dark Ring:** 80 points
- **Cyan Center (Bullseye):** 100 points

## ✨ Features

- **Dynamic Lighting:** A smooth flashlight effect that follows your cursor, creating a challenging "search and destroy" mechanic.
- **Randomized Movement:** The target moves at varying speeds and to random locations on the screen, keeping you on your toes.
- **Visual Effects:** 
  - Floating score texts when you land a hit.
  - Satisfying shatter/particle effects upon hitting the target.
  - Pulsing UI buttons and clean modal animations.
- **Fully Responsive:** Adapts to different screen sizes.

## 🛠️ Technologies Used

- **HTML5:** For the structure of the game and UI elements.
- **CSS3:** For styling, grid background, UI layouts, CSS masking (for the flashlight effect), and keyframe animations.
- **JavaScript (ES6):** For game logic, mouse tracking, randomized movement algorithms, DOM manipulation, and score calculation.

## 🚀 How to Run Locally

Since this game uses vanilla web technologies, there are no dependencies or build steps required.

1. Clone or download this repository to your local machine.
2. Open the folder containing the game files.
3. Simply double-click on `index.html` to open it in your default web browser.
4. Enjoy the game!

## 🤝 Contributing

Feel free to fork this project, submit pull requests, or send suggestions to improve the game. Ideas for future updates:
- Adding different difficulty levels (e.g., smaller flashlight, faster target, fewer shots).
- Adding sound effects (gunshot, glass shatter, background music).
- Adding a high score tracking system using `localStorage`.

---
*Created with ❤️ by Chout*
