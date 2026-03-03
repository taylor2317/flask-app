function menu() {
    console.log("Toggling menu visibility...");
    document.querySelectorAll('.navigation').forEach(element => {
        // Determine current display state
        const currentDisplay = element.style.display;
        const newDisplay = (currentDisplay === 'none' || currentDisplay === '') ? 'block' : 'none';
        
        // Apply the new display style
        element.style.display = newDisplay;

        // Log the change
        console.log(`Menu element toggled: ${element}, display set to: ${newDisplay}`);

        // re‑assign indices whenever menu is shown in case content changed
        if (newDisplay === 'block') {
            assignIndices();
        }
    });
}

// helper to assign sequential --index to any link or paragraph inside specified container
function assignIndices(containerSelector) {
    const elements = document.querySelectorAll(`${containerSelector} a, ${containerSelector} p`);
    elements.forEach((el, index) => {
        el.style.setProperty('--index', index);
    });
}

// initial assignment for both navigation and terminal
assignIndices('.navigation');
assignIndices('.terminal');

// adjust sizes on resize
window.addEventListener('resize', () => {
    document.querySelectorAll('.navigation, .terminal').forEach(fitContentFont);
});
