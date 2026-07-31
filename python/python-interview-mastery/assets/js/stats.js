const Stats = {
    render(container) {
        const data = Progress._data;
        const completed = Progress.getCompletedCount();
        const streak = Progress.getStreak();
        const bookmarks = Progress.getBookmarks().length;
        const studyMinutes = data.studyTime || 0;
        const scores = data.quizScores || {};

        let totalQuiz = 0;
        let correctQuiz = 0;
        let bestPct = 0;
        const scoreTrend = [];
        for (const id in scores) {
            for (const s of scores[id]) {
                totalQuiz++;
                correctQuiz += s.score;
                const pct = Math.round(s.score / s.total * 100);
                if (pct > bestPct) bestPct = pct;
                scoreTrend.push({ date: s.date.slice(0, 10), pct });
            }
        }
        scoreTrend.sort((a, b) => a.date.localeCompare(b.date));

        const quizAccuracy = totalQuiz > 0 ? Math.round((correctQuiz / (totalQuiz * (scores[id]?.[0]?.total || 5))) * 100) : 0;

        const daysSinceStart = data.lastStudyDate ? Math.ceil((Date.now() - new Date(data.lastStudyDate).getTime()) / 86400000) : 0;

        container.innerHTML = `
            <div class="fade-in">
                <div class="lesson-header">
                    <h1 class="lesson-title"><i class="fas fa-chart-bar" style="color:var(--accent);"></i> Study Statistics</h1>
                    <p style="color:var(--text-secondary);">Track your learning journey and achievements</p>
                </div>

                <div class="stats-dashboard">
                    <div class="stat-card-lg">
                        <div class="stat-card-header">Progress Overview</div>
                        <div class="stat-ring-container">
                            <svg class="stat-ring" viewBox="0 0 120 120">
                                <circle class="ring-bg" cx="60" cy="60" r="52" />
                                <circle class="ring-fill" cx="60" cy="60" r="52"
                                    stroke-dasharray="${2 * Math.PI * 52}"
                                    stroke-dashoffset="${2 * Math.PI * 52 * (1 - completed / 100)}" />
                            </svg>
                            <div class="stat-ring-text">
                                <span class="stat-ring-pct">${completed}%</span>
                                <span class="stat-ring-label">Complete</span>
                            </div>
                        </div>
                        <div class="stat-ring-details">
                            <div><span class="detail-label">Completed</span> <span class="detail-value">${completed}/100</span></div>
                            <div><span class="detail-label">Remaining</span> <span class="detail-value">${100 - completed}</span></div>
                        </div>
                    </div>

                    <div class="stat-card-lg">
                        <div class="stat-card-header">Study Activity</div>
                        <div class="stat-metrics">
                            <div class="stat-metric">
                                <span class="metric-number">${streak}</span>
                                <span class="metric-label">Day Streak</span>
                            </div>
                            <div class="stat-metric">
                                <span class="metric-number">${Math.floor(studyMinutes / 60)}h ${studyMinutes % 60}m</span>
                                <span class="metric-label">Total Study Time</span>
                            </div>
                            <div class="stat-metric">
                                <span class="metric-number">${bookmarks}</span>
                                <span class="metric-label">Bookmarks</span>
                            </div>
                            <div class="stat-metric">
                                <span class="metric-number">${daysSinceStart}</span>
                                <span class="metric-label">Days Active</span>
                            </div>
                        </div>
                    </div>

                    <div class="stat-card-lg">
                        <div class="stat-card-header">Quiz Performance</div>
                        <div class="stat-metrics">
                            <div class="stat-metric">
                                <span class="metric-number">${totalQuiz}</span>
                                <span class="metric-label">Quizzes Taken</span>
                            </div>
                            <div class="stat-metric">
                                <span class="metric-number">${bestPct}%</span>
                                <span class="metric-label">Best Score</span>
                            </div>
                            <div class="stat-metric">
                                <span class="metric-number">${totalQuiz > 0 ? correctQuiz : 0}</span>
                                <span class="metric-label">Correct Answers</span>
                            </div>
                        </div>
                        ${scoreTrend.length > 0 ? `
                        <div class="mini-chart">
                            <div class="mini-chart-title">Score Trend</div>
                            <div class="mini-chart-bars">
                                ${scoreTrend.slice(-10).map(s => {
                                    const h = Math.max(s.pct, 5);
                                    return `<div class="mini-bar" style="height:${h}%" title="${s.date}: ${s.pct}%"></div>`;
                                }).join('')}
                            </div>
                        </div>` : '<p style="color:var(--text-tertiary);font-size:0.85rem;margin-top:0.75rem;">Take some quizzes to see your score trend.</p>'}
                    </div>
                </div>
            </div>
        `;
    }
};
