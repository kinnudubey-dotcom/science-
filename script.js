const app = {
    state: {
        currentSubject: null,
        currentMode: null,
        streak: 1,
        rank: 'Newbie',
        reward: '🌱',
        zoomX: 0,
        zoomY: 0,
        // Quiz State
        currentQuizTopic: null,
        quizIndex: 0,
        quizScore: 0
    },

    init() {
        this.handleStreak();
        this.renderStreakUI();
        this.initBackground();
        this.initZoom();
        this.initKeyboardControls();
        console.log("App initialized");
    },

    handleStreak() {
        const lastLogin = localStorage.getItem('lastLogin');
        const streakCount = parseInt(localStorage.getItem('streakCount') || 0);
        const today = new Date().toDateString();

        if (lastLogin !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            if (lastLogin === yesterday.toDateString()) {
                this.state.streak = streakCount + 1;
            } else {
                this.state.streak = 1;
            }
            localStorage.setItem('lastLogin', today);
            localStorage.setItem('streakCount', this.state.streak);
        } else {
            this.state.streak = streakCount || 1;
        }

        if (this.state.streak === 1) {
            this.state.rank = 'Newbie';
            this.state.reward = '🌱';
            document.getElementById('greeting').innerText = "Hello there, first time? Newbie.";
        } else if (this.state.streak === 2) {
            this.state.rank = 'Learner';
            this.state.reward = '🔭';
            document.getElementById('greeting').innerText = "Welcome back, Learner.";
        } else {
            this.state.rank = 'Warrior';
            this.state.reward = '⚔️';
            document.getElementById('greeting').innerText = "Welcome back, Warrior.";
        }
    },

    renderStreakUI() {
        const container = document.getElementById('streak-container');
        const s = this.state.streak;
        container.innerHTML = `
            <div class="streak-step ${s >= 1 ? 'active' : ''}"><span class="streak-icon">🌱</span><span class="streak-label">Newbie</span></div>
            <div class="streak-step ${s >= 2 ? 'active' : ''}"><span class="streak-icon">🔭</span><span class="streak-label">Learner</span></div>
            <div class="streak-step ${s >= 3 ? 'active' : ''}"><span class="streak-icon">⚔️</span><span class="streak-label">Warrior</span></div>
        `;
    },

    initBackground() {
        const container = document.getElementById('background-animation');
        const icons = ['⚗️', '🪐', '🧬', '⚛️', '🔭', '🧪', '⚫', '🌑'];
        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            p.innerText = icons[Math.floor(Math.random() * icons.length)];
            p.style.left = Math.random() * 100 + 'vw';
            p.style.animationDuration = (Math.random() * 10 + 10) + 's';
            p.style.animationDelay = (Math.random() * 5) + 's';
            container.appendChild(p);
        }
    },

    selectSubject(subject) {
        this.state.currentSubject = subject;

        const zoomBtn = document.querySelector('button[onclick="app.selectMode(\'zoom\')"]');
        if (zoomBtn) {
            if (subject === 'astronomy') {
                zoomBtn.style.display = 'flex';
            } else {
                zoomBtn.style.display = 'none';
            }
        }

        this.switchScreen('start-screen', 'mode-screen');
    },

    selectMode(mode) {
        this.state.currentMode = mode;
        if (mode === 'random') {
            this.showRandomContent();
        } else if (mode === 'zoom') {
            this.switchScreen('mode-screen', 'zoom-screen');
            setTimeout(() => this.render3DZoom(0), 100);
        } else {
            this.renderTopics();
            this.switchScreen('mode-screen', 'topic-screen');
        }
    },

    initZoom() {
        const slider = document.getElementById('zoom-slider');
        if (slider) {
            slider.addEventListener('input', (e) => this.render3DZoom(e.target.value));
        }
        this.generateZoomLayers();
    },

    initKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            if (this.state.currentMode !== 'zoom') return;

            const slider = document.getElementById('zoom-slider');
            let val = parseInt(slider.value);
            const step = 100;
            const strafeStep = 50;

            switch (e.key) {
                case 'ArrowUp':
                    val += step;
                    if (val > 10000) val = 10000;
                    slider.value = val;
                    this.render3DZoom(val);
                    break;
                case 'ArrowDown':
                    val -= step;
                    if (val < 0) val = 0;
                    slider.value = val;
                    this.render3DZoom(val);
                    break;
                case 'ArrowLeft':
                    this.state.zoomX += strafeStep;
                    this.render3DZoom(val);
                    break;
                case 'ArrowRight':
                    this.state.zoomX -= strafeStep;
                    this.render3DZoom(val);
                    break;
            }
        });
    },

    zoomLayersData: [
        { z: 0, icon: '⚛️', label: 'Quantum Foam' },
        { z: 1000, icon: '⚛️', label: 'Proton' },
        { z: 2000, icon: '🧪', label: 'Molecule' },
        { z: 3000, icon: '🧬', label: 'DNA' },
        { z: 4000, icon: '🦠', label: 'Virus' },
        { z: 5000, icon: '🩸', label: 'Cell' },
        { z: 6000, icon: '🐜', label: 'Ant' },
        { z: 6500, icon: '🐭', label: 'Mouse' },
        { z: 7000, icon: '🧘', label: 'Human' },
        { z: 7500, icon: '🏠', label: 'House' },
        { z: 8000, icon: '🏙️', label: 'City' },
        { z: 8500, icon: '🗻', label: 'Mountain' },
        { z: 9000, icon: '🌍', label: 'Earth' },
        { z: 9200, icon: '🌕', label: 'Moon' },
        { z: 9400, icon: '☀️', label: 'Sun' },
        { z: 9600, icon: '☀️🌍🪐', label: 'Solar System' },
        { z: 9800, icon: '🌌', label: 'Milky Way' },
        { z: 10000, icon: '🕸️', label: 'Cosmic Web' }
    ],

    generateZoomLayers() {
        const world = document.getElementById('zoom-world');
        if (!world) return;
        world.innerHTML = '';

        this.zoomLayersData.forEach(layer => {
            const el = document.createElement('div');
            el.className = 'zoom-layer';
            el.style.transform = `translateZ(${layer.z}px)`;
            el.innerHTML = `
                <div style="font-size: ${5 + Math.random() * 2}rem">${layer.icon}</div>
                <div class="zoom-label-layer">${layer.label}</div>
            `;
            world.appendChild(el);
        });
    },

    render3DZoom(val) {
        const world = document.getElementById('zoom-world');
        const label = document.getElementById('zoom-label');
        const desc = document.getElementById('zoom-desc');
        if (!world) return;

        world.style.transform = `translateZ(-${val}px) translateX(${this.state.zoomX}px)`;

        let closest = this.zoomLayersData[0];
        let minDiff = 100000;
        this.zoomLayersData.forEach(layer => {
            const diff = Math.abs(layer.z - val);
            if (diff < minDiff) {
                minDiff = diff;
                closest = layer;
            }
        });

        if (label) label.innerText = closest.label;
        if (desc) desc.innerText = `Zoom Level: ${val}`;
    },

    jumpRandomZoom() {
        const slider = document.getElementById('zoom-slider');
        const randomVal = Math.floor(Math.random() * 10000);
        slider.value = randomVal;
        this.render3DZoom(randomVal);
    },

    renderTopics() {
        const grid = document.getElementById('topic-grid');
        grid.innerHTML = '';
        const topics = contentLibrary[this.state.currentSubject];
        topics.forEach(topic => {
            const btn = document.createElement('button');
            btn.className = 'card-btn';
            btn.innerHTML = `<span class="icon">${topic.icon}</span><h3>${topic.title}</h3>`;
            btn.onclick = () => this.showContent(topic);
            grid.appendChild(btn);
        });
    },

    showContent(topic) {
        document.getElementById('content-title').innerText = topic.title;
        document.getElementById('content-body').innerHTML = topic.content;

        // Save current topic for quiz
        this.state.currentQuizTopic = topic;

        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('content-screen').classList.add('active');
        document.getElementById('content-screen').style.display = 'block';
    },

    showRandomContent() {
        const topics = contentLibrary[this.state.currentSubject];
        const randomTopic = topics[Math.floor(Math.random() * topics.length)];
        this.showContent(randomTopic);
    },

    // QUIZ LOGIC
    startQuiz() {
        this.state.quizIndex = 0;
        this.state.quizScore = 0;

        if (!this.state.currentQuizTopic || !this.state.currentQuizTopic.quiz) {
            alert("Quiz not available for this topic yet!");
            return;
        }

        this.switchScreen('content-screen', 'quiz-screen');
        this.renderQuestion();
    },

    renderQuestion() {
        const topic = this.state.currentQuizTopic;
        const qData = topic.quiz[this.state.quizIndex];

        document.getElementById('quiz-title').innerText = `Quiz: ${topic.title}`;
        document.getElementById('quiz-question').innerText = qData.q;

        const optionsGrid = document.getElementById('quiz-options');
        optionsGrid.innerHTML = '';

        qData.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'card-btn';
            btn.innerText = opt;
            btn.onclick = () => this.checkAnswer(btn, idx);
            optionsGrid.appendChild(btn);
        });

        // Hide feedback
        document.getElementById('quiz-feedback').classList.add('hidden');
        document.getElementById('quiz-next-btn').classList.add('hidden');
    },

    checkAnswer(btn, idx) {
        // Disable all buttons
        const allBtns = document.getElementById('quiz-options').children;
        for (let b of allBtns) b.disabled = true;

        const qData = this.state.currentQuizTopic.quiz[this.state.quizIndex];
        const feedback = document.getElementById('quiz-feedback');

        if (idx === qData.a) {
            // Correct
            btn.classList.add('correct-answer');
            feedback.innerText = "Correct! 🎉";
            feedback.style.color = "#00ff88";
            this.state.quizScore++;
        } else {
            // Wrong
            btn.classList.add('wrong-answer');
            // Highlight correct one
            allBtns[qData.a].classList.add('correct-answer');
            feedback.innerText = "Oops! 😅";
            feedback.style.color = "#ff4444";
        }

        feedback.classList.remove('hidden');
        document.getElementById('quiz-next-btn').classList.remove('hidden');
    },

    nextQuestion() {
        this.state.quizIndex++;
        if (this.state.quizIndex < this.state.currentQuizTopic.quiz.length) {
            this.renderQuestion();
        } else {
            this.finishQuiz();
        }
    },

    finishQuiz() {
        const total = this.state.currentQuizTopic.quiz.length;
        const score = this.state.quizScore;
        const container = document.getElementById('quiz-question-container');

        let msg = "";
        if (score === total) msg = "Perfect Score! You are a Genius! 🧠✨";
        else if (score > total / 2) msg = "Great Job! You know your stuff. 🚀";
        else msg = "Keep Learning! You'll get it next time. 📚";

        container.innerHTML = `
            <h2>Quiz Complete!</h2>
            <div style="font-size: 4rem;">${score} / ${total}</div>
            <p class="subtitle">${msg}</p>
        `;

        document.getElementById('quiz-feedback').classList.add('hidden');
        document.getElementById('quiz-next-btn').classList.add('hidden');
    },

    goBack(target) {
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.remove('active');
            setTimeout(() => { if (!s.classList.contains('active')) s.style.display = 'none'; }, 500);
        });
        const targetScreen = document.getElementById(target + '-screen');
        targetScreen.style.display = 'block';
        setTimeout(() => targetScreen.classList.add('active'), 10);
    },

    switchScreen(fromId, toId) {
        const from = document.getElementById(fromId);
        const to = document.getElementById(toId);
        from.classList.remove('active');
        setTimeout(() => from.style.display = 'none', 500);
        to.style.display = 'block';
        setTimeout(() => to.classList.add('active'), 10);
    }
};

app.init();
