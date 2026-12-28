# 🎮 Game Backlog Manager

A responsive Kanban-style game backlog management application built using HTML, CSS and JavaScript. Users can organise their video games into different categories, assign priorities, edit game titles and move games between columns using drag-and-drop functionality.

This project was developed by refactoring and adapting my existing Trello Clone into an application designed for managing video game backlogs.

## 🛠️ Technologies Used

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![LocalStorage](https://img.shields.io/badge/LocalStorage-475569?style=for-the-badge)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and semantic elements |
| CSS3 | Styling, dark theme and responsive layout |
| Vanilla JavaScript | Application logic and DOM manipulation |
| HTML Drag and Drop API | Moving game cards between columns |
| LocalStorage | Persistent game data storage |
| Font Awesome | User interface icons |

## ✨ Features

- 🎮 Add games to the backlog
- ✏️ Edit existing game titles
- 🗑️ Delete games
- 🖱️ Drag and drop games between columns
- 🚦 Assign low, medium and high priorities
- 💾 Save and retrieve game data using LocalStorage
- ⚠️ Validate empty game titles
- 📋 Dynamically display empty column messages
- 🌙 Dark-themed user interface
- 📱 Responsive layout

## 📂 Game Categories

| Category | Description |
|---|---|
| ❤️ Wishlist | Games I want to purchase or play |
| 📚 Backlog | Games I own but have not started |
| 🎮 Currently Playing | Games I am currently playing |
| ⏸️ On Hold | Games I have temporarily stopped playing |
| ✅ Completed | Games I have finished |

## 🚦 Priority Levels

- 🟢 **Low Priority** — Games that are not urgent to play.
- 🟡 **Medium Priority** — Games I plan to play in the near future.
- 🔴 **High Priority** — Games I want to prioritise.

## 🖱️ Drag-and-Drop Functionality

The application uses the HTML Drag and Drop API to allow users to move game cards between different categories.

| Event | Purpose |
|---|---|
| `dragstart` | Detect when a game card starts being dragged |
| `dragend` | Remove dragging styles when dragging finishes |
| `dragover` | Allow game cards to be dropped into columns |
| `dragleave` | Remove column hover styling |
| `drop` | Move game cards into their selected columns |

The updated board is saved to LocalStorage after a game is moved.

## 📚 What I Learned

- Refactoring and adapting code from an existing project
- Reusing existing application logic for a different purpose
- Maintaining consistent naming conventions
- DOM manipulation
- JavaScript event handling and event delegation
- Implementing drag-and-drop functionality
- Saving and retrieving data using LocalStorage
- Creating and updating HTML elements dynamically
- Input validation
- Responsive web design
- Debugging and testing JavaScript functionality
- Improving user interface design
- Handling dragstart, dragend, dragover, dragleave and drop events

## 📷 Screenshot

<img width="1917" height="868" alt="image" src="https://github.com/user-attachments/assets/e8a7c3c5-72fa-4544-90fd-ac94dae08da8" />


## 🔄 Code Refactoring

This project was adapted from my existing Trello Clone. Instead of rebuilding the entire application from scratch, I reused existing application logic and modified it to suit a different purpose.

The refactoring process involved:

- Renaming HTML IDs and CSS classes
- Updating JavaScript selectors
- Changing the original Kanban categories
- Redesigning the user interface
- Improving game card layouts
- Implementing edit functionality
- Updating LocalStorage identifiers
- Improving code readability and organisation

## 🚀 Getting Started

1. Clone or download this repository.
2. Open the project in Visual Studio Code.
3. Open `index.html` in a web browser or use the Live Server extension.
4. Start adding and organising your games.

## 🔮 Future Improvements

- [ ] Game counters for each column
- [ ] Duplicate game validation
- [ ] Game title search functionality
- [ ] Priority filtering
- [ ] Delete confirmation messages
- [ ] Platform selection

## 👨‍💻 Author

Made by **Shaurya Parmar** ☕

