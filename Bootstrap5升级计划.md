# Bootstrap 3 升级到 Bootstrap 5 升级计划

## 📋 项目概述

**当前版本**: Bootstrap 3.3.6  
**目标版本**: Bootstrap 5.3.x  
**项目类型**: 静态网站（日本朗裕株式会社官网）  
**依赖项**: jQuery（当前版本需要确认）

---

## 🔍 当前代码分析

### 1. 使用的Bootstrap组件清单

#### HTML组件
- ✅ **Grid系统**: `col-sm-*`, `col-md-*`, `col-lg-*`, `row`, `container`
- ✅ **Navbar**: `navbar`, `navbar-default`, `navbar-fixed-top`, `navbar-toggle`, `navbar-collapse`
- ✅ **Modal**: `modal`, `modal-dialog`, `modal-content`, `modal-header`, `modal-body`, `data-toggle="modal"`, `data-dismiss="modal"`
- ✅ **Carousel**: `carousel`, `carousel-inner`, `carousel-item`, `data-ride="carousel"`, `data-slide`
- ✅ **Buttons**: `btn`, `btn-primary`, `btn-default`
- ✅ **Tables**: `table`, `table-hover`, `table-bordered`
- ✅ **Breadcrumb**: `breadcrumb`
- ✅ **Glyphicons**: `glyphicon`, `glyphicon-*`（需要替换为Bootstrap Icons）

#### JavaScript组件
- ✅ Modal插件（在`ty_header.html`中使用）
- ✅ Carousel插件（在`ty_header.html`和`js/ty_com.js`中使用）
- ✅ Collapse插件（可能使用）

---

## ⚠️ 主要变更和注意事项

### 1. **jQuery依赖移除**
- **BS3**: 依赖jQuery
- **BS5**: 不依赖jQuery（使用原生JavaScript）
- **影响**: 
  - 可以保留jQuery（如果其他地方使用），但BS5不再需要
  - `js/ty_com.js`中使用jQuery的代码可以保持不变或迁移到原生JS

### 2. **Data属性前缀变更**
- `data-toggle` → `data-bs-toggle`
- `data-target` → `data-bs-target`
- `data-dismiss` → `data-bs-dismiss`
- `data-slide` → `data-bs-slide`
- `data-slide-to` → `data-bs-slide-to`
- `data-ride` → `data-bs-ride`

### 3. **类名变更**

#### Navbar
- `navbar-default` → `navbar-light` 或 `navbar-dark`
- `navbar-toggle` → `navbar-toggler`
- `icon-bar` → 移除（BS5使用SVG图标）
- `navbar-header` → 移除（不再需要）

#### Modal
- `modal-dialog` → 保持不变
- `close` → 保持不变，但结构有变化
- `×` 符号 → 使用 `<button type="button" class="btn-close">` 或保持×

#### Carousel
- `carousel-inner` → 保持不变
- `.item` → `.carousel-item`
- `carousel-control` → `carousel-control-prev` / `carousel-control-next`
- `left carousel-control` → `carousel-control-prev`
- `right carousel-control` → `carousel-control-next`

#### 其他
- `text-muted` → 保持不变
- `visible-*-block` → `d-*-block`
- `hidden` → `d-none`

### 4. **Glyphicons移除**
- **BS3**: 内置Glyphicons字体图标
- **BS5**: 不再包含Glyphicons
- **解决方案**: 
  - 选项1: 使用Bootstrap Icons（推荐）
  - 选项2: 保留Glyphicons文件，单独引入
  - 选项3: 使用Font Awesome或其他图标库

### 5. **JavaScript API变更**
- 事件命名: `show.bs.modal` → `show.bs.modal`（保持不变）
- 初始化方式: jQuery插件方式 → 原生JS或Popper.js
- Carousel API: 基本保持不变，但初始化方式不同

---

## 📝 升级步骤详细计划

### 阶段1: 准备工作 ✅

- [x] 分析当前代码使用情况
- [ ] 备份当前代码（Git提交或压缩包）
- [ ] 创建升级分支（如果使用Git）
- [ ] 测试当前网站功能（作为基准测试）

### 阶段2: 下载Bootstrap 5文件

- [ ] 下载Bootstrap 5.3.x CSS文件
  - `bootstrap.min.css` → 替换 `css/bootstrap.min.css`
  - `bootstrap.css` → 替换 `css/bootstrap.css`（可选，用于调试）
- [ ] 下载Bootstrap 5.3.x JavaScript文件
  - `bootstrap.bundle.min.js` → 替换 `js/bootstrap.min.js`
  - （包含Popper.js，不需要单独引入）
- [ ] 下载Bootstrap Icons（如果选择使用）
  - CSS文件或SVG文件

### 阶段3: 更新HTML文件

#### 3.1 更新CSS引用（所有HTML文件）
```html
<!-- 旧 -->
<link href="css/bootstrap.min.css" rel="stylesheet">

<!-- 新 -->
<link href="css/bootstrap.min.css" rel="stylesheet">
<!-- 如果需要Bootstrap Icons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
```

#### 3.2 更新JavaScript引用（所有HTML文件）
```html
<!-- 旧 -->
<script src="js/jquery.js"></script>
<script src="js/bootstrap.min.js"></script>

<!-- 新（如果不再需要jQuery） -->
<script src="js/bootstrap.bundle.min.js"></script>
<!-- 或者（如果还需要jQuery） -->
<script src="js/jquery.js"></script>
<script src="js/bootstrap.bundle.min.js"></script>
```

#### 3.3 更新ty_header.html

**Navbar部分**:
```html
<!-- 旧 -->
<div class="navbar navbar-default navbar-fixed-top">
    <div class="navbar-header">
        <button type="button" class="navbar-toggle collapsed" data-toggle="modal" data-target="#menuModal">
            <span class="icon-bar"></span>
            <span class="icon-bar"></span>
            <span class="icon-bar"></span>
        </button>
    </div>
    <div id="main-nav" class="navbar-collapse collapse">
        ...
    </div>
</div>

<!-- 新 -->
<nav class="navbar navbar-light fixed-top">
    <div class="container-fluid">
        <a class="navbar-brand" href="index.html">
            <img src="images/logo.svg" alt="Image">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="modal" data-bs-target="#menuModal">
            <span class="navbar-toggler-icon"></span>
        </button>
    </div>
</nav>
```

**Modal部分**:
```html
<!-- 旧 -->
<button type="button" class="close" data-dismiss="modal" aria-label="Close">
    <span aria-hidden="true">×</span>
</button>

<!-- 新 -->
<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
<!-- 或者保持原样但添加data-bs-dismiss -->
<button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
    <span aria-hidden="true">×</span>
</button>
```

**Carousel部分**:
```html
<!-- 旧 -->
<div id="myCarousel" class="carousel slide myCarousel" data-interval="false" data-ride="carousel">
    <div class="carousel-inner hp-slide">
        <div class="active item">
            ...
        </div>
    </div>
</div>

<!-- 新 -->
<div id="myCarousel" class="carousel slide myCarousel" data-bs-interval="false" data-bs-ride="carousel">
    <div class="carousel-inner hp-slide">
        <div class="carousel-item active">
            ...
        </div>
    </div>
</div>
```

#### 3.4 批量更新所有HTML文件

需要更新的文件列表（18个）:
- [ ] `index.html`
- [ ] `company.html`
- [ ] `business.html`
- [ ] `recruit.html`
- [ ] `access.html`
- [ ] `inquire.html`
- [ ] `inquire2.html`
- [ ] `newsList.html`
- [ ] `article.html`
- [ ] `policy.html`
- [ ] `privacy.html`
- [ ] `history.html`
- [ ] `sustainability.html`
- [ ] `job.html`
- [ ] `test.html`
- [ ] `ty_header.html`
- [ ] `ty_header_news.html`
- [ ] `ty_footer.html`

**批量替换规则**:
1. `data-toggle` → `data-bs-toggle`
2. `data-target` → `data-bs-target`
3. `data-dismiss` → `data-bs-dismiss`
4. `data-slide` → `data-bs-slide`
5. `data-slide-to` → `data-bs-slide-to`
6. `data-ride` → `data-bs-ride`
7. `visible-xs-block` → `d-block d-sm-none`
8. `visible-sm-block` → `d-none d-sm-block d-md-none`
9. `visible-md-block` → `d-none d-md-block d-lg-none`
10. `visible-lg-block` → `d-none d-lg-block`
11. `.item` (在carousel中) → `.carousel-item`

### 阶段4: 更新JavaScript代码

#### 4.1 更新js/ty_com.js

**Carousel初始化**:
```javascript
// 旧（jQuery方式）
$('#myCarousel').carousel({
    interval: false,
    pause: true
}).on('slide.bs.carousel', function () {
    percent = 0;
});

// 新（原生JS或jQuery兼容）
// 如果保留jQuery
$('#myCarousel').carousel({
    interval: false,
    pause: true
}).on('slide.bs.carousel', function () {
    percent = 0;
});
// BS5仍然支持jQuery语法（如果jQuery存在）
```

**注意**: Bootstrap 5的JavaScript API与jQuery兼容（如果jQuery存在），所以很多代码可以保持不变。

#### 4.2 检查其他JS文件
- [ ] 检查所有自定义JS文件是否使用了Bootstrap的jQuery插件
- [ ] 更新事件监听器（如果需要）

### 阶段5: 更新CSS样式

#### 5.1 更新css/business-frontpage.css

需要检查的样式:
- [ ] `.navbar-default` → `.navbar-light` 或添加新的选择器
- [ ] `.navbar-nav>li>a` → 可能需要调整（BS5结构有变化）
- [ ] `.icon-bar` → 移除（如果使用Bootstrap Icons）
- [ ] 其他可能依赖BS3的样式

#### 5.2 处理Glyphicons

**选项1: 使用Bootstrap Icons（推荐）**
```html
<!-- 在HTML head中添加 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
```

图标替换示例:
```html
<!-- 旧 -->
<span class="glyphicon glyphicon-home"></span>
<span class="glyphicon glyphicon-chevron-up"></span>
<span class="glyphicon glyphicon-refresh"></span>

<!-- 新 -->
<i class="bi bi-house"></i>
<i class="bi bi-chevron-up"></i>
<i class="bi bi-arrow-clockwise"></i>
```

**选项2: 保留Glyphicons**
- 保留`fonts/`目录中的Glyphicons文件
- 在CSS中添加Glyphicons的@font-face规则

**需要替换的Glyphicons**（需要搜索代码）:
- `glyphicon-home` → `bi-house` 或保留
- `glyphicon-chevron-up` → `bi-chevron-up` 或保留
- `glyphicon-refresh` → `bi-arrow-clockwise` 或保留
- `glyphicon-info-sign` → `bi-info-circle` 或保留
- 其他...

### 阶段6: 测试和修复

#### 6.1 功能测试清单

- [ ] **导航栏**
  - [ ] 桌面端显示正常
  - [ ] 移动端菜单按钮功能正常
  - [ ] Modal弹出正常
  - [ ] 菜单链接正常

- [ ] **轮播图（Carousel）**
  - [ ] 图片显示正常
  - [ ] 自动播放（如果启用）
  - [ ] 控制按钮（如果启用）
  - [ ] 指示器（如果启用）

- [ ] **响应式布局**
  - [ ] 移动端（<576px）
  - [ ] 平板端（≥576px）
  - [ ] 桌面端（≥768px）
  - [ ] 大屏幕（≥992px）

- [ ] **表单**
  - [ ] 表单样式正常
  - [ ] 按钮样式正常
  - [ ] 验证提示（如果有）

- [ ] **表格**
  - [ ] 表格样式正常
  - [ ] 悬停效果正常

- [ ] **其他组件**
  - [ ] Breadcrumb正常
  - [ ] 按钮样式正常
  - [ ] 图标显示正常

#### 6.2 浏览器兼容性测试

- [ ] Chrome（最新版）
- [ ] Firefox（最新版）
- [ ] Safari（最新版）
- [ ] Edge（最新版）
- [ ] 移动浏览器（iOS Safari, Chrome Mobile）

#### 6.3 修复发现的问题

- [ ] 记录所有问题
- [ ] 修复样式问题
- [ ] 修复JavaScript问题
- [ ] 修复布局问题

### 阶段7: 优化和清理

- [ ] 移除不再需要的文件（如果确定不再使用jQuery）
- [ ] 优化CSS（移除未使用的样式）
- [ ] 更新文档注释
- [ ] 代码审查

---

## 🎯 关键文件清单

### 需要更新的文件

#### HTML文件（18个）
1. `index.html`
2. `company.html`
3. `business.html`
4. `recruit.html`
5. `access.html`
6. `inquire.html`
7. `inquire2.html`
8. `newsList.html`
9. `article.html`
10. `policy.html`
11. `privacy.html`
12. `history.html`
13. `sustainability.html`
14. `job.html`
15. `test.html`
16. `ty_header.html` ⭐（关键）
17. `ty_header_news.html` ⭐（关键）
18. `ty_footer.html`

#### CSS文件
1. `css/bootstrap.min.css` → 替换为BS5版本
2. `css/bootstrap.css` → 替换为BS5版本（可选）
3. `css/business-frontpage.css` → 需要更新样式

#### JavaScript文件
1. `js/bootstrap.min.js` → 替换为BS5版本
2. `js/bootstrap.js` → 替换为BS5版本（可选）
3. `js/ty_com.js` → 可能需要调整

#### 其他
1. `fonts/` 目录 → 如果移除Glyphicons可能需要清理

---

## 📚 参考资源

### Bootstrap 5官方文档
- 迁移指南: https://getbootstrap.com/docs/5.3/migration/
- 组件文档: https://getbootstrap.com/docs/5.3/components/
- JavaScript API: https://getbootstrap.com/docs/5.3/getting-started/javascript/

### Bootstrap Icons
- 官方文档: https://icons.getbootstrap.com/
- 图标列表: https://icons.getbootstrap.com/#icons

### 有用的工具
- Bootstrap 3 to 5 迁移工具: 手动迁移（无自动工具）
- 代码搜索工具: 使用IDE的查找替换功能

---

## ⏱️ 预估时间

- **阶段1（准备）**: 30分钟
- **阶段2（下载文件）**: 15分钟
- **阶段3（更新HTML）**: 2-3小时
- **阶段4（更新JS）**: 1小时
- **阶段5（更新CSS）**: 1-2小时
- **阶段6（测试）**: 2-3小时
- **阶段7（优化）**: 1小时

**总计**: 约8-11小时

---

## ✅ 检查清单总结

### 升级前
- [ ] 代码备份
- [ ] 创建测试环境
- [ ] 记录当前功能状态

### 升级中
- [ ] 替换Bootstrap文件
- [ ] 更新所有HTML文件
- [ ] 更新JavaScript代码
- [ ] 更新CSS样式
- [ ] 处理图标替换

### 升级后
- [ ] 全面功能测试
- [ ] 浏览器兼容性测试
- [ ] 性能测试
- [ ] 代码审查
- [ ] 文档更新

---

## 🚨 风险提示

1. **jQuery依赖**: 如果项目中大量使用jQuery，可以保留jQuery，BS5兼容jQuery语法
2. **Glyphicons**: 需要决定是迁移到Bootstrap Icons还是保留Glyphicons
3. **自定义CSS**: 可能有很多样式依赖于BS3的结构，需要仔细检查
4. **响应式断点**: BS5的断点与BS3相同，但某些类的行为可能有细微差别
5. **浏览器兼容性**: BS5不再支持IE11，如果用户使用IE11，需要考虑兼容方案

---

## 📝 备注

- 此计划为详细升级指南，建议按阶段逐步执行
- 每个阶段完成后进行测试，确保功能正常
- 如果遇到问题，参考Bootstrap 5官方迁移文档
- 建议在开发环境中先完成升级，测试通过后再部署到生产环境

---

**创建日期**: 2024年  
**最后更新**: 2024年
