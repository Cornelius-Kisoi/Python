const Achievements = {
    STORAGE_KEY: 'pim_achievements',

    _definitions: [
        { id: 'first_lesson', icon: 'fa-star', title: 'First Steps', desc: 'Complete your first lesson', check: d => d.completedCount >= 1 },
        { id: 'ten_lessons', icon: 'fa-gem', title: 'Getting Serious', desc: 'Complete 10 lessons', check: d => d.completedCount >= 10 },
        { id: 'twenty_five', icon: 'fa-crown', title: 'Quarter Way', desc: 'Complete 25 lessons', check: d => d.completedCount >= 25 },
        { id: 'fifty', icon: 'fa-trophy', title: 'Half Master', desc: 'Complete 50 lessons', check: d => d.completedCount >= 50 },
        { id: 'seventy_five', icon: 'fa-award', title: 'Almost There', desc: 'Complete 75 lessons', check: d => d.completedCount >= 75 },
        { id: 'hundred', icon: 'fa-medal', title: 'Python Master', desc: 'Complete all 100 lessons', check: d => d.completedCount >= 100 },
        { id: 'first_quiz', icon: 'fa-check-circle', title: 'Quiz Novice', desc: 'Complete your first quiz', check: d => d.quizCount >= 1 },
        { id: 'perfect_score', icon: 'fa-bullseye', title: 'Perfect Score', desc: 'Get 100% on any quiz', check: d => d.bestScore >= 100 },
        { id: 'streak_7', icon: 'fa-fire', title: 'Week Warrior', desc: 'Maintain a 7-day streak', check: d => d.streak >= 7 },
        { id: 'streak_30', icon: 'fa-fire', title: 'Unstoppable', desc: 'Maintain a 30-day streak', check: d => d.streak >= 30 },
        { id: 'bookmark_5', icon: 'fa-bookmark', title: 'Collector', desc: 'Bookmark 5 lessons', check: d => d.bookmarkCount >= 5 },
        { id: 'bookmark_20', icon: 'fa-bookmark', title: 'Curator', desc: 'Bookmark 20 lessons', check: d => d.bookmarkCount >= 20 },
        { id: 'hours_5', icon: 'fa-clock', title: 'Dedicated', desc: 'Study for 5 hours', check: d => d.studyMinutes >= 300 },
        { id: 'hours_20', icon: 'fa-clock', title: 'Marathoner', desc: 'Study for 20 hours', check: d => d.studyMinutes >= 1200 },
        { id: 'daily_challenge', icon: 'fa-calendar-check', title: 'Daily Driver', desc: 'Complete your first daily challenge', check: d => d.dailyChallengeCount >= 1 },
        { id: 'ten_challenges', icon: 'fa-calendar-check', title: 'Challenge Addict', desc: 'Complete 10 daily challenges', check: d => d.dailyChallengeCount >= 10 },
        { id: 'speed_demon', icon: 'fa-gauge-high', title: 'Speed Demon', desc: 'Answer 3 questions correctly in under 5s each', check: d => d.speedDemon },
        { id: 'all_categories', icon: 'fa-layer-group', title: 'Well-Rounded', desc: 'Complete at least 1 lesson from each category', check: d => d.categoriesCompleted >= 5 },
    ],

    _unlocked: null,

    init() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            this._unlocked = raw ? JSON.parse(raw) : [];
        } catch {
            this._unlocked = [];
        }
        return this;
    },

    getAll() { return this._definitions; },
    getUnlocked() { return [...this._unlocked]; },

    isUnlocked(id) {
        return this._unlocked.includes(id);
    },

    check(data) {
        const newlyUnlocked = [];
        for (const def of this._definitions) {
            if (!this.isUnlocked(def.id) && def.check(data)) {
                this._unlocked.push(def.id);
                newlyUnlocked.push(def);
            }
        }
        if (newlyUnlocked.length) {
            this._save();
            for (const badge of newlyUnlocked) {
                App.showToast(`Achievement unlocked: ${badge.title}!`, 'success');
                this._celebrate(badge);
            }
        }
        return newlyUnlocked;
    },

    _save() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._unlocked));
        } catch {}
    },

    renderBadges() {
        return this._definitions.map(def => {
            const unlocked = this.isUnlocked(def.id);
            return `
                <div class="achievement-badge ${unlocked ? 'unlocked' : 'locked'}" title="${def.desc}">
                    <div class="badge-icon"><i class="fas ${def.icon}"></i></div>
                    <div class="badge-info">
                        <div class="badge-name">${def.title}</div>
                        <div class="badge-desc">${def.desc}</div>
                    </div>
                    ${unlocked ? '<div class="badge-check"><i class="fas fa-check-circle"></i></div>' : '<div class="badge-lock"><i class="fas fa-lock"></i></div>'}
                </div>
            `;
        }).join('');
    },

    _celebrate(badge) {
        const count = 60;
        const container = document.body;
        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.className = 'confetti-piece';
            const colors = ['#f59e0b', '#f97316', '#22c55e', '#3b82f6', '#ef4444', '#a855f7', '#ec4899'];
            el.style.cssText = `
                position: fixed; z-index: 9999; pointer-events: none;
                width: ${rand(6, 12)}px; height: ${rand(6, 12)}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${rand(10, 90)}vw; top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                animation: confettiFall ${rand(1.5, 3.5)}s ease-out forwards;
                animation-delay: ${rand(0, 0.5)}s;
                transform: rotate(${rand(0, 360)}deg);
            `;
            container.appendChild(el);
            setTimeout(() => el.remove(), 4000);
        }
    },

    getAchievementData() {
        const completed = Progress.getCompletedCount();
        const scores = Progress._data.quizScores || {};
        let quizCount = 0;
        let bestScore = 0;
        for (const id in scores) {
            for (const s of scores[id]) {
                quizCount++;
                const pct = s.score / s.total * 100;
                if (pct > bestScore) bestScore = pct;
            }
        }
        const categoriesDone = new Set();
        for (const id of Progress._data.completedLessons) {
            const lesson = Lessons.getById(id);
            if (lesson) categoriesDone.add(lesson.category);
        }
        return {
            completedCount: completed,
            quizCount,
            bestScore,
            streak: Progress.getStreak(),
            bookmarkCount: Progress.getBookmarks().length,
            studyMinutes: Progress._data.studyTime || 0,
            dailyChallengeCount: Progress._data.dailyChallengeCount || 0,
            speedDemon: Progress._data.speedDemon || false,
            categoriesCompleted: categoriesDone.size,
        };
    }
};

function rand(min, max) {
    return Math.random() * (max - min) + min;
}

document.addEventListener('DOMContentLoaded', () => Achievements.init());
