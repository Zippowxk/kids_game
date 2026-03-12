
/**
 * Starry Trace - Game Logic
 */

// 1. Letter Path Data
// Coordinates are normalized (0-100), will be scaled to screen size
const LETTER_DATA = {
    'A': {
        strokes: [
            [{x: 50, y: 15}, {x: 20, y: 85}], 
            [{x: 50, y: 15}, {x: 80, y: 85}], 
            [{x: 30, y: 60}, {x: 70, y: 60}]
        ],
        reward: { icon: '🍎', text: 'A is for Apple!' }
    },
    'B': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}], 
            [{x: 30, y: 15}, {x: 60, y: 15}, {x: 70, y: 30}, {x: 60, y: 50}, {x: 30, y: 50}], 
            [{x: 30, y: 50}, {x: 65, y: 50}, {x: 75, y: 70}, {x: 65, y: 85}, {x: 30, y: 85}]
        ],
        reward: { icon: '🦋', text: 'B is for Butterfly!' }
    },
    'C': {
        strokes: [
            [{x: 80, y: 25}, {x: 50, y: 15}, {x: 20, y: 50}, {x: 50, y: 85}, {x: 80, y: 75}]
        ],
        reward: { icon: '🍰', text: 'C is for Cake!' }
    },
    'D': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}],
            [{x: 30, y: 15}, {x: 70, y: 30}, {x: 70, y: 70}, {x: 30, y: 85}]
        ],
        reward: { icon: '🐶', text: 'D is for Dog!' }
    },
    'E': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}],
            [{x: 30, y: 15}, {x: 80, y: 15}],
            [{x: 30, y: 50}, {x: 70, y: 50}],
            [{x: 30, y: 85}, {x: 80, y: 85}]
        ],
        reward: { icon: '🐘', text: 'E is for Elephant!' }
    },
    'F': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}],
            [{x: 30, y: 15}, {x: 80, y: 15}],
            [{x: 30, y: 50}, {x: 70, y: 50}]
        ],
        reward: { icon: '🦊', text: 'F is for Fox!' }
    },
    'G': {
        strokes: [
            [{x: 80, y: 25}, {x: 50, y: 15}, {x: 20, y: 50}, {x: 50, y: 85}, {x: 80, y: 75}],
            [{x: 80, y: 55}, {x: 50, y: 55}]
        ],
        reward: { icon: '🦒', text: 'G is for Giraffe!' }
    },
    'H': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}],
            [{x: 70, y: 15}, {x: 70, y: 85}],
            [{x: 30, y: 50}, {x: 70, y: 50}]
        ],
        reward: { icon: '🐎', text: 'H is for Horse!' }
    },
    'I': {
        strokes: [
            [{x: 50, y: 15}, {x: 50, y: 85}],
            [{x: 30, y: 15}, {x: 70, y: 15}],
            [{x: 30, y: 85}, {x: 70, y: 85}]
        ],
        reward: { icon: '🍦', text: 'I is for Ice Cream!' }
    },
    'J': {
        strokes: [
            [{x: 30, y: 15}, {x: 70, y: 15}],
            [{x: 50, y: 15}, {x: 50, y: 70}, {x: 30, y: 80}]
        ],
        reward: { icon: '🧃', text: 'J is for Juice!' }
    },
    'K': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}],
            [{x: 70, y: 15}, {x: 30, y: 50}],
            [{x: 30, y: 50}, {x: 70, y: 85}]
        ],
        reward: { icon: '🪁', text: 'K is for Kite!' }
    },
    'L': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}],
            [{x: 30, y: 85}, {x: 80, y: 85}]
        ],
        reward: { icon: '🦁', text: 'L is for Lion!' }
    },
    'M': {
        strokes: [
            [{x: 20, y: 85}, {x: 20, y: 15}],
            [{x: 20, y: 15}, {x: 50, y: 60}],
            [{x: 50, y: 60}, {x: 80, y: 15}],
            [{x: 80, y: 15}, {x: 80, y: 85}]
        ],
        reward: { icon: '🐵', text: 'M is for Monkey!' }
    },
    'N': {
        strokes: [
            [{x: 30, y: 85}, {x: 30, y: 15}],
            [{x: 30, y: 15}, {x: 70, y: 85}],
            [{x: 70, y: 85}, {x: 70, y: 15}]
        ],
        reward: { icon: '👃', text: 'N is for Nose!' }
    },
    'O': {
        strokes: [
            [{x: 50, y: 15}, {x: 20, y: 50}, {x: 50, y: 85}, {x: 80, y: 50}, {x: 50, y: 15}]
        ],
        reward: { icon: '🍊', text: 'O is for Orange!' }
    },
    'P': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}],
            [{x: 30, y: 15}, {x: 70, y: 15}, {x: 70, y: 50}, {x: 30, y: 50}]
        ],
        reward: { icon: '🐼', text: 'P is for Panda!' }
    },
    'Q': {
        strokes: [
            [{x: 50, y: 15}, {x: 20, y: 50}, {x: 50, y: 85}, {x: 80, y: 50}, {x: 50, y: 15}],
            [{x: 60, y: 60}, {x: 80, y: 85}]
        ],
        reward: { icon: '👸', text: 'Q is for Queen!' }
    },
    'R': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 85}],
            [{x: 30, y: 15}, {x: 70, y: 15}, {x: 70, y: 50}, {x: 30, y: 50}],
            [{x: 30, y: 50}, {x: 70, y: 85}]
        ],
        reward: { icon: '🐰', text: 'R is for Rabbit!' }
    },
    'S': {
        strokes: [
            [{x: 80, y: 20}, {x: 50, y: 15}, {x: 30, y: 30}, {x: 70, y: 60}, {x: 50, y: 85}, {x: 20, y: 75}]
        ],
        reward: { icon: '⭐', text: 'S is for Star!' }
    },
    'T': {
        strokes: [
            [{x: 20, y: 15}, {x: 80, y: 15}],
            [{x: 50, y: 15}, {x: 50, y: 85}]
        ],
        reward: { icon: '🐯', text: 'T is for Tiger!' }
    },
    'U': {
        strokes: [
            [{x: 30, y: 15}, {x: 30, y: 70}, {x: 50, y: 85}, {x: 70, y: 70}, {x: 70, y: 15}]
        ],
        reward: { icon: '🦄', text: 'U is for Unicorn!' }
    },
    'V': {
        strokes: [
            [{x: 20, y: 15}, {x: 50, y: 85}],
            [{x: 50, y: 85}, {x: 80, y: 15}]
        ],
        reward: { icon: '🎻', text: 'V is for Violin!' }
    },
    'W': {
        strokes: [
            [{x: 20, y: 15}, {x: 35, y: 85}],
            [{x: 35, y: 85}, {x: 50, y: 40}],
            [{x: 50, y: 40}, {x: 65, y: 85}],
            [{x: 65, y: 85}, {x: 80, y: 15}]
        ],
        reward: { icon: '🍉', text: 'W is for Watermelon!' }
    },
    'X': {
        strokes: [
            [{x: 20, y: 15}, {x: 80, y: 85}],
            [{x: 80, y: 15}, {x: 20, y: 85}]
        ],
        reward: { icon: '📦', text: 'X is for Box!' }
    },
    'Y': {
        strokes: [
            [{x: 20, y: 15}, {x: 50, y: 50}],
            [{x: 80, y: 15}, {x: 50, y: 50}],
            [{x: 50, y: 50}, {x: 50, y: 85}]
        ],
        reward: { icon: '🚤', text: 'Y is for Yacht!' }
    },
    'Z': {
        strokes: [
            [{x: 20, y: 15}, {x: 80, y: 15}],
            [{x: 80, y: 15}, {x: 20, y: 85}],
            [{x: 20, y: 85}, {x: 80, y: 85}]
        ],
        reward: { icon: '🦓', text: 'Z is for Zebra!' }
    }
};

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 5 + 2;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.life = 1.0;
        this.decay = Math.random() * 0.03 + 0.01;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.size *= 0.95;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class TraceGame {
    constructor() {
        this.canvas = document.getElementById('trace-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.currentLetter = 'A';
        this.scale = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        
        this.isDrawing = false;
        this.currentStrokeIndex = 0;
        this.completedStrokes = []; // Store imageData or points of completed strokes
        
        // Tracking state
        this.currentPath = []; // User's current drawing points
        this.targetPoints = []; // Target points for current stroke
        this.nextTargetIndex = 0;

        this.init();
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        this.loadLetter('A');
        this.addListeners();
        this.loop();
    }

    init() {
        // UI Generation: A-Z
        const controls = document.getElementById('controls');
        
        // Reset Button (First)
        const resetBtn = document.createElement('button');
        resetBtn.id = 'reset-btn';
        resetBtn.innerText = '↺';
        resetBtn.addEventListener('click', () => this.loadLetter(this.currentLetter));
        controls.appendChild(resetBtn);

        // Letters A-Z
        Object.keys(LETTER_DATA).forEach(char => {
            const btn = document.createElement('button');
            btn.className = 'letter-btn';
            btn.dataset.letter = char;
            btn.innerText = char;
            if (char === 'A') btn.classList.add('active');
            
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.letter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.loadLetter(char);
            });
            controls.appendChild(btn);
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        // Calculate drawing area (centered, 80% of min dimension)
        const minDim = Math.min(this.canvas.width, this.canvas.height);
        this.scale = (minDim * 0.6) / 100; // Letter data is 0-100
        this.offsetX = (this.canvas.width - 100 * this.scale) / 2;
        this.offsetY = (this.canvas.height - 100 * this.scale) / 2;
        
        // Re-calculate target points if resizing during play
        if (this.currentLetter) this.prepareStrokeTargets();
    }

    loadLetter(char) {
        this.currentLetter = char;
        this.currentStrokeIndex = 0;
        this.completedStrokes = [];
        this.currentPath = [];
        this.particles = [];
        this.isDrawing = false;
        
        this.prepareStrokeTargets();
        
        // UI Update
        document.getElementById('instruction-text').innerText = `Let's write ${char}!`;
        document.getElementById('instruction-text').style.display = 'block';
        document.getElementById('reward-container').classList.add('hidden');
    }

    prepareStrokeTargets() {
        const data = LETTER_DATA[this.currentLetter];
        if (!data || this.currentStrokeIndex >= data.strokes.length) return;

        const rawPoints = data.strokes[this.currentStrokeIndex];
        this.targetPoints = [];
        
        // Interpolate points to create dense targets for smoother tracking
        for (let i = 0; i < rawPoints.length - 1; i++) {
            const p1 = this.transformPoint(rawPoints[i]);
            const p2 = this.transformPoint(rawPoints[i+1]);
            const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
            const steps = Math.ceil(dist / 10); // One target every 10px
            
            for (let j = 0; j <= steps; j++) {
                const t = j / steps;
                this.targetPoints.push({
                    x: p1.x + (p2.x - p1.x) * t,
                    y: p1.y + (p2.y - p1.y) * t
                });
            }
        }
        this.nextTargetIndex = 0;
    }

    transformPoint(p) {
        return {
            x: p.x * this.scale + this.offsetX,
            y: p.y * this.scale + this.offsetY
        };
    }

    addListeners() {
        const start = (e) => {
            e.preventDefault();
            this.isDrawing = true;
            this.handleInput(e);
        };
        const move = (e) => {
            e.preventDefault();
            if (this.isDrawing) this.handleInput(e);
        };
        const end = (e) => {
            this.isDrawing = false;
            this.checkStrokeCompletion();
        };

        this.canvas.addEventListener('mousedown', start);
        this.canvas.addEventListener('mousemove', move);
        this.canvas.addEventListener('mouseup', end);
        
        this.canvas.addEventListener('touchstart', start, {passive: false});
        this.canvas.addEventListener('touchmove', move, {passive: false});
        this.canvas.addEventListener('touchend', end);
    }

    handleInput(e) {
        const pos = this.getEventPos(e);
        
        // Particle effect
        this.spawnParticles(pos.x, pos.y);

        // Check if near current target point
        if (this.nextTargetIndex < this.targetPoints.length) {
            const target = this.targetPoints[this.nextTargetIndex];
            const dist = Math.hypot(pos.x - target.x, pos.y - target.y);
            
            // Tolerance radius 40px
            if (dist < 40) {
                // Snap visual path to target
                this.currentPath.push(target);
                this.nextTargetIndex++;
                
                // Play sound every 5 points
                if (this.nextTargetIndex % 5 === 0) {
                    this.playSparkleSound();
                }
            }
        }
    }

    getEventPos(e) {
        if (e.touches && e.touches.length > 0) {
            return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
        return { x: e.clientX, y: e.clientY };
    }

    checkStrokeCompletion() {
        // If > 90% of targets reached, mark stroke as complete
        if (this.nextTargetIndex > this.targetPoints.length * 0.9) {
            // Save this stroke
            this.completedStrokes.push([...this.targetPoints]); // Use targets for perfect shape
            this.currentStrokeIndex++;
            this.currentPath = [];
            
            if (this.currentStrokeIndex >= LETTER_DATA[this.currentLetter].strokes.length) {
                this.handleLetterComplete();
            } else {
                this.prepareStrokeTargets();
            }
        } else {
            // Failed, reset stroke
            this.currentPath = [];
            this.nextTargetIndex = 0;
        }
    }

    handleLetterComplete() {
        const data = LETTER_DATA[this.currentLetter];
        
        // Show reward
        const reward = document.getElementById('reward-container');
        document.getElementById('reward-icon').innerText = data.reward.icon;
        document.getElementById('reward-text').innerText = data.reward.text;
        
        document.getElementById('instruction-text').style.display = 'none';
        reward.classList.remove('hidden');
        
        // Burst particles everywhere
        for(let i=0; i<50; i++) {
            this.spawnParticles(
                this.canvas.width/2 + (Math.random()-0.5)*200,
                this.canvas.height/2 + (Math.random()-0.5)*200
            );
        }
        
        this.playWinSound();
    }

    spawnParticles(x, y) {
        const colors = ['#FACC15', '#FFF', '#60A5FA', '#F472B6'];
        for(let i=0; i<3; i++) {
            this.particles.push(new Particle(
                x, y, 
                colors[Math.floor(Math.random() * colors.length)]
            ));
        }
    }

    playSparkleSound() {
        // Simple high pitch beep
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(800 + Math.random() * 400, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
    }

    playWinSound() {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((f, i) => {
            setTimeout(() => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, ctx.currentTime);
                gain.gain.setValueAtTime(0.1, ctx.currentTime);
                gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start();
                osc.stop(ctx.currentTime + 0.3);
            }, i * 150);
        });
    }

    loop() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 1. Draw Background Guides (Current Letter)
        if (this.currentStrokeIndex < LETTER_DATA[this.currentLetter].strokes.length) {
            this.drawGuide(this.currentStrokeIndex);
        }

        // 2. Draw Completed Strokes
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.lineWidth = 20;
        this.ctx.strokeStyle = '#FACC15'; // Gold
        
        this.completedStrokes.forEach(path => {
            this.drawPath(path);
        });

        // 3. Draw Current Active Path
        if (this.currentPath.length > 0) {
            this.ctx.strokeStyle = '#60A5FA'; // Blue while drawing
            this.drawPath(this.currentPath);
        }

        // 4. Update & Draw Particles
        this.particles = this.particles.filter(p => p.life > 0);
        this.particles.forEach(p => {
            p.update();
            p.draw(this.ctx);
        });

        requestAnimationFrame(() => this.loop());
    }

    drawGuide(strokeIndex) {
        const data = LETTER_DATA[this.currentLetter];
        const rawPoints = data.strokes[strokeIndex];
        
        this.ctx.beginPath();
        const p0 = this.transformPoint(rawPoints[0]);
        this.ctx.moveTo(p0.x, p0.y);
        
        for(let i=1; i<rawPoints.length; i++) {
            const p = this.transformPoint(rawPoints[i]);
            this.ctx.lineTo(p.x, p.y);
        }
        
        this.ctx.lineWidth = 30;
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.stroke();

        // Draw start/end dots
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        for(let i=0; i<rawPoints.length; i++) {
            const p = this.transformPoint(rawPoints[i]);
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, 10, 0, Math.PI*2);
            this.ctx.fill();
        }
    }

    drawPath(points) {
        if (points.length < 2) return;
        this.ctx.beginPath();
        this.ctx.moveTo(points[0].x, points[0].y);
        for(let i=1; i<points.length; i++) {
            this.ctx.lineTo(points[i].x, points[i].y);
        }
        this.ctx.stroke();
    }
}

// Start
window.onload = () => new TraceGame();
