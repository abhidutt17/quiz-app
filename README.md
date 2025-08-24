# Quiz App

A responsive and interactive quiz application built with HTML, CSS, and JavaScript. Test your knowledge with 10 diverse questions across various topics.

## Features

- **10 Diverse Questions**: Covering geography, science, history, and general knowledge
- **Interactive Interface**: Click to select answers with visual feedback
- **Score Tracking**: Real-time score updates
- **Navigation**: Previous and Next buttons for easy question navigation
- **Play Again**: Complete restart functionality to play the quiz multiple times
- **Responsive Design**: Works on desktop and mobile devices

## Screenshots

### Quiz Interface
![Quiz Interface](Images/Screenshot%202025-08-24%20at%2012.38.37%E2%80%AFpm.png)

### Answer Selection
![Answer Selection](Images/Screenshot%202025-08-24%20at%2012.38.49%E2%80%AFpm.png)

### Final Score Display
![Final Score](Images/Screenshot%202025-08-24%20at%2012.52.52%E2%80%AFpm.png)

## How to Use

1. Open `index.html` in your web browser
2. Read each question carefully
3. Click on your chosen answer
4. Click "Submit Answer" to check if you're correct
5. Use "Previous Question" and "Next Question" buttons to navigate
6. Complete all 10 questions to see your final score
7. Click "Play Again" to restart the quiz with a fresh score

## Technical Details

### File Structure
```
quiz-app/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # Quiz logic and functionality
├── README.md           # This documentation file
└── Images/             # Screenshots of the application
```

### Key Features Implemented

- **Question Management**: Dynamic loading of questions from a JavaScript array
- **Answer Validation**: Visual feedback for correct/incorrect answers
- **Score System**: Real-time scoring with proper reset functionality
- **Navigation Controls**: Smooth transition between questions
- **Play Again**: Complete quiz restart with preserved DOM structure

### Recent Fix
- **Fixed Play Again Button**: Previously only reset scores but now properly restarts the entire quiz by preserving the original DOM structure instead of replacing it

## Questions Included

1. Geography: Capital of France
2. Astronomy: Red Planet identification
3. Literature: Author of Romeo and Juliet
4. Biology: Largest mammal
5. Science: Photosynthesis gas absorption
6. History: Indian independence year
7. Chemistry: Water chemical symbol
8. Technology: Father of computers
9. Geography: Sahara Desert location
10. Mathematics: Square root of 64

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

- Add more question categories
- Implement difficulty levels
- Add timer functionality
- Include sound effects
- Add user authentication for score tracking
- Implement question shuffling

## License

This project is open source and available under the MIT License.
