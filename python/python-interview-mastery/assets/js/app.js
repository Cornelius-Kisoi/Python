/* ==========================================
   MAIN APPLICATION MODULE
   ========================================== */

const App = {
    currentRoute: '',
    currentLessonId: null,

    init() {
        // Wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.boot());
        } else {
            this.boot();
        }
    },

    boot() {
        // Hide skeleton, show app
        const skeleton = document.getElementById('loading-skeleton');
        const app = document.getElementById('app');
        if (skeleton) skeleton.style.display = 'none';
        if (app) app.style.display = 'flex';

        // Initialize modules
        Progress.init();
        Progress.startSession();
        Search.init();
        Playground.init();

        // Theme
        this.initTheme();

        // Sidebar
        this.initSidebar();

        // Category navigation
        this.initCategories();

        // Sidebar actions
        this.initSidebarActions();

        // Top bar actions
        this.initTopBar();

        // Routing
        this.initRouter();

        // Keyboard shortcuts
        this.initKeyboardShortcuts();

        // Bottom navigation
        this.initBottomNav();

        // Back to top
        this.initBackToTop();

        // End session on page unload
        window.addEventListener('beforeunload', () => Progress.endSession());

        // Daily challenge notification
        this.initDailyReminder();

        // Check achievements on load
        if (typeof Achievements !== 'undefined') {
            setTimeout(() => Achievements.check(Achievements.getAchievementData()), 1000);
        }
    },

    initBottomNav() {
        document.querySelectorAll('.bottom-nav-item').forEach(item => {
            item.addEventListener('click', () => {
                const path = item.dataset.nav;
                if (path) this.navigate(path);
            });
        });
    },

    initBackToTop() {
        const btn = document.getElementById('back-to-top');
        if (!btn) return;
        window.addEventListener('scroll', () => {
            btn.classList.toggle('visible', window.scrollY > 400);
        });
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    },

    // ---- THEME ----
    initTheme() {
        const toggle = document.getElementById('theme-toggle');
        if (!toggle) return;

        const savedTheme = localStorage.getItem('pim_theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        toggle.checked = savedTheme === 'dark';

        toggle.addEventListener('change', () => {
            const theme = toggle.checked ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('pim_theme', theme);
        });
    },

    // ---- SIDEBAR ----
    initSidebar() {
        const toggle = document.getElementById('sidebar-toggle');
        const close = document.getElementById('sidebar-close');
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');

        if (toggle) {
            toggle.addEventListener('click', () => {
                sidebar.classList.add('open');
                overlay.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
        }

        const closeSidebar = () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        };

        if (close) close.addEventListener('click', closeSidebar);
        if (overlay) overlay.addEventListener('click', closeSidebar);

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && sidebar.classList.contains('open')) {
                closeSidebar();
            }
        });
    },

    // ---- CATEGORIES ----
    initCategories() {
        document.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', () => {
                const category = item.dataset.category;
                document.querySelectorAll('.category-item').forEach(c => c.classList.remove('active'));
                item.classList.add('active');

                if (category === 'all') {
                    this.navigate('/');
                } else {
                    this.navigate(`/category/${category}`);
                }

                // Close sidebar on mobile
                if (window.innerWidth <= 1024) {
                    document.getElementById('sidebar').classList.remove('open');
                    document.getElementById('sidebar-overlay').classList.remove('open');
                    document.body.style.overflow = '';
                }
            });
        });
    },

    // ---- SIDEBAR ACTIONS ----
    initSidebarActions() {
        const bookmarksBtn = document.getElementById('bookmarks-btn');
        const recentBtn = document.getElementById('recent-btn');
        const statsBtn = document.getElementById('stats-btn');
        const achieveBtn = document.getElementById('achievements-btn');
        const dailyBtn = document.getElementById('daily-btn');
        const notesBtn = document.getElementById('notes-btn');
        const exportBtn = document.getElementById('export-btn');
        const deepQuizSideBtn = document.getElementById('deep-quiz-side-btn');

        if (bookmarksBtn) bookmarksBtn.addEventListener('click', () => this.navigate('/bookmarks'));
        if (recentBtn) recentBtn.addEventListener('click', () => this.navigate('/recent'));
        if (statsBtn) statsBtn.addEventListener('click', () => this.navigate('/stats'));
        if (achieveBtn) achieveBtn.addEventListener('click', () => this.navigate('/achievements'));
        if (dailyBtn) dailyBtn.addEventListener('click', () => this.navigate('/daily'));
        if (notesBtn) notesBtn.addEventListener('click', () => this.navigate('/notes'));
        if (exportBtn) exportBtn.addEventListener('click', () => this.exportData());
        if (deepQuizSideBtn) deepQuizSideBtn.addEventListener('click', () => this.navigate('/deep-quiz'));
    },

    initDailyReminder() {
        if (typeof Daily !== 'undefined' && !Daily.isCompleted()) {
            setTimeout(() => {
                this.showToast('Daily challenge available! Click here to start.', 'warning');
            }, 5000);
        }
    },

    exportData() {
        const data = Progress._data;
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `python-mastery-progress-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        this.showToast('Progress exported!', 'success');
    },

    // ---- TOP BAR ----
    initTopBar() {
        const quizBtn = document.getElementById('quiz-random-btn');
        const deepQuizBtn = document.getElementById('deep-quiz-btn');
        const playgroundBtn = document.getElementById('playground-btn');

        if (quizBtn) {
            quizBtn.addEventListener('click', () => {
                Quiz.startRandomQuiz();
            });
        }
        if (deepQuizBtn) {
            deepQuizBtn.addEventListener('click', () => {
                this.navigate('/deep-quiz');
            });
        }
        if (playgroundBtn) {
            playgroundBtn.addEventListener('click', () => {
                this.showPlayground();
            });
        }
    },

    // ---- KEYBOARD SHORTCUTS ----
    initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

            if (e.key === 'q' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                Quiz.startRandomQuiz();
            }
            if (e.key === 'h' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                this.navigate('/');
            }
            if (e.key === 'b' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                this.navigate('/bookmarks');
            }
            if (e.key === 's' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                this.navigate('/stats');
            }
            if (e.key === 'a' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                this.navigate('/achievements');
            }
            if (e.key === 'd' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                this.navigate('/daily');
            }
            if (e.key === 'n' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                this.navigate('/notes');
            }
            if (e.key === 'z' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                this.navigate('/deep-quiz');
            }
        });
    },

    // ---- ROUTER ----
    initRouter() {
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute();
    },

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        this.currentRoute = hash;
        this.renderRoute(hash);
    },

    navigate(path) {
        window.location.hash = path;
    },

    renderRoute(hash) {
        const container = document.getElementById('page-content');
        if (!container) return;

        // Scroll to top
        container.scrollIntoView({ behavior: 'smooth' });
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Parse route
        const parts = hash.split('/').filter(Boolean);

        // Update page title
        const titleEl = document.getElementById('page-title');

        if (parts.length === 0 || parts[0] === '') {
            titleEl.textContent = 'Python Interview Mastery';
            this.renderHome(container);
        } else if (parts[0] === 'lesson' && parts[1]) {
            const lessonNum = parseInt(parts[1]);
            const lesson = Lessons.getByNumber(lessonNum);
            if (lesson) {
                titleEl.textContent = `Lesson ${lesson.number}: ${lesson.title}`;
                this.renderLesson(container, lesson);
            } else {
                this.renderNotFound(container);
            }
        } else if (parts[0] === 'category' && parts[1]) {
            const category = parts[1];
            titleEl.textContent = this.getCategoryTitle(category);
            this.renderCategory(container, category);
        } else if (parts[0] === 'bookmarks') {
            titleEl.textContent = 'Bookmarks';
            this.renderBookmarks(container);
        } else if (parts[0] === 'recent') {
            titleEl.textContent = 'Recently Viewed';
            this.renderRecent(container);
        } else if (parts[0] === 'projects') {
            titleEl.textContent = 'Projects';
            this.renderProjects(container);
        } else if (parts[0] === 'about') {
            titleEl.textContent = 'About';
            this.renderAbout(container);
        } else if (parts[0] === 'playground') {
            titleEl.textContent = 'Python Playground';
            this.renderPlaygroundPage(container);
        } else if (parts[0] === 'stats') {
            titleEl.textContent = 'Study Statistics';
            Stats.render(container);
        } else if (parts[0] === 'achievements') {
            titleEl.textContent = 'Achievements';
            this.renderAchievements(container);
        } else if (parts[0] === 'daily') {
            titleEl.textContent = 'Daily Challenge';
            if (typeof Daily !== 'undefined') Daily.render(container);
            else container.innerHTML = '<p>Loading daily challenge...</p>';
        } else if (parts[0] === 'notes') {
            titleEl.textContent = 'My Notes';
            if (typeof Notes !== 'undefined') Notes.renderNotesPage(container);
            else container.innerHTML = '<p>Loading notes...</p>';
        } else if (parts[0] === 'deep-quiz') {
            titleEl.textContent = 'Deep Python Quiz';
            if (typeof Quiz !== 'undefined' && typeof DeepQuestions !== 'undefined') {
                Quiz.renderDeepQuizLanding(container);
            } else {
                container.innerHTML = '<p>Loading quiz module...</p>';
            }
        } else {
            this.renderNotFound(container);
        }

        Progress.updateUI();
        this.updateBottomNav(hash);
        this.updateNotesBadge();
    },

    updateBottomNav(hash) {
        document.querySelectorAll('.bottom-nav-item').forEach(item => {
            const path = item.dataset.nav;
            item.classList.toggle('active', path === hash || (path === '/' && (hash === '/' || hash === '')));
        });
    },

    updateNotesBadge() {
        const badge = document.getElementById('notes-badge');
        if (badge && typeof Notes !== 'undefined') {
            const count = Notes.getAllNotes().length;
            badge.textContent = count;
            badge.style.display = count > 0 ? 'block' : 'none';
        }
    },

    getCategoryTitle(category) {
        const titles = {
            'fundamentals': 'Python Fundamentals (Lessons 1-20)',
            'functions': 'Functions, OOP & Modules (Lessons 21-40)',
            'datastructures': 'Data Structures & File Handling (Lessons 41-60)',
            'advanced': 'Advanced Python & Libraries (Lessons 61-80)',
            'interview': 'Interview, Performance & Modern Python (Lessons 81-100)'
        };
        return titles[category] || 'Category';
    },

    // ---- HOME PAGE ----
    renderHome(container) {
        const completed = Progress.getCompletedCount();
        const streak = Progress.getStreak();
        const bookmarks = Progress.getBookmarks().length;

        container.innerHTML = `
            <div class="fade-in">
                <section class="hero">
                    <div class="hero-badge">
                        <i class="fas fa-star"></i> Top 100 Python Interview Questions
                    </div>
                    <h1 class="hero-title">Master Python Interviews</h1>
                    <p class="hero-subtitle">Learn Python from beginner to advanced through the Top 100 Interview Questions with detailed explanations, interactive coding examples, quizzes, and projects.</p>
                    <div class="hero-actions">
                        <a class="btn btn-primary" href="#/lesson/1"><i class="fas fa-rocket"></i> Start Learning</a>
                        <button class="btn btn-secondary" id="home-quiz-btn"><i class="fas fa-question-circle"></i> Quick Quiz</button>
                        <button class="btn btn-secondary" id="home-deep-btn"><i class="fas fa-brain"></i> Deep Quiz</button>
                    </div>
                    <div class="stats-grid">
                        <div class="stat-card"><span class="stat-number">100</span><span class="stat-label">Lessons</span></div>
                        <div class="stat-card"><span class="stat-number">${completed}</span><span class="stat-label">Completed</span></div>
                        <div class="stat-card"><span class="stat-number">${streak}</span><span class="stat-label">Day Streak</span></div>
                        <div class="stat-card"><span class="stat-number">${bookmarks}</span><span class="stat-label">Bookmarks</span></div>
                    </div>
                </section>

                <section class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fas fa-book-open"></i></div>
                        <h3>100 Comprehensive Lessons</h3>
                        <p>Each with detailed explanations, code examples, and interview tips from industry experts.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fas fa-terminal"></i></div>
                        <h3>Interactive Playground</h3>
                        <p>Write and execute Python code directly in your browser with instant feedback.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fas fa-brain"></i></div>
                        <h3>Practice Quizzes</h3>
                        <p>Test your knowledge with multiple choice, true/false, and code output questions.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fas fa-project-diagram"></i></div>
                        <h3>Real-World Projects</h3>
                        <p>Build 15+ production-ready Python projects from scratch with guidance.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fas fa-chart-line"></i></div>
                        <h3>Track Progress</h3>
                        <p>Monitor your learning journey with streaks, completion stats, and quiz scores.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fas fa-briefcase"></i></div>
                        <h3>Interview Ready</h3>
                        <p>Prepare with interview-specific answers, common questions, and expert tips.</p>
                    </div>
                </section>

                <section class="categories-preview">
                    <h2>Course Curriculum</h2>
                    ${this.getCategoryCards()}
                </section>
            </div>
        `;

        document.getElementById('home-quiz-btn').addEventListener('click', () => Quiz.startRandomQuiz());
        document.getElementById('home-deep-btn').addEventListener('click', () => App.navigate('/deep-quiz'));
    },

    getCategoryCards() {
        const cats = [
            { id: 'fundamentals', icon: 'fa-cube', name: 'Python Fundamentals', desc: 'Variables, data types, strings, operators, and core concepts.', range: '1 - 20' },
            { id: 'functions', icon: 'fa-code-branch', name: 'Functions, OOP & Modules', desc: 'Functions, classes, inheritance, decorators, and modular programming.', range: '21 - 40' },
            { id: 'datastructures', icon: 'fa-database', name: 'Data Structures & File Handling', desc: 'Lists, dictionaries, sets, file I/O, JSON, exceptions, and context managers.', range: '41 - 60' },
            { id: 'advanced', icon: 'fa-microchip', name: 'Advanced Python & Libraries', desc: 'Async, threading, memory management, regex, testing, and popular libraries.', range: '61 - 80' },
            { id: 'interview', icon: 'fa-briefcase', name: 'Interview, Performance & Modern Python', desc: 'GIL, optimization, profiling, type hints, pattern matching, and PEP 8.', range: '81 - 100' }
        ];
        return cats.map(c => `
            <div class="category-card" data-category="${c.id}">
                <div class="cat-icon"><i class="fas ${c.icon}"></i></div>
                <div class="cat-info">
                    <div class="cat-name">${c.name}</div>
                    <div class="cat-desc">${c.desc}</div>
                </div>
                <div class="cat-range">${c.range}</div>
            </div>
        `).join('');
    },

    // ---- LESSON PAGE ----
    renderLesson(container, lesson) {
        const isComplete = Progress.isLessonComplete(lesson.id);
        const isBookmarked = Progress.isBookmarked(lesson.id);

        // Track as recently viewed
        Progress.addRecentlyViewed(lesson.id);

        const sectionTemplates = {
            definition: { icon: 'fa-info-circle', title: 'Definition' },
            whyInterviewersAsk: { icon: 'fa-question-circle', title: 'Why Interviewers Ask This' },
            keyPoints: { icon: 'fa-list-check', title: 'Key Points' },
            deepExplanation: { icon: 'fa-microscope', title: 'Deep Explanation' },
            syntax: { icon: 'fa-code', title: 'Syntax' },
            practicalExamples: { icon: 'fa-flask', title: 'Practical Examples' },
            output: { icon: 'fa-display', title: 'Expected Output' },
            visualExplanation: { icon: 'fa-diagram-project', title: 'Visual Explanation' },
            realProjectExample: { icon: 'fa-building', title: 'Real Project Example' },
            interviewAnswer: { icon: 'fa-user-tie', title: 'Interview Answer' },
            commonMistakes: { icon: 'fa-exclamation-triangle', title: 'Common Mistakes' },
            bestPractices: { icon: 'fa-check-circle', title: 'Best Practices' },
            performanceTips: { icon: 'fa-gauge-high', title: 'Performance Tips' },
            versionCompatibility: { icon: 'fa-code-compare', title: 'Version Compatibility' },
            relatedLessons: { icon: 'fa-link', title: 'Related Lessons' },
            practiceQuestions: { icon: 'fa-pen', title: 'Practice Questions' },
            codingChallenges: { icon: 'fa-trophy', title: 'Coding Challenges' },
            summary: { icon: 'fa-book', title: 'Summary' },
            keyTakeaways: { icon: 'fa-gem', title: 'Key Takeaways' }
        };

        let html = `
            <div class="fade-in">
                <div class="lesson-header">
                    <div class="lesson-meta">
                        <span class="lesson-badge"><i class="fas fa-${lesson.category === 'fundamentals' ? 'cube' : lesson.category === 'functions' ? 'code-branch' : lesson.category === 'datastructures' ? 'database' : lesson.category === 'advanced' ? 'microchip' : 'briefcase'}"></i> ${this.getCategoryLabel(lesson.category)}</span>
                        <span class="lesson-number">Lesson ${lesson.number} of 100</span>
                        <div class="lesson-actions">
                            <button class="lesson-action-btn completed-btn ${isComplete ? 'completed' : ''}" id="lesson-complete" data-id="${lesson.id}">
                                <i class="fas ${isComplete ? 'fa-check-circle' : 'fa-circle'}"></i> ${isComplete ? 'Completed' : 'Mark Complete'}
                            </button>
                            <button class="lesson-action-btn ${isBookmarked ? 'active' : ''}" id="lesson-bookmark" data-id="${lesson.id}">
                                <i class="fas ${isBookmarked ? 'fa-bookmark' : 'fa-regular fa-bookmark'}"></i> ${isBookmarked ? 'Bookmarked' : 'Bookmark'}
                            </button>
                            <button class="lesson-action-btn" id="lesson-quiz" data-id="${lesson.id}">
                                <i class="fas fa-question-circle"></i> Quiz
                            </button>
                        </div>
                    </div>
                    <h1 class="lesson-title">${lesson.number}. ${lesson.title}</h1>
                </div>
        `;

        // Definition
        if (lesson.definition) {
            html += this.section('definition', sectionTemplates.definition, `<p>${lesson.definition}</p>`);
        }

        // Why Interviewers Ask
        if (lesson.whyInterviewersAsk) {
            html += this.section('whyInterviewersAsk', sectionTemplates.whyInterviewersAsk, `<p>${lesson.whyInterviewersAsk}</p>`);
        }

        // Key Points
        if (lesson.keyPoints && lesson.keyPoints.length) {
            html += this.section('keyPoints', sectionTemplates.keyPoints, `
                <ul class="key-points">
                    ${lesson.keyPoints.map(kp => `<li>${kp}</li>`).join('')}
                </ul>
            `);
        }

        // Deep Explanation
        if (lesson.deepExplanation) {
            html += this.section('deepExplanation', sectionTemplates.deepExplanation, `<p>${lesson.deepExplanation}</p>`);
        }

        // Syntax
        if (lesson.syntax) {
            html += this.section('syntax', sectionTemplates.syntax, `
                <div class="code-block-wrapper">
                    <div class="code-toolbar">
                        <span>Python</span>
                        <button class="copy-btn" onclick="App.copyCode(this)"><i class="fas fa-copy"></i> Copy</button>
                    </div>
                    <pre class="line-numbers"><code class="language-python">${this.escHtml(lesson.syntax)}</code></pre>
                </div>
            `);
        }

        // Practical Examples
        if (lesson.practicalExamples && lesson.practicalExamples.length) {
            let examplesHtml = '';
            lesson.practicalExamples.forEach((ex, i) => {
                examplesHtml += `
                    <div class="accordion">
                        <div class="accordion-header" onclick="App.toggleAccordion(this)">
                            <span>${ex.title || `Example ${i + 1}`}</span>
                            <span class="accordion-icon"><i class="fas fa-chevron-down"></i></span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-body-inner">
                                ${ex.explanation ? `<p style="margin-bottom: 0.75rem;">${ex.explanation}</p>` : ''}
                                <div class="code-block-wrapper">
                                    <div class="code-toolbar">
                                        <span>Python</span>
                                        <button class="copy-btn" onclick="App.copyCode(this)"><i class="fas fa-copy"></i> Copy</button>
                                    </div>
                                    <pre class="line-numbers"><code class="language-python">${this.escHtml(ex.code)}</code></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            });
            html += this.section('practicalExamples', sectionTemplates.practicalExamples, examplesHtml);
        }

        // Output
        if (lesson.output) {
            html += this.section('output', sectionTemplates.output, `
                <div class="example-output">${lesson.output}</div>
            `);
        }

        // Visual Explanation
        if (lesson.visualDiagram && lesson.visualDiagram.length) {
            html += this.section('visualExplanation', sectionTemplates.visualExplanation, `
                <div class="visual-diagram">
                    ${lesson.visualDiagram.map((step, i) => `
                        <div class="diagram-step ${i === Math.floor(lesson.visualDiagram.length / 2) ? 'highlight' : ''}">${step}</div>
                        ${i < lesson.visualDiagram.length - 1 ? '<span class="diagram-arrow"><i class="fas fa-arrow-right"></i></span>' : ''}
                    `).join('')}
                </div>
            `);
        }

        // Real Project Example
        if (lesson.realProjectExample) {
            html += this.section('realProjectExample', sectionTemplates.realProjectExample, `<p>${lesson.realProjectExample}</p>`);
        }

        // Interview Answer
        if (lesson.interviewAnswer) {
            html += this.section('interviewAnswer', sectionTemplates.interviewAnswer, `
                <p><strong>Short Answer:</strong> ${lesson.interviewAnswer.short || lesson.interviewAnswer}</p>
                ${lesson.interviewAnswer.detailed ? `<p style="margin-top: 0.75rem;"><strong>Detailed Answer:</strong> ${lesson.interviewAnswer.detailed}</p>` : ''}
            `);
        }

        // Common Mistakes
        if (lesson.commonMistakes && lesson.commonMistakes.length) {
            html += this.section('commonMistakes', sectionTemplates.commonMistakes, `
                <ul class="key-points">
                    ${lesson.commonMistakes.map(m => `<li>${m}</li>`).join('')}
                </ul>
            `);
        }

        // Best Practices
        if (lesson.bestPractices && lesson.bestPractices.length) {
            html += this.section('bestPractices', sectionTemplates.bestPractices, `
                <ul class="key-points">
                    ${lesson.bestPractices.map(bp => `<li>${bp}</li>`).join('')}
                </ul>
            `);
        }

        // Performance Tips
        if (lesson.performanceTips && lesson.performanceTips.length) {
            html += this.section('performanceTips', sectionTemplates.performanceTips, `
                <ul class="key-points">
                    ${lesson.performanceTips.map(pt => `<li>${pt}</li>`).join('')}
                </ul>
            `);
        }

        // Version Compatibility
        if (lesson.versionCompatibility) {
            html += this.section('versionCompatibility', sectionTemplates.versionCompatibility, `<p>${lesson.versionCompatibility}</p>`);
        }

        // Related Lessons
        if (lesson.relatedLessons && lesson.relatedLessons.length) {
            const relatedItems = lesson.relatedLessons.map(id => {
                const rel = Lessons.getById(id);
                return rel ? `<div class="related-link" onclick="App.navigate('/lesson/${rel.number}')"><i class="fas fa-file-lines" style="color:var(--accent);"></i> ${rel.number}. ${rel.title}</div>` : '';
            }).filter(Boolean).join('');
            html += this.section('relatedLessons', sectionTemplates.relatedLessons, `<div class="related-grid">${relatedItems}</div>`);
        }

        // Practice Questions
        if (lesson.practiceQuestions && lesson.practiceQuestions.length) {
            html += this.section('practiceQuestions', sectionTemplates.practiceQuestions, `
                ${lesson.practiceQuestions.map((pq, i) => `
                    <div class="practice-question">
                        <div class="q-text">${i + 1}. ${pq.question}</div>
                        <button class="q-toggle" onclick="this.nextElementSibling.classList.toggle('show'); this.textContent = this.nextElementSibling.classList.contains('show') ? 'Hide Answer' : 'Show Answer'">Show Answer</button>
                        <div class="q-answer">${pq.answer}</div>
                    </div>
                `).join('')}
            `);
        }

        // Coding Challenges
        if (lesson.codingChallenges && lesson.codingChallenges.length) {
            html += this.section('codingChallenges', sectionTemplates.codingChallenges, `
                ${lesson.codingChallenges.map(cc => `
                    <div class="challenge-card">
                        <div class="challenge-header">
                            <span class="challenge-title">${cc.title}</span>
                            <span class="challenge-difficulty difficulty-${cc.difficulty}">${cc.difficulty}</span>
                        </div>
                        <div class="challenge-desc">${cc.description}</div>
                        ${cc.solution ? `
                            <div class="accordion" style="margin-top: 0.75rem;">
                                <div class="accordion-header" onclick="App.toggleAccordion(this)">
                                    <span>Solution</span>
                                    <span class="accordion-icon"><i class="fas fa-chevron-down"></i></span>
                                </div>
                                <div class="accordion-body">
                                    <div class="accordion-body-inner">
                                        <div class="code-block-wrapper">
                                            <div class="code-toolbar">
                                                <span>Python</span>
                                                <button class="copy-btn" onclick="App.copyCode(this)"><i class="fas fa-copy"></i> Copy</button>
                                            </div>
                                            <pre class="line-numbers"><code class="language-python">${this.escHtml(cc.solution)}</code></pre>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            `);
        }

        // Summary
        if (lesson.summary) {
            html += this.section('summary', sectionTemplates.summary, `<p>${lesson.summary}</p>`);
        }

        // Key Takeaways
        if (lesson.keyTakeaways && lesson.keyTakeaways.length) {
            html += this.section('keyTakeaways', sectionTemplates.keyTakeaways, `
                <ul class="takeaways-list">
                    ${lesson.keyTakeaways.map(kt => `<li>${kt}</li>`).join('')}
                </ul>
            `);
        }

        // Playground
        html += `<div id="lesson-playground"></div>`;

        // Notes
        html += `<div id="lesson-notes" style="margin-top:1.5rem;"></div>`;

        // Navigation
        const prev = Lessons.getByNumber(lesson.number - 1);
        const next = Lessons.getByNumber(lesson.number + 1);
        html += `
            <div style="display:flex;justify-content:space-between;gap:1rem;margin-top:2rem;flex-wrap:wrap;">
                ${prev ? `<button class="btn btn-secondary" onclick="App.navigate('/lesson/${prev.number}')"><i class="fas fa-arrow-left"></i> ${prev.number}. ${prev.title}</button>` : '<div></div>'}
                ${next ? `<button class="btn btn-primary" onclick="App.navigate('/lesson/${next.number}')">${next.number}. ${next.title} <i class="fas fa-arrow-right"></i></button>` : ''}
            </div>
        `;

        html += '</div>';
        container.innerHTML = html;

        // Attach lesson events
        this.attachLessonEvents(lesson);

        // Highlight code
        if (typeof Prism !== 'undefined') {
            Prism.highlightAll();
        }

        // Render playground
        const pgContainer = document.getElementById('lesson-playground');
        if (pgContainer && lesson.playgroundCode) {
            Playground.render(pgContainer, lesson.playgroundCode);
        } else if (pgContainer && lesson.syntax) {
            Playground.render(pgContainer, lesson.syntax);
        } else if (pgContainer) {
            Playground.render(pgContainer, 'print("Hello from Python Interview Mastery!")');
        }

        // Render notes
        const notesContainer = document.getElementById('lesson-notes');
        if (notesContainer && typeof Notes !== 'undefined') {
            Notes.renderEditor(lesson.id, notesContainer);
        }

        // Init accordions
        this.initAccordions();

        // Scroll animations
        this.initScrollAnimations();
    },

    section(id, template, content) {
        return `
            <div class="lesson-section" id="section-${id}">
                <div class="section-title">
                    <span class="title-icon"><i class="fas ${template.icon}"></i></span>
                    ${template.title}
                </div>
                <div class="section-content">
                    ${content}
                </div>
            </div>
        `;
    },

    attachLessonEvents(lesson) {
        // Complete button
        const completeBtn = document.getElementById('lesson-complete');
        if (completeBtn) {
            completeBtn.addEventListener('click', () => {
                const isComplete = Progress.toggleLessonComplete(lesson.id);
                completeBtn.classList.toggle('completed', isComplete);
                completeBtn.innerHTML = `<i class="fas ${isComplete ? 'fa-check-circle' : 'fa-circle'}"></i> ${isComplete ? 'Completed' : 'Mark Complete'}`;
                App.showToast(isComplete ? 'Lesson marked as complete!' : 'Lesson marked as incomplete', 'success');
            });
        }

        // Bookmark button
        const bookmarkBtn = document.getElementById('lesson-bookmark');
        if (bookmarkBtn) {
            bookmarkBtn.addEventListener('click', () => {
                const isBookmarked = Progress.toggleBookmark(lesson.id);
                bookmarkBtn.classList.toggle('active', isBookmarked);
                bookmarkBtn.innerHTML = `<i class="fas ${isBookmarked ? 'fa-bookmark' : 'fa-regular fa-bookmark'}"></i> ${isBookmarked ? 'Bookmarked' : 'Bookmark'}`;
                App.showToast(isBookmarked ? 'Lesson bookmarked!' : 'Bookmark removed', 'info');
            });
        }

        // Quiz button
        const quizBtn = document.getElementById('lesson-quiz');
        if (quizBtn) {
            quizBtn.addEventListener('click', () => {
                Quiz.startLessonQuiz(lesson.id);
            });
        }
    },

    // ---- CATEGORY PAGE ----
    renderCategory(container, category) {
        const lessons = Lessons.getByCategory(category);
        const title = this.getCategoryTitle(category);

        container.innerHTML = `
            <div class="fade-in">
                <div class="lesson-header">
                    <h1 class="lesson-title">${title}</h1>
                    <p style="color: var(--text-secondary);">${lessons.length} lessons</p>
                </div>
                <div style="display:grid;gap:0.75rem;">
                    ${lessons.map(lesson => {
                        const complete = Progress.isLessonComplete(lesson.id);
                        const bookmarked = Progress.isBookmarked(lesson.id);
                        return `
                            <div class="category-card" onclick="App.navigate('/lesson/${lesson.number}')">
                                <div class="cat-icon"><i class="fas ${complete ? 'fa-check-circle' : 'fa-file-lines'}" style="color: ${complete ? 'var(--success)' : 'var(--accent)'};"></i></div>
                                <div class="cat-info">
                                    <div class="cat-name">${lesson.number}. ${lesson.title}</div>
                                    <div class="cat-desc">${(lesson.definition || '').slice(0, 120)}${(lesson.definition || '').length > 120 ? '...' : ''}</div>
                                </div>
                                <div style="display:flex;align-items:center;gap:0.5rem;color:var(--text-tertiary);">
                                    ${bookmarked ? '<i class="fas fa-bookmark" style="color:var(--accent);"></i>' : ''}
                                    <i class="fas fa-chevron-right"></i>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    // ---- BOOKMARKS ----
    renderBookmarks(container) {
        const ids = Progress.getBookmarks();
        const lessons = ids.map(id => Lessons.getById(id)).filter(Boolean);

        container.innerHTML = `
            <div class="fade-in">
                <div class="list-panel">
                    <h2><i class="fas fa-bookmark" style="color:var(--accent);"></i> Your Bookmarks</h2>
                    ${lessons.length ? lessons.map(lesson => `
                        <div class="list-item" onclick="App.navigate('/lesson/${lesson.number}')">
                            <span class="item-icon"><i class="fas fa-file-lines"></i></span>
                            <div class="item-info">
                                <div class="item-title">${lesson.number}. ${lesson.title}</div>
                                <div class="item-meta">${this.getCategoryLabel(lesson.category)}</div>
                            </div>
                            <button class="item-remove" onclick="event.stopPropagation(); Progress.toggleBookmark('${lesson.id}'); App.renderBookmarks(document.getElementById('page-content'))" title="Remove bookmark">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    `).join('') : '<div class="list-empty"><i class="fas fa-bookmark" style="font-size:2rem;margin-bottom:0.5rem;color:var(--text-tertiary);"></i><br>No bookmarks yet.<br>Bookmark lessons to save them for later.</div>'}
                </div>
            </div>
        `;
    },

    // ---- RECENTLY VIEWED ----
    renderRecent(container) {
        const ids = Progress.getRecentlyViewed();
        const lessons = ids.map(id => Lessons.getById(id)).filter(Boolean);

        container.innerHTML = `
            <div class="fade-in">
                <div class="list-panel">
                    <h2><i class="fas fa-clock-rotate" style="color:var(--accent);"></i> Recently Viewed</h2>
                    ${lessons.length ? lessons.map(lesson => `
                        <div class="list-item" onclick="App.navigate('/lesson/${lesson.number}')">
                            <span class="item-icon"><i class="fas fa-file-lines"></i></span>
                            <div class="item-info">
                                <div class="item-title">${lesson.number}. ${lesson.title}</div>
                                <div class="item-meta">${this.getCategoryLabel(lesson.category)}</div>
                            </div>
                        </div>
                    `).join('') : '<div class="list-empty"><i class="fas fa-history" style="font-size:2rem;margin-bottom:0.5rem;color:var(--text-tertiary);"></i><br>No recently viewed lessons.</div>'}
                </div>
            </div>
        `;
    },

    // ---- PROJECTS PAGE ----
    renderProjects(container) {
        const projects = [
            { icon: 'fa-calculator', name: 'Calculator', desc: 'Build a GUI calculator with Python tkinter supporting basic arithmetic operations.', difficulty: 'Beginner', lessons: '1-5' },
            { icon: 'fa-gamepad', name: 'Number Guessing Game', desc: 'Create an interactive number guessing game with difficulty levels and scoring.', difficulty: 'Beginner', lessons: '6-10' },
            { icon: 'fa-key', name: 'Password Generator', desc: 'Build a secure password generator with customizable options and strength validation.', difficulty: 'Beginner', lessons: '11-15' },
            { icon: 'fa-list-check', name: 'To-Do Application', desc: 'Create a CLI to-do app with file persistence, categories, and due dates.', difficulty: 'Beginner', lessons: '16-20' },
            { icon: 'fa-address-book', name: 'Contact Book', desc: 'Build a contact management system with search, edit, and export features.', difficulty: 'Intermediate', lessons: '21-25' },
            { icon: 'fa-graduation-cap', name: 'Student Management System', desc: 'Create a system for managing student records, grades, and attendance.', difficulty: 'Intermediate', lessons: '26-30' },
            { icon: 'fa-wallet', name: 'Expense Tracker', desc: 'Build an expense tracking app with categories, reports, and data visualization.', difficulty: 'Intermediate', lessons: '31-35' },
            { icon: 'fa-warehouse', name: 'Inventory Management System', desc: 'Create a complete inventory management system with stock alerts and reporting.', difficulty: 'Advanced', lessons: '36-40' },
            { icon: 'fa-building-columns', name: 'Banking System', desc: 'Build a banking application with accounts, transactions, and interest calculations.', difficulty: 'Advanced', lessons: '41-45' },
            { icon: 'fa-book', name: 'Library Management System', desc: 'Create a library system with book tracking, member management, and borrowing.', difficulty: 'Advanced', lessons: '46-50' },
            { icon: 'fa-cloud', name: 'REST API with FastAPI', desc: 'Build a production-ready REST API using FastAPI with database integration.', difficulty: 'Advanced', lessons: '51-60' },
            { icon: 'fa-spider', name: 'Web Scraper', desc: 'Create a web scraping tool using BeautifulSoup and requests for data extraction.', difficulty: 'Intermediate', lessons: '61-65' },
            { icon: 'fa-cloud-sun', name: 'Weather App', desc: 'Build a weather application using external APIs with data visualization.', difficulty: 'Intermediate', lessons: '66-70' },
            { icon: 'fa-robot', name: 'Automation Scripts', desc: 'Create useful automation scripts for file organization, email, and data processing.', difficulty: 'Intermediate', lessons: '71-75' },
            { icon: 'fa-folder-open', name: 'File Organizer', desc: 'Build a file organization tool that automatically sorts files by type and date.', difficulty: 'Beginner', lessons: '76-80' }
        ];

        container.innerHTML = `
            <div class="fade-in">
                <div class="lesson-header">
                    <h1 class="lesson-title"><i class="fas fa-project-diagram" style="color:var(--accent);"></i> Projects</h1>
                    <p style="color: var(--text-secondary);">Build real-world Python projects to reinforce your learning</p>
                </div>
                <div style="display:grid;gap:1rem;">
                    ${projects.map(p => `
                        <div class="project-card">
                            <div class="project-icon"><i class="fas ${p.icon}"></i></div>
                            <h3>${p.name}</h3>
                            <p>${p.desc}</p>
                            <div class="project-meta">
                                <span class="lesson-badge">${p.difficulty}</span>
                                <span>Related: Lessons ${p.lessons}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    // ---- ABOUT PAGE ----
    renderAbout(container) {
        container.innerHTML = `
            <div class="fade-in about-page">
                <div class="lesson-header">
                    <h1 class="lesson-title">About Python Interview Mastery</h1>
                </div>
                <p>Python Interview Mastery is a comprehensive learning platform designed to help developers of all levels prepare for Python technical interviews. With 100 meticulously crafted lessons covering everything from fundamentals to advanced concepts, this platform provides everything you need to succeed.</p>
                <p>Each lesson includes detailed explanations, practical code examples, visual diagrams, interview tips, practice questions, and coding challenges. Our interactive Python playground lets you experiment with code directly in your browser, while the quiz system helps reinforce your understanding.</p>
                <p>Whether you're a beginner just starting with Python or an experienced developer preparing for a senior role, Python Interview Mastery has you covered with progressive content that builds on itself.</p>
                <p><strong>Key Features:</strong></p>
                <ul class="key-points">
                    <li>100 comprehensive lessons covering the full Python ecosystem</li>
                    <li>Interactive Python code playground (browser-based execution)</li>
                    <li>Built-in quiz system with multiple question types</li>
                    <li>Progress tracking with study streaks and completion stats</li>
                    <li>Bookmark and recently viewed features for personalized learning</li>
                    <li>15+ real-world projects to build practical skills</li>
                    <li>Dark and light themes for comfortable learning</li>
                    <li>Full offline support - everything runs in your browser</li>
                </ul>
            </div>
        `;
    },

    // ---- PLAYGROUND PAGE ----
    showPlayground() {
        const container = document.getElementById('page-content');
        this.renderPlaygroundPage(container);
    },

    renderPlaygroundPage(container) {
        container.innerHTML = `
            <div class="fade-in">
                <div class="lesson-header">
                    <h1 class="lesson-title"><i class="fas fa-terminal" style="color:var(--accent);"></i> Python Playground</h1>
                    <p style="color: var(--text-secondary);">Write, run, and experiment with Python code directly in your browser</p>
                </div>
                <div id="pg-full-container"></div>
                <div class="lesson-section" style="margin-top:1rem;">
                    <div class="section-title">
                        <span class="title-icon"><i class="fas fa-lightbulb"></i></span>
                        Try These Examples
                    </div>
                    <div class="section-content">
                        <div class="related-grid">
                            <div class="related-link" onclick="document.querySelector('#pg-full-container textarea').value = 'print(\"Hello, Python Interview Mastery!\")\n\ndef greet(name):\n    return f\"Hello, {name}!\"\n\nprint(greet(\"Developer\"))\n\n# List comprehension\nsquares = [x**2 for x in range(10)]\nprint(f\"Squares: {squares}\")'; App.showToast('Code loaded! Click Run to execute.', 'info')">
                                <i class="fas fa-code"></i> Hello Python
                            </div>
                            <div class="related-link" onclick="document.querySelector('#pg-full-container textarea').value = '# Function with decorator\ndef timer(func):\n    def wrapper(*args, **kwargs):\n        import time\n        start = time.time()\n        result = func(*args, **kwargs)\n        end = time.time()\n        print(f\"Execution: {end-start:.4f}s\")\n        return result\n    return wrapper\n\n@timer\ndef slow_add(a, b):\n    import time\n    time.sleep(0.1)\n    return a + b\n\nprint(slow_add(5, 3))'; App.showToast('Code loaded! Click Run to execute.', 'info')">
                                <i class="fas fa-code"></i> Decorator Demo
                            </div>
                            <div class="related-link" onclick="document.querySelector('#pg-full-container textarea').value = '# Class example\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    \n    def deposit(self, amount):\n        self.balance += amount\n        return f\"Deposited {amount}. Balance: {self.balance}\"\n    \n    def withdraw(self, amount):\n        if amount > self.balance:\n            return \"Insufficient funds!\"\n        self.balance -= amount\n        return f\"Withdrew {amount}. Balance: {self.balance}\"\n\nacc = BankAccount(\"Alice\", 1000)\nprint(acc.deposit(500))\nprint(acc.withdraw(200))'; App.showToast('Code loaded! Click Run to execute.', 'info')">
                                <i class="fas fa-code"></i> OOP Demo
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        const pgContainer = document.getElementById('pg-full-container');
        Playground.render(pgContainer, 'print("Welcome to Python Interview Mastery Playground!")\n\n# Try writing your own Python code here\nname = "Python Developer"\nprint(f"Hello, {name}!")');
    },

    // ---- ACHIEVEMENTS ----
    renderAchievements(container) {
        const all = Achievements.getAll();
        const unlocked = Achievements.getUnlocked();
        container.innerHTML = `
            <div class="fade-in">
                <div class="lesson-header">
                    <h1 class="lesson-title"><i class="fas fa-trophy" style="color:var(--accent);"></i> Achievements</h1>
                    <p style="color: var(--text-secondary);">${unlocked.length} / ${all.length} unlocked</p>
                </div>
                <div class="achievements-grid">
                    ${Achievements.renderBadges()}
                </div>
            </div>
        `;
    },

    // ---- NOT FOUND ----
    renderNotFound(container) {
        container.innerHTML = `
            <div style="text-align:center;padding:4rem 1rem;">
                <div style="font-size:4rem;margin-bottom:1rem;">🔍</div>
                <h1 style="font-size:1.5rem;margin-bottom:0.5rem;">Page Not Found</h1>
                <p style="color:var(--text-secondary);margin-bottom:1.5rem;">The page you're looking for doesn't exist.</p>
                <a class="btn btn-primary" href="#/"><i class="fas fa-home"></i> Back to Home</a>
            </div>
        `;
    },

    // ---- UTILITIES ----
    getCategoryLabel(category) {
        const labels = {
            'fundamentals': 'Python Fundamentals',
            'functions': 'Functions, OOP & Modules',
            'datastructures': 'Data Structures & File Handling',
            'advanced': 'Advanced Python & Libraries',
            'interview': 'Interview, Performance & Modern Python'
        };
        return labels[category] || category;
    },

    toggleAccordion(header) {
        header.classList.toggle('active');
        const body = header.nextElementSibling;
        if (body.style.maxHeight) {
            body.style.maxHeight = null;
        } else {
            body.style.maxHeight = body.scrollHeight + 80 + 'px';
        }
    },

    initAccordions() {
        document.querySelectorAll('.accordion-header').forEach(h => {
            if (!h._listener) {
                h._listener = true;
                h.addEventListener('click', () => App.toggleAccordion(h));
            }
        });
    },

    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('scroll-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.lesson-section').forEach(el => {
            el.classList.add('scroll-hidden');
            observer.observe(el);
        });
    },

    copyCode(btn) {
        const pre = btn.closest('.code-block-wrapper').querySelector('pre code');
        if (pre) {
            navigator.clipboard.writeText(pre.textContent).then(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Copied';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-copy"></i> Copy';
                    btn.classList.remove('copied');
                }, 2000);
            });
        }
    },

    escHtml(text) {
        if (!text) return '';
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    },

    showToast(msg, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle', warning: 'fa-exclamation-circle' };
        toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${msg}`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// Initialize the app
App.init();
