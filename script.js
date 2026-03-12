document.addEventListener('DOMContentLoaded', () => {
    const counterValueElement = document.getElementById('counter-value');
    const incrementBtn = document.getElementById('increment-btn');
    const decrementBtn = document.getElementById('decrement-btn');
    const increment100Btn = document.getElementById('increment-100-btn');

    let count = 0;

    function updateCounterDisplay() {
        counterValueElement.textContent = count;
    }

    incrementBtn.addEventListener('click', () => {
        count++;
        updateCounterDisplay();
    });

    decrementBtn.addEventListener('click', () => {
        count--;
        updateCounterDisplay();
    });

    increment100Btn.addEventListener('click', () => {
        count += 100;
        updateCounterDisplay();
    });

    // Initial display update
    updateCounterDisplay();
});
