
/**
 * Monster Math - Game Logic
 * Designed for 3-year-olds (Simple, Forgiving, Engaging)
 */

class AudioController {
    constructor() {
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playTone(freq, type, duration) {
        if (!this.ctx) this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type; // 'sine', 'square', 'triangle'
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        
        gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    playPop() {
        // "Bloop" sound
        this.playTone(400, 'sine', 0.1);
        setTimeout(() => this.playTone(600, 'sine', 0.1), 50);
    }

    playEat() {
        // Crunch/Gulp sound simulation
        this.playTone(200, 'sawtooth', 0.1);
        setTimeout(() => this.playTone(150, 'square', 0.15), 50);
    }

    playWin() {
        // Simple major arpeggio
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C Major
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, 'sine', 0.3), i * 150);
        });
    }
}

class ConfettiSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.active = false;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    start() {
        this.active = true;
        this.particles = [];
        const colors = ['#FF6F91', '#88D498', '#4DD0E1', '#FFF9C4', '#D4A373'];
        
        for(let i=0; i<150; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height - this.canvas.height,
                vx: Math.random() * 4 - 2,
                vy: Math.random() * 5 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 10 + 5,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5
            });
        }
        this.animate();
    }

    stop() {
        this.active = false;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    animate() {
        if (!this.active) return;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(p => {
            p.y += p.vy;
            p.x += p.vx;
            p.rotation += p.rotationSpeed;
            
            // Reset if falls off screen
            if (p.y > this.canvas.height) {
                p.y = -20;
                p.x = Math.random() * this.canvas.width;
            }

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation * Math.PI / 180);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            this.ctx.restore();
        });

        requestAnimationFrame(() => this.animate());
    }
}

class MonsterGame {
    constructor() {
        this.currentNumber = 5; // Default start
        this.audio = new AudioController();
        this.confetti = new ConfettiSystem('confetti-canvas');
        
        this.els = {
            targetNumber: document.getElementById('target-number'),
            monster: document.getElementById('monster'),
            mouth: document.getElementById('monster-mouth'),
            sourceCookie: document.getElementById('draggable-cookie'),
            feedback: document.getElementById('feedback-overlay'),
            targetBubble: document.getElementById('target-bubble')
        };

        this.dragState = {
            active: false,
            currentDragEl: null,
            offsetX: 0,
            offsetY: 0
        };

        this.init();
    }

    init() {
        this.resetGame(Math.floor(Math.random() * 5) + 1); // 1-5 random
        this.addListeners();
    }

    resetGame(num) {
        this.currentNumber = num;
        this.els.targetNumber.innerText = this.currentNumber;
        this.els.feedback.classList.remove('show');
        this.confetti.stop();
        
        // Re-trigger bounce animation
        this.els.targetBubble.classList.remove('bounce-in');
        void this.els.targetBubble.offsetWidth; // Trigger reflow
        this.els.targetBubble.classList.add('bounce-in');
    }

    addListeners() {
        // Touch/Mouse Start on the Source Cookie
        const startHandler = (e) => this.handleDragStart(e);
        
        this.els.sourceCookie.addEventListener('mousedown', startHandler);
        this.els.sourceCookie.addEventListener('touchstart', startHandler, { passive: false });

        // Global Move/End listeners
        window.addEventListener('mousemove', (e) => this.handleDragMove(e));
        window.addEventListener('touchmove', (e) => this.handleDragMove(e), { passive: false });
        
        window.addEventListener('mouseup', (e) => this.handleDragEnd(e));
        window.addEventListener('touchend', (e) => this.handleDragEnd(e));
    }

    getEventPos(e) {
        if (e.touches && e.touches.length > 0) {
            return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
        return { x: e.clientX, y: e.clientY };
    }

    handleDragStart(e) {
        e.preventDefault(); // Prevent default touch behavior
        this.audio.init(); // Ensure audio context is ready
        this.audio.playPop();

        const pos = this.getEventPos(e);
        
        // Create a clone to drag
        const clone = this.els.sourceCookie.cloneNode(true);
        clone.classList.add('dragging-clone');
        clone.removeAttribute('id'); // Remove duplicate ID
        document.body.appendChild(clone);

        // Center clone on finger
        const rect = clone.getBoundingClientRect();
        this.dragState = {
            active: true,
            currentDragEl: clone,
            offsetX: rect.width / 2,
            offsetY: rect.height / 2
        };

        this.updateDragPosition(pos.x, pos.y);
        
        // Visual feedback on monster
        this.els.monster.classList.remove('breathing');
    }

    handleDragMove(e) {
        if (!this.dragState.active) return;
        e.preventDefault();
        
        const pos = this.getEventPos(e);
        this.updateDragPosition(pos.x, pos.y);

        // Simple proximity check for Monster mouth (open wider?)
        // Optional polish
    }

    updateDragPosition(x, y) {
        const el = this.dragState.currentDragEl;
        if (el) {
            el.style.left = `${x - this.dragState.offsetX}px`;
            el.style.top = `${y - this.dragState.offsetY}px`;
        }
    }

    handleDragEnd(e) {
        if (!this.dragState.active) return;

        const clone = this.dragState.currentDragEl;
        const mouthRect = this.els.mouth.getBoundingClientRect();
        const cookieRect = clone.getBoundingClientRect();

        // Check Collision (Center of cookie inside mouth rect)
        const cookieCenter = {
            x: cookieRect.left + cookieRect.width / 2,
            y: cookieRect.top + cookieRect.height / 2
        };

        // Increase hitbox by 40px on all sides for easier eating
        const tolerance = 40;

        const isInside = (
            cookieCenter.x >= mouthRect.left - tolerance &&
            cookieCenter.x <= mouthRect.right + tolerance &&
            cookieCenter.y >= mouthRect.top - tolerance &&
            cookieCenter.y <= mouthRect.bottom + tolerance
        );

        if (isInside) {
            this.eatCookie(clone);
        } else {
            this.returnCookie(clone);
        }

        this.dragState.active = false;
        this.dragState.currentDragEl = null;
        this.els.monster.classList.add('breathing');
    }

    eatCookie(clone) {
        this.audio.playEat();
        
        // Animate Cookie entering mouth
        clone.style.transform = 'scale(0)';
        clone.style.transition = 'transform 0.2s';
        
        // Animate Monster
        this.els.monster.classList.add('eating');
        setTimeout(() => this.els.monster.classList.remove('eating'), 300);

        // Update Logic
        setTimeout(() => {
            clone.remove();
            this.updateCount();
        }, 200);
    }

    returnCookie(clone) {
        // "Zero Punishment": Just fade out/slide back.
        // For simplicity in MVP, we just scale it down and remove it, 
        // effectively "returning" it to the infinite pile.
        clone.style.transition = 'all 0.3s ease-out';
        clone.style.opacity = '0';
        clone.style.transform = 'scale(0.5)';
        setTimeout(() => clone.remove(), 300);
    }

    updateCount() {
        this.currentNumber--;
        this.els.targetNumber.innerText = this.currentNumber;
        
        // Bounce the number
        this.els.targetBubble.classList.remove('bounce-in');
        void this.els.targetBubble.offsetWidth; 
        this.els.targetBubble.classList.add('bounce-in');

        if (this.currentNumber <= 0) {
            this.handleWin();
        }
    }

    handleWin() {
        this.audio.playWin();
        this.confetti.start();
        this.els.feedback.classList.add('show');
        
        // Auto Restart after 4 seconds
        setTimeout(() => {
            this.resetGame(Math.floor(Math.random() * 5) + 1);
        }, 4000);
    }
}

// Start Game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.game = new MonsterGame();
});
