# 樱色回声 · Sakura Echo

春日校园纯爱视觉小说（galgame）。四月开学季，一张被风吹走的速写，让你邂逅美术部的樱井小春，也与青梅竹马早坂澪重新走近。

**在线游玩：** https://katsoa-lunta.github.io/sakura-echo/

## 运行

任意静态 HTTP 服务指向本目录即可，例如：

```bash
cd sakura-echo
python3 -m http.server 8765
# 浏览器打开 http://localhost:8765
```

直接双击 `index.html` 也可运行（部分浏览器对本地音频有限制，推荐 HTTP 方式）。

## 玩法

- 点击 / 空格 / 回车：推进对白；长按 Ctrl：快进
- 工具栏：自动播放、快进、存档（6 槽）、读档、设置、隐藏对话框、回标题
- 分支选项影响隐藏好感度，决定进入哪条线路：
  - 小春线「你画中的春天」（结局 CG）
  - 澪线「书页间的春风」（结局 CG）
  - 普通结局「樱花落下的季节」
- 通关结局可解锁标题画面的「CG 回想」
- 支持自定义主角名字、文字速度、音量、自动播放间隔设置

## 目录结构

```
index.html          页面结构
css/style.css       全部样式（标题 / 对话框 / 立绘 / 选项 / 结局 / 弹窗）
js/story.js         剧本（指令式，含分支与好感判定）
js/engine.js        视觉小说引擎
assets/bg/          场景背景 ×7
assets/chars/cut/    透明背景立绘（每人 3 表情差分）
assets/cg/          标题主视觉 + 结局 CG
assets/bgm/         原创钢琴配乐 ×3（title / daily / love）
tools/validate.js   剧本全路径遍历验证（node tools/validate.js）
```

## 剧本指令

`{bg}` `{bgm}` `{chapter}` `{show}` `{hide}` `{say}` `{choice}` `{goto}` `{route}` `{cg}` `{ending}`

- `say` 的角色：`narr` 旁白 / `yuuto` 主角 / `koharu` / `mio` / `???`
- `choice[].add` 修改好感度，`route` 按 `k>=4 && k>m` 等规则分线
- 修改剧本后运行 `node tools/validate.js` 可自动验证全部路径与素材引用

全部剧本、立绘、背景、CG、配乐均为原创。
