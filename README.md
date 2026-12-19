# 七中育才白鹭湾校区 · 小学部 3D 校园

成都市七中育才学校白鹭湾校区（小学部）——也挂牌“成都师范附属小学白鹭湾校区”——的交互式 3D 复原网页。

**只做已经投用的小学部**。东侧在建的中学部、配套幼儿园不在模型范围内；这不是成都七中育才学校东湖校区，也不是成都七中本部。

## 在线访问

- 在线页面（GitHub Pages）：https://kang0234.github.io/bailuwan-primary/
- 本仓库：https://github.com/Kang0234/bailuwan-primary-3d
- 仓库独立 Pages（在仓库 Settings → Pages 启用后即可用，Actions 已配置好）：https://kang0234.github.io/bailuwan-primary-3d/

> 页面以同源静态文件方式托管在个人 GitHub Pages 的 `/bailuwan-primary/`（`index.html` + `vendor/`，不依赖第三方 CDN）；更新本仓库后，在 `Kang0234.github.io` 仓库手动运行一次 `Sync bailuwan-primary site` 工作流即可同步。

## 模型里有什么

- 北院教学组团：5F 主楼 + 4F 翼楼 + 4F 内侧退台小翼，屋顶花园
- 图书馆 / 报告厅：效果图标注 `LIBRARY` 的玻璃盒子，首层架空、白色圆柱、陶红色竖向格栅、白色大台阶、屋顶花园
- 南院教学组团：5F 西侧与沿泰吉路主楼、4F 北翼、3F 东侧退台翼楼、中庭阅读角
- 泰吉路校门：白色圆角柱、木色格栅雨棚、两块竖向校牌、门牌 216、伸缩门
- 综合楼与二层玻璃连廊
- 运动场：蓝色环形跑道、迷你足球场、两片篮球场、北端白色弧形看台
- 校园周边：国恒街、泰吉路、国维街与低细节邻居住宅；东侧仅用淡色地块标注“中学部在建 · 未纳入模型”

## 页面交互

- 开场 3D 投影动画（可“重播投影”）
- 五个视角：总览 / 操场 / 校门 / 图书馆 / 俯视
- 点击建筑或热点标签，右侧信息卡切换说明；支持“标签”“自动旋转”开关
- 桌面端与移动端响应式布局；`prefers-reduced-motion` 下跳过动画

## 测绘与依据

- 百度地图测距（小学部地块边界）：北边约 99 m、西边约 139 m、南边约 122 m，东侧东北斜切 + 弧形边界约 165 m，闭合周长约 540 m；按屏幕多边形估算面积约 1.94 万㎡，与公开净用地 30.3 亩（约 20,200㎡）基本吻合。
- 布局校准：高德卫星 z=18 正射瓦片（2026）
- 立面与标志性细节：公开效果图、实拍校门照片
- 官方口径：净用地 30.3 亩、总建筑面积 45,526㎡、2026 年 9 月投用

主要来源：

1. 成都商报 / 锦江教育（2025-12-08）：https://finance.sina.com.cn/jjxw/2025-12-08/doc-inhacaaw3413197.shtml
2. 成都向上 UP（2025-11-25）：https://www.163.com/dy/article/KF7JRDDP0545FA7K.html
3. 安居客 / 成都新楼市（2026-06-09 实拍校门）：http://m.anjuke.com/cd/xinfang/fuwu/contentArticle-154406/
4. 四川省公共资源交易平台（2024-03-05 设计中标）：https://ggzyjy.sc.gov.cn/jyxx/002001/002001008/20240305/CD1EBF10981C49DA94C7C56BBD217AB6.html

> 这是根据公开资料和卫星影像做的**复原模型**，不是测绘成果，也不是学校官方发布；班级数因公开口径不一致（30 班 / 40 班）未在页面中列出。

## 本地运行

页面是单文件 `index.html`，Three.js 与 OrbitControls 放在 `vendor/` 本地加载，不依赖 CDN：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

修改源码后重新构建：

```bash
python3 build.py
```

## 目录结构

```
.
├── index.html              # 构建产物（CSS/JS 已内联）
├── site.txt                # index.html 的同内容副本（兼容旧 CDN 入口，可不用）
├── .github/workflows/
│   └── pages.yml           # 重新构建 index.html、同步 site.txt，并在 Pages 可用时自动部署
├── src/
│   ├── template.html       # 页面结构、SVG 测绘图
│   ├── style.css           # 响应式样式
│   └── app.js              # Three.js 场景、建模、交互、投影动画
├── vendor/
│   ├── three.module.min.js # Three.js 0.160.1
│   └── OrbitControls.js
├── build.py                # 把 src/ 内联成 index.html
└── README.md
```
