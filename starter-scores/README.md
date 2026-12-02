# 内置乐谱

Web、桌面版和微信原生版内置三首风格不同的完整小提琴声部。首次打开在本机建立工作稿，之后继续原有编辑。

| 乐谱 | 收录范围 | 选曲依据 | 版本及许可 |
|---|---|---:|---|
| 维瓦尔第《冬》RV 297 第一乐章 | 63 小节，完整独奏声部 | 1,053/1,109（94.95%） | [Mosso 乐谱](https://playmosso.com/pieces/vivaldi-winter-1/)，源自 [Mutopia 2010/02/08-351](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=351)，匿名制谱者，[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| 博凯里尼《小步舞曲与三声中部》G. 275 | 48 个书写小节含弱起，完整第一小提琴声部 | 694/696（99.71%） | [Alan Chen 2012 年版，IMSLP #175904](https://imslp.org/wiki/String_Quintet_in_E_major,_G.275_(Boccherini,_Luigi))，[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| 圣-桑《天鹅》 | 28 小节，完整小提琴声部 | 97/113（85.84%） | [Jean-Guillaume Cuaz 2016 年版，IMSLP #422407](https://imslp.org/wiki/Le_carnaval_des_animaux_(Saint-Sa%C3%ABns,_Camille))，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

选曲数据来自 RC3 全量训练后对 R05 同曲参考的五种子 Q5 兼容命中。作品已参加 RC3 训练。表中分母是研究参考的计分音位，和这些出版版本的书写音符口径不同。

《冬》从 Mosso 乐谱中提取首席独奏声部，还原同一书写音符的震音子事件，保留节拍、音高、声部和延音。《小步舞曲》及《天鹅》按所列版本转写为练习用 MusicXML，保留小提琴音符、休止及主要连线，省略原版排版、部分力度和运弓记号。没有打包其他声部、录音及研究用指法标签。

复建需要下载 [Mosso 的 score.json](https://playmosso.com/pieces/vivaldi-winter-1/assets/score.json)，运行 `python scripts/generate-starter-scores.py <score.json路径>`。脚本核对版本哈希。微信原生版显示双音、同谱表多声部、装饰音、连线和反复记号，指法按书写顺序计算，导出保留原 MusicXML 记谱。
