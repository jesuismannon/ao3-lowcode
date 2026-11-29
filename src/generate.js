// AO3 代码生成纯函数：根据组件数组生成 HTML / Workskin(CSS) / 预览 CSS

export const PALETTE = [
  { type: 'heading',   name: '居中小标题', ico: 'H',  cat: 'text' },
  { type: 'paragraph', name: '正文段落',   ico: '¶',  cat: 'text' },
  { type: 'centered',  name: '居中文字',   ico: '≡',  cat: 'text' },
  { type: 'colored',   name: '彩色文字',   ico: 'A',  cat: 'text' },
  { type: 'spoiler',   name: '模糊文字',   ico: '◐',  cat: 'text' },
  { type: 'quote',     name: '引用块',     ico: '❝',  cat: 'text' },
  { type: 'divider',   name: '分隔线',     ico: '—',  cat: 'deco' },
  { type: 'box',       name: '边框卡片',   ico: '▢',  cat: 'card' },
  { type: 'envelope',  name: '信封卡片',   ico: '✉',  cat: 'card' },
  { type: 'sticky',    name: '便利贴',     ico: '📝', cat: 'card' },
  { type: 'chat',      name: '聊天窗口',   ico: '💬', cat: 'card' },
  { type: 'galgame',   name: '游戏对话',   ico: '🎮', cat: 'card' },
  { type: 'moments',   name: '朋友圈',     ico: '📱', cat: 'card' },
  { type: 'forum',     name: '论坛体',     ico: '📄', cat: 'card' },
  { type: 'printer',   name: '打印机小票', ico: '🧾', cat: 'card' },
  { type: 'newspaper', name: '报纸剪报',   ico: '📰', cat: 'card' },
  { type: 'xmas',      name: '圣诞贺卡',   ico: '🎄', cat: 'card' },
  { type: 'image',     name: '图片',       ico: '🖼',  cat: 'media' },
  { type: 'music',     name: '音乐卡片',   ico: '♪',  cat: 'media' },
]

// 组件库分类顺序（Palette 按此分组展示）
export const PALETTE_CATS = [
  { key: 'text',  name: '文字' },
  { key: 'card',  name: '卡片' },
  { key: 'media', name: '媒体' },
  { key: 'deco',  name: '装饰' },
]

export const DEFAULT_TEXT = {
  heading: '章节小标题',
  paragraph: '在这里写正文内容，点击即可修改文字。',
  centered: '这一段文字会居中显示。',
  colored: '彩色高亮文字',
  spoiler: '被模糊处理的隐秘内容（鼠标移上去或手机按住即可看清）',
  box: '这是带边框的卡片，适合放提示、注释或作者说。',
  quote: '“引用的句子会显示成斜体并带左边框。”',
  divider: '',
  image: '',
  music: '',
  envelope: '亲爱的阁下：\n愿我能静下心来，真诚地认知自己起心动念的好与坏，平和地领略他人能力与心智。\n重新挑拣一遍我已有的好处与错处，必然会是静静地一让，让我再理解一次自己的里里外外。\nfrom yn',
  sticky: '4月15日 备忘录：\n1. 记得去图书馆还书\n2. 晚上七点在老地方见\n3. 不要忘记带钥匙！',
  chat: '',
  galgame: '',
  moments: '',
  forum: '',
  printer: '',
  newspaper: '',
  xmas: '',
}

function escapeHTML(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// 纯文本（可能含 \n）→ AO3 可用的 HTML（换行 → <br>）
function toHTMLText(text) {
  return escapeHTML(text).replace(/\n/g, '<br>\n    ')
}

// 各文字组件的默认字号与颜色（可在 UI 中像 Word 一样修改）
export const STYLE_DEFAULTS = {
  heading:   { fontSize: '26px', color: '#2a2a2a' },
  paragraph: { fontSize: '16px', color: '#333333' },
  centered:  { fontSize: '16px', color: '#555555' },
  colored:   { fontSize: '16px', color: '#333333' },
  spoiler:   { fontSize: '16px', color: '#333333' },
  box:       { fontSize: '16px', color: '#2a2a2a' },
  quote:     { fontSize: '16px', color: '#444444' },
  divider:   {},
  image:     {},
  music:     {},
}

// 字体下拉选项（均为网络通用安全字体，AO3 兼容）
export const FONT_OPTIONS = [
  { label: '默认字体（继承）', value: '' },
  { label: 'Georgia 衬线', value: 'Georgia, "Times New Roman", serif' },
  { label: 'Times New Roman', value: '"Times New Roman", Times, serif' },
  { label: 'Verdana 无衬线', value: 'Verdana, Arial, sans-serif' },
  { label: 'Arial / Helvetica', value: 'Arial, Helvetica, sans-serif' },
  { label: 'Courier 等宽', value: '"Courier New", Courier, monospace' },
  { label: 'Trebuchet MS', value: '"Trebuchet MS", sans-serif' },
  { label: 'Comic Sans', value: '"Comic Sans MS", cursive' },
]

// 玻璃音乐卡片的固定样式（来自用户作品皮肤，AO3 可用）
const MUSIC_CSS = {
  '.glass-music-card': `  display: flex;
  align-items: center;
  background-color: rgba(30, 30, 35, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 12px 16px;
  margin: 18px 0;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  max-width: 500px;`,
  '.album-cover': `  width: 64px;
  height: 64px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
  flex-shrink: 0;`,
  '.music-info': `  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 14px;`,
  '.music-title': `  color: #ffffff;
  font-weight: 600;
  font-size: 0.95em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;`,
  '.music-artist': `  color: rgba(255, 255, 255, 0.65);
  font-size: 0.8em;`,
  '.glass-music-card audio': `  width: 100%;
  height: 32px;
  margin-top: 4px;`,
}

// 信封卡片样式。
// 说明：用户提供的 CSS 片段开头被截断了（缺失 .envelope-wrapper / .envelope-back /
// .envelope-front 三个面的基础样式，以及 .envelope-flap 的开头），以下用 [补全] 标注的部分
// 是我根据信封原理补齐的占位版本；.envelope-letter / .envelope-letter-content / 展开状态为用户原样。
// 若与你原始 CSS 不一致，把完整 CSS 发我替换即可。
const ENVELOPE_CSS = {
  // [补全] 容器与隐藏默认三角
  '.envelope-wrapper': `  position: relative;
  width: 320px;
  height: 200px;
  margin: 30px auto;
  cursor: pointer;`,
  '.envelope-wrapper summary': `  list-style: none;
  display: block;`,
  '.envelope-wrapper summary::-webkit-details-marker': `  display: none;`,
  // [补全] 信封背面（最底层）
  '.envelope-back': `  position: absolute;
  width: 100%;
  height: 100%;
  background-color: #f5efe3;
  border-radius: 6px;
  z-index: 1;`,
  // [补全] 信封正面（盖住信纸下半）
  '.envelope-front': `  position: absolute;
  bottom: 0;
  width: 100%;
  height: 100%;
  background-color: #e8dcc4;
  border-radius: 0 0 6px 6px;
  z-index: 3;`,
  // [补全开头] .envelope-flap 的 position 等 + 用户提供的 filter/transform 部分
  '.envelope-flap': `  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #d9c8a6;
  clip-path: polygon(0 0, 100% 0, 50% 65%);
  filter: drop-shadow(0 2px 3px rgba(0,0,0,0.08));
  z-index: 4;
  transform-origin: top;
  transition: transform 0.4s ease-in-out, z-index 0.2s 0.2s;`,
  // 用户原样：内部信件
  '.envelope-letter': `  position: absolute;
  width: 86%;
  height: 85%;
  background-color: #ffffff;
  background-image: linear-gradient(#f3efe6 1px, transparent 1px);
  background-size: 100% 24px;
  border: 1px solid #e8e2d8;
  border-radius: 3px;
  top: -15px;
  left: 7%;
  z-index: 2;
  padding: 15px;
  box-sizing: border-box;
  transform: translateY(0);
  transition: transform 0.5s 0.2s ease-out;
  overflow-y: auto;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);`,
  // 用户原样：信件文字
  '.envelope-letter-content': `  font-family: 'Tsukushi A Round Gothic', 'Comic Sans MS', 'YuMincho', 'Hiragino Mincho ProN', 'KaiTi', serif;
  color: #2c2825;
  font-size: 13px;
  line-height: 24px;
  opacity: 0.15;
  transition: opacity 0.6s 0.4s ease-in;`,
  // 用户原样：展开状态
  '.envelope-wrapper[open] .envelope-flap': `  transform: scaleY(-1);
  z-index: 0;`,
  '.envelope-wrapper[open] .envelope-letter': `  transform: translateY(-135px);
  z-index: 5;
  height: 230px;`,
  '.envelope-wrapper[open] .envelope-letter-content': `  opacity: 1;`,
}

// 便利贴样式（用户提供，AO3 可用）。三种风格共用一组固定类名，不依赖 ws-N：
//   ruled  线圈横线便签（含顶部牛皮胶带 + 左侧活页孔）
//   grid   复古网格便签（牛皮纸衬底 + 方格内页）
//   yellow 米黄撕边便签（半透明磨砂胶带）
const STICKY_CSS = {
  '.sticky-note': `  position: relative;
  width: 260px;
  min-height: 200px;
  margin: 30px auto;
  padding: 25px 18px 18px 25px;
  box-sizing: border-box;
  font-family: 'Kaiti', 'KaiTi', 'Courier New', serif;
  font-size: 13px;
  line-height: 22px;
  color: #3e3835;
  box-shadow: 2px 8px 16px rgba(0,0,0,0.08);
  transform: rotate(-2deg);`,
  '.note-ruled': `  background-color: #fdfaf3;
  background-image: repeating-linear-gradient(transparent, transparent 21px, #e8e2d5 21px, #e8e2d5 22px);
  border-left: 2px solid #e08b8b;`,
  '.note-ruled::after': `  content: "\\2022\\a \\2022\\a \\2022\\a \\2022\\a \\2022\\a \\2022\\a \\2022";
  white-space: pre;
  position: absolute;
  top: 15px;
  left: 6px;
  color: #d8cebe;
  font-size: 16px;
  line-height: 22px;`,
  '.note-tape-brown': `  position: absolute;
  top: -10px;
  left: 50%;
  width: 60px;
  height: 18px;
  background: #c8965a;
  margin-left: -30px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.15);
  transform: rotate(1deg);
  opacity: 0.9;`,
  '.note-grid-wrapper': `  position: relative;
  width: 260px;
  margin: 30px auto;
  padding: 8px;
  background: #b59b82;
  box-shadow: 3px 6px 15px rgba(0,0,0,0.12);
  transform: rotate(3deg);`,
  '.note-grid': `  background-color: #f4f4f0;
  background-image:
    linear-gradient(#e2e2dc 1px, transparent 1px),
    linear-gradient(90deg, #e2e2dc 1px, transparent 1px);
  background-size: 16px 16px;
  padding: 15px;
  min-height: 180px;
  font-family: 'Kaiti', serif;
  font-size: 13px;
  line-height: 1.6;
  color: #2b2b2b;`,
  '.note-yellow': `  background-color: #f8f3dc;
  border-bottom-right-radius: 15px 3px;
  transform: rotate(-1deg);`,
  '.note-tape-white': `  position: absolute;
  top: -8px;
  left: 35%;
  width: 50px;
  height: 16px;
  background: rgba(240, 235, 220, 0.7);
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  transform: rotate(-3deg);`,
}

// 聊天窗口样式（用户提供，AO3 可用）。iOS iMessage 风格：
// 外框 + Table 表头（返回键/头像/名字状态）+ 消息气泡区 + 底部输入框。
// 注意原 CSS 里的组合选择器（.wa-ios-chat p, .wa-ios-footer p）拆成两条规则，
// 这样 cssRules 包裹 #workskin 前缀时不会出现作用域泄漏。
const WA_IOS_CSS = {
  '.wa-ios-wrapper': `  max-width: 280px !important;
  margin: 15px auto !important;
  background-color: #ffffff !important;
  border: 1px solid #e5e5ea !important;
  border-radius: 18px !important;
  overflow: hidden !important;
  font-family: "Yomogi", "Klee One", "Yuji Syuku", "DFKai-SB", "Hiragino Maru Gothic ProN", "Comic Sans MS", cursive, sans-serif !important;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08) !important;`,
  'table.wa-ios-header-table': `  width: 100% !important;
  border-collapse: collapse !important;
  border: none !important;
  background-color: #f8f8f8 !important;
  margin: 0 !important;
  padding: 0 !important;
  table-layout: fixed !important;`,
  'table.wa-ios-header-table td': `  border: none !important;
  background: transparent !important;
  padding: 6px 2px !important;
  vertical-align: middle !important;`,
  'table.wa-ios-header-table td.td-back': `  width: 24px !important;
  text-align: center !important;
  font-size: 1.3em !important;
  font-weight: bold !important;
  color: #000000 !important;`,
  'table.wa-ios-header-table td.td-avatar': `  width: 32px !important;
  text-align: center !important;`,
  '.wa-ios-avatar-img': `  width: 28px !important;
  height: 28px !important;
  max-width: 28px !important;
  max-height: 28px !important;
  border-radius: 50% !important;
  display: block !important;
  margin: 0 auto !important;
  padding: 0 !important;
  border: none !important;`,
  'table.wa-ios-header-table td.td-info': `  text-align: left !important;
  padding-left: 4px !important;`,
  '.wa-ios-name': `  font-size: 0.85em !important;
  font-weight: bold !important;
  color: #000000 !important;
  line-height: 1.1 !important;
  margin: 0 !important;`,
  '.wa-ios-status': `  font-size: 0.65em !important;
  color: #8e8e93 !important;
  line-height: 1.1 !important;
  margin: 0 !important;`,
  '.wa-ios-chat': `  background-color: #ffffff !important;
  padding: 8px 10px !important;
  height: 310px !important;
  overflow-y: auto !important;
  box-sizing: border-box !important;
  border-top: 1px solid #e5e5ea !important;`,
  '.wa-ios-chat p': `  margin: 0 !important;
  padding: 0 !important;
  line-height: inherit !important;`,
  '.wa-ios-footer p': `  margin: 0 !important;
  padding: 0 !important;
  line-height: inherit !important;`,
  '.wa-ios-center-time': `  text-align: center !important;
  margin: 6px 0 6px 0 !important;
  font-size: 0.65em !important;
  color: #8e8e93 !important;
  line-height: 1.2 !important;`,
  '.wa-ios-msg-group': `  margin-bottom: 6px !important;
  clear: both !important;`,
  '.wa-ios-msg': `  max-width: 78% !important;
  padding: 6px 10px !important;
  border-radius: 12px !important;
  font-size: 0.82em !important;
  line-height: 1.25 !important;
  word-wrap: break-word !important;`,
  '.wa-ios-left': `  float: left !important;
  background-color: #f2f2f7 !important;
  color: #000000 !important;
  border-bottom-left-radius: 3px !important;`,
  '.wa-ios-right': `  float: right !important;
  background-color: #8e8e93 !important;
  color: #ffffff !important;
  border-bottom-right-radius: 3px !important;`,
  '.wa-ios-subtext-right': `  font-size: 0.6em !important;
  color: #8e8e93 !important;
  float: right !important;
  clear: both !important;
  margin-top: 2px !important;`,
  '.wa-ios-footer': `  background-color: #ffffff !important;
  padding: 6px 8px !important;
  border-top: 1px solid #f2f2f7 !important;`,
  '.wa-ios-input-box': `  background-color: #f2f2f7 !important;
  border-radius: 14px !important;
  padding: 5px 10px !important;
  color: #c7c7cc !important;
  font-size: 0.75em !important;
  display: block !important;
  width: 100% !important;
  box-sizing: border-box !important;
  line-height: 1.3 !important;`,
  '.wa-clearfix::after': `  content: "" !important;
  clear: both !important;
  display: table !important;`,
}

// 模糊文字样式（用户提供，AO3 可用）。
// 默认 blur(4px)，鼠标悬停 / 手机长按时变清晰（hover + active 拆成两条防作用域泄漏）。
const SPOILER_CSS = {
  '.spoiler-blur': `  filter: blur(4px) !important;
  transition: filter 0.3s ease !important;
  cursor: pointer !important;
  display: inline-block !important;`,
  '.spoiler-blur:hover': `  filter: blur(0px) !important;`,
  '.spoiler-blur:active': `  filter: blur(0px) !important;`,
}

// 游戏对话样式（用户提供，AO3 可用）。
// 背景立绘 + 底部深色对话框；台词用嵌套 <details> 逐句点击推进（同聊天窗的翻页思路）。
const GALGAME_CSS = {
  '.galgame-box': `  position: relative !important;
  width: 100% !important;
  max-width: 500px !important;
  margin: 20px auto !important;
  border-radius: 8px !important;
  overflow: hidden !important;
  box-shadow: 0 10px 30px rgba(0,0,0,0.6) !important;
  font-family: sans-serif !important;`,
  '.galgame-bg-img': `  width: 100% !important;
  height: auto !important;
  display: block !important;
  border: none !important;`,
  '.galgame-dialogue-area': `  position: absolute !important;
  bottom: 10px !important;
  left: 3% !important;
  right: 3% !important;
  width: 94% !important;
  background: rgba(12, 14, 22, 0.88) !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  border-radius: 6px !important;
  padding: 10px 14px !important;
  box-sizing: border-box !important;
  z-index: 5 !important;`,
  '.galgame-name': `  color: #ffffff !important;
  font-weight: bold !important;
  font-size: 0.85em !important;
  margin-bottom: 4px !important;`,
  '.click-dialogue': `  margin: 0 !important;
  padding: 0 !important;`,
  '.click-dialogue.sub-line': `  margin-top: 6px !important;`,
  '.click-dialogue > summary': `  color: #ffffff !important;
  font-size: 0.88em !important;
  line-height: 1.4 !important;
  cursor: pointer !important;
  outline: none !important;
  list-style: none !important;
  user-select: none !important;`,
  '.click-dialogue > summary::-webkit-details-marker': `  display: none !important;`,
  '.galgame-last-line': `  color: #ffffff !important;
  font-size: 0.88em !important;
  line-height: 1.4 !important;
  margin-top: 6px !important;`,
  '.click-arrow': `  float: right !important;
  font-size: 0.7em !important;
  color: #aaa !important;
  margin-left: 5px !important;`,
  '.galgame-box p': `  margin: 0 !important;
  padding: 0 !important;`,
}

// 朋友圈样式（自设计，黑白灰微信朋友圈风格，AO3 可用）。
const MOMENTS_CSS = {
  '.moments-card': `  max-width: 420px !important;
  margin: 18px auto !important;
  background: #ffffff !important;
  border: 1px solid #ebebeb !important;
  border-radius: 12px !important;
  padding: 14px 14px 8px !important;
  font-family: -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif !important;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06) !important;`,
  '.moments-head': `  display: flex !important;
  align-items: center !important;`,
  '.moments-avatar': `  width: 40px !important;
  height: 40px !important;
  border-radius: 8px !important;
  border: 1px solid #eee !important;
  flex-shrink: 0 !important;`,
  '.moments-meta': `  line-height: 1.35 !important;
  margin-left: 10px !important;`,
  '.moments-name': `  font-weight: 700 !important;
  color: #1f1f1f !important;
  font-size: 0.9em !important;`,
  '.moments-time': `  color: #999 !important;
  font-size: 0.72em !important;`,
  '.moments-text': `  color: #2b2b2b !important;
  font-size: 0.9em !important;
  line-height: 1.6 !important;
  margin: 10px 0 8px !important;`,
  '.moments-photo': `  width: 100% !important;
  max-width: 100% !important;
  border-radius: 8px !important;
  margin: 4px 0 8px !important;
  border: 1px solid #f0f0f0 !important;`,
  '.moments-actions': `  border-top: 1px solid #f2f2f2 !important;
  padding: 8px 0 4px !important;
  display: flex !important;
  justify-content: flex-end !important;
  font-size: 0.78em !important;`,
  '.moments-like': `  color: #8a8a8a !important;`,
  '.moments-comment': `  color: #8a8a8a !important;
  margin-left: 18px !important;`,
  '.moments-replies': `  background: #f7f7f5 !important;
  border-radius: 6px !important;
  padding: 6px 10px !important;
  margin-bottom: 6px !important;`,
  '.moments-reply': `  font-size: 0.8em !important;
  color: #3a3a3a !important;
  line-height: 1.5 !important;`,
  '.moments-reply-who': `  font-weight: 700 !important;
  color: #1f1f1f !important;`,
}

// 论坛体样式（自设计，BBS 帖子风格，AO3 可用）。
const FORUM_CSS = {
  '.forum-post': `  max-width: 520px !important;
  margin: 18px auto !important;
  background: #ffffff !important;
  border: 1px solid #e6e4e0 !important;
  border-radius: 10px !important;
  overflow: hidden !important;
  font-family: -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif !important;`,
  '.forum-head': `  display: flex !important;
  align-items: center !important;
  padding: 12px 16px !important;
  background: #fafaf9 !important;
  border-bottom: 1px solid #eee !important;`,
  '.forum-avatar': `  width: 36px !important;
  height: 36px !important;
  border-radius: 50% !important;
  flex-shrink: 0 !important;`,
  '.forum-userbox': `  flex: 1 !important;
  line-height: 1.35 !important;
  margin-left: 10px !important;`,
  '.forum-username': `  font-weight: 700 !important;
  font-size: 0.88em !important;
  color: #1f1f1f !important;`,
  '.forum-time': `  font-size: 0.7em !important;
  color: #9a9a9a !important;`,
  '.forum-floor': `  font-size: 0.7em !important;
  color: #fff !important;
  background: #c9c9c5 !important;
  border-radius: 4px !important;
  padding: 2px 8px !important;`,
  '.forum-title': `  font-weight: 700 !important;
  font-size: 0.95em !important;
  padding: 12px 16px 2px !important;
  color: #1f1f1f !important;`,
  '.forum-content': `  font-size: 0.88em !important;
  line-height: 1.7 !important;
  color: #333 !important;
  padding: 6px 16px 14px !important;`,
  '.forum-replies': `  border-top: 1px solid #eee !important;
  background: #fafaf9 !important;
  padding: 4px 16px !important;`,
  '.forum-reply': `  padding: 8px 0 !important;
  border-bottom: 1px dashed #e4e2de !important;`,
  '.forum-reply:last-child': `  border-bottom: none !important;`,
  '.forum-reply-head': `  display: flex !important;
  justify-content: space-between !important;
  font-size: 0.72em !important;
  color: #9a9a9a !important;
  margin-bottom: 2px !important;`,
  '.forum-reply-user': `  color: #2f2f2f !important;
  font-weight: 600 !important;`,
  '.forum-reply-time': `  color: #b0b0b0 !important;`,
  '.forum-reply-text': `  font-size: 0.82em !important;
  color: #3a3a3a !important;
  line-height: 1.6 !important;`,
}

// 打印机小票样式（用户提供，AO3 可用）。
// 悬停整个 .printer-wrapper 时 .receipt-paper 从 38px 展开到 650px 露出完整小票。
const PRINTER_CSS = {
  '.printer-wrapper': `  width: 280px;
  margin: 30px auto;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-align: center;`,
  '.printer-card': `  width: 100%;
  background: #232427;
  border-top-left-radius: 18px;
  border-top-right-radius: 18px;
  padding: 16px 16px 10px 16px;
  box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.15);
  box-sizing: border-box;`,
  '.printer-header': `  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  color: #ffffff;
  margin-bottom: 8px;
  padding: 0 4px;`,
  '.printer-date-info': `  text-align: left;`,
  '.printer-date-title': `  font-size: 13px;
  font-weight: bold;
  color: #ffffff;
  line-height: 1.2;`,
  '.printer-date-sub': `  font-size: 10px;
  color: #8e8e93;
  margin-top: 2px;`,
  '.printer-right-info': `  text-align: right;
  color: #8e8e93;
  font-size: 10px;`,
  '.printer-count': `  font-size: 14px;
  font-weight: bold;
  color: #ffffff;`,
  '.printer-status-bar': `  text-align: left;
  padding: 0 4px;
  font-size: 10px;
  color: #a0a0a5;
  margin-bottom: 12px;`,
  '.printer-loading-icon': `  display: inline-block;
  margin-right: 4px;
  font-size: 11px;
  color: #a0a0a5;`,
  '.printer-slot': `  width: 236px;
  height: 8px;
  margin: 0 auto;
  background: #0d0d0e;
  border-radius: 4px;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.9);`,
  '.receipt-paper': `  width: 236px;
  margin: 0 auto;
  background: #faf8f5;
  color: #222222;
  padding: 16px 14px 20px 14px;
  box-sizing: border-box;
  box-shadow: 0 10px 20px rgba(0,0,0,0.15);
  overflow: hidden;
  max-height: 38px;
  transition: all 1.2s ease;
  cursor: pointer;
  font-family: "Courier New", Courier, monospace;`,
  '.printer-wrapper:hover .receipt-paper': `  max-height: 650px;`,
  '.receipt-paper-jagged': `  width: 236px;
  height: 8px;
  margin: 0 auto;
  background: transparent;
  border-top: 5px dotted #faf8f5;
  box-sizing: border-box;`,
  '.receipt-title': `  font-size: 15px;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 2px;`,
  '.receipt-subtitle': `  font-size: 9px;
  color: #666666;
  margin-bottom: 8px;`,
  '.receipt-divider': `  border-top: 1px dashed #aaaaaa;
  margin: 8px 0;`,
  '.receipt-table': `  width: 100%;
  font-size: 11px;
  border-collapse: collapse;
  margin: 6px 0;`,
  '.receipt-table td': `  padding: 3px 0;
  border: none !important;
  background: transparent !important;
  text-align: left;`,
  '.receipt-table td.amount': `  text-align: right;`,
  '.receipt-barcode-box': `  margin: 12px auto 4px auto;
  text-align: center;`,
  '.receipt-barcode-lines': `  width: 140px;
  height: 32px;
  margin: 0 auto;
  box-sizing: border-box;
  border-left: 3px solid #222;
  border-right: 4px solid #222;
  box-shadow: inset 6px 0 0 #fff,
    inset 10px 0 0 #222,
    inset 14px 0 0 #fff,
    inset 20px 0 0 #222,
    inset 22px 0 0 #fff,
    inset 28px 0 0 #222,
    inset 36px 0 0 #fff,
    inset 42px 0 0 #222,
    inset 48px 0 0 #fff,
    inset 52px 0 0 #222,
    inset 60px 0 0 #fff,
    inset 66px 0 0 #222,
    inset 72px 0 0 #fff,
    inset 80px 0 0 #222,
    inset 86px 0 0 #fff,
    inset 90px 0 0 #222,
    inset 98px 0 0 #fff,
    inset 104px 0 0 #222,
    inset 112px 0 0 #fff,
    inset 118px 0 0 #222,
    inset 124px 0 0 #fff,
    inset 128px 0 0 #222;`,
  '.receipt-barcode-num': `  font-size: 8px;
  letter-spacing: 1px;
  color: #555555;
  margin-top: 4px;`,
}

// 报纸剪报样式（用户提供，AO3 可用）。竖排明朝体复古报纸风格。
const NEWSPAPER_CSS = {
  '.np-card': `  max-width: 420px;
  margin: 20px auto;
  background-color: #f2ede0;
  color: #1a1815;
  padding: 22px 18px;
  box-sizing: border-box;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  font-family: "Yu Mincho", "YuMincho", "Hiragino Mincho ProN", "MS Mincho", "BIZ UDPMincho", "Source Han Serif TC", "Source Han Serif JP", "Songti TC", "Songti SC", "SimSun", serif;
  border: 1px solid #d8cfb8;`,
  '.np-head-title': `  font-size: 28px;
  font-weight: bold;
  text-align: center;
  letter-spacing: 3px;
  margin-bottom: 12px;
  color: #111111;
  font-family: "Yu Mincho", "YuMincho", "Hiragino Mincho ProN", "MS Mincho", "Source Han Serif TC", "Songti TC", serif;`,
  'table.np-bar-table': `  width: 100% !important;
  border-collapse: collapse !important;
  border-top: 2px solid #1a1815 !important;
  border-bottom: 1px solid #1a1815 !important;
  margin-bottom: 14px !important;
  background: transparent !important;`,
  'table.np-bar-table td': `  padding: 5px 0 !important;
  text-align: center !important;
  vertical-align: middle !important;
  font-size: 8.5px !important;
  color: #555048 !important;
  font-family: "Georgia", "Times New Roman", serif !important;
  border: none !important;
  white-space: nowrap !important;`,
  '.np-tag': `  background-color: #e3dabf;
  padding: 2px 4px;
  border-radius: 2px;
  color: #443f37;
  font-weight: 500;`,
  '.np-main-title': `  font-size: 18px;
  font-weight: bold;
  line-height: 1.35;
  text-align: left;
  margin-bottom: 6px;
  color: #111111;
  font-family: "Yu Mincho", "YuMincho", "Hiragino Mincho ProN", "MS Mincho", "Source Han Serif TC", "Songti TC", serif;`,
  '.np-sub-title': `  font-size: 13.5px;
  font-weight: bold;
  line-height: 1.4;
  color: #2b2722;
  margin-bottom: 12px;
  font-family: "Yu Mincho", "YuMincho", "Hiragino Mincho ProN", "MS Mincho", "Source Han Serif TC", "Songti TC", serif;`,
  'table.np-meta-table': `  width: 100% !important;
  border-collapse: collapse !important;
  border-bottom: 1px solid #d0c5a9 !important;
  margin-bottom: 12px !important;
  background: transparent !important;`,
  'table.np-meta-table td': `  padding-bottom: 4px !important;
  font-size: 9.5px !important;
  color: #666054 !important;
  border: none !important;
  font-family: "Yu Mincho", "YuMincho", "Hiragino Mincho ProN", "Source Han Serif TC", serif;`,
  '.np-body': `  font-size: 11.5px;
  line-height: 1.75;
  text-align: justify;
  text-justify: inter-ideograph;
  color: #22201d;
  font-family: "Yu Mincho", "YuMincho", "Hiragino Mincho ProN", "MS Mincho", "BIZ UDPMincho", "Source Han Serif TC", "Source Han Serif JP", "Songti TC", "Songti SC", "SimSun", serif;`,
  '.np-body p': `  text-indent: 2em;
  margin: 0 0 10px 0;`,
  '.np-img-frame': `  margin: 16px 0 8px 0;
  border: 1px solid #c0b497;
  background-color: #e6dec8;
  padding: 8px;
  text-align: center;`,
  '.np-img-frame img': `  width: 100%;
  height: auto;
  display: block;
  margin: 0 auto;
  filter: grayscale(100%) contrast(110%);`,
  '.np-img-caption': `  font-size: 9.5px;
  color: #555045;
  margin-top: 6px;
  line-height: 1.3;
  font-family: "Yu Mincho", "YuMincho", "Hiragino Mincho ProN", "Source Han Serif TC", serif;`,
}

// 圣诞贺卡样式：<details> 点击展开。红绿双色 + CSS 花边 + CSS 旋转圣诞树 + 渐隐展开动画。
// 注意：AO3 净化器会过滤 @keyframes/animation（动画在 AO3 失效但静态样式保留），
// 在编辑器/首页预览里动画完整可见。不用 gap/object-fit/grid/position:fixed 等禁用属性。
const XMAS_CSS = {
  '@keyframes xmasSnowFall': `  from { transform: translateY(-16px) rotate(0deg); opacity: 0; }
  15% { opacity: .95; }
  to { transform: translateY(240px) rotate(240deg); opacity: 0; }`,
  '@keyframes xmasTwinkle': `  0%, 100% { opacity: .35; transform: scale(.85) rotate(0deg); }
  50% { opacity: 1; transform: scale(1.15) rotate(8deg); }`,
  '@keyframes xmasTreeSpin': `  0% { transform: rotateY(0deg) scale(.6); opacity: 0; }
  60% { transform: rotateY(280deg) scale(1.06); opacity: 1; }
  100% { transform: rotateY(360deg) scale(1); opacity: 1; }`,
  '@keyframes xmasTextIn': `  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }`,
  '@keyframes xmasCoverOut': `  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: scale(.94); }`,
  '.xmas-card': `  position: relative;
  width: 420px;
  margin: 30px auto;
  cursor: pointer;
  text-align: center;`,
  // 四边扇贝花边（用四个独立 span，互不干扰）
  '.xmas-card summary': `  list-style: none;
  display: block;`,
  '.xmas-card summary::-webkit-details-marker': `  display: none;`,
  // 信纸外壳（米灰纸质 + 上下手写小字）
  '.xmas-paper': `  position: relative;
  background-color: #e8e1d2;
  background-image: linear-gradient(160deg, #f0e9da 0%, #e3dbc9 100%);
  padding: 22px 26px 26px 26px;
  border-radius: 4px;
  box-shadow: inset 0 0 46px rgba(120,102,78,.22), 0 10px 26px rgba(60,55,45,.2);
  box-sizing: border-box;`,
  '.xmas-paper-note': `  font-family: "Segoe Script", "Bradley Hand", "Snell Roundhand", cursive;
  font-size: 12px; color: #6b665c; line-height: 1.8;
  text-align: center; margin-bottom: 12px; letter-spacing: .5px;`,
  '.xmas-paper-note2': `  font-family: "Segoe Script", "Bradley Hand", "Snell Roundhand", cursive;
  font-size: 11px; color: #7a746a; line-height: 1.9;
  text-align: center; margin-top: 14px; letter-spacing: .5px;`,
  // 中间红绿卡（无边框，硬分色）
  '.xmas-cover': `  position: relative;
  border-radius: 3px;
  background-color: #932a2a;
  background-image:
    radial-gradient(circle at 30% 40%, rgba(255,235,205,.06) 0 1px, transparent 1.6px),
    repeating-linear-gradient(90deg, transparent 0, transparent 26px, rgba(240,214,150,.035) 26px, rgba(240,214,150,.035) 27px),
    linear-gradient(160deg, #9e3131 0%, #8a2424 55%, #741c1c 100%);
  border: 1px solid rgba(216,180,98,.95);
  box-shadow: 0 4px 14px rgba(50,20,25,.22);
  box-sizing: border-box;
  overflow: hidden;
  padding: 18px 18px 16px 18px;
  transition: opacity .5s ease, transform .5s ease;
  transform-origin: center center;`,
  // 红卡内飘落雪花
  '.xmas-snows': `  position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 2;`,
  '.xmas-snow': `  position: absolute; top: -14px;
  color: rgba(255,255,255,.85);
  font-size: 11px;
  text-shadow: 0 0 5px rgba(255,255,255,.5);
  animation: xmasSnowFall linear infinite;`,
  '.xmas-snow:nth-child(1)': `  left: 6%; animation-duration: 8s; animation-delay: 0s; font-size: 16px;`,
  '.xmas-snow:nth-child(2)': `  left: 18%; animation-duration: 10s; animation-delay: 1.5s; font-size: 20px;`,
  '.xmas-snow:nth-child(3)': `  left: 30%; animation-duration: 7s; animation-delay: 3s; font-size: 14px;`,
  '.xmas-snow:nth-child(4)': `  left: 44%; animation-duration: 9s; animation-delay: 0.8s; font-size: 18px;`,
  '.xmas-snow:nth-child(5)': `  left: 58%; animation-duration: 8.5s; animation-delay: 2.4s; font-size: 15px;`,
  '.xmas-snow:nth-child(6)': `  left: 72%; animation-duration: 7.5s; animation-delay: 4s; font-size: 22px;`,
  '.xmas-snow:nth-child(7)': `  left: 86%; animation-duration: 9.5s; animation-delay: 1.2s; font-size: 13px;`,
  '.xmas-snow:nth-child(8)': `  left: 94%; animation-duration: 8s; animation-delay: 3.6s; font-size: 17px;`,
  '.xmas-snow:nth-child(9)': `  left: 12%; animation-duration: 10.5s; animation-delay: 2s; font-size: 19px;`,
  '.xmas-snow:nth-child(10)': `  left: 24%; animation-duration: 7.2s; animation-delay: 0.5s; font-size: 15px;`,
  '.xmas-snow:nth-child(11)': `  left: 38%; animation-duration: 9.2s; animation-delay: 2.8s; font-size: 21px;`,
  '.xmas-snow:nth-child(12)': `  left: 52%; animation-duration: 8.8s; animation-delay: 4.4s; font-size: 14px;`,
  '.xmas-snow:nth-child(13)': `  left: 66%; animation-duration: 7.8s; animation-delay: 1.8s; font-size: 18px;`,
  '.xmas-snow:nth-child(14)': `  left: 80%; animation-duration: 10.2s; animation-delay: 3.2s; font-size: 16px;`,
  '.xmas-cover::before': `  content: "";
  position: absolute; inset: 5px;
  border: 1px solid rgba(216,180,98,.8);
  pointer-events: none;
  z-index: 6;`,
  // 四角金星
  '.xmas-corner-star': `  position: absolute; color: rgba(232,198,116,.95);
  font-size: 10px; line-height: 1; pointer-events: none; z-index: 7;
  text-shadow: 0 0 4px rgba(232,198,116,.6);`,
  '.xmas-corner-star.st-tl': `  left: 9px; top: 9px;`,
  '.xmas-corner-star.st-tr': `  right: 9px; top: 9px;`,
  '.xmas-corner-star.st-bl': `  left: 9px; bottom: 9px;`,
  '.xmas-corner-star.st-br': `  right: 9px; bottom: 9px;`,
  // 玻璃球：球形玻璃 + 球内雪景 + 底座 + 蝴蝶结（纯 CSS）
  '.xmas-globe-wrap': `  position: relative;
  width: 200px; height: 210px;
  margin: 0 auto;
  padding-top: 14px;
  box-sizing: border-box;`,
  '.xmas-globe': `  position: relative;
  width: 176px; height: 176px;
  border-radius: 50%;
  margin: 0 auto;
  background-color: #253058;
  background-image:
    radial-gradient(circle at 28% 22%, rgba(255,255,255,.5) 0%, rgba(255,255,255,0) 30%),
    radial-gradient(circle at 75% 30%, rgba(150,170,235,.35) 0%, transparent 40%),
    radial-gradient(ellipse at 50% 100%, rgba(190,205,240,.55) 0%, transparent 45%),
    linear-gradient(180deg, #1b2447 0%, #2b3768 38%, #3f5088 62%, #6a7aa8 82%, #93a2c4 100%);
  border: 2px solid rgba(255,255,255,.85);
  box-shadow: inset -10px -12px 24px rgba(20,30,60,.4), inset 8px 8px 20px rgba(255,255,255,.35), 0 10px 22px rgba(40,20,20,.25);
  overflow: hidden;
  box-sizing: border-box;`,
  '.xmas-globe::before': `  content: "";
  position: absolute; left: 20px; top: 18px;
  width: 52px; height: 30px;
  border-top: 5px solid rgba(255,255,255,.75);
  border-radius: 50%;
  transform: rotate(-28deg);
  pointer-events: none;`,
  // 球内雪地
  '.xmas-globe-snowground': `  position: absolute; left: -10%; right: -10%; bottom: -14px;
  height: 56px; border-radius: 50%;
  background-color: #f2f6ff;
  background-image: linear-gradient(180deg, #e8eeff 0%, #ffffff 60%);
  box-shadow: 0 -3px 10px rgba(190,210,250,.55);`,
  // 球内圣诞树
  '.xmas-globe-tree': `  position: absolute; left: 50%; bottom: 28px;
  width: 64px; height: 82px; margin-left: -32px;
  z-index: 2;`,
  '.xmas-globe-tree-l1': `  position: absolute; left: 0; bottom: 0;
  width: 0; height: 0;
  border-left: 32px solid transparent; border-right: 32px solid transparent;
  border-bottom: 30px solid #2c6b46;`,
  '.xmas-globe-tree-l2': `  position: absolute; left: 6px; bottom: 22px;
  width: 0; height: 0;
  border-left: 26px solid transparent; border-right: 26px solid transparent;
  border-bottom: 28px solid #33774f;`,
  '.xmas-globe-tree-l3': `  position: absolute; left: 12px; bottom: 42px;
  width: 0; height: 0;
  border-left: 20px solid transparent; border-right: 20px solid transparent;
  border-bottom: 26px solid #3a8358;`,
  '.xmas-globe-sparks': `  position: absolute; inset: 0; pointer-events: none; z-index: 5;`,
  // 球内多颗四角闪光星（漂浮 + 呼吸闪烁）
  '.xmas-globe-spark': `  position: absolute;
  color: #ffeaa0;
  line-height: 1;
  z-index: 5;
  text-shadow: 0 0 6px rgba(255,235,170,.9), 0 0 14px rgba(255,220,140,.55);
  animation: xmasTwinkle 2.6s ease-in-out infinite;`,
  '.xmas-globe-spark:nth-child(1)': `  left: 46%; top: 26%; font-size: 15px; animation-delay: 0s;`,
  '.xmas-globe-spark:nth-child(2)': `  left: 24%; top: 18%; font-size: 8px;  animation-delay: .7s;`,
  '.xmas-globe-spark:nth-child(3)': `  left: 68%; top: 34%; font-size: 9px;  animation-delay: 1.3s;`,
  '.xmas-globe-spark:nth-child(4)': `  left: 34%; top: 46%; font-size: 6px;  animation-delay: 1.9s;`,
  '.xmas-globe-spark:nth-child(5)': `  left: 78%; top: 16%; font-size: 7px;  animation-delay: .4s;`,
  '.xmas-globe-spark:nth-child(6)': `  left: 56%; top: 12%; font-size: 6px;  animation-delay: 1.6s;`,
  '.xmas-globe-spark:nth-child(7)': `  left: 16%; top: 40%; font-size: 7px;  animation-delay: 2.1s;`,
  '.xmas-globe-gifts': `  position: absolute; left: 20px; bottom: 22px;
  font-size: 20px; z-index: 3;`,
  '.xmas-globe-gifts-r': `  position: absolute; right: 18px; bottom: 22px;
  font-size: 17px; z-index: 3;`,
  // 球内飘雪
  '.xmas-globe-flakes': `  position: absolute; inset: 0; overflow: hidden; border-radius: 50%; pointer-events: none; z-index: 4;`,
  '.xmas-globe-flake': `  position: absolute; top: -10px; color: rgba(255,255,255,.95);
  font-size: 10px; animation: xmasSnowFall linear infinite;`,
  '.xmas-globe-flake:nth-child(1)': `  left: 12%; animation-duration: 5s; animation-delay: 0s; font-size: 9px;`,
  '.xmas-globe-flake:nth-child(2)': `  left: 26%; animation-duration: 6.5s; animation-delay: 1.2s; font-size: 7px;`,
  '.xmas-globe-flake:nth-child(3)': `  left: 44%; animation-duration: 5.5s; animation-delay: 2s; font-size: 8px;`,
  '.xmas-globe-flake:nth-child(4)': `  left: 58%; animation-duration: 7s; animation-delay: 0.7s; font-size: 6px;`,
  '.xmas-globe-flake:nth-child(5)': `  left: 70%; animation-duration: 6s; animation-delay: 2.6s; font-size: 10px;`,
  '.xmas-globe-flake:nth-child(6)': `  left: 86%; animation-duration: 8s; animation-delay: 1.6s; font-size: 7px;`,
  '.xmas-globe-flake:nth-child(7)': `  left: 20%; animation-duration: 5.8s; animation-delay: 0.4s; font-size: 9px;`,
  '.xmas-globe-flake:nth-child(8)': `  left: 50%; animation-duration: 7.5s; animation-delay: 2.2s; font-size: 6px;`,
  '.xmas-globe-flake:nth-child(9)': `  left: 76%; animation-duration: 6.2s; animation-delay: 1s; font-size: 8px;`,
  '.xmas-globe-flake:nth-child(10)': `  left: 36%; animation-duration: 7.2s; animation-delay: 0.3s; font-size: 7px;`,
  // 手写标题 + 双人头像（窗下）
  '.xmas-script': `  position: relative;
  font-family: "Segoe Script", "Brush Script MT", "Snell Roundhand", "Apple Chancery", cursive;
  font-size: 25px; font-style: italic; text-align: center;
  color: #f6e0ad; line-height: 1.15; margin: 14px auto 0 auto;
  text-shadow: 0 2px 8px rgba(0,0,0,.4);`,
  '.xmas-script small': `  display: block; font-size: 12px; letter-spacing: 5px; color: #ecd6a4; margin-top: 2px;`,
  '.xmas-people': `  position: relative;
  display: flex; align-items: flex-end; justify-content: center;
  margin: 16px auto 0 auto;`,
  '.xmas-person': `  display: inline-block; text-align: center; margin: 0 16px;`,
  '.xmas-avatar': `  width: 58px; height: 58px; border-radius: 50%;
  display: block; margin: 0 auto;
  border: 2px solid rgba(255,250,235,.95);
  box-shadow: 0 0 0 2px rgba(212,178,90,.6), 0 6px 14px rgba(0,0,0,.35);`,
  '.xmas-avatar-fallback': `  width: 58px; height: 58px; border-radius: 50%;
  display: block; margin: 0 auto; line-height: 52px; font-size: 26px;
  background: rgba(255,250,235,.85); border: 2px solid rgba(212,178,90,.6);`,
  '.xmas-name': `  font-size: 11px; color: #f7e6bd; margin-top: 4px; letter-spacing: 1px;`,
  '.xmas-amp': `  font-family: Georgia, serif; font-size: 18px; color: #f0d9a4; align-self: center; margin: 0 0 12px 0;`,
  '.xmas-cover-hint': `  position: relative; font-size: 10px; color: #f0d9a4;
  margin: 12px auto 2px auto; letter-spacing: 2px; text-align: center;`,
  // 点击后封面渐隐（不再 rotateX 翻转）
  '.xmas-card[open] .xmas-cover': `  animation: xmasCoverOut .5s ease forwards;`,
  '.xmas-card[open] summary': `  height: 34px; overflow: hidden; transition: height .5s ease;`,
  // 内页：暖色纸
  '.xmas-inside': `  position: relative;
  background-color: #e9e7e1;
  background-image: linear-gradient(160deg, #eeedea 0%, #e2e0d9 100%);
  border: none;
  border-radius: 6px;
  margin-top: 12px;
  padding: 24px 24px 26px 24px;
  box-sizing: border-box;
  box-shadow: 0 10px 26px rgba(60,55,45,.18);
  color: #4a4038;
  font-family: Georgia, "Songti SC", serif;`,
  '.xmas-inside::before': `  content: "❄";
  position: absolute; top: 12px; right: 18px;
  color: #c19a58; font-size: 16px; opacity: .6;`,
  // CSS 画的旋转圣诞树
  '.xmas-tree-stage': `  height: 118px; margin: 4px auto 14px auto;`,
  '.xmas-tree': `  position: relative; width: 96px; height: 112px; margin: 0 auto;
  animation: xmasTreeSpin 2.2s cubic-bezier(.2,.8,.2,1) .35s both;`,
  '.xmas-tree-l1': `  position: absolute; left: 3px; bottom: 10px;
  border-left: 45px solid transparent; border-right: 45px solid transparent;
  border-bottom: 44px solid #2e7d4f;`,
  '.xmas-tree-l2': `  position: absolute; left: 12px; bottom: 40px;
  border-left: 36px solid transparent; border-right: 36px solid transparent;
  border-bottom: 42px solid #358c56;`,
  '.xmas-tree-l3': `  position: absolute; left: 21px; bottom: 68px;
  border-left: 27px solid transparent; border-right: 27px solid transparent;
  border-bottom: 40px solid #3f9a5f;`,
  '.xmas-tree-trunk': `  position: absolute; left: 44px; bottom: 0;
  width: 8px; height: 12px; background-color: #8a5a34;`,
  '.xmas-tree-star': `  position: absolute; left: 38px; bottom: 104px;
  color: #e3b84e; font-size: 20px; line-height: 1;`,
  '.xmas-tree-balls': `  position: absolute; left: 47px; top: 34px;
  width: 5px; height: 5px; border-radius: 50%;
  background-color: #e34b4b;
  box-shadow: -14px 14px 0 #e8c24e, 13px 18px 0 #4b8fe3, -8px 34px 0 #b05bc4, 9px 40px 0 #e34b4b, -1px 54px 0 #e8c24e;`,
  '.xmas-inside-title': `  font-size: 19px; font-weight: bold;
  color: #8a1f2c; letter-spacing: 1px; margin-bottom: 14px;
  animation: xmasTextIn .6s ease 1.5s both;`,
  '.xmas-inside-text': `  font-size: 13px; line-height: 1.95; text-align: left; color: #4a4038;
  animation: xmasTextIn .6s ease 1.9s both;`,
  '.xmas-inside-text p': `  margin: 0 0 9px 0;`,
  '.xmas-inside-sign': `  font-size: 12px; color: #7a746a; text-align: right; margin-top: 16px;
  animation: xmasTextIn .6s ease 2.3s both;`,
}

// 各类型的基础样式（不含字号/颜色，那两个由组件状态覆盖）
const BASE = {
  heading:   { 'text-align': 'center', 'font-family': 'Georgia, "Times New Roman", serif', 'margin': '1.6em 0 0.8em' },
  paragraph: { 'font-family': 'Verdana, Arial, sans-serif', 'line-height': '1.8', 'margin': '0 0 1em' },
  centered:  { 'text-align': 'center', 'font-style': 'italic', 'margin': '1em 0' },
  colored:   { 'font-weight': 'bold' },
  box:       { 'border': '1px solid #d0d0d0', 'padding': '1em 1.5em', 'margin': '1.5em 0', 'background': '#fafafa', 'border-radius': '8px' },
  quote:     { 'border-left': '4px solid #888', 'padding-left': '1em', 'margin': '1.5em 2em', 'font-style': 'italic' },
  divider:   { 'border': 'none', 'border-top': '1px solid #ccc', 'margin': '2em 0' },
}

export function cssBody(comp) {
  const decls = { ...(BASE[comp.type] || {}) }
  if (comp.fontSize) decls['font-size'] = comp.fontSize
  if (comp.color) decls['color'] = comp.color
  if (comp.fontFamily) decls['font-family'] = comp.fontFamily
  return Object.entries(decls)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n')
}

// 返回该组件的所有 CSS 规则：[{ sel, body }]
export function cssRules(comp) {
  const cls = 'ws-' + comp.id
  if (comp.type === 'image' && comp.width) {
    return [
      { sel: '.' + cls, body: `  text-align: center;\n  margin: 1.5em 0;` },
      { sel: '.' + cls + ' img', body: `  width: ${comp.width}px;` },
    ]
  }
  if (comp.type === 'music') {
    return Object.entries(MUSIC_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'envelope') {
    return Object.entries(ENVELOPE_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'sticky') {
    return Object.entries(STICKY_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'chat') {
    return Object.entries(WA_IOS_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'spoiler') {
    const rules = Object.entries(SPOILER_CSS).map(([sel, body]) => ({ sel, body }))
    const body = cssBody(comp)
    if (body) rules.push({ sel: '.' + cls, body })
    return rules
  }
  if (comp.type === 'galgame') {
    return Object.entries(GALGAME_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'moments') {
    return Object.entries(MOMENTS_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'forum') {
    return Object.entries(FORUM_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'printer') {
    return Object.entries(PRINTER_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'newspaper') {
    return Object.entries(NEWSPAPER_CSS).map(([sel, body]) => ({ sel, body }))
  }
  if (comp.type === 'xmas') {
    return Object.entries(XMAS_CSS).map(([sel, body]) => ({
      sel,
      body,
      raw: sel.startsWith('@keyframes'),
    }))
  }
  const body = cssBody(comp)
  return body ? [{ sel: '.' + cls, body }] : []
}

// 游戏对话台词 → 嵌套 <details> 逐句点击推进（第一层无 sub-line，内层加）
function galgameLines(lines) {
  const L = lines
    .map((l) => l.trim())
    .filter((l) => l.length)
  if (!L.length) return `        <div class="galgame-last-line">（点此输入台词）</div>`
  let inner = `        <div class="galgame-last-line">${escapeHTML(L[L.length - 1])}</div>`
  for (let i = L.length - 2; i >= 0; i--) {
    const sub = i === 0 ? '' : ' sub-line'
    inner = `        <details class="click-dialogue${sub}">
          <summary>${escapeHTML(L[i])}<span class="click-arrow">▼</span></summary>
${inner}
        </details>`
  }
  return inner
}

export function htmlFor(comp) {
  const cls = 'ws-' + comp.id
  switch (comp.type) {
    case 'heading':
      return `    <h2 class="${cls}">${toHTMLText(comp.text)}</h2>`
    case 'paragraph':
      return `    <p class="${cls}">${toHTMLText(comp.text)}</p>`
    case 'centered':
      return `    <p class="${cls}">${toHTMLText(comp.text)}</p>`
    case 'colored':
      return `    <span class="${cls}">${toHTMLText(comp.text)}</span>`
    case 'spoiler':
      return `    <span class="${cls} spoiler-blur">${toHTMLText(comp.text)}</span>`
    case 'box':
      return `    <div class="${cls}">${toHTMLText(comp.text)}</div>`
    case 'quote':
      return `    <blockquote class="${cls}">${toHTMLText(comp.text)}</blockquote>`
    case 'divider':
      return `    <hr class="${cls}" />`
    case 'image': {
      const w = comp.width
      const src = comp.src || 'https://picsum.photos/seed/aoimg/600/400'
      return `    <p class="${cls}"><img src="${escapeHTML(src)}" alt=""${w ? ' width="' + w + '"' : ''} /></p>` +
        (comp.src ? '' : '\n    <!-- 提示：请把图片地址换成你自己的链接 -->')
    }
    case 'music': {
      const cover = comp.cover || 'https://picsum.photos/seed/aocover/300/300'
      const title = comp.title || '歌曲名'
      const artist = comp.artist || '歌手'
      const src = comp.src || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
      return `    <div class="${cls} glass-music-card">
      <p><img src="${escapeHTML(cover)}" alt="${escapeHTML(title)}" class="album-cover"></p>
      <div class="music-info">
        <div class="music-title"><p>${escapeHTML(title)}</p></div>
        <div class="music-artist"><p>${escapeHTML(artist)}</p></div>
        <audio controls="controls" preload="metadata" crossorigin="anonymous">
          <source src="${escapeHTML(src)}" type="audio/mpeg">
          您的浏览器不支持音频播放。
        </audio>
      </div>
    </div>` +
        (comp.src ? '' : '\n    <!-- 提示：请把音频 / 封面地址换成你自己的链接 -->')
    }
    case 'envelope': {
      const lines = (comp.text || '')
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.length)
      const body = lines.length
        ? lines.map((l) => `        <p>${escapeHTML(l)}</p>`).join('\n')
        : '        <p>（点此修改信件内容）</p>'
      return `    <details class="${cls} envelope-wrapper">
      <summary>
        <div class="envelope-back"></div>
        <div class="envelope-flap"></div>
        <div class="envelope-front"></div>
      </summary>
      <div class="envelope-letter">
        <div class="envelope-letter-content" lang="zh">
${body}
        </div>
      </div>
    </details>
    <p style="text-align: center; color: #888; font-size: 13px; margin-top: 10px;">( 点击信封开启 / 再次点击收回 )</p>`
    }
    case 'galgame': {
      const name = comp.name || '角色名'
      const bg = comp.bg || 'https://picsum.photos/seed/aobg/600/400'
      return `    <div class="galgame-box">
      <img class="galgame-bg-img" src="${escapeHTML(bg)}" alt="Galgame BG" />
      <div class="galgame-dialogue-area">
        <div class="galgame-name">${escapeHTML(name)}</div>
${galgameLines(Array.isArray(comp.lines) ? comp.lines : [])}
      </div>
    </div>` +
        (comp.bg ? '' : '\n    <!-- 提示：请把背景图地址换成你自己的链接 -->')
    }
    case 'moments': {
      const name = comp.name || '名字'
      const avatar = comp.avatar || 'https://picsum.photos/seed/aoavatar/80/80'
      const time = comp.time || '昨天 14:32'
      const photo = comp.photo || ''
      const likes = comp.likes || ''
      const replies = Array.isArray(comp.replies)
        ? comp.replies.filter((r) => r && (r.text || '').trim())
        : []
      const replyHtml = replies
        .map(
          (r) =>
            `      <div class="moments-reply"><span class="moments-reply-who">${escapeHTML(r.who || '')}：</span>${escapeHTML(r.text)}</div>`
        )
        .join('\n')
      return `    <div class="moments-card">
      <div class="moments-head">
        <img class="moments-avatar" src="${escapeHTML(avatar)}" alt="avatar" />
        <div class="moments-meta">
          <div class="moments-name">${escapeHTML(name)}</div>
          <div class="moments-time">${escapeHTML(time)}</div>
        </div>
      </div>
      <div class="moments-text">${toHTMLText(comp.text || '')}</div>
${photo ? `      <img class="moments-photo" src="${escapeHTML(photo)}" alt="photo" />\n` : ''}      <div class="moments-actions">
        <span class="moments-like">♥ ${escapeHTML(likes)}</span>
        <span class="moments-comment">评论</span>
      </div>
${replyHtml ? `      <div class="moments-replies">\n${replyHtml}\n      </div>\n` : ''}    </div>` +
        (comp.avatar ? '' : '\n    <!-- 提示：请把头像 / 配图地址换成你自己的链接 -->')
    }
    case 'forum': {
      const username = comp.username || '楼主'
      const avatar = comp.avatar || 'https://picsum.photos/seed/aoavatar/72/72'
      const time = comp.time || '发表于 2026-08-19 02:00'
      const replies = Array.isArray(comp.replies)
        ? comp.replies.filter((r) => r && (r.text || '').trim())
        : []
      const replyHtml = replies
        .map(
          (r, i) =>
            `      <div class="forum-reply">
        <div class="forum-reply-head">
          <span class="forum-reply-user">${i + 1}楼 · ${escapeHTML(r.user || '')}</span>
          <span class="forum-reply-time">${escapeHTML(r.time || '')}</span>
        </div>
        <div class="forum-reply-text">${toHTMLText(r.text)}</div>
      </div>`
        )
        .join('\n')
      return `    <div class="forum-post">
      <div class="forum-head">
        <img class="forum-avatar" src="${escapeHTML(avatar)}" alt="avatar" />
        <div class="forum-userbox">
          <div class="forum-username">${escapeHTML(username)}</div>
          <div class="forum-time">${escapeHTML(time)}</div>
        </div>
        <span class="forum-floor">楼主</span>
      </div>
      <div class="forum-title">${toHTMLText(comp.title || '')}</div>
      <div class="forum-content">${toHTMLText(comp.content || '')}</div>
      <div class="forum-replies">
${replyHtml}
      </div>
    </div>` +
        (comp.avatar ? '' : '\n    <!-- 提示：请把头像地址换成你自己的链接 -->')
    }
    case 'printer': {
      const dateTitle = comp.dateTitle || '8月20日 周四'
      const dateSub = comp.dateSub || '2026年'
      const rightLabel = comp.rightLabel || '记录'
      const count = comp.count || '2'
      const statusText = comp.statusText || '点击为你打印小票...'
      const receiptTitle = comp.receiptTitle || 'ANYLOG'
      const receiptSubtitle = comp.receiptSubtitle || '记录小票'
      const dateRow = comp.dateRow || '2026年8月20日 星期四'
      const rows = Array.isArray(comp.rows) ? comp.rows.filter((r) => r && (r.label || '').trim()) : []
      const total = comp.total || ''
      const barcodeNum = comp.barcodeNum || ''
      const footer = comp.footer || '* KEEP THIS RECEIPT FOR YOUR MEMORY *'
      const rowHtml = rows
        .map(
          (r) =>
            `      <tr>\n        <td>${escapeHTML(r.label)}</td>\n        <td class="amount">${escapeHTML(r.amount || '')}</td>\n      </tr>`
        )
        .join('\n')
      return `    <div class="printer-wrapper">
      <div class="printer-card">
        <div class="printer-header">
          <div class="printer-date-info">
            <div class="printer-date-title"><p>${escapeHTML(dateTitle)}</p></div>
            <div class="printer-date-sub"><p>${escapeHTML(dateSub)}</p></div>
          </div>
          <div class="printer-right-info">
            <div><p>${escapeHTML(rightLabel)}</p></div>
            <div class="printer-count"><p>${escapeHTML(count)}</p></div>
          </div>
        </div>
        <div class="printer-status-bar"><p><span class="printer-loading-icon">↻</span> ${escapeHTML(statusText)}</p></div>
        <div class="printer-slot"></div>
      </div>
      <div class="receipt-paper">
        <div class="receipt-title"><p>${escapeHTML(receiptTitle)}</p></div>
        <div class="receipt-subtitle"><p>${escapeHTML(receiptSubtitle)}</p></div>
        <div class="receipt-divider"></div>
        <table class="receipt-table"><tbody><tr>
          <td>日期</td>
          <td class="amount">${escapeHTML(dateRow)}</td>
        </tr></tbody></table>
        <div class="receipt-divider"></div>
        <table class="receipt-table"><tbody>
${rowHtml}
        </tbody></table>
        <div class="receipt-divider"></div>
        <table class="receipt-table"><tbody><tr>
          <td>合计</td>
          <td class="amount">${escapeHTML(total)}</td>
        </tr></tbody></table>
        <div class="receipt-divider"></div>
        <div class="receipt-barcode-box">
          <div class="receipt-barcode-lines"></div>
          <div class="receipt-barcode-num"><p>${escapeHTML(barcodeNum)}</p></div>
        </div>
        <div class="receipt-subtitle"><p>${escapeHTML(footer)}</p></div>
      </div>
      <div class="receipt-paper-jagged"></div>
    </div>`
    }
    case 'newspaper': {
      const headTitle = comp.headTitle || '東岸上流週報'
      const barTags = Array.isArray(comp.barTags) ? comp.barTags.filter((t) => (t || '').trim()) : []
      const barPlain = Array.isArray(comp.barPlain) ? comp.barPlain.filter((t) => (t || '').trim()) : []
      const mainTitle = comp.mainTitle || ''
      const subTitle = comp.subTitle || ''
      const metaLeft = comp.metaLeft || ''
      const metaRight = comp.metaRight || ''
      const paras = Array.isArray(comp.paragraphs) ? comp.paragraphs.filter((p) => (p || '').trim()) : []
      const imgSrc = comp.imgSrc || ''
      const imgAlt = comp.imgAlt || ''
      const imgCaption = comp.imgCaption || ''
      const barCells = [
        ...barTags.map((t) => `<td><span class="np-tag">${escapeHTML(t)}</span></td>`),
        ...barPlain.map((t) => `<td>${escapeHTML(t)}</td>`),
      ].join('\n        ')
      const paraHtml = paras.map((p) => `        <p>${escapeHTML(p)}</p>`).join('\n')
      return `    <div class="np-card">
      <div class="np-head-title"><p>${escapeHTML(headTitle)}</p></div>
      <table class="np-bar-table"><tbody><tr>
        ${barCells}
      </tr></tbody></table>
      <div class="np-main-title"><p>${escapeHTML(mainTitle)}</p></div>
      <div class="np-sub-title"><p>${escapeHTML(subTitle)}</p></div>
      <table class="np-meta-table"><tbody><tr>
        <td>${escapeHTML(metaLeft)}</td>
        <td>${escapeHTML(metaRight)}</td>
      </tr></tbody></table>
      <div class="np-body">
${paraHtml}
      </div>
${imgSrc ? `      <div class="np-img-frame">
        <p><img src="${escapeHTML(imgSrc)}" alt="${escapeHTML(imgAlt)}" /></p>${imgCaption ? `\n        <div class="np-img-caption"><p>${toHTMLText(imgCaption)}</p></div>` : ''}
      </div>` : ''}    </div>`
    }
    case 'xmas': {
      const scriptTop = comp.scriptTop || 'Merry'
      const scriptBottom = comp.scriptBottom || 'Christmas'
      const coverHint = comp.coverHint || '点击打开贺卡 ✦'
      const paperTop = comp.paperTop || '"With you here, I am merry."'
      const paperBottom = comp.paperBottom || 'They say, “Merry Christmas.” What I want to say to you is,'
      const insideTitle = comp.insideTitle || '圣诞快乐'
      const nameA = comp.personAName || ''
      const nameB = comp.personBName || ''
      const avatarA = comp.personAAvatar || ''
      const avatarB = comp.personBAvatar || ''
      const paras = Array.isArray(comp.paragraphs) ? comp.paragraphs.filter((p) => (p || '').trim()) : []
      const sign = comp.sign || ''
      const paraHtml = paras.map((p) => `        <p>${toHTMLText(p)}</p>`).join('\n')
      const personA = `<div class="xmas-person">${avatarA ? `<img class="xmas-avatar" src="${escapeHTML(avatarA)}" alt="" />` : '<div class="xmas-avatar-fallback">🐱</div>'}<div class="xmas-name">${escapeHTML(nameA)}</div></div>`
      const personB = `<div class="xmas-person">${avatarB ? `<img class="xmas-avatar" src="${escapeHTML(avatarB)}" alt="" />` : '<div class="xmas-avatar-fallback">🐱</div>'}<div class="xmas-name">${escapeHTML(nameB)}</div></div>`
      const bokeh = ['', '', '', '', ''].map(() => '<div class="xmas-bokeh"></div>').join('')
      const flakes = ['❄', '❅', '❆', '✦', '❄', '❅', '✧', '❄']
        .map((f) => `<span class="xmas-flake">${f}</span>`)
        .join('')
      return `    <details class="xmas-card">
      <summary>
        <div class="xmas-paper">
        <div class="xmas-paper-note">${escapeHTML(paperTop)}</div>
        <div class="xmas-cover">
          <span class="xmas-corner-star st-tl">✦</span>
          <span class="xmas-corner-star st-tr">✦</span>
          <span class="xmas-corner-star st-bl">✦</span>
          <span class="xmas-corner-star st-br">✦</span>
          <div class="xmas-snows">${['❄', '❅', '❆', '❄', '❅', '❆', '❄', '❅', '❆', '❄', '❅', '❆', '❄', '❅'].map((f) => `<span class="xmas-snow">${f}</span>`).join('')}</div>
          <div class="xmas-globe-wrap">
            <div class="xmas-globe">
              <div class="xmas-globe-flakes">${['❄', '❅', '✦', '❄', '❅', '✦', '❄', '✦', '❅', '❄'].map((f) => `<span class="xmas-globe-flake">${f}</span>`).join('')}</div>
              <div class="xmas-globe-sparks"><span class="xmas-globe-spark">✦</span><span class="xmas-globe-spark">✦</span><span class="xmas-globe-spark">✦</span><span class="xmas-globe-spark">✦</span><span class="xmas-globe-spark">✦</span><span class="xmas-globe-spark">✦</span><span class="xmas-globe-spark">✦</span></div>
              <div class="xmas-globe-tree">
                <div class="xmas-globe-tree-l1"></div>
                <div class="xmas-globe-tree-l2"></div>
                <div class="xmas-globe-tree-l3"></div>
              </div>
              <div class="xmas-globe-gifts">🎁</div>
              <div class="xmas-globe-gifts-r">🧸</div>
              <div class="xmas-globe-snowground"></div>
            </div>
          </div>
          <div class="xmas-script">${escapeHTML(scriptTop)}<small>${escapeHTML(scriptBottom)}</small></div>
          <div class="xmas-people">${personA}<span class="xmas-amp">&amp;</span>${personB}</div>
          <div class="xmas-cover-hint">${escapeHTML(coverHint)}</div>
        </div>
        <div class="xmas-paper-note2">${escapeHTML(paperBottom)}</div>
        </div>
      </summary>
      <div class="xmas-inside">
        <div class="xmas-tree-stage">
          <div class="xmas-tree">
            <div class="xmas-tree-star">★</div>
            <div class="xmas-tree-balls"></div>
            <div class="xmas-tree-l1"></div>
            <div class="xmas-tree-l2"></div>
            <div class="xmas-tree-l3"></div>
            <div class="xmas-tree-trunk"></div>
          </div>
        </div>
        <div class="xmas-inside-title">${escapeHTML(insideTitle)}</div>
        <div class="xmas-inside-text">
${paraHtml}
        </div>
        <div class="xmas-inside-sign">${escapeHTML(sign)}</div>
      </div>
    </details>`
    }
    case 'chat': {      const name = comp.name || '测试'
      const status = comp.status || 'Online'
      const avatar = comp.avatar || 'https://picsum.photos/seed/aoavatar/100/100'
      const time = comp.time || '今天 18:51'
      const inputText = comp.inputText || 'iMessage 信息'
      const msgs = Array.isArray(comp.messages) ? comp.messages.filter((m) => m && (m.text || '').trim()) : []
      const rows = msgs
        .map((m) => {
          const side = m.side === 'left' ? 'wa-ios-left' : 'wa-ios-right'
          const sub = m.sub
            ? `\n      <div class="wa-ios-subtext-right">${escapeHTML(m.sub)}</div>`
            : ''
          return `    <div class="wa-ios-msg-group wa-clearfix">
      <div class="wa-ios-msg ${side}">${toHTMLText(m.text)}</div>${sub}
    </div>`
        })
        .join('\n')
      return `    <div class="wa-ios-wrapper">
      <table class="wa-ios-header-table">
        <tbody>
          <tr>
            <td class="td-back">‹</td>
            <td class="td-avatar">
              <img class="wa-ios-avatar-img" src="${escapeHTML(avatar)}" alt="avatar" />
            </td>
            <td class="td-info">
              <div class="wa-ios-name">${escapeHTML(name)}</div>
              <div class="wa-ios-status">${escapeHTML(status)}</div>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="wa-ios-chat wa-clearfix">
        <div class="wa-ios-center-time">
          ${escapeHTML(inputText)}<br />${escapeHTML(time)}
        </div>
${rows}
      </div>
      <div class="wa-ios-footer">
        <div class="wa-ios-input-box">${escapeHTML(inputText)}</div>
      </div>
    </div>`
    }
    case 'sticky': {
      const variant = comp.variant || 'ruled'
      const raw = (comp.text || '')
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.length)
      if (variant === 'grid') {
        const title = raw[0] || ''
        const rest = raw.slice(1).join('<br>\n    ')
        return `    <div class="note-grid-wrapper">
      <div class="note-grid">
        <p style="margin: 0; color: #8c5b49; font-weight: bold;">${escapeHTML(title)}</p>
        <p style="margin: 5px 0 0 0;">${rest || ' '}</p>
      </div>
    </div>`
      }
      if (variant === 'yellow') {
        const first = raw[0] || ''
        const last = raw.length > 1 ? raw[raw.length - 1] : ''
        const mid = raw.slice(1, raw.length - 1)
        let out = `    <div class="sticky-note note-yellow">
      <div class="note-tape-white"></div>
      <p style="margin: 0;">${escapeHTML(first)}</p>\n`
        out += mid.map((l) => `      <p style="margin: 0;">${escapeHTML(l)}</p>\n`).join('')
        if (last) out += `      <p style="text-align: right; margin-top: 20px; color: #7a7060;">${escapeHTML(last)}</p>\n`
        out += `    </div>`
        return out
      }
      // ruled（默认）：第一段作为加粗标题，其余为列表
      const title = raw[0] || ''
      const rest = raw.slice(1)
      let out = `    <div class="sticky-note note-ruled">
      <div class="note-tape-brown"></div>
      <p style="margin: 0; font-weight: bold;">${escapeHTML(title)}</p>\n`
      out += rest.map((l) => `      <p style="margin: 0;">${escapeHTML(l)}</p>\n`).join('')
      out += `    </div>`
      return out
    }
  }
  return ''
}

// 返回 { html, css, preview }
export function generate(components) {
  let html = ''
  let css = ''
  let preview = ''
  const seen = new Set()
  for (const c of components) {
    html += htmlFor(c) + '\n'
    for (const rule of cssRules(c)) {
      const key = rule.sel + '|' + rule.body
      if (seen.has(key)) continue // 同名规则只注入一次（如多个便利贴共用样式）
      seen.add(key)
      if (rule.raw) {
        // 原始规则（如 @keyframes）：sel="@keyframes name"，body=帧内容，拼成完整规则
        const full = `${rule.sel} {\n${rule.body}\n}`
        css += full + '\n\n'
        preview += full + '\n'
      } else {
        css += `#workskin ${rule.sel} {\n${rule.body}\n}\n\n`
        preview += `#preview ${rule.sel} {\n${rule.body}\n}\n`
      }
    }
  }
  return { html: html.trim(), css: css.trim(), preview }
}
