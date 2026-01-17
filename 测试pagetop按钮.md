# Pagetop 按钮测试清单

## 测试步骤

### 1. 测试页面列表
请依次测试以下页面，确保 pagetop 按钮都能正常显示和工作：

- [ ] index.html (首页)
- [ ] company.html (会社概要)
- [ ] business.html (事業内容)
- [ ] recruit.html (採用情報)
- [ ] access.html (お問い合せ)
- [ ] inquire.html (問い合わせフォーム)
- [ ] article.html (記事ページ)
- [ ] newsList.html (ニュース一覧)
- [ ] policy.html (個人情報保護方針)
- [ ] privacy.html (個人情報の取扱いについて)

### 2. 每个页面的测试要点

#### 2.1 初始状态（页面顶部，未滚动）
- [ ] 页面加载后，pagetop 按钮**不应该显示**（因为滚动位置 < 300px）
- [ ] 检查浏览器控制台是否有 JavaScript 错误

#### 2.2 滚动测试（向下滚动超过 300px）
- [ ] 向下滚动页面超过 300px
- [ ] pagetop 按钮应该**出现**在页面右下角
- [ ] 按钮应该显示白色向上箭头（▲）
- [ ] 按钮背景色应该是蓝色（#004196）

#### 2.3 按钮点击测试
- [ ] 点击 pagetop 按钮
- [ ] 页面应该平滑滚动回到顶部
- [ ] 滚动到顶部后，按钮应该自动隐藏

#### 2.4 滚动测试（向上滚动）
- [ ] 从页面中间向上滚动，当滚动位置 < 300px 时
- [ ] pagetop 按钮应该自动隐藏

### 3. 浏览器开发者工具检查

#### 3.1 检查 HTML 结构
在浏览器开发者工具中，检查是否包含以下元素：
```html
<div id="page-top">
  <a>
    <span class="icon-customize">▲</span>
  </a>
</div>
```

#### 3.2 检查 CSS 样式
在开发者工具中检查 `#page-top` 的样式：
- `position: fixed`
- `right: 0`
- `bottom: 0`
- `width: 50px`
- `height: 50px`
- `background-color: #004196`
- `z-index: 9999`

#### 3.3 检查 JavaScript 控制台
- 打开浏览器控制台（F12）
- 检查是否有 JavaScript 错误
- 在控制台输入 `$('#page-top').length` 应该返回 `1`（表示按钮存在）

### 4. 已知问题检查

#### 问题1：按钮不显示
如果按钮不显示，检查：
- [ ] Footer 是否正确加载（检查页面上是否有版权信息）
- [ ] JavaScript 文件 `ty_com.js` 是否正确加载
- [ ] 浏览器控制台是否有错误

#### 问题2：按钮显示但点击无反应
如果按钮显示但点击无反应，检查：
- [ ] 浏览器控制台是否有 JavaScript 错误
- [ ] jQuery 是否正确加载
- [ ] 事件监听器是否正确绑定

### 5. 快速测试命令

在浏览器控制台中运行以下代码来测试：

```javascript
// 检查按钮是否存在
console.log('Pagetop 按钮数量:', $('#page-top').length);

// 检查按钮样式
var btn = $('#page-top');
console.log('按钮位置:', btn.position());
console.log('按钮可见性:', btn.is(':visible'));
console.log('按钮 CSS:', {
    display: btn.css('display'),
    position: btn.css('position'),
    zIndex: btn.css('z-index')
});

// 手动触发滚动测试
window.scrollTo(0, 500);
setTimeout(function() {
    console.log('滚动后按钮可见性:', btn.is(':visible'));
}, 500);

// 手动触发点击测试
btn.click();
```

## 预期结果

✅ 所有页面都应该有 pagetop 按钮
✅ 按钮应该在滚动超过 300px 时显示
✅ 按钮应该在滚动小于 300px 时隐藏
✅ 点击按钮应该平滑滚动回页面顶部
✅ 按钮应该显示在页面右下角
✅ 按钮应该有白色向上箭头图标

## 如果发现问题

如果某个页面上的 pagetop 按钮不工作，请记录：
1. 页面名称
2. 问题描述（不显示/点击无反应/样式错误等）
3. 浏览器控制台的错误信息（如有）
4. 浏览器类型和版本
