# h3-ncnn-vulkan-studio — H3 视频生成 Web 控制台

**其他语言：** [English](README.en.md) ・ [Русский](README.ru.md)

[h3-ncnn-vulkan](https://github.com/nihui/h3-ncnn-vulkan) 的 Web 控制面板。
无依赖的 Python 单文件后端 + 静态前端：扫描 GPU、维护任务队列、浏览结果画廊。

> 本仓库是 [Z0ntiQ/h3-dashboard](https://github.com/Z0ntiQ/h3-dashboard) 的 fork（界面品牌 H3 Studio），
> 在原版基础上做了**中 / 英 / 俄三语界面**和一批实用修复。

## 界面语言

右上角有 `中文 / EN / RU` 切换开关，选择会记在浏览器本地，同时下发到服务端，
因此**服务端返回的校验报错、失败建议也会跟着切换语言**。

- 首次打开按浏览器语言自动选择
- 静态文案在 `dashboard/web/i18n.js` 的词条表里
- 服务端文案在 `dashboard/server.py` 的 `SERVER_MSG` 里
- 预设和模板带 `label_zh` / `label_en` / `label_ru` 三套标签

> 提示词模板的**正文始终是英文**——H3 的提示词只支持英文，面板会拦截中文。

## 功能

- **显卡选择**：列出各卡实时温度与空闲显存（`nvidia-smi` 探测），按生成器真实索引选择
- **四种模式**：`t2va`（文生视频）、`fl2va`（首尾帧）、`ref2va`（多模态参考）、`refine`（视频增强）
- **画布预设**：引擎推荐的分辨率（384×256 … 1920×1088），也可手填，服务端校验收 32 的倍数
- **帧数档位**：22 / 56 / 73 / 107 / 124 帧，标注时长，也能直接输入
- **预算**：显存 / 内存滑块 + 数字框并用，`0` 表示自动
- **任务队列**：进度、阶段、失败原因和对应处理建议
- **结果画廊**：可直接删除成品
- **完整 JSON API**：每条命令都会 readback 回读确认

## 相对上游的改动

| 文件 | 改动 |
|---|---|
| `dashboard/web/i18n.js` | 新增：中英俄词条表、`t()`、语言切换与持久化 |
| `dashboard/web/index.html` | 全部文案改由 `data-i18n` 驱动，新增语言开关 |
| `dashboard/web/app.js` | 文案走 i18n；GPU 卡片按真实索引渲染；预算数字框与滑块双向同步 |
| `dashboard/web/style.css` | 语言开关、校验标红等样式 |
| `dashboard/server.py` | `lang` 设置 + `SERVER_MSG` 文案表；快照下发 `label_en` |
| `dashboard/web/presets.json` | 新增 `label_en`；预设统一为 832×480 / 107 帧 / 显存 7000 |
| `dashboard/web/prompts.json` | 新增 `label_en` |

修复的问题：

- `nvidia-smi` 温度返回小数时 `int()` 抛异常，导致面板看不到任何显卡
- GPU 索引被重新编号，`-g` 指到核显
- LoRA 参数被拼成 `path:strength` 一个参数，引擎不认
- 中文提示词静默产出无意义结果（分词器只覆盖英文）

## 运行

```bash
python dashboard/server.py --port 8790 --root <生成器目录>
# 浏览器打开 http://<host>:8790/
```

`--root` 指向包含 `h3-ncnn-vulkan.exe` 和 `models/` 的目录。

没有装 Python 的话可以用 [uv](https://docs.astral.sh/uv/)：

```powershell
uv run --python 3.13 python dashboard/server.py --port 8790 --root E:\AI-VideoGen\H3\app\h3-ncnn-vulkan-20261127-windows
```

Windows 启动器 `H3-Studio.exe`（C#，无依赖）会启动服务、驻留托盘图标并写 `logs/panel.log`，源码在 `build/H3-Studio.cs`。

## 测试

```bash
python TESTS/matrix.py   # 26 项「命令 → 回读」校验，跑两轮
```

API 契约见 [SPEC.md](SPEC.md)。

## 目录结构

```
dashboard/server.py   # 核心：API、队列、GPU 探测、校验、服务端文案
dashboard/web/        # 前端：index.html、app.js、i18n.js、style.css
dashboard/web/*.json  # 预设与提示词模板（三语标签）
TESTS/matrix.py       # 按 SPEC 写的验收矩阵
design/               # 设计稿 v1–v4
reference-readme.md   # 生成器 h3-ncnn-vulkan（nihui）的 README 存档
```

## 安全提示

面板会在本机启动 HTTP 服务，并且能调用生成器可执行文件。默认监听 `0.0.0.0`，
如需对外暴露请自行加鉴权与防火墙规则。

## 许可

MIT。生成器 `h3-ncnn-vulkan` 是 nihui 的独立项目，不在本仓库内。

## 其他语言

- [English — README.en.md](README.en.md)
- [Русский — README.ru.md](README.ru.md)

