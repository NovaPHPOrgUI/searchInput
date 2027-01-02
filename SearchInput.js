(function () {
    const style = document.createElement('style');
    style.textContent = `
mdui-search-input {
    display: block;
}

mdui-search-input[type="hidden"] {
    display: none;
}

mdui-search-input[variant="search-box"] {
    width: 100%;
    min-width: 0;
}

mdui-search-input .search-input-box {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    height: 2.75rem;
    margin: 0;
    padding: 0 1.25rem;
    box-sizing: border-box;
    border: 0;
    border-radius: 9999px;
    font-size: 0.875rem;
    color: rgb(var(--mdui-color-on-surface));
    background: rgb(var(--mdui-color-surface-container));
    transition: box-shadow var(--nova-motion-duration-short4) var(--nova-motion-easing-standard);
}

mdui-search-input[variant="search-box"] .search-input-box {
    max-width: 32rem;
}

mdui-search-input .search-input-box:focus-within {
    box-shadow: 0 0 0 2px rgb(var(--mdui-color-primary));
}

mdui-search-input .search-input-box mdui-icon {
    flex: none;
    font-size: 1.5em;
    color: rgb(var(--mdui-color-on-surface-variant));
}

mdui-search-input .search-input-box input,
mdui-search-input .search-input-box textarea {
    flex: 1;
    min-width: 0;
    height: 100%;
    box-sizing: border-box;
    padding: 0;
    border: 0;
    outline: 0;
    font: inherit;
    color: inherit;
    background: none;
    resize: none;
}

mdui-search-input .search-input-box input::placeholder,
mdui-search-input .search-input-box textarea::placeholder {
    color: rgb(var(--mdui-color-on-surface-variant));
}

mdui-search-input .search-input-box.is-area {
    height: auto;
    min-height: 2.75rem;
    align-items: flex-start;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
    border-radius: 1.25rem;
}

mdui-search-input .search-input-action,
mdui-search-input .search-input-box > button[slot="end-icon"],
mdui-search-input .search-input-tags > button[slot="end-icon"],
mdui-search-input .search-input-box > mdui-button-icon[slot="end-icon"],
mdui-search-input .search-input-tags > mdui-button-icon[slot="end-icon"] {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    border: 0;
    min-width: 1.5rem;
    min-height: 1.5rem;
    color: rgb(var(--mdui-color-on-surface-variant));
    background: none;
    cursor: pointer;
    font: inherit;
}

mdui-search-input .search-input-action[hidden] {
    display: none;
}

mdui-search-input .search-input-box > mdui-button-icon[slot="end-icon"],
mdui-search-input .search-input-tags > mdui-button-icon[slot="end-icon"] {
    width: 2rem;
    height: 2rem;
    color: rgb(var(--mdui-color-on-surface-variant));
}

/* 空值时提示文字可见。清除按钮跟这个状态走，避免值被改掉却没同步到按钮 */
mdui-search-input .search-input-box:has(input:placeholder-shown) .search-input-clear,
mdui-search-input .search-input-box:has(textarea:placeholder-shown) .search-input-clear {
    display: none;
}

mdui-search-input .search-input-affix {
    flex: none;
    color: rgb(var(--mdui-color-on-surface-variant));
}

mdui-search-input[multiple] {
    display: block;
    width: 100%;
}

mdui-search-input .search-input-tags {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    padding: 0.4rem 1.25rem;
    box-sizing: border-box;
    border: 0;
    border-radius: 1.25rem;
    color: rgb(var(--mdui-color-on-surface));
    background: rgb(var(--mdui-color-surface-container));
}

mdui-search-input .search-input-tags:focus-within {
    box-shadow: 0 0 0 2px rgb(var(--mdui-color-primary));
}

mdui-search-input .search-input-tags mdui-icon {
    flex: none;
    color: rgb(var(--mdui-color-on-surface-variant));
}

mdui-search-input .search-input-label,
mdui-search-input .search-input-helper {
    display: block;
    margin: 0 0.75rem;
    font-size: 0.75rem;
    color: rgb(var(--mdui-color-on-surface-variant));
}

mdui-search-input .search-input-label {
    cursor: pointer;
}

mdui-search-input .search-input-label { margin-bottom: 0.25rem; }
mdui-search-input .search-input-helper { margin-top: 0.25rem; }
mdui-search-input .search-input-label[hidden],
mdui-search-input .search-input-helper[hidden] { display: none; }

mdui-search-input .search-input-tags input {
    flex: 1 1 6rem;
    min-width: 6rem;
    height: 2rem;
    border: 0;
    outline: 0;
    font: inherit;
    color: inherit;
    background: none;
}

mdui-search-input .search-input-tags input::placeholder {
    color: rgb(var(--mdui-color-on-surface-variant));
}

mdui-search-input .search-input-picked {
    display: contents;
}

mdui-search-input .search-input-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.15rem;
    max-width: 100%;
    padding: 0.25rem 0.2rem 0.25rem 0.75rem;
    box-sizing: border-box;
    border: 0;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.25;
    color: rgba(var(--mdui-color-primary), 0.82);
    background: rgba(var(--mdui-color-primary-container), 0.5);
}

mdui-search-input .search-input-tag span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

mdui-search-input .search-input-tag button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 9999px;
    color: inherit;
    background: none;
    cursor: pointer;
}

mdui-search-input .search-input-tag button mdui-icon {
    font-size: 1rem;
}

/* mdui-dropdown 定位时不算 margin，用外层 padding 留出和输入框的间距 */
mdui-search-input .search-input-panel {
    padding: 0.5rem 0;
}

mdui-search-input mdui-menu {
    --shape-corner: 1.5rem;
    padding: 0.25rem;
    border-radius: 1.5rem;
    background: rgb(var(--mdui-color-surface-container));
    box-shadow: var(--mdui-elevation-level2);
}

mdui-search-input mdui-menu-item {
    border-radius: 0.75rem;
}

mdui-search-input mdui-menu-item[data-active] {
    background: rgb(var(--mdui-color-surface-container-highest));
}

@media (max-width: 839px) {
    mdui-search-input .search-input-box {
        height: 3rem;
        font-size: 1rem;
    }

    mdui-search-input .search-input-box.is-area {
        height: auto;
        min-height: 3rem;
    }

    mdui-search-input .search-input-tags { min-height: 3rem; }
    mdui-search-input .search-input-tags input { font-size: 1rem; }
}
`;
    document.head.append(style);
})();

class SearchInput extends HTMLElement {
    constructor() {
        super();
        this._seq = 0;
        this._value = '';
        this._items = [];
        this._local = null;
        this._slots = null;
        this._active = -1;
        this._debouncedFetch = null;
        this.renderItem = null;
        this._onPointerDown = (e) => {
            if (this._dropdown && this._dropdown.open && !this.contains(e.target)) {
                this._closeDropdown();
            }
        };
    }

    static get observedAttributes() {
        return ['disabled', 'readonly', 'required', 'placeholder', 'label', 'hide-label', 'type', 'maxlength', 'minlength', 'min', 'max', 'step', 'pattern'];
    }

    attributeChangedCallback(name, prev, next) {
        if (!this._ready || prev === next) {
            return;
        }
        if (!this._input) {
            return;
        }
        if (name === 'disabled') {
            this._input.disabled = this.hasAttribute('disabled');
        } else if (name === 'readonly') {
            this._input.readOnly = this.hasAttribute('readonly');
        } else if (name === 'placeholder' || name === 'label' || name === 'hide-label') {
            const label = this.getAttribute('label') || '';
            const placeholder = this.getAttribute('placeholder') || '';
            this._input.placeholder = this._placeholderText();
            this._input.setAttribute('aria-label', label || placeholder || (this._multiple() ? '标签' : '搜索'));
            this._syncTitle();
        } else if (name === 'required') {
            this._input.required = this.hasAttribute('required') && this._plain();
        } else if (name === 'type' && this._input.tagName === 'INPUT') {
            this._input.type = next || 'text';
        } else if (next == null) {
            this._input.removeAttribute(name);
        } else {
            this._input.setAttribute(name, next);
        }
    }

    connectedCallback() {
        document.addEventListener('pointerdown', this._onPointerDown);
        if (this._ready || this._booting) {
            return;
        }
        // 解析器插入时 connectedCallback 早于子节点，选项和 slot 要等文档解析完再读
        this._booting = true;
        const boot = () => {
            this._booting = false;
            if (!this.isConnected || this._ready) {
                return;
            }
            this._local = this._readLocal();
            this._slots = this._readSlots();
            if (this._value === '' && this.getAttribute('value')) {
                this._value = this.getAttribute('value');
            }
            this._render();
            this._bind();
            this._ready = true;
        };
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', boot, { once: true });
        } else {
            boot();
        }
    }

    disconnectedCallback() {
        document.removeEventListener('pointerdown', this._onPointerDown);
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(v) {
        this.setAttribute('name', v == null ? '' : String(v));
    }

    get value() {
        if (this._multiple()) {
            return this._items.map((item) => item.value);
        }
        if (this._capsule() || this._plain()) {
            return this._input ? this.text : this._value;
        }
        return this._value;
    }

    set value(v) {
        if (this._multiple()) {
            this._items = this._normalizeItems(v);
            this._paintTags();
            return;
        }
        this._value = (v == null ? '' : String(v));
        if (this._capsule() || this._plain()) {
            this.text = this._value;
        }
    }

    _capsule() {
        return this.getAttribute('variant') === 'search-box';
    }

    _placeholderText() {
        const placeholder = this.getAttribute('placeholder') || '';
        if (placeholder) {
            return placeholder;
        }
        // 工具栏胶囊没有外置标题，没写 placeholder 时才用 label 当提示
        if (this._capsule()) {
            return this.getAttribute('label') || '';
        }
        return '';
    }

    _syncTitle() {
        const labelEl = this.querySelector('.search-input-label');
        if (!labelEl) {
            return;
        }
        const label = this.getAttribute('label') || '';
        const show = label !== '' && !this.hasAttribute('hide-label');
        labelEl.textContent = show ? label : '';
        labelEl.hidden = !show;
    }

    _multiple() {
        return this.hasAttribute('multiple') && !this._capsule();
    }

    _plain() {
        if (this._capsule() || this._multiple() || this.getAttribute('search-uri')) {
            return false;
        }
        if (this._local) {
            return this._local.length === 0;
        }
        return !this.querySelector(':scope > button[value]');
    }

    _creatable() {
        return this.hasAttribute('creatable');
    }

    focus(options) {
        if (this._input && typeof this._input.focus === 'function') {
            this._input.focus(options);
        }
    }

    blur() {
        if (this._input && typeof this._input.blur === 'function') {
            this._input.blur();
        }
    }

    select() {
        if (this._input && typeof this._input.select === 'function') {
            this._input.select();
        }
    }

    get text() {
        return this._input ? String(this._input.value || '') : '';
    }

    set text(v) {
        if (this._input) {
            this._input.value = v == null ? '' : String(v);
            this._syncClear();
        }
    }

    /**
     * 与 $.form.validate 兼容：原生表单控件有 validity，自定义元素需自行提供。
     */
    get validity() {
        if (this._plain() && this._input && this._input.validity) {
            return this._input.validity;
        }
        const empty = this._multiple() ? this._items.length === 0 : !String(this.value || '').trim();
        const valueMissing = this.hasAttribute('required') && empty;
        return {
            valid: !valueMissing,
            valueMissing,
            typeMismatch: false,
            patternMismatch: false,
            tooLong: false,
            tooShort: false,
            rangeUnderflow: false,
            rangeOverflow: false,
            stepMismatch: false,
            badInput: false,
            customError: false,
        };
    }

    get validationMessage() {
        if (!this.validity.valueMissing) {
            return '';
        }
        return this.getAttribute('validation-message') || (this._multiple() ? '请至少选择一项' : '请选择一项');
    }

    checkValidity() {
        if (this._plain() && this._input && typeof this._input.checkValidity === 'function') {
            return this._input.checkValidity();
        }
        return this.validity.valid;
    }

    validate() {
        const inner = this._input;
        if (this._plain()) {
            if (inner && typeof inner.checkValidity === 'function') {
                inner.checkValidity();
            }
            return;
        }
        if (!inner || typeof inner.setCustomValidity !== 'function') {
            return;
        }
        if (typeof inner.validate === 'function') {
            inner.validate();
        }
        inner.setCustomValidity(this.validity.valid ? '' : this.validationMessage);
    }

    reportValidity() {
        const inner = this._input;
        if (inner && typeof inner.reportValidity === 'function') {
            return inner.reportValidity();
        }
        return this.checkValidity();
    }

    _minLength() {
        const raw = this.getAttribute('min-length');
        if (raw != null && raw !== '') {
            const n = Number(raw);
            if (Number.isFinite(n) && n >= 0) {
                return n;
            }
        }
        return this.getAttribute('search-uri') ? 2 : 0;
    }

    _readLocal() {
        return [...this.querySelectorAll(':scope > button')].map((button) => ({
            value: button.getAttribute('value') || '',
            label: (button.textContent || '').trim(),
        })).filter((item) => item.value !== '');
    }

    _readSlots() {
        return [...this.children].filter((node) => node.hasAttribute('slot'));
    }

    _icon(name) {
        if (!name) {
            return null;
        }
        const icon = document.createElement('mdui-icon');
        icon.setAttribute('name', name);
        icon.setAttribute('aria-hidden', 'true');
        return icon;
    }

    _labelOf(value) {
        const hit = (this._local || []).find((item) => item.value === value);
        return hit ? hit.label : value;
    }

    _normalizeItems(v) {
        const list = Array.isArray(v) ? v : [];
        const seen = {};
        const out = [];
        list.forEach((item) => {
            const value = item && typeof item === 'object'
                ? String(item.value == null ? '' : item.value)
                : String(item == null ? '' : item);
            const label = item && typeof item === 'object'
                ? String(item.label == null ? (item.key == null ? this._labelOf(value) : item.key) : item.label)
                : this._labelOf(value);
            if (!value || seen[value]) {
                return;
            }
            seen[value] = true;
            out.push({ value: value, label: label || value });
        });
        return out;
    }

    _render() {
        const label = this.getAttribute('label') || '';
        const placeholder = this.getAttribute('placeholder') || '';
        const helper = this.getAttribute('helper') || '';
        const clearable = this.hasAttribute('clearable');
        const capsule = this._capsule();
        const multiple = this._multiple();
        let trigger = `<div slot="trigger">
                <span class="search-input-label"></span>
                <div class="search-input-box">
                    <input>
                </div>
                <span class="search-input-helper"></span>
            </div>`;
        if (capsule) {
            trigger = `<div slot="trigger" class="search-input-box" role="search">
                <input role="searchbox">
            </div>`;
        } else if (multiple) {
            trigger = `<div slot="trigger">
                <span class="search-input-label"></span>
                <div class="search-input-tags">
                    <span class="search-input-picked"></span>
                    <input>
                </div>
                <span class="search-input-helper"></span>
            </div>`;
        }

        this.innerHTML = `
            <mdui-dropdown trigger="manual" class="w-full"${multiple ? ' stay-open-on-click' : ''}>
                ${trigger}
                <div class="search-input-panel">
                    <mdui-menu class="w-full" style="max-height: 240px; overflow-y: auto;"></mdui-menu>
                </div>
            </mdui-dropdown>
        `;

        const box = this.querySelector(multiple ? '.search-input-tags' : '.search-input-box');
        const area = !capsule && !multiple && (this.hasAttribute('rows') || this.hasAttribute('autosize'));
        if (area) {
            const textarea = document.createElement('textarea');
            box.querySelector('input').replaceWith(textarea);
            box.classList.add('is-area');
            textarea.rows = Number(this.getAttribute('rows') || this.getAttribute('min-rows') || 3);
        }
        this._input = box.querySelector('input, textarea');
        const leftSlot = (this._slots || []).find((node) => node.getAttribute('slot') === 'icon');
        const rightSlot = (this._slots || []).find((node) => node.getAttribute('slot') === 'end-icon');
        const leftName = this.hasAttribute('icon') ? (this.getAttribute('icon') || '') : (capsule ? 'search' : '');
        const left = leftSlot || this._icon(leftName);
        const right = rightSlot || this._icon(this.getAttribute('end-icon') || '');
        if (left) {
            box.insertBefore(left, box.firstChild);
        }
        const prefix = this.getAttribute('prefix');
        if (prefix) {
            const affix = document.createElement('span');
            affix.className = 'search-input-affix';
            affix.textContent = prefix;
            box.insertBefore(affix, this._input);
        }
        const suffix = this.getAttribute('suffix');
        if (suffix) {
            const affix = document.createElement('span');
            affix.className = 'search-input-affix';
            affix.textContent = suffix;
            box.appendChild(affix);
        }
        if (right && !rightSlot) {
            box.appendChild(right);
        }
        if (!multiple && this.getAttribute('type') === 'password' && this.hasAttribute('toggle-password')) {
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'search-input-action';
            toggle.setAttribute('aria-label', '显示密码');
            toggle.appendChild(this._icon('visibility'));
            toggle.addEventListener('click', () => {
                const show = this._input.type === 'password';
                this._input.type = show ? 'text' : 'password';
                toggle.setAttribute('aria-label', show ? '隐藏密码' : '显示密码');
                toggle.querySelector('mdui-icon').setAttribute('name', show ? 'visibility_off' : 'visibility');
            });
            box.appendChild(toggle);
        }
        if (!multiple && clearable) {
            const clear = document.createElement('button');
            clear.type = 'button';
            clear.className = 'search-input-action search-input-clear';
            clear.setAttribute('aria-label', '清除');
            clear.hidden = true;
            clear.appendChild(this._icon('close'));
            clear.addEventListener('click', () => {
                if (!this._input.value) {
                    return;
                }
                this._input.value = '';
                this._input.dispatchEvent(new Event('input', { bubbles: true }));
                this._input.focus();
            });
            box.appendChild(clear);
        }
        // 页面自己的按钮放在清除、明文切换后面，贴在胶囊最右侧
        if (rightSlot) {
            box.appendChild(rightSlot);
        }
        if (this._input.tagName === 'INPUT') {
            this._input.type = this.getAttribute('type') || 'text';
        }
        this._input.placeholder = this._placeholderText();
        this._input.setAttribute('aria-label', label || placeholder || (multiple ? '标签' : '搜索'));
        this._input.disabled = this.hasAttribute('disabled');
        this._input.readOnly = this.hasAttribute('readonly');
        this._input.required = this.hasAttribute('required') && this._plain();
        ['maxlength', 'minlength', 'min', 'max', 'step', 'pattern', 'autocomplete', 'inputmode', 'enterkeyhint'].forEach((name) => {
            if (this.hasAttribute(name)) {
                this._input.setAttribute(name, this.getAttribute(name) || '');
            }
        });
        if (this.hasAttribute('autofocus')) {
            this._input.setAttribute('autofocus', '');
        }
        if (capsule || this._plain()) {
            this._input.value = this._value;
        }
        if (!capsule) {
            const helperEl = this.querySelector('.search-input-helper');
            this._syncTitle();
            helperEl.textContent = helper;
            helperEl.hidden = !helper;
        }
        if (multiple) {
            this._paintTags();
        }
        this._syncClear();
    }

    _syncClear() {
        const clear = this.querySelector('.search-input-clear');
        if (clear) {
            clear.hidden = !this._input || !this._input.value || this.hasAttribute('disabled') || this.hasAttribute('readonly');
        }
    }

    _paintTags() {
        const box = this.querySelector('.search-input-picked');
        if (!box) {
            return;
        }
        const locked = this.hasAttribute('disabled') || this.hasAttribute('readonly');
        box.innerHTML = '';
        this._items.forEach((item) => {
            const tag = document.createElement('span');
            tag.className = 'search-input-tag';
            tag.dataset.value = item.value;
            const text = document.createElement('span');
            text.textContent = item.label;
            tag.appendChild(text);
            if (!locked) {
                const remove = document.createElement('button');
                remove.type = 'button';
                remove.setAttribute('aria-label', '移除');
                remove.appendChild(this._icon('close'));
                tag.appendChild(remove);
            }
            box.appendChild(tag);
        });
    }

    _bind() {
        this._dropdown = this.querySelector('mdui-dropdown');
        this._result = this.querySelector('mdui-menu');
        const title = this.querySelector('.search-input-label');
        if (title) {
            title.addEventListener('click', () => this.focus());
        }

        const delay = Math.max(0, Number(this.getAttribute('debounce') || 300));
        this._debouncedFetch = $.debounce((keyword) => this._search(keyword), delay);

        this._input.addEventListener('input', () => {
            const text = String(this._input.value || '');
            const keyword = text.trim();
            if (this._capsule()) {
                if (this._value !== text) {
                    this._value = text;
                    this.dispatchEvent(new Event('change', { bubbles: true }));
                }
            } else if (this._multiple()) {
                // 多选的已提交值在标签上，输入框只负责继续搜
            } else if (this._plain()) {
                this._value = text;
            } else if (this._creatable()) {
                if (this._value !== text) {
                    this._value = text;
                    this.dispatchEvent(new Event('change', { bubbles: true }));
                }
            } else if (keyword === '' && this._value !== '') {
                this._value = '';
                this.dispatchEvent(new Event('change', { bubbles: true }));
            }
            this._syncClear();
            this._debouncedFetch(keyword);
        });

        // 聚焦时按当前关键字搜一次；本地选项默认 min-length=0，空关键字列出全部
        // 用 focusin：shadow 内真实 input 的 focus 不会冒泡到 host
        this._input.addEventListener('focusin', () => {
            this._syncClear();
            const keyword = String(this._input.value || '').trim();
            // 框里已经是当前选项时，再按这段文字过滤会只剩这一项。打开时列出候选。
            if (this._showingChoice(keyword)) {
                this._search('', true);
                return;
            }
            this._search(keyword);
        });

        this._input.addEventListener('keydown', (e) => this._onKey(e));

        this.addEventListener('focusout', (e) => {
            if (e.relatedTarget && !this.contains(e.relatedTarget)) {
                this._closeDropdown();
            }
        });

        this._result.addEventListener('click', (e) => {
            const item = e.target.closest('mdui-menu-item');
            if (!item || !item.hasAttribute('value') || item.disabled) {
                return;
            }
            this._pick(item.getAttribute('value') || '', item.textContent || '');
        });

        const picked = this.querySelector('.search-input-picked');
        if (picked) {
            picked.addEventListener('click', (e) => {
                const button = e.target.closest('button');
                const tag = button && button.closest('.search-input-tag');
                if (!tag || this.hasAttribute('disabled') || this.hasAttribute('readonly')) {
                    return;
                }
                this._remove(tag.dataset.value || '');
            });
        }
    }

    _choices() {
        if (!this._result) {
            return [];
        }
        return [...this._result.querySelectorAll('mdui-menu-item')].filter((item) => item.hasAttribute('value') && !item.disabled);
    }

    _markActive() {
        const choices = this._choices();
        choices.forEach((item, index) => item.toggleAttribute('data-active', index === this._active));
        if (choices[this._active]) {
            choices[this._active].scrollIntoView({ block: 'nearest' });
        }
    }

    _onKey(e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            const choices = this._choices();
            if (!choices.length) {
                return;
            }
            e.preventDefault();
            this._openDropdown();
            if (e.key === 'ArrowDown') {
                this._active = this._active < choices.length - 1 ? this._active + 1 : 0;
            } else {
                this._active = this._active > 0 ? this._active - 1 : choices.length - 1;
            }
            this._markActive();
            return;
        }
        if (e.key === 'Escape') {
            this._closeDropdown();
            return;
        }
        if (e.key === 'Backspace' && this._multiple() && !String(this._input.value || '') && this._items.length) {
            this._remove(this._items[this._items.length - 1].value);
            return;
        }
        if (e.key !== 'Enter') {
            return;
        }
        const choices = this._choices();
        if (this._active >= 0 && choices[this._active]) {
            e.preventDefault();
            const item = choices[this._active];
            this._pick(item.getAttribute('value') || '', item.textContent || '');
            return;
        }
        if (this._multiple() && this._creatable()) {
            const text = String(this._input.value || '').trim();
            if (text) {
                e.preventDefault();
                this._pick(text, text);
            }
        }
    }

    _pick(id, text) {
        if (this._multiple()) {
            if (!id || this._items.some((item) => item.value === id)) {
                this.text = '';
                return;
            }
            const before = this.value.join('\n');
            this._items.push({ value: id, label: text || id });
            this.text = '';
            this._paintTags();
            this.dispatchEvent(new CustomEvent('selected', {
                detail: { id: id, text: text },
                bubbles: true,
            }));
            if (this.value.join('\n') !== before) {
                this.dispatchEvent(new Event('change', { bubbles: true }));
            }
            this._search('');
            this._input.focus();
            return;
        }

        const before = this.value;
        this.setValue(id, text);
        this._closeDropdown();
        this.dispatchEvent(new CustomEvent('selected', {
            detail: { id: id, text: text },
            bubbles: true,
        }));
        if (this.value !== before) {
            this.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    _remove(value) {
        const next = this._items.filter((item) => item.value !== value);
        if (next.length === this._items.length) {
            return;
        }
        this._items = next;
        this._paintTags();
        this.dispatchEvent(new Event('change', { bubbles: true }));
    }

    _showingChoice(keyword) {
        if (this._plain() || this._multiple() || keyword === '') {
            return false;
        }
        const value = String(this._value || '');
        return value !== '' && (keyword === value || keyword === this._labelOf(value));
    }

    _search(keyword, openAll) {
        keyword = keyword == null ? '' : String(keyword);
        if (!openAll && keyword.length < this._minLength()) {
            this.clearOptions();
            return;
        }

        const uri = this.getAttribute('search-uri') || '';
        if (!uri) {
            if (!this._local || !this._local.length) {
                this.clearOptions();
                return;
            }
            const q = keyword.toLowerCase();
            const rows = (this._local || []).filter((item) => {
                if (this._multiple() && this._items.some((picked) => picked.value === item.value)) {
                    return false;
                }
                return !q || item.label.toLowerCase().includes(q) || item.value.toLowerCase().includes(q);
            });
            this._paintMenu(rows.map((item) => ({ value: item.value, key: item.label })));
            return;
        }

        const method = (this.getAttribute('search-method') || 'get').toLowerCase();
        const requestId = ++this._seq;
        this._showStatus('搜索中…');
        const onSuccess = (res) => {
            if (requestId !== this._seq) {
                return;
            }
            const rows = (res && Array.isArray(res.data)) ? res.data : [];
            this.renderOptions(rows);
        };
        const onError = () => {
            if (requestId !== this._seq) {
                return;
            }
            this._showStatus('搜索失败');
        };

        if (method === 'post') {
            $.request.postForm(uri, { keyword: keyword }, onSuccess, onError);
        } else {
            $.request.get(uri, { keyword: keyword }, onSuccess, onError);
        }
    }

    renderOptions(rows) {
        if (typeof this.renderItem !== 'function' || !Array.isArray(rows) || rows.length === 0) {
            this._showStatus('没有匹配');
            return;
        }

        const items = [];
        rows.forEach((row) => {
            const item = this.renderItem(row, this);
            if (!item || typeof item !== 'object') {
                return;
            }
            const value = item.value == null ? '' : String(item.value);
            if (this._multiple() && this._items.some((picked) => picked.value === value)) {
                return;
            }
            items.push({
                value: value,
                key: item.key == null ? '' : String(item.key),
            });
        });
        this._paintMenu(items);
    }

    _paintMenu(items) {
        if (!this._result) {
            return;
        }
        this._result.innerHTML = '';
        this._active = -1;
        items.forEach((item) => {
            const menuItem = document.createElement('mdui-menu-item');
            menuItem.setAttribute('value', item.value);
            menuItem.textContent = item.key;
            this._result.appendChild(menuItem);
        });
        if (this._result.children.length > 0) {
            this._openDropdown();
        } else {
            this._showStatus('没有匹配');
        }
    }

    _showStatus(text) {
        if (!this._result) {
            return;
        }
        this._result.innerHTML = '';
        this._active = -1;
        const item = document.createElement('mdui-menu-item');
        item.disabled = true;
        item.textContent = text;
        this._result.appendChild(item);
        this._openDropdown();
    }

    setValue(id, text) {
        this.value = id;
        this.text = text;
    }

    setSelected(row) {
        if (!row || typeof row !== 'object' || typeof this.renderItem !== 'function') {
            this.clear();
            return;
        }
        const item = this.renderItem(row, this);
        if (!item || typeof item !== 'object') {
            this.clear();
            return;
        }
        const id = item.value == null ? '' : String(item.value);
        const text = item.key == null ? '' : String(item.key);
        if (this._multiple()) {
            this._pick(id, text);
            return;
        }
        this.setValue(id, text);
    }

    clearOptions() {
        if (this._result) {
            this._result.innerHTML = '';
        }
        this._active = -1;
        this._closeDropdown();
    }

    clear() {
        if (this._multiple()) {
            const changed = this._items.length > 0 || this.text !== '';
            this._items = [];
            this.text = '';
            this._paintTags();
            this.clearOptions();
            if (changed) {
                this.dispatchEvent(new Event('change', { bubbles: true }));
            }
            return;
        }
        this.setValue('', '');
        this.clearOptions();
    }

    _openDropdown() {
        if (!this._dropdown) {
            return;
        }
        const trigger = this._dropdown.querySelector('[slot="trigger"]');
        if (trigger && this._result) {
            this._result.style.minWidth = trigger.offsetWidth + 'px';
        }
        this._dropdown.open = true;
        $(this._dropdown).prop('open', true);
    }

    _closeDropdown() {
        if (this._dropdown) {
            this._dropdown.open = false;
            $(this._dropdown).prop('open', false);
        }
    }
}

customElements.define('mdui-search-input', SearchInput);
