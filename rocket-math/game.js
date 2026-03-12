
class AudioSystem {
    constructor() {
        this.ctx = null;
        // Bind global unlock on first interaction
        const unlock = () => {
            this.init();
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume().then(() => {
                    console.log('Audio Context Resumed');
                });
            }
            window.removeEventListener('touchstart', unlock);
            window.removeEventListener('click', unlock);
        };
        window.addEventListener('touchstart', unlock, {passive: false});
        window.addEventListener('click', unlock);
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.ctx = new AudioContext();
            }
        }
    }

    ensureContext() {
        this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playTone(freq, type, duration, vol = 0.1) {
        this.ensureContext();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        
        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    playInject() {
        this.ensureContext();
        if (!this.ctx) return;

        // Coin sound (Mario style)
        // High B -> E
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(987.77, this.ctx.currentTime); // B5
        osc.frequency.setValueAtTime(1318.51, this.ctx.currentTime + 0.1); // E6
        
        gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.3);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.3);
    }

    playError() {
        // "Bump" sound
        this.ensureContext();
        if (!this.ctx) return;
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.2);
        
        gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.2);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.2);
    }

    playLaunch() {
        this.ensureContext();
        if (!this.ctx) return;
        
        // Power up / Launch Arpeggio
        const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98]; // C Major arpeggio up
        const duration = 0.1;
        
        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.08);
            
            gain.gain.setValueAtTime(0.1, this.ctx.currentTime + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + i * 0.08 + duration);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(this.ctx.currentTime + i * 0.08);
            osc.stop(this.ctx.currentTime + i * 0.08 + duration);
        });
    }
}

class RocketGame {
    constructor() {
        this.target = 5;
        this.current = 0;
        this.audio = new AudioSystem();
        
        this.els = {
            targetNum: document.getElementById('target-number'),
            currentFuelDisplay: document.getElementById('current-fuel-display'),
            fuelLiquid: document.getElementById('fuel-liquid'),
            rocketWrapper: document.getElementById('rocket-wrapper'),
            rocketFlame: document.getElementById('flame'),
            blocksContainer: document.getElementById('blocks-container'),
            msgOverlay: document.getElementById('message-overlay'),
            msgText: document.getElementById('message-text')
        };

        // Fuel tank dimensions (from SVG)
        // Rect y=100, height=200. Liquid fills from bottom (y=300).
        // Height 0 => y=300. Height 200 => y=100.
        this.tankMaxHeight = 200;
        this.tankBottomY = 300;

        this.init();
        this.initStars();
    }

    initStars() {
        const canvas = document.getElementById('star-canvas');
        const ctx = canvas.getContext('2d');
        
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        const stars = Array.from({length: 100}, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2,
            alpha: Math.random()
        }));

        const animate = () => {
            ctx.clearRect(0,0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            stars.forEach(star => {
                ctx.globalAlpha = star.alpha;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
                ctx.fill();
                star.alpha += (Math.random() - 0.5) * 0.05;
                if (star.alpha < 0) star.alpha = 0;
                if (star.alpha > 1) star.alpha = 1;
            });
            requestAnimationFrame(animate);
        };
        animate();
    }

    init() {
        this.resetLevel(Math.floor(Math.random() * 4) + 2); // 2-5
    }

    resetLevel(target) {
        this.target = target;
        this.current = 0;
        this.els.targetNum.innerText = this.target;
        this.updateFuelVisuals();
        this.spawnBlocks();
        
        // Use requestAnimationFrame for reliable state reset
        requestAnimationFrame(() => {
            this.els.rocketWrapper.style.transition = 'none';
            this.els.rocketWrapper.classList.remove('launching', 'shake-animation');
            this.els.rocketWrapper.style.transform = ''; 
            
            // Force Reflow
            void this.els.rocketWrapper.offsetWidth;

            requestAnimationFrame(() => {
                // Restore transition
                this.els.rocketWrapper.style.transition = '';
            });
        });

        this.els.rocketFlame.classList.add('hidden');
        this.els.msgOverlay.classList.remove('show');
    }

    spawnBlocks() {
        this.els.blocksContainer.innerHTML = '';
        // Provide blocks 1, 2, 3 always available
        [1, 2, 3].forEach(val => {
            const block = document.createElement('div');
            block.className = 'energy-block';
            block.dataset.value = val;
            block.innerText = val;
            this.addDragEvents(block);
            this.els.blocksContainer.appendChild(block);
        });
    }

    updateFuelVisuals() {
        const percentage = Math.min(this.current / this.target, 1);
        const height = percentage * this.tankMaxHeight;
        const newY = this.tankBottomY - height;
        
        // SVG animation for liquid
        this.els.fuelLiquid.setAttribute('height', height);
        this.els.fuelLiquid.setAttribute('y', newY);

        // Text display
        if (this.current > 0) {
            this.els.currentFuelDisplay.classList.remove('hidden');
            this.els.currentFuelDisplay.innerText = this.current;
        } else {
            this.els.currentFuelDisplay.classList.add('hidden');
        }
    }

    addDragEvents(el) {
        const start = (e) => {
            e.preventDefault();
            this.audio.init();
            const val = parseInt(el.dataset.value);
            this.handleDragStart(e, el, val);
        };
        
        el.addEventListener('mousedown', start);
        el.addEventListener('touchstart', start, {passive: false});
    }

    handleDragStart(e, originalEl, value) {
        const getPos = (ev) => ev.touches ? ev.touches[0] : ev;
        const startPos = getPos(e);

        const clone = originalEl.cloneNode(true);
        clone.classList.add('dragging-clone');
        document.body.appendChild(clone);

        const rect = originalEl.getBoundingClientRect();
        const offsetX = rect.width / 2;
        const offsetY = rect.height / 2;

        const move = (ev) => {
            ev.preventDefault();
            const pos = getPos(ev);
            clone.style.left = `${pos.clientX - offsetX}px`;
            clone.style.top = `${pos.clientY - offsetY}px`;
        };

        const end = (ev) => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('touchmove', move);
            window.removeEventListener('mouseup', end);
            window.removeEventListener('touchend', end);

            // Check collision with Rocket Wrapper
            const rocketRect = this.els.rocketWrapper.getBoundingClientRect();
            const cloneRect = clone.getBoundingClientRect();
            const cloneCenter = {
                x: cloneRect.left + cloneRect.width/2,
                y: cloneRect.top + cloneRect.height/2
            };

            if (cloneCenter.x >= rocketRect.left && 
                cloneCenter.x <= rocketRect.right && 
                cloneCenter.y >= rocketRect.top && 
                cloneCenter.y <= rocketRect.bottom) {
                
                this.addFuel(value);
                clone.remove();
            } else {
                // Fly back animation (simplified as remove)
                clone.style.transition = 'all 0.3s';
                clone.style.opacity = 0;
                setTimeout(() => clone.remove(), 300);
            }
        };

        window.addEventListener('mousemove', move);
        window.addEventListener('touchmove', move, {passive: false});
        window.addEventListener('mouseup', end);
        window.addEventListener('touchend', end);

        // Initial place
        clone.style.left = `${startPos.clientX - offsetX}px`;
        clone.style.top = `${startPos.clientY - offsetY}px`;
    }

    addFuel(amount) {
        if (this.current >= this.target) return; // Already full

        const nextVal = this.current + amount;

        if (nextVal <= this.target) {
            // Success inject
            this.audio.playInject();
            this.current = nextVal;
            this.updateFuelVisuals();
            
            if (this.current === this.target) {
                setTimeout(() => this.launch(), 500);
            }
        } else {
            // Overflow
            this.audio.playError();
            this.triggerShake();
            // Reset logic
            this.current = 0;
            setTimeout(() => this.updateFuelVisuals(), 500);
            this.showFeedback("哎呀，太多了!");
        }
    }

    triggerShake() {
        this.els.rocketWrapper.classList.remove('shake-animation');
        void this.els.rocketWrapper.offsetWidth; 
        this.els.rocketWrapper.classList.add('shake-animation');
    }

    showFeedback(text) {
        this.els.msgText.innerText = text;
        this.els.msgOverlay.classList.add('show');
        setTimeout(() => {
            this.els.msgOverlay.classList.remove('show');
        }, 1500);
    }

    launch() {
        this.audio.playLaunch();
        this.els.rocketFlame.classList.remove('hidden');
        
        // Countdown visual?
        this.els.msgText.innerText = "发射!";
        this.els.msgOverlay.classList.add('show');
        
        setTimeout(() => {
            // Ensure shake animation is gone before launching
            this.els.rocketWrapper.classList.remove('shake-animation');
            
            // Force reflow before adding launching class
            void this.els.rocketWrapper.offsetWidth;
            
            this.els.rocketWrapper.classList.add('launching');
            this.els.msgOverlay.classList.remove('show');
            
            // Next level
            setTimeout(() => {
                let nextTarget = this.target + 1;
                if (nextTarget > 10) nextTarget = 2; // Loop back
                this.resetLevel(nextTarget);
            }, 2500);
        }, 1000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.game = new RocketGame();
});
