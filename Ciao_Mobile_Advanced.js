// Mobile Advanced Script with Dual Function Buttons

// Example button structure
// Short tap will trigger one function, long press will trigger another

const button = document.getElementById('myButton');

let longPressTimeout;

// Function to execute on short tap
button.addEventListener('click', function() {
    // Your short tap function logic here
    console.log('Button tapped!');
});

// Function to execute on long press
button.addEventListener('mousedown', function() {
    longPressTimeout = setTimeout(() => {
        console.log('Button long pressed!');
        // Your long press logic here
    }, 500); // Adjust time for long press duration
});

button.addEventListener('mouseup', function() {
    clearTimeout(longPressTimeout);
});

button.addEventListener('mouseleave', function() {
    clearTimeout(longPressTimeout);
});