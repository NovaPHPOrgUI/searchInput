class SearchInput extends HTMLElement {
    constructor() {
        super();
        this._seq = 0;
        this._value = '';
        this._debouncedFetch = null;
        this.renderItem = null;
    }

    connectedCallback() {
        this._render();
        this._bind();
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(v) {
        this.setAttribute('name', v == null ? '' : String(v));
    }

    get value() {
        return this._value;
    }

    set value(v) {
        this._value = (v == null ? '' : String(v));
    }

    get text() {
        return this._input ? String(this._input.value || '') : '';
    }

    set text(v) {
        if (this._input) {
            this._input.value = v == null ? '' : String(v);
        }
    }

    /**
     * 与 $.form.validate 兼容：原生表单控件有 validity，自定义元素需自行提供。
     */
    get validity() {
        const valueMissing = this.hasAttribute('required') && !String(this.value || '').trim();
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
        return this.getAttribute('validation-message') || '请选择一项';
    }

    checkValidity() {
        return this.validity.valid;
    }

    validate() {
        const inner = this._input;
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
        const raw = Number(this.getAttribute('min-length'));
        if (Number.isFinite(raw) && raw >= 0) {
            return raw;
        }
        return 2;
    }

    _render() {
        const label = this.getAttribute('label') || '';
        const placeholder = this.getAttribute('placeholder') || '';
        const clearable = this.hasAttribute('clearable');
        const capsule = this.getAttribute('variant') === 'search-box';
        const trigger = capsule
            ? `<div slot="trigger" class="search-box" role="search">
                <mdui-icon name="search" aria-hidden="true"></mdui-icon>
                <input role="searchbox">
            </div>`
            : '<mdui-text-field slot="trigger"></mdui-text-field>';

        this.innerHTML = `
            <mdui-dropdown trigger="manual"${capsule ? ' class="w-full" placement="bottom-start"' : ''}>
                ${trigger}
                <mdui-menu class="w-full" style="max-height: 240px; overflow-y: auto;"></mdui-menu>
            </mdui-dropdown>
        `;
        this._input = this.querySelector(capsule ? 'input' : 'mdui-text-field');
        if (capsule) {
            this._input.type = clearable ? 'search' : 'text';
            this._input.placeholder = placeholder || label;
            this._input.setAttribute('aria-label', label || placeholder || '搜索');
        } else {
            this._input.setAttribute('label', label);
            this._input.setAttribute('placeholder', placeholder);
            this._input.toggleAttribute('clearable', clearable);
        }
    }

    _bind() {
        this._dropdown = this.querySelector('mdui-dropdown');
        this._result = this.querySelector('mdui-menu');

        const delay = Math.max(0, Number(this.getAttribute('debounce') || 300));
        this._debouncedFetch = $.debounce((keyword) => this._search(keyword), delay);

        this._input.addEventListener('input', () => {
            const keyword = String(this._input.value || '').trim();
            if (keyword === '') {
                this.value = '';
            }
            this._debouncedFetch(keyword);
        });

        // 聚焦时按当前关键字搜一次；min-length=0 时空关键字列出全部
        // 用 focusin：shadow 内真实 input 的 focus 不会冒泡到 host
        this._input.addEventListener('focusin', () => {
            const keyword = String(this._input.value || '').trim();
            this._search(keyword);
        });

        this._result.addEventListener('click', (e) => {
            const item = e.target.closest('mdui-menu-item');
            if (!item) return;
            const id = item.getAttribute('value') || '';
            const text = item.textContent || '';
            this.setValue(id, text);
            this._closeDropdown();
            this.dispatchEvent(new CustomEvent('selected', {
                detail: { id: id, text: text },
                bubbles: true,
            }));
        });
    }

    _search(keyword) {
        keyword = keyword == null ? '' : String(keyword);
        const minLength = this._minLength();
        if (keyword.length < minLength) {
            this.clearOptions();
            return;
        }

        const uri = this.getAttribute('search-uri') || '';
        if (!uri) {
            return;
        }

        const method = (this.getAttribute('search-method') || 'get').toLowerCase();
        const requestId = ++this._seq;
        const onSuccess = (res) => {
            if (requestId !== this._seq) return;
            const rows = (res && Array.isArray(res.data)) ? res.data : [];
            this.renderOptions(rows);
        };

        if (method === 'post') {
            $.request.postForm(uri, { keyword: keyword }, onSuccess);
        } else {
            $.request.get(uri, { keyword: keyword }, onSuccess);
        }
    }

    renderOptions(rows) {
        if (typeof this.renderItem !== 'function' || !Array.isArray(rows) || rows.length === 0) {
            this.clearOptions();
            return;
        }

        this._result.innerHTML = '';
        rows.forEach((row) => {
            const item = this.renderItem(row, this);
            if (!item || typeof item !== 'object') {
                return;
            }
            const key = item.key == null ? '' : String(item.key);
            const value = item.value == null ? '' : String(item.value);
            const menuItem = document.createElement('mdui-menu-item');
            menuItem.setAttribute('value', value);
            menuItem.textContent = key;
            this._result.appendChild(menuItem);
        });

        if (this._result.children.length > 0) {
            this._openDropdown();
        } else {
            this._closeDropdown();
        }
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
        this.setValue(item.value == null ? '' : item.value, item.key == null ? '' : item.key);
    }

    clearOptions() {
        if (this._result) {
            this._result.innerHTML = '';
        }
        this._closeDropdown();
    }

    clear() {
        this.setValue('', '');
        this.clearOptions();
    }

    _openDropdown() {
        if (this._dropdown) {
            this._dropdown.open = true;
            $(this._dropdown).prop('open', true);
        }
    }

    _closeDropdown() {
        if (this._dropdown) {
            this._dropdown.open = false;
            $(this._dropdown).prop('open', false);
        }
    }
}

customElements.define('mdui-search-input', SearchInput);
