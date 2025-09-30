// Array of text lines to cycle through
const textLines = [
    "welcome to mangarakau.site",
    "site under construction",
    "weather, tides, road conditions, and more",
    "contact admin, re any questions",
    "also any requests, suggestions etc",
    "reports on any changes to environmental conditions",
    ""
];

// Configuration for typing behavior
const config = {
    typingSpeedMin: 20,      // Minimum ms between characters (faster typing)
    typingSpeedMax: 75,     // Maximum ms between characters (slower typing)
    deleteSpeedMin: 1,      // Minimum ms between deletions (faster)
    deleteSpeedMax: 40,      // Maximum ms between deletions (slower)
    pauseAfterTyping: 4000,  // Pause after completing a line (ms)
    pauseAfterDeleting: 2000  // Pause after deleting before typing next line (ms)
};

// Get the logo element
const logoElement = document.querySelector('.logo');

// Track current state
let currentLineIndex = 0;
let isDeleting = false;
let currentText = '';

/**
 * Returns a random typing speed to simulate human variation
 * @param {number} min - Minimum delay in ms
 * @param {number} max - Maximum delay in ms
 * @returns {number} Random delay between min and max
 */
function getRandomSpeed(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Main typing effect function
 * Handles both typing and deleting with realistic timing
 */
function typeEffect() {
    // Get the full text we're working towards
    const fullText = textLines[currentLineIndex];
    
    // Determine if we're typing or deleting
    if (isDeleting) {
        // Remove one character
        currentText = fullText.substring(0, currentText.length - 1);
    } else {
        // Add one character
        currentText = fullText.substring(0, currentText.length + 1);
    }
    
    // Update the display (remove cursor by setting textContent directly)
    logoElement.textContent = currentText;
    
    // Determine the speed for the next character
    let speed;
    
    if (isDeleting) {
        // Use faster speed when deleting
        speed = getRandomSpeed(config.deleteSpeedMin, config.deleteSpeedMax);
    } else {
        // Use variable speed when typing to mimic human typing
        speed = getRandomSpeed(config.typingSpeedMin, config.typingSpeedMax);
    }
    
    // Check if we've finished typing the current line
    if (!isDeleting && currentText === fullText) {
        // Pause before starting to delete
        speed = config.pauseAfterTyping;
        isDeleting = true;
    }
    // Check if we've finished deleting
    else if (isDeleting && currentText === '') {
        // Move to next line
        isDeleting = false;
        currentLineIndex++;
        
        // Loop back to start if we've reached the end
        if (currentLineIndex >= textLines.length) {
            currentLineIndex = 0;
        }
        
        // Pause before typing next line
        speed = config.pauseAfterDeleting;
    }
    
    // Schedule the next character
    setTimeout(typeEffect, speed);
}

// Start the typing effect when the page loads
// Small initial delay to ensure everything is loaded
setTimeout(typeEffect, 500);