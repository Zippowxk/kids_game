
/**
 * Magic Word Pocket - Game Logic
 */

// 1. Data Source: 20 Demo Words (Scalable to 100)
const CATEGORIES = {
    fruit: { id: 'fruit', name: '水果森林', icon: '🍎', bg: '#FFEBEE' },
    animal: { id: 'animal', name: '神奇动物园', icon: '🦁', bg: '#E8F5E9' },
    home: { id: 'home', name: '温馨的家', icon: '🏠', bg: '#FFF3E0' },
    transport: { id: 'transport', name: '交通小镇', icon: '🚗', bg: '#E3F2FD' },
    body: { id: 'body', name: '身体部位', icon: '👂', bg: '#F3E5F5' }
};

const WORD_DB = [
    // Fruit (Apple, Banana, Orange, Grape)
    { id: 'apple', word: 'Apple', cat: 'fruit', emoji: '🍎', color: '#FFEBEE' },
    { id: 'banana', word: 'Banana', cat: 'fruit', emoji: '🍌', color: '#FFFDE7' },
    { id: 'orange', word: 'Orange', cat: 'fruit', emoji: '🍊', color: '#FFF3E0' },
    { id: 'grape', word: 'Grape', cat: 'fruit', emoji: '🍇', color: '#F3E5F5' },
    { id: 'watermelon', word: 'Watermelon', cat: 'fruit', emoji: '🍉', color: '#FFEBEE' },
    { id: 'strawberry', word: 'Strawberry', cat: 'fruit', emoji: '🍓', color: '#FFEBEE' },
    { id: 'pear', word: 'Pear', cat: 'fruit', emoji: '🍐', color: '#F1F8E9' },
    { id: 'peach', word: 'Peach', cat: 'fruit', emoji: '🍑', color: '#FCE4EC' },
    
    // Animal (Cat, Dog, Rabbit, Lion)
    { id: 'cat', word: 'Cat', cat: 'animal', emoji: '🐱', color: '#FFF3E0' },
    { id: 'dog', word: 'Dog', cat: 'animal', emoji: '🐶', color: '#EFEBE9' },
    { id: 'rabbit', word: 'Rabbit', cat: 'animal', emoji: '🐰', color: '#FCE4EC' },
    { id: 'lion', word: 'Lion', cat: 'animal', emoji: '🦁', color: '#FFF8E1' },
    { id: 'tiger', word: 'Tiger', cat: 'animal', emoji: '🐯', color: '#FFF8E1' },
    { id: 'pig', word: 'Pig', cat: 'animal', emoji: '🐷', color: '#FCE4EC' },
    { id: 'monkey', word: 'Monkey', cat: 'animal', emoji: '🐵', color: '#EFEBE9' },
    { id: 'panda', word: 'Panda', cat: 'animal', emoji: '🐼', color: '#FAFAFA' },

    // Home (Bed, Chair, Cup, Lamp)
    { id: 'bed', word: 'Bed', cat: 'home', emoji: '🛏️', color: '#E3F2FD' },
    { id: 'chair', word: 'Chair', cat: 'home', emoji: '🪑', color: '#EFEBE9' },
    { id: 'cup', word: 'Cup', cat: 'home', emoji: '☕', color: '#EFEBE9' },
    { id: 'lamp', word: 'Lamp', cat: 'home', emoji: '🛋️', color: '#FFF8E1' }, // Using couch/lamp combo or bulb
    { id: 'tv', word: 'TV', cat: 'home', emoji: '📺', color: '#E0E0E0' },
    { id: 'door', word: 'Door', cat: 'home', emoji: '🚪', color: '#D7CCC8' },
    { id: 'phone', word: 'Phone', cat: 'home', emoji: '📱', color: '#E3F2FD' },
    { id: 'clock', word: 'Clock', cat: 'home', emoji: '⏰', color: '#FFEBEE' },

    // Transport (Car, Bus, Plane, Boat)
    { id: 'car', word: 'Car', cat: 'transport', emoji: '🚗', color: '#FFEBEE' },
    { id: 'bus', word: 'Bus', cat: 'transport', emoji: '🚌', color: '#FFF8E1' },
    { id: 'plane', word: 'Plane', cat: 'transport', emoji: '✈️', color: '#E3F2FD' },
    { id: 'boat', word: 'Boat', cat: 'transport', emoji: '⛵', color: '#E1F5FE' },
    { id: 'train', word: 'Train', cat: 'transport', emoji: '🚂', color: '#ECEFF1' },
    { id: 'rocket', word: 'Rocket', cat: 'transport', emoji: '🚀', color: '#E3F2FD' },
    { id: 'bike', word: 'Bike', cat: 'transport', emoji: '🚲', color: '#E0F2F1' },
    { id: 'truck', word: 'Truck', cat: 'transport', emoji: '🚚', color: '#FFF3E0' },

    // Body (Eye, Ear, Hand, Foot)
    { id: 'eye', word: 'Eye', cat: 'body', emoji: '👁️', color: '#FAFAFA' },
    { id: 'ear', word: 'Ear', cat: 'body', emoji: '👂', color: '#FBE9E7' },
    { id: 'hand', word: 'Hand', cat: 'body', emoji: '✋', color: '#FBE9E7' },
    { id: 'foot', word: 'Foot', cat: 'body', emoji: '🦶', color: '#FBE9E7' },
    { id: 'nose', word: 'Nose', cat: 'body', emoji: '👃', color: '#FBE9E7' },
    { id: 'mouth', word: 'Mouth', cat: 'body', emoji: '👄', color: '#FFEBEE' },
    { id: 'tooth', word: 'Tooth', cat: 'body', emoji: '🦷', color: '#FAFAFA' },
    { id: 'brain', word: 'Brain', cat: 'body', emoji: '🧠', color: '#FCE4EC' }
];

// 2. Icon Factory: Returns Emoji in a styled container
class IconFactory {
    static create(emoji, bgColor) {
        // We use a div structure instead of SVG for crisp emojis
        return `<div style="font-size: 40px; line-height: 1; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.1));">${emoji}</div>`;
    }
}

// 3. Audio Controller (TTS)
class AudioController {
    constructor() {
        this.synth = window.speechSynthesis;
        this.voice = null;
        this.loadVoices();
        // Chrome loads voices asynchronously
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = () => this.loadVoices();
        }
    }

    loadVoices() {
        const voices = this.synth.getVoices();
        // Prefer English voices
        this.voice = voices.find(v => v.lang.includes('en-US')) || 
                     voices.find(v => v.lang.includes('en-GB')) || 
                     voices[0];
    }

    speak(text) {
        if (this.synth.speaking) this.synth.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        if (this.voice) utterance.voice = this.voice;
        utterance.rate = 0.8; // Slower for kids
        utterance.pitch = 1.1; // Slightly higher
        this.synth.speak(utterance);
    }
}

// 4. Confetti System (Reused)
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
    burst(x, y) {
        const colors = ['#FFB7B2', '#B5EAD7', '#C7CEEA', '#FFF9C4'];
        for(let i=0; i<30; i++) {
            this.particles.push({
                x: x, y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 8 + 4,
                life: 1.0
            });
        }
        if(!this.active) this.animate();
    }
    animate() {
        this.active = true;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.2; // Gravity
            p.life -= 0.02;
            
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = p.life;
            this.ctx.fillRect(p.x, p.y, p.size, p.size);
        });
        
        this.particles = this.particles.filter(p => p.life > 0);
        
        if (this.particles.length > 0) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.active = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// 5. Main Game Controller
class Game {
    constructor() {
        this.mode = 'explore'; // 'explore' or 'challenge'
        this.currentCategory = 'fruit';
        this.collected = new Set(); // Store unlocked word IDs
        this.audio = new AudioController();
        this.confetti = new ConfettiSystem('confetti-canvas');
        
        // Challenge State
        this.targetItem = null;
        this.isChallengeActive = false;

        this.initUI();
        this.renderCategory('fruit');
    }

    initUI() {
        // Render Nav
        const nav = document.getElementById('category-nav');
        Object.values(CATEGORIES).forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `cat-btn ${cat.id === this.currentCategory ? 'active' : ''}`;
            btn.innerHTML = cat.icon;
            btn.onclick = () => this.switchCategory(cat.id);
            nav.appendChild(btn);
        });

        // Mode Switch
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.setMode(e.target.dataset.mode);
            });
        });

        // Audio Replay
        document.getElementById('replay-audio-btn').addEventListener('click', () => {
            if (this.targetItem) this.audio.speak(`Where is the ${this.targetItem.word}?`);
        });
    }

    switchCategory(catId) {
        this.currentCategory = catId;
        
        // Update Active Btn
        document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
        const index = Object.keys(CATEGORIES).indexOf(catId);
        document.querySelectorAll('.cat-btn')[index].classList.add('active');

        // Update BG
        document.getElementById('scene-area').style.backgroundColor = CATEGORIES[catId].bg;
        document.getElementById('scene-title').innerText = CATEGORIES[catId].name;

        this.renderCategory(catId);
        
        if (this.mode === 'challenge') {
            this.startChallenge();
        }
    }

    renderCategory(catId) {
        const grid = document.getElementById('items-grid');
        grid.innerHTML = '';
        
        const items = WORD_DB.filter(item => item.cat === catId);
        
        items.forEach(item => {
            const el = document.createElement('div');
            el.className = 'word-item';
            el.dataset.id = item.id;
            
            const isUnlocked = this.collected.has(item.id);
            if (isUnlocked) el.classList.add('unlocked');

            el.innerHTML = `
                <div class="item-icon" style="background-color: ${item.color}">
                    ${IconFactory.create(item.emoji)}
                </div>
                <div class="item-label">${item.word}</div>
            `;
            
            el.addEventListener('click', (e) => this.handleItemClick(item, el, e));
            grid.appendChild(el);
        });
    }

    setMode(mode) {
        this.mode = mode;
        const prompt = document.getElementById('challenge-prompt');
        
        if (mode === 'challenge') {
            prompt.classList.remove('hidden');
            this.startChallenge();
        } else {
            prompt.classList.add('hidden');
            this.isChallengeActive = false;
        }
    }

    startChallenge() {
        const items = WORD_DB.filter(item => item.cat === this.currentCategory);
        if (items.length === 0) return;

        // Pick random target
        this.targetItem = items[Math.floor(Math.random() * items.length)];
        this.isChallengeActive = true;

        // Update UI
        document.getElementById('target-word-display').innerText = this.targetItem.word;
        
        // Speak
        setTimeout(() => {
            this.audio.speak(`Where is the ${this.targetItem.word}?`);
        }, 500);
    }

    handleItemClick(item, el, event) {
        // Animation Origin
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        if (this.mode === 'explore') {
            // Explore Mode: Always speak & unlock
            this.unlockItem(item, el);
            this.audio.speak(item.word);
            this.showFeedback(item.word, '✨');
            el.classList.add('correct'); // Just for jello effect
            setTimeout(() => el.classList.remove('correct'), 1000);
        } 
        else if (this.mode === 'challenge' && this.isChallengeActive) {
            // Challenge Mode
            if (item.id === this.targetItem.id) {
                // Correct!
                this.audio.speak(`Great! This is ${item.word}.`);
                this.confetti.burst(centerX, centerY);
                this.unlockItem(item, el);
                
                el.classList.add('correct');
                this.isChallengeActive = false; // Pause
                
                // Next challenge after delay
                setTimeout(() => {
                    el.classList.remove('correct');
                    this.startChallenge();
                }, 2000);
            } else {
                // Wrong
                this.audio.speak("Try again.");
                el.classList.add('wrong');
                setTimeout(() => el.classList.remove('wrong'), 500);
            }
        }
    }

    unlockItem(item, el) {
        if (!this.collected.has(item.id)) {
            this.collected.add(item.id);
            el.classList.add('unlocked');
            this.updateProgress();
        }
    }

    updateProgress() {
        const count = this.collected.size;
        document.getElementById('collected-count').innerText = count;
        
        const percent = Math.min(100, (count / 100) * 100);
        document.getElementById('progress-fill').style.width = `${percent}%`;

        if (count >= 100) {
            document.getElementById('medal-container').classList.remove('hidden');
        }
    }

    showFeedback(word, emoji) {
        const overlay = document.getElementById('feedback-overlay');
        document.getElementById('feedback-word').innerText = word;
        document.getElementById('feedback-emoji').innerText = emoji;
        
        overlay.classList.add('show');
        setTimeout(() => overlay.classList.remove('show'), 1500);
    }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    window.game = new Game();
});
