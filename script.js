function nextPage(pageNum) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page' + pageNum).classList.add('active');
}

function startJourney() {
    const nameInput = document.getElementById('userName').value;
    
    if (nameInput.trim() === "") {
        alert("Please enter a name! 😊");
        return;
    }

    // Naam ko next page par set karna
    document.getElementById('greeting').innerText = "For You, " + nameInput + "!";
    document.getElementById('displayName').innerText = nameInput;
    
    nextPage(2);
}

// Sparkle effect for page 3
document.getElementById('sparkle-zone').addEventListener('mousemove', (e) => {
    const sparkle = document.createElement('span');
    sparkle.innerText = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.pointerEvents = 'none';
    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.style.transition = '1.5s';
        sparkle.style.opacity = '0';
        sparkle.style.transform = 'translateY(-100px) rotate(360deg)';
        setTimeout(() => sparkle.remove(), 1500);
    }, 50);
});
