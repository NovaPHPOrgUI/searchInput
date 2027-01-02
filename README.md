# SearchInput 搜索输入

> jsMap key: `SearchInput`

用来替代 `mdui-text-field`。外观和工具栏搜索一样，是没有描边的胶囊。没有 `search-uri`、也没有本地 `button` 时，它就是普通输入框，`value` 是输入的文字。加上 `search-uri` 或本地选项后，变成单选联想；`multiple` 是多选标签；`variant="search-box"` 是工具栏胶囊。样式由组件自己注入。

## 用法

普通表单输入，属性和 `mdui-text-field` 一样，左右图标用 `icon` 和 `end-icon`：

```html
<mdui-search-input name="name" label="应用名称" icon="apps" maxlength="64" required></mdui-search-input>
```

`label` 显示在输入框上方。输入内容后标题还在，不会缩成占位文字。写了 `hide-label` 就不显示这个标题，`label` 仍作为无障碍名称。

工具栏搜索：

```html
<mdui-search-input variant="search-box" clearable label="搜索名称" placeholder="搜索名称"></mdui-search-input>
```

表单单选，远程联想：

```html
<mdui-search-input name="tool" label="工具" search-uri="/api/tool/search" min-length="0" clearable></mdui-search-input>
```

```javascript
window.pageLoadFiles = ['SearchInput'];
window.pageOnLoad = function () {
    const $input = $('mdui-search-input[name="tool"]');
    $input[0].renderItem = function (row) {
        return { key: row.name, value: row.id };
    };
    $input.on('change', function () {
        console.log($input.val());
    });
    return false;
};
```

本地选项写成 `button`，不用接口。没有 `search-uri` 时，空关键字也会列出全部。框里已经是当前选项时，聚焦也会列出全部，不会按当前文字滤成一项：

```html
<mdui-search-input name="kind" label="分类" creatable>
    <button type="button" value="novel">小说</button>
    <button type="button" value="comic">漫画</button>
</mdui-search-input>
```

多选标签。选中的项是胶囊标签，不是 chip。可以从选项里选，也可以回车把当前输入收成标签：

```html
<mdui-search-input name="tags" label="标签" multiple creatable>
    <button type="button" value="科幻">科幻</button>
    <button type="button" value="历史">历史</button>
</mdui-search-input>
```

远程接口收 `keyword`，返回 `{ data: [] }`。远程联想必须设置 `renderItem`，否则没有候选。没有 `search-uri`、也没有本地 `button` 时，不打开下拉。

`jsMap` 里的路径是 `/components/searchInput/SearchInput.js`，所以要装在 `static/components/searchInput`：

```bash
php nova.phar ui add searchInput
```

## 属性

| 属性 | 说明 |
| --- | --- |
| `name` | 字段名，`$.form` 取值和赋值时用 |
| `label` | 字段标题，写在胶囊上方，填了内容也还在。同时作为无障碍名称。工具栏胶囊不显示这个标题；没写 `placeholder` 时，胶囊用 `label` 当提示文字 |
| `hide-label` | 写了就不显示胶囊上方的标题。`label` 仍作为无障碍名称 |
| `placeholder` | 提示文字。表单字段不会再用 `label` 顶替它 |
| `helper` | 底部说明 |
| `clearable` | 有内容时在右侧显示清除叉号。多选不使用这一项 |
| `variant` | 不写是表单输入框；`search-box` 是工具栏胶囊。两者都是无描边胶囊 |
| `icon` | 左侧 Material 图标。胶囊不写时仍是 `search`。也可以放 `slot="icon"` 自定义左侧 |
| `end-icon` | 右侧 Material 图标。也可以放 `slot="end-icon"` 自定义右侧，包括可点击的按钮 |
| `type` | 输入类型。`password` 会遮住内容。`number`、`hidden`、`date` 等也可 |
| `prefix` / `suffix` | 前后缀文字 |
| `maxlength` / `minlength` | 字数限制，转给内部输入框 |
| `min` / `max` / `step` / `pattern` | 转给内部输入框 |
| `rows` / `autosize` | 多行 |
| `toggle-password` | `type="password"` 时显示明文切换 |
| `autofocus` | 自动聚焦 |
| `multiple` | 多选标签。和 `search-box` 同时出现时仍按胶囊搜索 |
| `creatable` | 单选时，输入的文字就是 `value`。多选时，回车把输入收成新标签 |
| `search-uri` | 联想接口。不写就只用本地 `button` |
| `search-method` | `get` 或 `post`，默认 `get` |
| `min-length` | 开始联想的最少字数。有 `search-uri` 时默认 2，只有本地选项时默认 0 |
| `debounce` | 输入后等待毫秒数，默认 300 |
| `required` | 值为空时校验失败。多选看标签数量 |
| `validation-message` | 校验失败文案 |
| `disabled` | 禁用 |
| `readonly` | 只读 |

## 值

- 普通输入：没有 `search-uri` 和本地选项时，`value` 就是输入文字。`$.form` 直接读写它。
- 表单联想：`value` 是选中项的提交值，`text` 是输入框文字。回显用 `setValue(id, text)`。
- 写了 `creatable` 的联想：输入过程中 `value` 跟着文字变。
- 没写 `creatable` 的联想：只有选中或清空才会改 `value`。
- `variant="search-box"`：`value` 就是当前关键字。
- `multiple`：`value` 是字符串数组。赋值可以是 `['科幻']`，也可以是 `[{ value: '科幻', label: '科幻' }]`。
- 脚本赋值不触发 `change`。
- `$.form` 读写 `value`。多选提交前按数组字段处理，需要的话先 `JSON.stringify`。

## 方法

| 方法 | 说明 |
| --- | --- |
| `setValue(id, text)` | 单选时同时写提交值和输入框文字 |
| `setSelected(row)` | 用当前 `renderItem` 选中一行；多选时追加这一项 |
| `clear()` | 清空值和候选 |
| `clearOptions()` | 只清候选并关掉下拉 |
| `renderOptions(rows)` | 按 `renderItem` 画出候选 |

## 事件

| 事件 | 说明 |
| --- | --- |
| `input` | 普通输入时，内部输入框的 `input` 会冒泡出来 |
| `change` | 用户改了值。冒泡。普通输入与 `mdui-text-field` 一样，失焦且值变了才触发；胶囊和联想在值变化时触发 |
| `selected` | 用户点了候选，或多选时收下了一个标签。`detail` 是 `{ id, text }` |

页面听组件的 `change`，不要再绑内部 `input`。

## 键盘

上下方向键移动候选，回车选中，Esc 关闭。点到组件外面，或焦点离开组件，也会关闭。多选时，输入框为空再按退格，删掉最后一个标签。

## 样式

胶囊默认最宽 32rem。要拉满宽度：

```css
mdui-search-input[variant="search-box"] .search-input-box { max-width: none; }
```

## 移动端

宽度小于 840px 时，胶囊从 44px 加高到 48px，输入字号到 16px。
