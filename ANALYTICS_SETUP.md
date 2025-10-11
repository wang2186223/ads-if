# 页面访问统计设置指南

## 方案概述
使用Google Sheets + Google Apps Script收集网站访问数据，完全免费且易于实现。

## 设置步骤

### 第1步：创建Google表格
1. 访问 [Google Sheets](https://sheets.google.com)
2. 创建新表格，命名为"网站访问统计"
3. 在第一行设置表头：
   - A1: `时间`
   - B1: `页面URL`
   - C1: `用户代理`
   - D1: `来源页面`
4. 复制表格URL中的ID（例如：`1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms`）

### 第2步：创建Google Apps Script
1. 访问 [Google Apps Script](https://script.google.com)
2. 点击"新建项目"
3. 删除默认代码，粘贴 `google-apps-script-code.js` 中的代码
4. 将代码中的 `YOUR_SPREADSHEET_ID` 替换为你的表格ID
5. 点击"部署" -> "新建部署"
6. 类型选择"Web应用"
7. 执行身份选择"我"
8. 访问权限选择"任何人"
9. 点击"部署"，复制Web应用URL

### 第3步：更新网站代码
1. 编辑 `tools/templates/chapter.html`
2. 将代码中的 `YOUR_SCRIPT_ID` 替换为你的Apps Script部署URL
3. 重新生成网站：`python3 tools/build-website.py --force`

### 第4步：测试验证
1. 访问任意章节页面
2. 检查Google表格是否有新记录
3. 记录包含：北京时间、页面URL、用户代理、来源页面

## 数据格式示例
```
时间                  | 页面URL                                           | 用户代理            | 来源页面
2025/10/11 20:30:15  | https://test.ststorys.com/novels/.../chapter-1  | Mozilla/5.0...     | https://...
2025/10/11 20:31:22  | https://test.ststorys.com/novels/.../chapter-2  | Mozilla/5.0...     | https://...
```

## 优势
- ✅ 完全免费
- ✅ 实时数据收集
- ✅ 无需数据库
- ✅ 支持数据导出
- ✅ 自动北京时间记录
- ✅ 兼容Vercel静态部署

## 注意事项
- Google Apps Script每天有配额限制（通常足够个人使用）
- 使用 `mode: 'no-cors'` 避免跨域问题
- 数据会实时写入Google表格，可随时查看分析

## 高级功能（可选）
可以在Google表格中添加数据透视表和图表来分析：
- 每日访问量趋势
- 最受欢迎的章节
- 用户阅读路径
- 访问时间分布