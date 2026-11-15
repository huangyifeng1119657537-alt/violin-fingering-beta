# Preference Calibration Fragments — 偏好校准片段静态资源

KRAISLER 三段素材的随包署名与使用条件见 [KRAISLER-NOTICE.md](KRAISLER-NOTICE.md)；
四段乐队素材的来源、许可与可复现裁切记录见
[orchestral source notes](../../fixtures/_calibration_sources/orchestral/README.md)。


本目录保留历史偏好校准模块使用的诊断 MusicXML 片段。算法 56 起校准入口退役，`/calibration` 跳转乐谱库；当前 D 不消费个人校准答案。以下加载流程与建议清单记录退役前设计，素材与来源许可继续保留；当前能力见 [STATE](../../docs/STATE.md)。

退役前由
`/calibration` 页面通过 `fetch('/calibration-fragments/<filename>')` 加载，
经 `extractMxlContent()` 解压后走与用户上传完全相同的 `parseMusicXMLAsync` →
`saveScore` 管道入库。

**历史界面将建议、扩展短片段与整曲测试素材分开显示**，不再把片段数量当作必须做完的量表。
标注时间依用户选择与熟悉程度而定。源谱放在
[`fixtures/_calibration_sources/`](../../fixtures/_calibration_sources/)；一般裁切由
[`fixtures/extract_calibration_fragments.py`](../../fixtures/extract_calibration_fragments.py)
完成，乐队声部抽取与裁切由
[`scripts/prepare-orchestral-calibration-excerpts.py`](../../scripts/prepare-orchestral-calibration-excerpts.py)
完成。

## 历史建议清单（2026-09-14）

| 文件 | 内容 | 谱面音符 | 来源 / 许可 |
|---|---|---:|---|
| `mozart-k543-ii-vln1-mm1-27.mxl` | 莫扎特第 39 交响曲 II，第一小提琴，mm.1–27 | 127 | Digital Mozart Edition MEI；CC BY-NC-SA 4.0 标记，DME 网站条款亦适用 |
| `mozart-k543-iv-vln1-pickup-mm1-16.mxl` | 莫扎特第 39 交响曲 IV，第一小提琴，起拍 + mm.1–16 | 98 | Digital Mozart Edition MEI；同上 |
| `brahms-op98-ii-vln1-mm88-103.mxl` | 勃拉姆斯第 4 交响曲 II，第一小提琴，mm.88–103 | 95 | OpenScore Orchestra / Hauptstimme；CC0 1.0 |
| `beethoven-op125-iii-vln1-mm99-114.mxl` | 贝多芬第 9 交响曲 III，第一小提琴，mm.99–114 | 357 | OpenScore Orchestra / Hauptstimme；CC0 1.0 |
| `bach-bwv1001-adagio-mm1-4.mxl` | 巴赫 BWV 1001 Adagio，连续 mm.1–4 | — | 用户提供原谱 |
| `franck-sonata-iv-chromatic.mxl` | 弗兰克奏鸣曲 IV，资料片段 mm.1–9 | 24 | KRAISLER track 09；见随包说明 |

`orchestral-excerpts.json` 记录目标声部、小节范围、音符数、源文件与输出哈希。
莫扎特源经 miku-score 转换且诊断为零警告；第四乐章保留源谱标为隐式第 0
小节的两音起拍。四段均只保留第一小提琴，清理版面信息与编辑指法，保留作曲家
的音乐指示。该处理保证来源可追踪，不代表已逐音与纸质总谱完成音乐学校勘。

## 原有五段

| 片段 ID | 文件 | 内容 | 大小 | 来源 | 许可 |
|---|---|---|---|---|---|
| `kreutzer-op32-no2-c-major` | `kreutzer-op32-no2.mxl` | Kreutzer Op.32 No.2 **mm.1-16**（C 大调 4/4，shifting 入门诊断） | 4.6 KB | 用户提供完整乐章（25 小节 / 6 KB），裁至 mm.1-16 | 用户提供 |
| `bach-bwv1006-preludio` | `bach-bwv1006-preludio.mxl` | BWV 1006 Preludio **mm.13-29**（17 小节 bariolage 段，204 音符） | 3.8 KB | [salu133445/bach-violin-dataset](https://github.com/salu133445/bach-violin-dataset) `bach-violin/scores/bwv1006/bwv1006_mov1.mxl` 裁剪而来 | Public Domain（仓库 LICENSE 明示） |
| `bach-bwv1001-adagio` | `bach-bwv1001-adagio.mxl` | BWV 1001 Sonata No.1 Adagio **mm.1-4 + 9-12**（g 小调 4/4，polyphonic 织体） | 3.7 KB | 用户提供完整 4 乐章 sonata（28 KB），先按 number-reset 推断乐章边界保留乐章 1（22 小节 Adagio），再裁 mm.1-4 + 9-12 | 用户提供 |
| `mozart-k216-ii-adagio` | `mozart-k216-ii.mxl` | Mozart Violin Concerto K.216 II Adagio **mm.1-12**（D 大调 4/4，long legato + 装饰音 + 双声部小提琴+钢琴缩谱） | 14.9 KB | 用户提供完整乐章（51 小节 / 56 KB Audiveris OMR 输出），裁至 mm.1-12 | 用户提供 |
| `kreutzer-op32-no10-broken-thirds` | `kreutzer-op32-no10.mxl` | Kreutzer Op.32 No.10 **mm.1-16**（D 大调 4/4，broken thirds） | 4.6 KB | 用户提供完整乐章（42 小节 / 8.8 KB），裁至 mm.1-16 | 用户提供 |

## 新增三段与整曲测试入口（2026-09-07）

| 文件 | 内容 | 来源 |
|---|---|---|
| tchaikovsky-melodie-op42.mxl | 《旋律》Op.42 No.3；资料片段 1–9 小节，49 个谱面音符，45 个需指定指法的起音 | KRAISLER track 16 |
| saint-saens-op61-high.mxl | 第三协奏曲 I；资料片段 21–30 小节，70 个起音 | KRAISLER track 05 |
| franck-sonata-iv-chromatic.mxl | 奏鸣曲 IV；资料片段 1–9 小节，24 个谱面音符，20 个起音 | KRAISLER track 09 |
| local-brahms-op100-i.mxl | 第二奏鸣曲 I，736 个起音 | 原有用户提供 fixture |
| local-beethoven-op30-i.mxl | 第八奏鸣曲 I，897 个起音 | 原有用户提供 fixture |
| local-beethoven-romance40.mxl | 浪漫曲 Op.40，669 个起音 | 原有用户提供 fixture |

三段新素材的完整署名、来源限制、原始小节编号含义与裁剪方式见 [来源说明](../../fixtures/_calibration_sources/kraisler/README.md)。发布者列 CC BY 4.0，同时明确非商业使用，因此本次按私人非商业测试材料引入。`additional-excerpts.json` 保留来源与哈希。

短片段用于补充歌唱性长句、高音区和半音变化情境，不能据此宣称完整覆盖现代音乐或已验证偏好收敛。原有五段保持不变。

## 继续补充文件

以下为素材维护参考，不是活动扩充计划，也不会恢复退役入口。新增曲目先按 ROADMAP 确认用途，并保留可核对的源谱、版本、许可与裁剪边界。

## 补充文件流程

### 路径 A：拿到的就是裁剪好的目标片段

把 mxl 直接落到本目录，文件名匹配上表"期望文件名"，然后在
`src/lib/preference-calibration.ts` 把对应条目的 `filename` 设为实际文件名、
`acquisitionStatus` 改为 `'available'`。这只更新历史素材登记，当前 UI 不会因此开放校准。

### 路径 B：拿到的是完整乐章（如 OMR 出来的）

1. 把完整乐章 mxl 放到 [`fixtures/_calibration_sources/`](../../fixtures/_calibration_sources/)
2. 在 [`fixtures/extract_calibration_fragments.py`](../../fixtures/extract_calibration_fragments.py) 的 `jobs` 列表里加一条新任务，指定 `keep_ranges`（如 `[(13, 29)]` 保留 m13-m29，或 `[(1, 4), (9, 12)]` 保留两个非连续段）
3. `cd fixtures && python extract_calibration_fragments.py` 跑脚本，输出落到本目录
4. 同路径 A 改 lib 即可

### 路径 C：拿到的是多乐章合并文件（如 BWV 1001 完整 4 乐章 sonata）

同路径 B，但在 jobs 任务里加 `'keep_movement': N`（1-indexed 乐章号）。脚本会
按 measure number reset 自动推断乐章边界，先保留目标乐章的 measure，再按
`keep_ranges` 裁。例如 BWV 1001 Adagio：

```python
{
    'label': 'BWV 1001 Adagio mm.1-4 + 9-12',
    'src': SOURCES_DIR / 'bach_bwv1001_full.mxl',
    'dst': OUTPUT_DIR / 'bach-bwv1001-adagio.mxl',
    'ranges': [(1, 4), (9, 12)],
    'keep_movement': 1,
},
```

### 注意：measure number 语义验证

**裁剪前必须验证**源 mxl 的 measure number 跟标准出版谱面是 1:1 对应的。
有些数据集（如 salu133445/bach-violin-dataset 的 BWV 1001）会把 polyphonic
织体压成 monophonic line，导致 dataset measure 1 跟标准谱 measure 1 内容
完全不一致。验证方法：检查 dataset m1 的第一组音符是否符合该作品在标准
版本（Bärenreiter / Henle / Galamian 编辑）的开头，再决定是否能直接按
number 切片。

**多乐章源的额外验证**：如果源是多乐章合并文件，先确认 measure number 是
否在每个乐章重置（脚本依赖此特征推断乐章边界）；如果整本统一编号（如某些
全集编辑），则不能用 `keep_movement`，需手动指定 measure index 范围或先
预处理拆分乐章。
