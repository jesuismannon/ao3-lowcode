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
  align-items: center !important;
  gap: 10px !important;`,
  '.moments-avatar': `  width: 40px !important;
  height: 40px !important;
  border-radius: 8px !important;
  object-fit: cover !important;
  border: 1px solid #eee !important;
  flex-shrink: 0 !important;`,
  '.moments-meta': `  line-height: 1.35 !important;`,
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
  gap: 18px !important;
  font-size: 0.78em !important;`,
  '.moments-like': `  color: #8a8a8a !important;`,
  '.moments-comment': `  color: #8a8a8a !important;`,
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
  gap: 10px !important;
  padding: 12px 16px !important;
  background: #fafaf9 !important;
  border-bottom: 1px solid #eee !important;`,
  '.forum-avatar': `  width: 36px !important;
  height: 36px !important;
  border-radius: 50% !important;
  object-fit: cover !important;
  flex-shrink: 0 !important;`,
  '.forum-userbox': `  flex: 1 !important;
  line-height: 1.35 !important;`,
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
      const src = comp.src || 'https://example.com/image.jpg'
      return `    <p class="${cls}"><img src="${escapeHTML(src)}" alt=""${w ? ' width="' + w + '"' : ''} /></p>` +
        (comp.src ? '' : '\n    <!-- 提示：请把图片地址换成你自己的链接 -->')
    }
    case 'music': {
      const cover = comp.cover || 'https://example.com/cover.jpg'
      const title = comp.title || '歌曲名'
      const artist = comp.artist || '歌手'
      const src = comp.src || 'https://example.com/music.mp3'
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
      const bg = comp.bg || 'https://via.placeholder.com/600x400'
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
      const avatar = comp.avatar || 'https://via.placeholder.com/80'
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
      const avatar = comp.avatar || 'https://via.placeholder.com/72'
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
    case 'chat': {      const name = comp.name || '测试'
      const status = comp.status || 'Online'
      const avatar = comp.avatar || 'https://via.placeholder.com/100'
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
      css += `#workskin ${rule.sel} {\n${rule.body}\n}\n\n`
      preview += `#preview ${rule.sel} {\n${rule.body}\n}\n`
    }
  }
  return { html: html.trim(), css: css.trim(), preview }
}
