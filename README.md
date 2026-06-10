# 江苏师范大学校园展示网站

> 崇德厚学，励志敏行 · 守正出新，坚志勇为

基于真实数据制作的江苏师范大学（JSNU）校园信息展示网站，共 8 个页面，采用拼贴艺术风格设计。

## 页面结构

| 页面 | 文件 | 内容 |
|------|------|------|
| 首页 | `index.html` | 校徽·校训·数据总览 |
| 校园详情 | `campus.html` | 泉山校区地标·交通指南·校区分布 |
| 院系导航 | `departments.html` | 22个学院·高德地图·ESI学科 |
| 活动公布 | `events.html` | 近期活动·品牌活动日历 |
| 学年校历 | `calendar.html` | 交互式周次选择·两学期校历 |
| 校园风光 | `gallery.html` | 报纸拼贴风·官网真实照片 |
| 校史沿革 | `history.html` | 1952至今·人物春秋 |
| 关于苏师 | `contact.html` | 学校标识·联系方式·新媒体 |

## 技术栈

- 纯 HTML + CSS + JavaScript
- 无框架依赖
- 拼贴艺术风格（Collage Art）
- 古风纹样（回纹·云纹·席纹·宣纸质）
- 响应式布局

## 数据来源

所有内容来自江苏师范大学官方网站及公开报道：
- 官网：http://www.jsnu.edu.cn
- 教务处：http://jwc.jsnu.edu.cn
- 学工平台：http://xydt.jsnu.edu.cn

## 本地运行

直接用浏览器打开 `index.html` 即可，无需服务器。

或使用任意 HTTP 服务器：
```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```
