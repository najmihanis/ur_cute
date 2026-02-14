const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const question = document.getElementById('question');
const gif = document.getElementById('valentine-gif');
const buttonsContainer = document.querySelector('.buttons');

// Array of 10 phrases for the "No" button
const noPhrases = [
    "No",
    "Are you sure?",
    "What if I asked really nicely?",
    "Pretty please?",
    "With a chocolate on top?",
    "What about a matcha latte?",
    "PLEASE POOKIE",
    "But we'd be so cute together!",
    "I am going to cry...",
    "You're breaking my heart ;(",
    "Okay fine, I will stop asking...",
    "Just kidding, PLEASE SAY YES!"
];

let noCount = 0;

noBtn.addEventListener('click', () => {
    noCount++;
    
    // 1. Change the text of the "No" button
    // Math.min ensures we don't go out of bounds of the array
    const phraseIndex = Math.min(noCount, noPhrases.length - 1);
    noBtn.innerText = noPhrases[phraseIndex];

    // 2. Increase the size of the "Yes" button
    const currentFontSize = window.getComputedStyle(yesBtn).getPropertyValue('font-size');
    const newSize = parseFloat(currentFontSize) * 1.4; // Increases size by 40% each click
    
    yesBtn.style.fontSize = `${newSize}px`;
    yesBtn.style.padding = `${newSize * 0.5}px ${newSize}px`;

    // 3. Once it gets big enough, change the layout so it takes up the screen properly
    if (noCount >= 5) {
        buttonsContainer.style.flexDirection = 'column'; // Stacks buttons vertically
        yesBtn.style.width = '90vw'; // Forces button to be 90% of screen width
    }
});

yesBtn.addEventListener('click', () => {
    // When they finally say yes, change the GIF, text, and hide the buttons
    question.innerText = "Yay! I knew you'd say yes! ❤️";
    gif.src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"; // Happy GIF
    
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
});