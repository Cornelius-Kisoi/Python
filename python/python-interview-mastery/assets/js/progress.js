/* ==========================================
   PROGRESS TRACKING MODULE
   ========================================== */

const Progress = {
    STORAGE_KEY: 'pim_progress',

    _data: null,

    init() {
        this._data = this.load();
        return this;
    },

    load() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            if (raw) {
                const data = JSON.parse(raw);
                return {
                    completedLessons: data.completedLessons || [],
                    quizScores: data.quizScores || {},
                    bookmarks: data.bookmarks || [],
                    recentlyViewed: data.recentlyViewed || [],
                    studyStreak: data.studyStreak || 0,
                    lastStudyDate: data.lastStudyDate || null,
                    studyTime: data.studyTime || 0,
                    projectsCompleted: data.projectsCompleted || [],
                    dailyChallengeCount: data.dailyChallengeCount || 0,
                    speedDemon: data.speedDemon || false,
                    sessionStart: data.sessionStart || null,
                    ...data
                };
            }
        } catch (e) {
            console.warn('Failed to load progress:', e);
        }
        return this.defaults();
    },

    defaults() {
        return {
            completedLessons: [],
            quizScores: {},
            bookmarks: [],
            recentlyViewed: [],
            studyStreak: 0,
            lastStudyDate: null,
            studyTime: 0,
            projectsCompleted: [],
            dailyChallengeCount: 0,
            speedDemon: false,
            sessionStart: null
        };
    },

    startSession() {
        if (!this._data.sessionStart) {
            this._data.sessionStart = Date.now();
            this.save();
        }
    },

    endSession() {
        if (this._data.sessionStart) {
            const elapsed = Math.floor((Date.now() - this._data.sessionStart) / 60000);
            if (elapsed > 0) {
                this._data.studyTime = (this._data.studyTime || 0) + elapsed;
            }
            this._data.sessionStart = null;
            this.save();
        }
    },

    save() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._data));
        } catch (e) {
            console.warn('Failed to save progress:', e);
        }
    },

    reset() {
        this._data = this.defaults();
        this.save();
        this.updateUI();
    },

    // --- Completed Lessons ---
    isLessonComplete(lessonId) {
        return this._data.completedLessons.includes(lessonId);
    },

    toggleLessonComplete(lessonId) {
        const idx = this._data.completedLessons.indexOf(lessonId);
        if (idx === -1) {
            this._data.completedLessons.push(lessonId);
        } else {
            this._data.completedLessons.splice(idx, 1);
        }
        this.updateStreak();
        this.save();
        this.updateUI();
        if (typeof Achievements !== 'undefined') {
            Achievements.check(Achievements.getAchievementData());
        }
        return this.isLessonComplete(lessonId);
    },

    getCompletedCount() {
        return this._data.completedLessons.length;
    },

    getProgressPercent() {
        return Math.round((this.getCompletedCount() / 100) * 100);
    },

    // --- Bookmarks ---
    isBookmarked(lessonId) {
        return this._data.bookmarks.includes(lessonId);
    },

    toggleBookmark(lessonId) {
        const idx = this._data.bookmarks.indexOf(lessonId);
        if (idx === -1) {
            this._data.bookmarks.push(lessonId);
        } else {
            this._data.bookmarks.splice(idx, 1);
        }
        this.save();
        this.updateUI();
        return this.isBookmarked(lessonId);
    },

    getBookmarks() {
        return [...this._data.bookmarks];
    },

    // --- Recently Viewed ---
    addRecentlyViewed(lessonId) {
        const idx = this._data.recentlyViewed.indexOf(lessonId);
        if (idx !== -1) {
            this._data.recentlyViewed.splice(idx, 1);
        }
        this._data.recentlyViewed.unshift(lessonId);
        if (this._data.recentlyViewed.length > 20) {
            this._data.recentlyViewed.pop();
        }
        this.save();
        this.updateUI();
    },

    getRecentlyViewed() {
        return [...this._data.recentlyViewed];
    },

    // --- Quiz Scores ---
    saveQuizScore(lessonId, score, total) {
        if (!this._data.quizScores[lessonId]) {
            this._data.quizScores[lessonId] = [];
        }
        this._data.quizScores[lessonId].push({ score, total, date: new Date().toISOString() });
        this.save();
        if (typeof Achievements !== 'undefined') {
            Achievements.check(Achievements.getAchievementData());
        }
    },

    getQuizScores(lessonId) {
        return this._data.quizScores[lessonId] || [];
    },

    getBestQuizScore(lessonId) {
        const scores = this.getQuizScores(lessonId);
        if (!scores.length) return null;
        return Math.max(...scores.map(s => s.score / s.total * 100));
    },

    // --- Study Streak ---
    updateStreak() {
        const today = new Date().toDateString();
        if (this._data.lastStudyDate === today) return;
        
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (this._data.lastStudyDate === yesterday) {
            this._data.studyStreak += 1;
        } else if (this._data.lastStudyDate !== today) {
            this._data.studyStreak = 1;
        }
        this._data.lastStudyDate = today;
        this.save();
    },

    getStreak() {
        return this._data.studyStreak || 0;
    },

    // --- UI Update ---
    updateUI() {
        const percent = this.getProgressPercent();
        const count = this.getCompletedCount();
        const streak = this.getStreak();
        const bookmarks = this.getBookmarks().length;
        const recent = this.getRecentlyViewed().length;

        const percentEl = document.getElementById('progress-percent');
        const fillEl = document.getElementById('progress-bar-fill');
        const countEl = document.getElementById('progress-count');
        const bookmarksBadge = document.getElementById('bookmarks-badge');
        const recentBadge = document.getElementById('recent-badge');

        if (percentEl) percentEl.textContent = `${percent}%`;
        if (fillEl) fillEl.style.width = `${percent}%`;
        if (countEl) countEl.textContent = `${count} / 100 lessons`;
        if (bookmarksBadge) bookmarksBadge.textContent = bookmarks;
        if (recentBadge) recentBadge.textContent = recent;
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => Progress.init());
