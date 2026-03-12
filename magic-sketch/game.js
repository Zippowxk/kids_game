
/**
 * Magic Sketchbook - Core Engine
 */

// 1. Content Library (JSON)
const LEVELS = [ 
    { 
      "id": "circle", 
      "name": "Circle", 
      "path": "M 50,10 A 40,40 0 1,1 49.9,10 Z", 
      "color": "#FF5733",
      "soundFreq": [400, 600]
    }, 
    { 
      "id": "square", 
      "name": "Square", 
      "path": "M 20,20 L 80,20 L 80,80 L 20,80 Z", 
      "color": "#33FF57",
      "soundFreq": [450, 650]
    }, 
    { 
      "id": "triangle", 
      "name": "Triangle", 
      "path": "M 50,15 L 90,85 L 10,85 Z", 
      "color": "#3357FF",
      "soundFreq": [500, 700]
    }, 
    { 
      "id": "apple", 
      "name": "Apple", 
      "path": "M 50,30 C 30,30 15,45 15,65 C 15,90 35,95 50,95 C 65,95 85,90 85,65 C 85,45 70,30 50,30 M 50,30 L 50,15 M 50,30 Q 60,15 75,20", 
      "color": "#FF0000",
      "soundFreq": [400, 500]
    }, 
    { 
      "id": "banana", 
      "name": "Banana", 
      "path": "M 20,30 Q 50,20 80,80 Q 40,90 20,30", 
      "color": "#FFD700",
      "soundFreq": [600, 800]
    }, 
    { 
      "id": "pear", 
      "name": "Pear", 
      "path": "M 50,20 C 35,20 35,45 25,60 C 15,75 20,95 50,95 C 80,95 85,75 75,60 C 65,45 65,20 50,20", 
      "color": "#D1E231",
      "soundFreq": [550, 750]
    }, 
    { 
      "id": "fish", 
      "name": "Fish", 
      "path": "M 10,50 Q 40,10 80,50 Q 40,90 10,50 M 80,50 L 95,30 L 95,70 Z", 
      "color": "#1E90FF",
      "soundFreq": [300, 500]
    }, 
    { 
      "id": "cat_head", 
      "name": "Cat", 
      "path": "M 20,40 A 30,30 0 1,0 80,40 L 85,15 L 65,30 A 30,30 0 0,0 35,30 L 15,15 Z", 
      "color": "#FFA500",
      "soundFreq": [600, 900]
    }, 
    { 
      "id": "star", 
      "name": "Star", 
      "path": "M 50,10 L 61,40 L 93,40 L 67,60 L 77,90 L 50,70 L 23,90 L 33,60 L 7,40 L 39,40 Z", 
      "color": "#FFFF00",
      "soundFreq": [800, 1000]
    }, 
    { 
      "id": "heart", 
      "name": "Heart", 
      "path": "M 50,40 C 50,10 10,10 10,40 C 10,70 50,95 50,95 C 50,95 90,70 90,40 C 90,10 50,10 50,40", 
      "color": "#FF69B4",
      "soundFreq": [450, 650]
    }, 
    { 
      "id": "car", 
      "name": "Car", 
      "path": "M 10,70 L 10,50 L 30,50 L 40,30 L 70,30 L 80,50 L 95,50 L 95,70 Z M 25,70 A 8,8 0 1,1 25.1,70 M 75,70 A 8,8 0 1,1 75.1,70", 
      "color": "#808080",
      "soundFreq": [200, 400]
    }, 
    { 
      "id": "tree", 
      "name": "Tree", 
      "path": "M 40,95 L 60,95 L 60,70 L 85,70 L 50,15 L 15,70 L 40,70 Z", 
      "color": "#228B22",
      "soundFreq": [300, 400]
    } 
  ];

class AudioSystem {
    constructor() {
        this.ctx = null;
    }

    playTone(startFreq, endFreq) {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.frequency.setValueAtTime(startFreq, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(endFreq, this.ctx.currentTime + 0.1);
        
        gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.1);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.1);
    }

    playWin() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [523, 659, 783, 1046].forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.frequency.value = f;
            gain.gain.setValueAtTime(0.1, now + i*0.1);
            gain.gain.linearRampToValueAtTime(0, now + i*0.1 + 0.3);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i*0.1);
            osc.stop(now + i*0.1 + 0.3);
        });
    }
}

class SketchEngine {
    constructor() {
        this.currentLevelIdx = 0;
        this.pathPoints = []; // Pre-sampled points from SVG path
        this.drawnPoints = new Set(); // Indices of points that have been "filled"
        
        // DOM Elements
        this.canvas = document.getElementById('draw-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.svgPath = document.getElementById('target-path');
        this.samplerPath = document.getElementById('sampler-path'); // Hidden helper
        
        this.audio = new AudioSystem();
        this.isCompleted = false;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        this.initControls();
        this.loadLevel(0);
        this.startLoop();
    }

    initControls() {
        // Input Handling
        const handleInput = (e) => {
            e.preventDefault();
            if (this.isCompleted) return;
            const pos = this.getEventPos(e);
            this.processInput(pos.x, pos.y);
        };

        this.canvas.addEventListener('mousemove', (e) => e.buttons === 1 && handleInput(e));
        this.canvas.addEventListener('mousedown', handleInput);
        this.canvas.addEventListener('touchmove', handleInput, {passive: false});
        this.canvas.addEventListener('touchstart', handleInput, {passive: false});

        // Buttons
        document.getElementById('clear-btn').addEventListener('click', () => {
            this.resetDrawing();
        });
        document.getElementById('next-btn').addEventListener('click', () => {
            this.currentLevelIdx = (this.currentLevelIdx + 1) % LEVELS.length;
            this.loadLevel(this.currentLevelIdx);
        });
    }

    resize() {
        // Match canvas size to visual size
        const rect = document.getElementById('canvas-wrapper').getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.scaleRatio = this.canvas.width / 100; // SVG viewBox is 100x100
        
        // Re-render if level loaded
        if (this.pathPoints.length > 0) this.render();
    }

    loadLevel(idx) {
        const level = LEVELS[idx];
        this.isCompleted = false;
        
        // 1. Set SVG Path
        this.svgPath.setAttribute('d', level.path);
        this.svgPath.setAttribute('stroke', '#E0E0E0');
        this.svgPath.setAttribute('fill', 'none');
        this.svgPath.style.transform = ''; // Reset animations
        
        // 2. Use hidden path to sample points
        this.samplerPath.setAttribute('d', level.path);
        // Wait for DOM update to get correct length
        setTimeout(() => {
            this.samplePathPoints();
            this.resetDrawing();
        }, 0);
        
        // UI
        document.getElementById('feedback-overlay').classList.remove('show');
    }

    resetDrawing() {
        this.drawnPoints.clear();
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.isCompleted = false;
    }

    samplePathPoints() {
        this.pathPoints = [];
        const len = this.samplerPath.getTotalLength();
        // Sample every 0.5 SVG units (high resolution for 100x100)
        const step = 0.5; 
        
        for (let i = 0; i <= len; i += step) {
            const p = this.samplerPath.getPointAtLength(i);
            this.pathPoints.push({ x: p.x, y: p.y, filled: false });
        }
    }

    getEventPos(e) {
        const rect = this.canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    processInput(inputX, inputY) {
        // Convert input pos to SVG coordinates (0-100)
        const svgX = inputX / this.scaleRatio;
        const svgY = inputY / this.scaleRatio;
        
        const threshold = 10; // SVG units tolerance (relative to 100)
        let hasNewFill = false;

        // "Magnetic" Check: Find points close to input
        this.pathPoints.forEach((p, idx) => {
            if (this.drawnPoints.has(idx)) return; // Already filled

            const dist = Math.hypot(p.x - svgX, p.y - svgY);
            if (dist < threshold) {
                this.drawnPoints.add(idx);
                hasNewFill = true;
            }
        });

        if (hasNewFill) {
            this.render();
            this.checkCompletion();
            // Play sound occasionally
            if (this.drawnPoints.size % 20 === 0) { // Less frequent sound
                const level = LEVELS[this.currentLevelIdx];
                this.audio.playTone(level.soundFreq[0], level.soundFreq[1]);
            }
        }
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw the "Perfect" line based on drawnPoints
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.lineWidth = 5 * this.scaleRatio; // Thinner relative stroke
        
        // Gradient Brush
        const gradient = this.ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height);
        gradient.addColorStop(0, '#FFD700');
        gradient.addColorStop(0.5, '#FF6B6B');
        gradient.addColorStop(1, '#4ECDC4');
        this.ctx.strokeStyle = gradient;

        // We need to draw segments. Since drawnPoints might have gaps, we check continuity.
        this.ctx.beginPath();
        
        let isDrawingSegment = false;

        this.pathPoints.forEach((p, idx) => {
            if (this.drawnPoints.has(idx)) {
                const screenX = p.x * this.scaleRatio;
                const screenY = p.y * this.scaleRatio;

                if (!isDrawingSegment) {
                    this.ctx.moveTo(screenX, screenY);
                    isDrawingSegment = true;
                } else {
                    this.ctx.lineTo(screenX, screenY);
                }
            } else {
                // Gap in path
                if (isDrawingSegment) {
                    this.ctx.stroke();
                    this.ctx.beginPath();
                    isDrawingSegment = false;
                }
            }
        });

        if (isDrawingSegment) this.ctx.stroke();
    }

    checkCompletion() {
        const percent = this.drawnPoints.size / this.pathPoints.length;
        if (percent > 0.95 && !this.isCompleted) {
            this.completeLevel();
        }
    }

    completeLevel() {
        this.isCompleted = true;
        const level = LEVELS[this.currentLevelIdx];
        
        // 1. Clear Canvas (drawn lines)
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 2. Animate SVG Fill
        this.svgPath.setAttribute('fill', level.color);
        this.svgPath.setAttribute('stroke', level.color); // Hide gray border
        
        // 3. Audio & Feedback
        this.audio.playWin();
        document.getElementById('item-name').innerText = level.name;
        document.getElementById('feedback-overlay').classList.add('show');
    }

    startLoop() {
        // Optional: Continuous rendering loop if we add particles
    }
}

window.onload = () => new SketchEngine();
