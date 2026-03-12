// Add subtle animation when page loads
document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    
    setTimeout(() => {
        card.style.opacity = '1';
    }, 100);
});

// Add floating lotus effect on click
document.addEventListener('click', function(e) {
    createLotus(e.clientX, e.clientY);
});

function createLotus(x, y) {
    const lotus = document.createElement('div');
    lotus.innerHTML = '🪷';
    lotus.style.position = 'fixed';
    lotus.style.left = x + 'px';
    lotus.style.top = y + 'px';
    lotus.style.fontSize = '20px';
    lotus.style.pointerEvents = 'none';
    lotus.style.animation = 'floatUp 1s ease-out forwards';
    lotus.style.zIndex = '1000';
    
    document.body.appendChild(lotus);
    
    setTimeout(() => {
        lotus.remove();
    }, 1000);
}

// Add floatUp animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-50px) scale(1.5);
        }
    }
`;
document.head.appendChild(style);

