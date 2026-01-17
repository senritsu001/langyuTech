# Bootstrap 5 文件下载说明

## 📥 需要下载的文件

由于网络限制，您需要手动下载以下Bootstrap 5文件：

### 1. CSS文件

#### bootstrap.min.css
- **下载地址**: https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css
- **保存位置**: `css/bootstrap.min.css`
- **说明**: 替换现有的 `css/bootstrap.min.css`

#### bootstrap.css (可选，用于开发调试)
- **下载地址**: https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.css
- **保存位置**: `css/bootstrap.css`
- **说明**: 非压缩版本，用于调试

### 2. JavaScript文件

#### bootstrap.bundle.min.js (推荐)
- **下载地址**: https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js
- **保存位置**: `js/bootstrap.min.js`
- **说明**: **重要**: 使用bundle版本，包含Popper.js，不需要单独引入
- **注意**: 替换现有的 `js/bootstrap.min.js`

#### bootstrap.js (可选，用于开发调试)
- **下载地址**: https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.js
- **保存位置**: `js/bootstrap.js`
- **说明**: 非压缩版本，用于调试

---

## 🔄 替代方案：使用CDN

如果您不想下载文件，可以在HTML文件中使用CDN链接：

### 在HTML文件的 `<head>` 中添加：

```html
<!-- Bootstrap 5 CSS -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
```

### 在HTML文件的 `</body>` 之前添加：

```html
<!-- Bootstrap 5 JS Bundle (包含Popper) -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

---

## 📝 下载步骤（Windows）

### 方法1: 使用浏览器下载

1. 打开下载地址（如上面的链接）
2. 右键点击页面 → "另存为" (Save As)
3. 保存到对应的目录（`css/` 或 `js/`）
4. 确保文件名正确

### 方法2: 使用PowerShell下载

打开PowerShell，执行以下命令：

```powershell
# 切换到项目目录
cd "C:\Users\user\Box\500_社内PJ@LYT\LYT_homepage\langyuTech"

# 下载CSS文件
Invoke-WebRequest -Uri "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" -OutFile "css\bootstrap.min.css"

# 下载JS文件
Invoke-WebRequest -Uri "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" -OutFile "js\bootstrap.min.js"
```

---

## ✅ 验证下载

下载完成后，请验证：

1. 文件大小：
   - `bootstrap.min.css` 应该约 200KB+
   - `bootstrap.bundle.min.js` 应该约 80KB+

2. 文件内容：
   - 打开 `bootstrap.min.css`，应该看到 `Bootstrap v5.3.3` 的注释
   - 打开 `bootstrap.bundle.min.js`，应该看到 `Bootstrap v5.3.3` 的注释

---

## ⚠️ 重要提示

1. **备份现有文件**: 在替换之前，请备份现有的 `bootstrap.min.css` 和 `bootstrap.min.js`
2. **使用Bundle版本**: JavaScript文件必须使用 `bootstrap.bundle.min.js`，因为它包含Popper.js
3. **jQuery**: Bootstrap 5不依赖jQuery，但您的代码中仍在使用jQuery（`js/ty_com.js`），这是可以的，两者可以共存

---

**最后更新**: 2024年
