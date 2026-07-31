/* ==========================================
   PYTHON PLAYGROUND MODULE
   ========================================== */

const Playground = {
    pyodide: null,
    ready: false,
    initPromise: null,
    history: [],

    init() {
        this.initPromise = this._loadPyodide();
        return this;
    },

    async _loadPyodide() {
        try {
            if (typeof loadPyodide === 'undefined') {
                console.warn('Pyodide not loaded. Python execution will use simulated output.');
                this.ready = false;
                return;
            }
            this.pyodide = await loadPyodide({
                indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
            });
            this.ready = true;
            console.log('Pyodide ready');
        } catch (e) {
            console.warn('Pyodide load failed:', e);
            this.ready = false;
        }
    },

    render(containerId, initialCode) {
        const container = document.getElementById(containerId) || containerId;
        if (typeof container === 'string') return;

        container.innerHTML = `
            <div class="playground-container">
                <div class="playground-header">
                    <span class="pg-title"><i class="fas fa-terminal" style="color: var(--accent);"></i> Python Playground</span>
                    <div class="pg-actions">
                        <button class="pg-btn pg-btn-run" id="pg-run"><i class="fas fa-play"></i> Run</button>
                        <button class="pg-btn pg-btn-reset" id="pg-reset"><i class="fas fa-undo"></i> Reset</button>
                        <button class="pg-btn pg-btn-copy" id="pg-copy"><i class="fas fa-copy"></i> Copy</button>
                    </div>
                </div>
                <div class="playground-editor">
                    <textarea id="pg-editor" spellcheck="false">${this.escapeHtml(initialCode || 'print("Hello, Python Interview Mastery!")')}</textarea>
                </div>
                <div class="playground-output" id="pg-output">
                    <div class="output-header">Output</div>
                    <div class="output-empty" id="pg-output-empty">Click "Run" to execute the code</div>
                    <div class="output-content" id="pg-output-content" style="display:none;"></div>
                </div>
            </div>
        `;

        const runBtn = container.querySelector('#pg-run');
        const resetBtn = container.querySelector('#pg-reset');
        const copyBtn = container.querySelector('#pg-copy');
        const editor = container.querySelector('#pg-editor');
        const outputContent = container.querySelector('#pg-output-content');
        const outputEmpty = container.querySelector('#pg-output-empty');

        runBtn.addEventListener('click', () => this.runCode(editor, outputContent, outputEmpty));
        resetBtn.addEventListener('click', () => {
            editor.value = initialCode || 'print("Hello, Python Interview Mastery!")';
            outputContent.style.display = 'none';
            outputContent.textContent = '';
            outputContent.className = 'output-content';
            outputEmpty.style.display = 'block';
        });
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(editor.value).then(() => {
                copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
                copyBtn.classList.add('copied');
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
                    copyBtn.classList.remove('copied');
                }, 2000);
            });
        });

        // Tab support
        editor.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = editor.selectionStart;
                const end = editor.selectionEnd;
                editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
                editor.selectionStart = editor.selectionEnd = start + 4;
            }
        });
    },

    async runCode(editor, outputContent, outputEmpty) {
        const code = editor.value;
        outputEmpty.style.display = 'none';
        outputContent.style.display = 'block';
        outputContent.className = 'output-content';
        outputContent.textContent = 'Running...';

        try {
            let result;
            if (this.ready && this.pyodide) {
                // Redirect stdout
                this.pyodide.setStdout({
                    batched: (text) => {
                        outputContent.textContent += text + '\n';
                    }
                });
                this.pyodide.setStderr({
                    batched: (text) => {
                        outputContent.textContent += text + '\n';
                    }
                });
                outputContent.textContent = '';
                await this.pyodide.runPythonAsync(code);
            } else {
                // Simulated output for demo
                result = await this.simulateExecution(code);
                outputContent.textContent = result;
            }
            this.history.push({ code, output: outputContent.textContent, timestamp: new Date() });
        } catch (e) {
            outputContent.textContent = `Error: ${e.message}`;
            outputContent.className = 'output-content error';
        }
    },

    simulateExecution(code) {
        // Basic Python simulation for common patterns
        const lines = code.split('\n');
        const output = [];
        const variables = {};
        
        for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('#')) continue;

            // print statement
            const printMatch = trimmed.match(/^print\((.+)\)$/);
            if (printMatch) {
                try {
                    const expr = printMatch[1].trim();
                    // Handle f-strings
                    if (expr.startsWith('f"') || expr.startsWith("f'")) {
                        const content = expr.slice(2, -1);
                        output.push(content.replace(/\{(\w+)\}/g, (_, v) => variables[v] || v));
                    }
                    // Handle quoted strings
                    else if ((expr.startsWith('"') && expr.endsWith('"')) || 
                             (expr.startsWith("'") && expr.endsWith("'"))) {
                        output.push(expr.slice(1, -1));
                    }
                    // Handle variables
                    else if (variables[expr] !== undefined) {
                        output.push(String(variables[expr]));
                    }
                    // Handle expressions
                    else {
                        try {
                            const evaled = this.evalSimple(expr, variables);
                            output.push(String(evaled));
                        } catch {
                            output.push(expr);
                        }
                    }
                } catch {
                    output.push(printMatch[1]);
                }
                continue;
            }

            // Variable assignment
            const assignMatch = trimmed.match(/^(\w+)\s*=\s*(.+)$/);
            if (assignMatch) {
                const [, name, valueExpr] = assignMatch;
                try {
                    variables[name] = this.evalSimple(valueExpr, variables);
                } catch {
                    variables[name] = valueExpr;
                }
                continue;
            }
        }

        return output.join('\n') || '(no output)';
    },

    evalSimple(expr, variables) {
        expr = expr.trim();
        // Numbers
        if (/^-?\d+$/.test(expr)) return parseInt(expr);
        if (/^-?\d+\.\d+$/.test(expr)) return parseFloat(expr);
        // Strings
        if ((expr.startsWith('"') && expr.endsWith('"')) || 
            (expr.startsWith("'") && expr.endsWith("'"))) {
            return expr.slice(1, -1);
        }
        // Booleans
        if (expr === 'True') return true;
        if (expr === 'False') return false;
        if (expr === 'None') return null;
        // Lists
        if (expr.startsWith('[') && expr.endsWith(']')) {
            return expr.slice(1, -1).split(',').map(e => this.evalSimple(e.trim(), variables));
        }
        // Variables
        if (variables[expr] !== undefined) return variables[expr];
        // Math
        try {
            return Function('"use strict"; return (' + expr + ')')();
        } catch {
            return expr;
        }
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};
