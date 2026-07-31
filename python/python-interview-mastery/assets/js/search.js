/* ==========================================
   SEARCH MODULE
   ========================================== */

const Search = {
    input: null,
    results: null,
    clearBtn: null,
    searchTimeout: null,

    init() {
        this.input = document.getElementById('search-input');
        this.results = document.getElementById('search-results');
        this.clearBtn = document.getElementById('search-clear');
        if (!this.input) return;

        this.input.addEventListener('input', () => this.handleInput());
        this.input.addEventListener('focus', () => {
            if (this.input.value.trim()) this.showResults();
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.sidebar-search')) {
                this.hideResults();
            }
        });
        if (this.clearBtn) {
            this.clearBtn.addEventListener('click', () => this.clear());
        }
        // Keyboard shortcut
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.input.focus();
            }
        });
    },

    handleInput() {
        const query = this.input.value.trim().toLowerCase();
        if (this.clearBtn) {
            this.clearBtn.style.display = query ? 'block' : 'none';
        }
        clearTimeout(this.searchTimeout);
        if (query.length < 1) {
            this.hideResults();
            return;
        }
        this.searchTimeout = setTimeout(() => this.performSearch(query), 150);
    },

    performSearch(query) {
        const results = [];
        const words = query.split(/\s+/).filter(w => w.length > 0);
        if (!words.length) { this.hideResults(); return; }

        for (const lesson of Lessons.getAll()) {
            let score = 0;
            const searchText = `${lesson.title} ${lesson.category} ${lesson.definition || ''} ${(lesson.keyPoints || []).join(' ')}`.toLowerCase();
            
            for (const word of words) {
                if (searchText.includes(word)) {
                    score += 1;
                    // Boost for title matches
                    if (lesson.title.toLowerCase().includes(word)) score += 3;
                    if (String(lesson.number) === word) score += 5;
                }
            }
            if (score > 0) {
                results.push({ lesson, score });
            }
        }

        results.sort((a, b) => b.score - a.score);
        this.renderResults(results.slice(0, 10), query);
    },

    renderResults(results, query) {
        if (!this.results) return;
        this.results.innerHTML = '';

        if (!results.length) {
            this.results.innerHTML = '<div class="search-no-results">No lessons found</div>';
            this.showResults();
            return;
        }

        const fragment = document.createDocumentFragment();
        results.forEach(({ lesson }) => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.innerHTML = `
                <span class="result-icon"><i class="fas fa-file-lines"></i></span>
                <span class="result-title">${this.highlight(lesson.number + '. ' + lesson.title, query)}</span>
                <span class="result-category">${lesson.category}</span>
            `;
            item.addEventListener('click', () => {
                App.navigate(`/lesson/${lesson.number}`);
                this.hideResults();
                this.input.blur();
            });
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    App.navigate(`/lesson/${lesson.number}`);
                    this.hideResults();
                    this.input.blur();
                }
            });
            fragment.appendChild(item);
        });

        this.results.appendChild(fragment);
        this.showResults();
    },

    highlight(text, query) {
        const words = query.split(/\s+/).filter(w => w.length > 0);
        let result = text;
        for (const word of words) {
            const regex = new RegExp(`(${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
            result = result.replace(regex, '<span class="result-highlight">$1</span>');
        }
        return result;
    },

    showResults() {
        if (this.results) this.results.style.display = 'block';
    },

    hideResults() {
        if (this.results) this.results.style.display = 'none';
    },

    clear() {
        if (this.input) {
            this.input.value = '';
            this.input.focus();
        }
        this.hideResults();
        if (this.clearBtn) this.clearBtn.style.display = 'none';
    }
};
