const Daily = {
    STORAGE_KEY: 'pim_daily',

    _today: null,

    init() {
        this._today = this._getTodayKey();
        return this;
    },

    _getTodayKey() {
        return new Date().toISOString().slice(0, 10);
    },

    _getSeed() {
        const day = parseInt(this._today.replace(/-/g, ''), 10);
        return day;
    },

    _seededRandom(seed) {
        const x = Math.sin(seed + 1) * 10000;
        return x - Math.floor(x);
    },

    getDailyQuestion() {
        const seed = this._getSeed();
        const allLessons = Lessons.getAll();
        const r = this._seededRandom;
        const selected = [];
        const used = new Set();

        while (selected.length < 5 && used.size < allLessons.length) {
            const idx = Math.floor(r(seed + selected.length * 7) * allLessons.length);
            if (!used.has(idx)) {
                used.add(idx);
                const lesson = allLessons[idx];
                const qs = Quiz.generateForLesson(lesson);
                if (qs.length) {
                    selected.push(qs[Math.floor(r(seed + selected.length * 13) * qs.length)]);
                }
            }
        }
        return { date: this._today, questions: selected.slice(0, 5) };
    },

    isCompleted() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            const data = raw ? JSON.parse(raw) : {};
            return data[this._today] === true;
        } catch { return false; }
    },

    markCompleted() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            const data = raw ? JSON.parse(raw) : {};
            data[this._today] = true;
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
        } catch {}
    },

    render(container) {
        const done = this.isCompleted();
        const qData = this.getDailyQuestion();

        if (done) {
            container.innerHTML = `
                <div class="fade-in" style="text-align:center;padding:2rem;">
                    <div style="font-size:3rem;margin-bottom:1rem;"><i class="fas fa-check-circle" style="color:var(--success);"></i></div>
                    <h2>Daily Challenge Complete!</h2>
                    <p style="color:var(--text-secondary);margin:0.5rem 0 1.5rem;">Great job! Come back tomorrow for a new challenge.</p>
                    <button class="btn btn-primary" onclick="App.navigate('/')"><i class="fas fa-home"></i> Back to Home</button>
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <div class="fade-in">
                <div class="lesson-header">
                    <h1 class="lesson-title"><i class="fas fa-calendar-day" style="color:var(--accent);"></i> Daily Challenge</h1>
                    <p style="color:var(--text-secondary);">${this._today}</p>
                </div>
                <div id="daily-questions"></div>
            </div>
        `;

        const qContainer = container.querySelector('#daily-questions');
        let currentQ = 0;
        let correctCount = 0;
        let totalAnswered = 0;

        const renderQuestion = () => {
            if (currentQ >= qData.questions.length) {
                this.markCompleted();
                const allCorrect = correctCount === qData.questions.length;
                Progress._data.dailyChallengeCount = (Progress._data.dailyChallengeCount || 0) + 1;
                if (allCorrect) Progress._data.speedDemon = true;
                Progress.save();
                Achievements.check(Achievements.getAchievementData());

                qContainer.innerHTML = `
                    <div style="text-align:center;padding:2rem;">
                        <div style="font-size:3rem;margin-bottom:1rem;">
                            <i class="fas ${allCorrect ? 'fa-trophy' : 'fa-check-circle'}" style="color:${allCorrect ? 'var(--accent)' : 'var(--success)'};"></i>
                        </div>
                        <h2>Challenge Complete!</h2>
                        <p style="color:var(--text-secondary);margin:0.5rem 0 1.5rem;">
                            You got <strong style="color:var(--accent);">${correctCount}</strong> out of <strong>${qData.questions.length}</strong> correct!
                        </p>
                        <button class="btn btn-primary" onclick="App.navigate('/')"><i class="fas fa-home"></i> Back to Home</button>
                    </div>
                `;
                return;
            }

            const q = qData.questions[currentQ];
            const letters = ['A', 'B', 'C', 'D'];
            let startTime = Date.now();

            qContainer.innerHTML = `
                <div class="quiz-question">
                    <div class="q-type">Daily Challenge ${currentQ + 1} / ${qData.questions.length}</div>
                    ${q.code ? `<div class="code-block-wrapper"><pre><code class="language-python">${Quiz.escapeHtml(q.code)}</code></pre></div>` : ''}
                    <div class="q-text">${q.question}</div>
                    <div class="quiz-options" id="daily-options">
                        ${q.options.map((opt, i) => `
                            <div class="quiz-option" data-index="${i}" role="button" tabindex="0">
                                <span class="option-letter">${letters[i] || i}</span>
                                <span>${opt}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="quiz-answer-explanation" id="daily-explanation" style="display:none;">${q.explanation}</div>
                </div>
                <div style="display:flex;justify-content:space-between;margin-top:1rem;">
                    <div style="color:var(--text-tertiary);font-size:0.875rem;">Correct: ${correctCount}</div>
                    <button class="btn btn-secondary" id="daily-next" style="display:none;">
                        ${currentQ < qData.questions.length - 1 ? 'Next <i class="fas fa-arrow-right"></i>' : 'See Results <i class="fas fa-check"></i>'}
                    </button>
                </div>
            `;

            const options = qContainer.querySelectorAll('.quiz-option');
            const nextBtn = qContainer.querySelector('#daily-next');
            const explanation = qContainer.querySelector('#daily-explanation');

            let answered = false;
            options.forEach(opt => {
                opt.addEventListener('click', () => {
                    if (answered) return;
                    answered = true;
                    options.forEach(o => o.style.pointerEvents = 'none');
                    const idx = parseInt(opt.dataset.index);
                    opt.classList.add('selected');
                    const isCorrect = idx === q.correct;
                    if (isCorrect) {
                        opt.classList.add('correct');
                        correctCount++;
                    } else {
                        opt.classList.add('wrong');
                        options[q.correct].classList.add('correct');
                    }
                    totalAnswered++;
                    const elapsed = (Date.now() - startTime) / 1000;
                    explanation.style.display = 'block';
                    nextBtn.style.display = 'inline-flex';
                });
            });

            nextBtn.addEventListener('click', () => {
                currentQ++;
                renderQuestion();
            });
        };

        renderQuestion();
    }
};

document.addEventListener('DOMContentLoaded', () => Daily.init());
