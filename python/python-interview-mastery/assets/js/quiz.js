/* ==========================================
   QUIZ SYSTEM MODULE
   Supports: lesson | random | deep | deep-topic | deep-difficulty
   ========================================== */

const Quiz = {
    questions: [],
    currentIndex: 0,
    score: 0,
    answers: [],
    mode: 'lesson',
    lessonId: null,
    deepTopic: null,
    deepDifficulty: null,

    // ---- Question Generation ----
    generateForLesson(lesson) {
        const topic = lesson.title;
        const mc = [
            { q: `What is the primary purpose of ${topic} in Python?`, o: ['A) Storing data structures', 'B) Processing collections efficiently', 'C) Enabling a fundamental programming paradigm', 'D) Organizing code modules'], c: 0 },
            { q: `Which best describes ${topic}?`, o: ['A) A built-in function', 'B) A common design pattern', 'C) A fundamental Python concept', 'D) A third-party library'], c: 2 },
            { q: `Python's ${topic} is used for:`, o: ['A) Performance optimization', 'B) Core programming tasks', 'C) External integrations', 'D) Database management'], c: 1 },
            { q: `Common use case for ${topic}:`, o: ['A) Data validation', 'B) File operations', 'C) Network requests', 'D) Code organization'], c: 0 },
            { q: `True about ${topic}:`, o: ['A) It is rarely used in production', 'B) It only works in Python 3', 'C) It improves code quality', 'D) It is deprecated'], c: 2 }
        ].map((q, i) => ({ ...q, type: 'multiple-choice', explanation: `${topic} is fundamental in Python. Understanding it is essential for effective programming.`, question: q.q, options: q.o, correct: q.c }));

        const tf = [
            { q: `${topic} is unique to Python.`, o: ['True', 'False'], c: 1, e: 'Similar concepts exist in many languages.' },
            { q: `${topic} is important for interviews.`, o: ['True', 'False'], c: 0, e: 'This is frequently tested in Python interviews.' },
            { q: `${topic} only works in Python 3.`, o: ['True', 'False'], c: 1, e: 'Depending on the concept, it may span versions.' },
            { q: `${topic} impacts performance.`, o: ['True', 'False'], c: 0, e: 'Understanding this helps write efficient code.' },
            { q: `${topic} is a best practice.`, o: ['True', 'False'], c: 0, e: 'Following this practice leads to better code quality.' }
        ].map(q => ({ type: 'true-false', question: q.q, options: q.o, correct: q.c, explanation: q.e }));

        return [...mc, ...tf];
    },

    // ---- Start Methods ----
    startLessonQuiz(lessonId) {
        const lesson = Lessons.getById(lessonId);
        if (!lesson) return;
        this.lessonId = lessonId;
        this.mode = 'lesson';
        this.questions = this.generateForLesson(lesson);
        this.start('one-by-one');
    },

    startRandomQuiz() {
        const allLessons = Lessons.getAll();
        const picked = [...allLessons].sort(() => Math.random() - 0.5).slice(0, 5);
        const qs = [];
        picked.forEach(l => {
            const gen = this.generateForLesson(l);
            if (gen.length) qs.push(gen[Math.floor(Math.random() * gen.length)]);
        });
        this.questions = qs.sort(() => Math.random() - 0.5).slice(0, 10);
        this.mode = 'random';
        this.lessonId = null;
        this.start('one-by-one');
    },

    startDeepQuiz(count = 10) {
        this.questions = DeepQuestions.getRandom(count);
        this.mode = 'deep';
        this.lessonId = null;
        this.start('one-by-one');
    },

    startDeepTopicQuiz(topic, count = 10) {
        this.questions = DeepQuestions.getByTopic(topic).sort(() => Math.random() - 0.5).slice(0, count);
        this.mode = 'deep-topic';
        this.deepTopic = topic;
        this.lessonId = null;
        this.start('visible');
    },

    startDeepDifficultyQuiz(difficulty) {
        const all = DeepQuestions.getByDifficulty(difficulty);
        this.questions = all.sort(() => Math.random() - 0.5).slice(0, Math.min(10, all.length));
        this.mode = 'deep-difficulty';
        this.deepDifficulty = difficulty;
        this.lessonId = null;
        this.start('visible');
    },

    startReviewQuiz() {
        this.questions = DeepQuestions.getAll().sort(() => Math.random() - 0.5).slice(0, 20);
        this.mode = 'deep-review';
        this.lessonId = null;
        this.start('visible');
    },

    // ---- Core ----
    start(displayMode) {
        this.currentIndex = 0;
        this.score = 0;
        this.answers = [];
        if (displayMode === 'visible') {
            this.renderAllVisible();
        } else {
            this.render();
        }
    },

    // ---- ONE-BY-ONE MODE ----
    render() {
        const container = document.getElementById('page-content');
        if (!container) return;

        const q = this.questions[this.currentIndex];
        if (!q) {
            this.renderResults(container);
            return;
        }

        const total = this.questions.length;
        const letters = ['A', 'B', 'C', 'D'];

        container.innerHTML = `
            <div class="quiz-container fade-in">
                <div class="quiz-header">
                    <div class="quiz-progress">Question ${this.currentIndex + 1} of ${total}</div>
                    <div class="quiz-score">Score: ${this.score}</div>
                </div>
                <div class="quiz-question">
                    <div class="q-type">
                        ${this._qTypeBadge(q)} ${this._qTopicBadge(q)}
                    </div>
                    ${q.code ? `<div class="code-block-wrapper"><pre><code class="language-python">${this._escape(q.code)}</code></pre></div>` : ''}
                    <div class="q-text">${q.question}</div>
                    <div class="quiz-options" id="quiz-options">
                        ${q.options.map((opt, i) => `
                            <div class="quiz-option" data-index="${i}" role="button" tabindex="0">
                                <span class="option-letter">${letters[i] || i}</span>
                                <span>${opt.replace(/^[A-D]\)\s*/, '')}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="quiz-answer-explanation" id="quiz-explanation">${q.explanation || ''}</div>
                </div>
                <div class="quiz-nav">
                    <button class="btn btn-secondary" id="quiz-prev" ${this.currentIndex === 0 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>
                        <i class="fas fa-arrow-left"></i> Previous
                    </button>
                    <button class="btn btn-secondary" id="quiz-next" style="display:none;">
                        ${this.currentIndex === total - 1 ? 'See Results' : 'Next'} <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;

        const options = container.querySelectorAll('.quiz-option');
        const nextBtn = container.querySelector('#quiz-next');
        const prevBtn = container.querySelector('#quiz-prev');
        const explanation = container.querySelector('#quiz-explanation');
        let answered = false;

        options.forEach(opt => {
            const idx = parseInt(opt.dataset.index);
            opt.addEventListener('click', () => {
                if (answered) return;
                answered = true;
                options.forEach(o => o.style.pointerEvents = 'none');
                opt.classList.add('selected');
                const isCorrect = idx === q.correct;
                if (isCorrect) { opt.classList.add('correct'); this.score++; }
                else { opt.classList.add('wrong'); options[q.correct].classList.add('correct'); }
                this.answers.push({ question: q.question, selected: idx, correct: q.correct, isCorrect, options: q.options, type: q.type, explanation: q.explanation, code: q.code, difficulty: q.difficulty, topic: q.topic });
                explanation.classList.add('show');
                nextBtn.style.display = 'inline-flex';
            });
        });

        nextBtn.addEventListener('click', () => {
            this.currentIndex++;
            this.currentIndex >= this.questions.length ? this.renderResults() : this.render();
        });
        prevBtn.addEventListener('click', () => {
            if (this.currentIndex > 0) { this.currentIndex--; this.render(); }
        });

        if (typeof Prism !== 'undefined') Prism.highlightAll();
    },

    // ---- ALL VISIBLE MODE (show all questions on one page) ----
    renderAllVisible() {
        const container = document.getElementById('page-content');
        if (!container) return;

        const letters = ['A', 'B', 'C', 'D'];
        const total = this.questions.length;
        let modeLabel = this.mode;
        if (this.deepTopic) modeLabel = `Topic: ${this.deepTopic}`;
        if (this.deepDifficulty) modeLabel = `Difficulty: ${this.deepDifficulty}`;

        let html = `
            <div class="fade-in">
                <div class="quiz-container">
                    <div class="lesson-header">
                        <h1 class="lesson-title"><i class="fas fa-brain" style="color:var(--accent);"></i> Deep Python Quiz</h1>
                        <p style="color:var(--text-secondary);">${total} questions &bull; ${modeLabel} &bull; All questions visible</p>
                        <p style="color:var(--text-tertiary);font-size:0.85rem;">Select your answers below, then click <strong>Submit Answers</strong> at the bottom.</p>
                    </div>
                    <div id="visible-questions"></div>
                </div>
            </div>
        `;
        container.innerHTML = html;

        const qContainer = container.querySelector('#visible-questions');
        this.answers = [];

        qContainer.innerHTML = this.questions.map((q, qi) => `
            <div class="quiz-question visible-question" data-qindex="${qi}">
                <div class="q-type">
                    ${this._qTypeBadge(q)} ${this._qTopicBadge(q)}
                    <span style="margin-left:auto;">${qi + 1} / ${total}</span>
                </div>
                ${q.code ? `<div class="code-block-wrapper"><pre><code class="language-python">${this._escape(q.code)}</code></pre></div>` : ''}
                <div class="q-text">${q.question}</div>
                <div class="quiz-options">
                    ${q.options.map((opt, oi) => `
                        <div class="quiz-option visible-option" data-question="${qi}" data-option="${oi}" role="button" tabindex="0">
                            <span class="option-letter">${letters[oi] || oi}</span>
                            <span>${opt.replace(/^[A-D]\)\s*/, '')}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="quiz-answer-explanation visible-explanation" id="explain-${qi}" style="display:none;">${q.explanation || ''}</div>
            </div>
        `).join('') + `
            <div style="text-align:center;padding:1.5rem 0;">
                <button class="btn btn-primary btn-lg" id="submit-visible"><i class="fas fa-check-circle"></i> Submit Answers</button>
                <button class="btn btn-secondary" id="cancel-visible" style="margin-left:0.5rem;"><i class="fas fa-times"></i> Cancel</button>
            </div>
        `;

        // Attach option click handlers
        qContainer.querySelectorAll('.visible-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const qi = parseInt(opt.dataset.question);
                const oi = parseInt(opt.dataset.option);
                const questionDiv = opt.closest('.visible-question');
                questionDiv.querySelectorAll('.visible-option').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                // Store answer
                this.answers[qi] = { selected: oi, question: this.questions[qi] };
            });
        });

        // Submit
        document.getElementById('submit-visible').addEventListener('click', () => this.submitVisible());
        document.getElementById('cancel-visible').addEventListener('click', () => App.navigate('/'));

        if (typeof Prism !== 'undefined') Prism.highlightAll();
    },

    submitVisible() {
        const container = document.getElementById('page-content');
        if (!container) return;

        this.score = 0;
        let unanswered = 0;

        // Grade
        this.questions.forEach((q, qi) => {
            const ans = this.answers[qi];
            const isCorrect = ans && ans.selected === q.correct;
            if (isCorrect) this.score++;
            if (!ans) unanswered++;
        });

        if (unanswered === this.questions.length) {
            App.showToast('Please answer at least one question before submitting!', 'warning');
            return;
        }

        if (unanswered > 0) {
            if (!confirm(`You left ${unanswered} question${unanswered > 1 ? 's' : ''} unanswered. Submit anyway?`)) return;
        }

        const total = this.questions.length;
        const correct = this.score;
        const percent = Math.round((correct / total) * 100);
        const letters = ['A', 'B', 'C', 'D'];

        // Show results with full review
        let reviewHtml = this.questions.map((q, qi) => {
            const ans = this.answers[qi];
            const selected = ans ? ans.selected : -1;
            const isCorrect = ans ? ans.selected === q.correct : false;
            const statusIcon = isCorrect ? '<i class="fas fa-check-circle" style="color:var(--success);"></i>' :
                              ans ? '<i class="fas fa-times-circle" style="color:var(--error);"></i>' :
                                    '<i class="fas fa-minus-circle" style="color:var(--text-tertiary);"></i>';

            return `
                <div class="quiz-question review-question ${isCorrect ? 'review-correct' : 'review-wrong'}">
                    <div class="q-type">
                        <span>${statusIcon} Q${qi + 1}</span>
                        ${this._qTypeBadge(q)} ${this._qTopicBadge(q)}
                    </div>
                    ${q.code ? `<div class="code-block-wrapper"><pre><code class="language-python">${this._escape(q.code)}</code></pre></div>` : ''}
                    <div class="q-text" style="margin-bottom:0.75rem;">${q.question}</div>
                    <div class="quiz-options" style="gap:0.375rem;">
                        ${q.options.map((opt, oi) => {
                            let cls = 'quiz-option review-option';
                            if (oi === q.correct) cls += ' correct';
                            if (oi === selected && oi !== q.correct) cls += ' wrong';
                            if (oi === selected) cls += ' selected';
                            return `
                                <div class="${cls}" style="pointer-events:none;">
                                    <span class="option-letter">${letters[oi] || oi}</span>
                                    <span>${opt.replace(/^[A-D]\)\s*/, '')}</span>
                                    ${oi === q.correct ? '<i class="fas fa-check" style="margin-left:auto;color:var(--success);"></i>' : ''}
                                    ${oi === selected && oi !== q.correct ? '<i class="fas fa-times" style="margin-left:auto;color:var(--error);"></i>' : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                    ${!isCorrect ? `<div class="quiz-answer-explanation show" style="margin-top:0.75rem;">${q.explanation || ''}</div>` : ''}
                </div>
            `;
        }).join('');

        container.innerHTML = `
            <div class="fade-in">
                <div class="quiz-container">
                    <div class="quiz-results" style="border-bottom:1px solid var(--border);margin-bottom:1.5rem;">
                        <div class="score-display">${percent}%</div>
                        <div class="score-label">${percent >= 80 ? 'Excellent!' : percent >= 60 ? 'Good job!' : percent >= 40 ? 'Keep practicing!' : 'Review the material and try again'}</div>
                        <div class="score-details">
                            <div class="score-stat"><div class="score-stat-value" style="color:var(--success);">${correct}</div><div class="score-stat-label">Correct</div></div>
                            <div class="score-stat"><div class="score-stat-value" style="color:var(--error);">${total - correct}</div><div class="score-stat-label">Incorrect</div></div>
                            <div class="score-stat"><div class="score-stat-value" style="color:var(--accent);">${total}</div><div class="score-stat-label">Total</div></div>
                        </div>
                        <div style="margin-top:1rem;display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
                            <button class="btn btn-primary" id="review-retry"><i class="fas fa-redo"></i> Try Again</button>
                            <button class="btn btn-secondary" id="review-back"><i class="fas fa-home"></i> Home</button>
                        </div>
                    </div>
                    <h3 style="margin-bottom:1rem;display:flex;align-items:center;gap:0.5rem;">
                        <i class="fas fa-list" style="color:var(--accent);"></i> Detailed Review
                    </h3>
                    ${reviewHtml}
                </div>
            </div>
        `;

        document.getElementById('review-retry').addEventListener('click', () => this.start('visible'));
        document.getElementById('review-back').addEventListener('click', () => App.navigate('/'));

        Progress.saveQuizScore(this.lessonId || 'deep', correct, total);
        if (typeof Achievements !== 'undefined') {
            Achievements.check(Achievements.getAchievementData());
        }

        container.scrollIntoView({ behavior: 'smooth' });
        if (typeof Prism !== 'undefined') Prism.highlightAll();
    },

    // ---- ONE-BY-ONE RESULTS ----
    renderResults() {
        const container = document.getElementById('page-content');
        const total = this.questions.length;
        const correct = this.score;
        const percent = Math.round((correct / total) * 100);
        const letters = ['A', 'B', 'C', 'D'];

        let reviewHtml = this.questions.map((q, qi) => {
            const ans = this.answers[qi] || {};
            const selected = ans.selected;
            const isCorrect = ans.isCorrect;
            const statusIcon = isCorrect ? '<i class="fas fa-check-circle" style="color:var(--success);"></i>' :
                              '<i class="fas fa-times-circle" style="color:var(--error);"></i>';

            return `
                <div class="quiz-question review-question" style="text-align:left;">
                    <div class="q-type"><span>${statusIcon} Q${qi + 1}</span></div>
                    <div class="q-text" style="font-size:0.95rem;margin-bottom:0.5rem;">${q.question}</div>
                    <div class="quiz-options" style="gap:0.25rem;">
                        ${q.options.map((opt, oi) => {
                            let cls = 'quiz-option review-option';
                            if (oi === q.correct) cls += ' correct';
                            if (oi === selected && oi !== q.correct) cls += ' wrong';
                            if (oi === selected) cls += ' selected';
                            return `<div class="${cls}" style="pointer-events:none;padding:0.5rem 0.75rem;font-size:0.85rem;">
                                <span class="option-letter" style="width:24px;height:24px;font-size:0.7rem;">${letters[oi] || oi}</span>
                                <span>${opt.replace(/^[A-D]\)\s*/, '')}</span>
                            </div>`;
                        }).join('')}
                    </div>
                    ${q.explanation ? `<div class="quiz-answer-explanation show" style="margin-top:0.5rem;font-size:0.85rem;">${q.explanation}</div>` : ''}
                </div>
            `;
        }).join('');

        container.innerHTML = `
            <div class="quiz-container fade-in">
                <div class="quiz-results" style="border-bottom:1px solid var(--border);margin-bottom:1.5rem;">
                    <div class="score-display">${percent}%</div>
                    <div class="score-label">Quiz Complete!</div>
                    <div class="score-details">
                        <div class="score-stat"><div class="score-stat-value" style="color:var(--success);">${correct}</div><div class="score-stat-label">Correct</div></div>
                        <div class="score-stat"><div class="score-stat-value" style="color:var(--error);">${total - correct}</div><div class="score-stat-label">Incorrect</div></div>
                        <div class="score-stat"><div class="score-stat-value" style="color:var(--accent);">${total}</div><div class="score-stat-label">Total</div></div>
                    </div>
                    <div style="margin-top:1rem;display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
                        <button class="btn btn-primary" id="quiz-retry"><i class="fas fa-redo"></i> Try Again</button>
                        <button class="btn btn-secondary" id="quiz-home"><i class="fas fa-home"></i> Home</button>
                    </div>
                </div>
                <h3 style="margin-bottom:1rem;display:flex;align-items:center;gap:0.5rem;">
                    <i class="fas fa-list" style="color:var(--accent);"></i> Answer Review
                </h3>
                ${reviewHtml}
            </div>
        `;

        if (this.lessonId) {
            Progress.saveQuizScore(this.lessonId, correct, total);
        }
        if (typeof Achievements !== 'undefined') {
            Achievements.check(Achievements.getAchievementData());
        }

        document.getElementById('quiz-retry').addEventListener('click', () => this.start());
        document.getElementById('quiz-home').addEventListener('click', () => App.navigate('/'));
        if (typeof Prism !== 'undefined') Prism.highlightAll();
    },

    // ---- Deep Quiz Landing Page ----
    renderDeepQuizLanding(container) {
        const topics = DeepQuestions.getTopics();
        const difficulties = ['easy', 'medium', 'hard'];

        container.innerHTML = `
            <div class="fade-in">
                <div class="lesson-header">
                    <h1 class="lesson-title"><i class="fas fa-brain" style="color:var(--accent);"></i> Deep Python Quizzes</h1>
                    <p style="color:var(--text-secondary);">Test your knowledge with ${DeepQuestions.getAll().length} hand-crafted interview questions covering advanced Python topics</p>
                </div>

                <div style="display:grid;gap:1.5rem;max-width:800px;margin:0 auto;">

                    <div class="stat-card-lg">
                        <div class="stat-card-header"><i class="fas fa-random"></i> Quick Start</div>
                        <p style="color:var(--text-secondary);margin-bottom:1rem;">Dive into a random mix of questions across all topics.</p>
                        <button class="btn btn-primary" id="deep-random-btn"><i class="fas fa-shuffle"></i> Random Deep Quiz (10)</button>
                        <button class="btn btn-secondary" id="deep-review-btn" style="margin-left:0.5rem;"><i class="fas fa-list"></i> Review All (20)</button>
                    </div>

                    <div class="stat-card-lg">
                        <div class="stat-card-header"><i class="fas fa-tag"></i> By Topic</div>
                        <p style="color:var(--text-secondary);margin-bottom:1rem;">Focus on specific Python topic areas.</p>
                        <div class="related-grid">
                            ${topics.map(t => `
                                <button class="deep-topic-btn" data-topic="${t}">
                                    <i class="fas fa-${this._topicIcon(t)}"></i> ${t.charAt(0).toUpperCase() + t.slice(1)}
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="stat-card-lg">
                        <div class="stat-card-header"><i class="fas fa-gauge"></i> By Difficulty</div>
                        <p style="color:var(--text-secondary);margin-bottom:1rem;">Choose your challenge level.</p>
                        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
                            ${difficulties.map(d => `
                                <button class="btn deep-diff-btn" data-diff="${d}" style="flex:1;">
                                    <i class="fas fa-${d === 'easy' ? 'seedling' : d === 'medium' ? 'leaf' : 'mountain'}"></i>
                                    ${d.charAt(0).toUpperCase() + d.slice(1)} (${DeepQuestions.getByDifficulty(d).length} questions)
                                </button>
                            `).join('')}
                        </div>
                    </div>

                </div>
            </div>
        `;

        document.getElementById('deep-random-btn').addEventListener('click', () => this.startDeepQuiz());
        document.getElementById('deep-review-btn').addEventListener('click', () => this.startReviewQuiz());

        container.querySelectorAll('.deep-topic-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (typeof App !== 'undefined') {
                    this.startDeepTopicQuiz(btn.dataset.topic);
                }
            });
        });

        container.querySelectorAll('.deep-diff-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.startDeepDifficultyQuiz(btn.dataset.diff);
            });
        });
    },

    // ---- Helpers ----
    _qTypeBadge(q) {
        const labels = { 'multiple-choice': 'MC', 'true-false': 'T/F', 'code-output': 'Code' };
        return `<span class="lesson-badge" style="font-size:0.65rem;">${labels[q.type] || q.type}</span>`;
    },

    _qTopicBadge(q) {
        if (!q.topic) return '';
        return `<span class="lesson-badge" style="font-size:0.65rem;background:var(--info-bg);color:var(--info);border-color:rgba(59,130,246,0.2);">${q.topic}</span>`;
    },

    _topicIcon(topic) {
        const icons = {
            gotchas: 'bug', decorators: 'wand-magic-sparkles', functions: 'code',
            generators: 'rotate', iterators: 'arrows-rotate', oop: 'cube',
            datastructures: 'database', advanced: 'microchip', modern: 'sparkles',
            performance: 'gauge-high', concurrency: 'cubes', exceptions: 'exclamation-triangle',
            builtins: 'screwdriver-wrench', io: 'folder-open', testing: 'vial',
            modules: 'boxes-stacked', typing: 'tags', internals: 'gear',
            collections: 'layer-group', regex: 'code', networking: 'network-wired'
        };
        return icons[topic] || 'circle-question';
    },

    _escape(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    escapeHtml(text) { return this._escape(text); }
};
