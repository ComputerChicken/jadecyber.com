function buildBinaryBackground() {
    const binaryRainContainer = document.getElementById('binary-rain');

    if (!binaryRainContainer) return;

    binaryRainContainer.replaceChildren();

    const cellWidth = 100;
    const cellHeight = 100;
    const columns = Math.ceil(window.innerWidth / cellWidth);
    const rows = Math.ceil(window.innerHeight / cellHeight);

    const fragment = document.createDocumentFragment();

    for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
            const span = document.createElement('span');
            span.classList.add('binary-digit');
            span.textContent = (row + column) % 2 === 0 ? '1' : '0';
            span.style.left = `${column * cellWidth + Math.random() * cellWidth}px`;
            span.style.top = `${row * cellHeight + Math.random() * cellHeight}px`;
            span.style.fontSize = `${0.9 + ((row + column) % 3) * 0.12}rem`;
            span.style.animationDuration = `${0.45 + ((row + column) % 4) * 0.1}s`;
            span.style.animationDelay = `-${(row * columns + column) * 0.01}s`;
            span.style.opacity = `${0.35 + ((row + column) % 5) * 0.1}`;
            fragment.appendChild(span);
        }
    }
    binaryRainContainer.appendChild(fragment);
}

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

buildBinaryBackground();

const handleResize = debounce(buildBinaryBackground, 100);
window.addEventListener('resize', handleResize);