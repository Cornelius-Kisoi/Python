const Notes = {
    STORAGE_KEY: 'pim_notes',

    _data: null,

    init() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            this._data = raw ? JSON.parse(raw) : {};
        } catch {
            this._data = {};
        }
        return this;
    },

    getNotes(lessonId) {
        return this._data[lessonId] || '';
    },

    setNotes(lessonId, text) {
        if (text.trim()) {
            this._data[lessonId] = text.trim();
        } else {
            delete this._data[lessonId];
        }
        this._save();
    },

    hasNotes(lessonId) {
        return !!this._data[lessonId];
    },

    getAllNotes() {
        const result = [];
        for (const id in this._data) {
            const lesson = Lessons.getById(id);
            if (lesson) {
                result.push({ lessonId: id, lessonNumber: lesson.number, lessonTitle: lesson.title, text: this._data[id] });
            }
        }
        result.sort((a, b) => b.lessonNumber - a.lessonNumber);
        return result;
    },

    _save() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._data));
        } catch {}
    },

    renderEditor(lessonId, container) {
        const existing = this.getNotes(lessonId);
        container.innerHTML = `
            <div class="notes-editor">
                <div class="notes-header">
                    <span><i class="fas fa-pen"></i> Your Notes</span>
                    <span class="notes-count">${existing ? existing.split('\n').length + ' lines' : ''}</span>
                </div>
                <textarea class="notes-textarea" placeholder="Write your notes here...">${this._escapeHtml(existing)}</textarea>
                <div class="notes-footer">
                    <span class="notes-saved" id="notes-saved">${existing ? 'Saved' : ''}</span>
                    <button class="btn btn-secondary notes-save-btn" id="notes-save-btn"><i class="fas fa-save"></i> Save Notes</button>
                </div>
            </div>
        `;
        const saveBtn = container.querySelector('#notes-save-btn');
        const textarea = container.querySelector('.notes-textarea');
        const savedLabel = container.querySelector('#notes-saved');

        const save = () => {
            this.setNotes(lessonId, textarea.value);
            savedLabel.textContent = 'Saved!';
            setTimeout(() => savedLabel.textContent = '', 2000);
        };

        saveBtn.addEventListener('click', save);
        textarea.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                save();
            }
        });
    },

    renderNotesPage(container) {
        const allNotes = this.getAllNotes();
        container.innerHTML = `
            <div class="fade-in">
                <div class="lesson-header">
                    <h1 class="lesson-title"><i class="fas fa-pen" style="color:var(--accent);"></i> My Notes</h1>
                    <p style="color: var(--text-secondary);">${allNotes.length} lesson${allNotes.length !== 1 ? 's' : ''} with notes</p>
                </div>
                ${allNotes.length ? `
                    <div style="display:grid;gap:0.75rem;">
                        ${allNotes.map(n => `
                            <div class="notes-card" onclick="App.navigate('/lesson/${n.lessonNumber}')">
                                <div class="notes-card-header">
                                    <span class="notes-card-title">${n.lessonNumber}. ${n.lessonTitle}</span>
                                    <i class="fas fa-chevron-right" style="color:var(--text-tertiary);"></i>
                                </div>
                                <div class="notes-card-preview">${this._escapeHtml(n.text.slice(0, 200))}${n.text.length > 200 ? '...' : ''}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : '<div class="list-empty"><i class="fas fa-pen" style="font-size:2rem;margin-bottom:0.5rem;color:var(--text-tertiary);"></i><br>No notes yet.<br>Add notes to any lesson to see them here.</div>'}
            </div>
        `;
    },

    _escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

document.addEventListener('DOMContentLoaded', () => Notes.init());
