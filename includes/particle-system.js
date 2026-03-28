// Particle System - Creates smooth, random, infinite particles
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
});

function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-system';
    hero.appendChild(particleContainer);
    
    function spawnParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size between 2-4px (less variation)
        const size = Math.random() * 2 + 2;
        
        // Random position across the hero
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        // Random opacity
        const opacity = Math.random() * 0.6 + 0.2;
        
        // Random animation duration (1.5-3.5 seconds) - 1.4x faster
        const duration = Math.random() * 2 + 1.5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${opacity});
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            animation: particleRise ${duration}s linear infinite;
            filter: blur(1px);
            box-shadow: 0 0 ${size * 2}px rgba(255, 255, 255, ${opacity * 0.5});
        `;
        
        particleContainer.appendChild(particle);
        
        // Remove particle after animation to prevent memory leaks
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }
    
    // Spawn particles continuously at random intervals
    function startSpawning() {
        // Spawn 2-6 particles at random intervals - 2x count
        const spawn = () => {
            const count = Math.floor(Math.random() * 5) + 2;
            for (let i = 0; i < count; i++) {
                setTimeout(spawnParticle, Math.random() * 200);
            }
            // Schedule next spawn batch
            setTimeout(spawn, Math.random() * 500 + 200);
        };
        spawn();
    }
    
    // Start with some initial particles - 2x count
    for (let i = 0; i < 30; i++) {
        setTimeout(spawnParticle, Math.random() * 1000);
    }
    
    // Start continuous spawning after initial particles
    setTimeout(startSpawning, 1500);
}