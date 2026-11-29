import React, { useState, useRef, useEffect } from 'react'
import { PALETTE, PALETTE_CATS, DEFAULT_TEXT, STYLE_DEFAULTS, FONT_OPTIONS, generate } from './generate'
import { EXAMPLES } from './examples'
import ComponentIcon from './icons'

let idCounter = 0
const newId = () => ++idCounter

// 构造一个组件的默认数据（组件库新增 & 示例库加载共用）
function makeComponent(type, extra = {}) {
  const style = STYLE_DEFAULTS[type] || {}
  return {
    id: newId(),
    type,
    text: DEFAULT_TEXT[type] || '',
    fontSize: style.fontSize || '',
    color: style.color || '#000000',
    fontFamily: '',
    src: '',
    width: '',
    cover: '',
    title: type === 'music' ? 'Come Here' : '',
    artist: type === 'music' ? 'Kath Bloom' : '',
    variant: type === 'sticky' ? 'ruled' : '',
    name: type === 'chat' ? '测试' : type === 'galgame' ? '名字依' : type === 'moments' ? '林晚' : '',
    status: type === 'chat' ? 'Online' : '',
    avatar: '',
    time: type === 'chat' ? '今天 18:51' : type === 'moments' ? '昨天 14:32' : type === 'forum' ? '发表于 2026-08-19 02:00' : '',
    inputText: type === 'chat' ? 'iMessage 信息' : '',
    messages: type === 'chat'
      ? [
          { side: 'right', text: 'Pain endless rest.', sub: '已送达' },
          { side: 'left', text: 'Forever happiness with you.' },
          { side: 'left', text: '今晚一起去看烟花吗？' },
          { side: 'right', text: '好啊，老地方见。', sub: '已送达' },
        ]
      : undefined,
    bg: '',
    lines: type === 'galgame'
      ? ['「对话1」。', '「你一直用这种眼神看着我的话。」', '「哈哈！？」']
      : undefined,
    photo: '',
    likes: type === 'moments' ? '12' : '',
    username: type === 'forum' ? '楼主小号' : '',
    content: type === 'forum' ? '如题，我先来：愿我能静下心来，平和地领略他人能力与心智。' : '',
    replies: type === 'moments'
      ? [{ who: '阿北', text: '好美！今天我也看到晚霞了' }, { who: '我', text: '哈哈下次一起看' }]
      : type === 'forum'
        ? [
            { user: '路人甲', time: '02:05', text: '沙发！这句我也很喜欢。' },
            { user: '路人乙', time: '02:10', text: '+1，同感。' },
          ]
        : undefined,
    dateTitle: type === 'printer' ? '8月20日 周四' : '',
    dateSub: type === 'printer' ? '2026年' : '',
    rightLabel: type === 'printer' ? '记录' : '',
    count: type === 'printer' ? '2' : '',
    statusText: type === 'printer' ? '点击为你打印小票...' : '',
    receiptTitle: type === 'printer' ? 'ANYLOG' : '',
    receiptSubtitle: type === 'printer' ? '记录小票' : '',
    dateRow: type === 'printer' ? '2026年8月20日 星期四' : '',
    rows: type === 'printer'
      ? [
          { label: '00:00 ☀️ 日记', amount: '晴间多云 32℃' },
          { label: '08:14 💤 睡眠记录', amount: '00:27-08:14' },
        ]
      : undefined,
    total: type === 'printer' ? '2 条记录' : '',
    barcodeNum: type === 'printer' ? 'NO. 20260820' : '',
    footer: type === 'printer' ? '* KEEP THIS RECEIPT FOR YOUR MEMORY *' : '',
    headTitle: type === 'newspaper' ? '東岸上流週報' : '',
    barTags: type === 'newspaper' ? ['VOL. CXIV', 'NO. 32', 'NEW ENGLAND'] : undefined,
    barPlain: type === 'newspaper' ? ['2026', '— 獨立 —'] : undefined,
    mainTitle: type === 'newspaper' ? '溫菲爾德家族塵封八十年代舊風波' : '',
    subTitle: type === 'newspaper' ? '內部檔案還原當年社交圈重大變故' : '',
    metaLeft: type === 'newspaper' ? '特約撰稿：伊斯平·哈愛' : '',
    metaRight: type === 'newspaper' ? '2026年8月18日' : '',
    paragraphs: type === 'newspaper'
      ? [
          '多名曾在溫菲爾德莊園任職的退休傭人、家族早年商業往來文件為本刊提供線索，記錄了發生在七十年代的一段家族往事。彼時溫菲爾德家族尚未完全轉型醫療產業，同時持有世襲貴族地產與早期醫療器械業務，現任家族主事人當時二十出頭，為既定第一順位繼承人，家中另有一名年紀更小的親弟。',
          '這名次子長期頻繁家族商業應酬與圈層往來，多數空閒時間都與家中任職多年的貼身管家埃文相伴。宅邸內部工作人員多年間多次目睹二人私下獨處，包含深夜庭院會面、交換私人手寫信件、借短途出行單獨共處等場景，相關情況僅在傭人圈層私下流傳，無人向外告知。',
        ]
      : type === 'xmas'
        ? [
            '愿你这个冬天，被温暖与灯光包围，',
            '所有期待都如期而至，所有心意都有回响。',
            '无论身在何处，都有一份惦念为你亮着。',
          ]
        : undefined,
    imgSrc: type === 'newspaper' ? 'https://picsum.photos/400/220?grayscale' : '',
    imgAlt: type === 'newspaper' ? '莊園剪影' : '',
    imgCaption: type === 'newspaper' ? '溫菲爾德莊園 · 舊時庭院剪影\n（歲月與留影 · 載於未公開允許的檔案）' : '',
    paperTop: type === 'xmas' ? '"With you here, I am merry."' : '',
    paperBottom: type === 'xmas' ? 'They say, “Merry Christmas.” What I want to say to you is,' : '',
    scriptTop: type === 'xmas' ? 'Merry' : '',
    scriptBottom: type === 'xmas' ? 'Christmas' : '',
    coverHint: type === 'xmas' ? '点击打开贺卡 ✦' : '',
    insideTitle: type === 'xmas' ? '圣诞快乐' : '',
    personAName: type === 'xmas' ? '风筝' : '',
    personAAvatar: type === 'xmas' ? 'https://picsum.photos/seed/xmasa/120/120' : '',
    personBName: type === 'xmas' ? '三月鲤' : '',
    personBAvatar: type === 'xmas' ? 'https://picsum.photos/seed/xmasb/120/120' : '',
    sign: type === 'xmas' ? '— from yn —' : '',
    ...extra,
  }
}

const EDITABLE = ['heading', 'paragraph', 'centered', 'colored', 'spoiler', 'box', 'quote']
const TAG_FOR = {
  heading: 'h2',
  paragraph: 'p',
  centered: 'p',
  colored: 'span',
  spoiler: 'span',
  box: 'div',
  quote: 'blockquote',
}

// 从 contenteditable 节点读出文本，<br>/块级元素 → \n
function readText(node) {
  let s = ''
  for (const n of node.childNodes) {
    if (n.nodeType === 3) s += n.textContent
    else if (n.nodeName === 'BR') s += '\n'
    else if (n.nodeName === 'DIV' || n.nodeName === 'P') s += '\n' + readText(n)
    else s += readText(n)
  }
  return s.replace(/^\n+/, '')
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// 内联可编辑文本：仅在挂载时写入初始值，之后不受 state 回写影响（避免光标跳动）
// 自动增高输入框：内容越多越高，避免文字被挡住
function GrowInput({ value = '', onChange, style, className, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.max(el.scrollHeight, 40) + 'px'
  }, [value])
  return (
    <textarea
      ref={ref}
      rows={1}
      className={'grow-input' + (className ? ' ' + className : '')}
      value={value}
      onChange={onChange}
      style={style}
      {...rest}
    />
  )
}

function EditableText({ as = 'div', className, value, onChange }) {
  const ref = useRef(null)
  const mounted = useRef(false)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      if (ref.current) ref.current.textContent = value
    }
    // 仅在首次挂载写入；后续编辑由 DOM 保真
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return React.createElement(as, {
    ref,
    className,
    contentEditable: true,
    suppressContentEditableWarning: true,
    onInput: (e) => onChange(readText(e.currentTarget)),
  })
}

// 信封信件内容编辑器：多段（\n 分隔）可编辑，初始按行写入 <br>
function EnvelopeLetter({ value, onChange }) {
  const ref = useRef(null)
  const mounted = useRef(false)
  useEffect(() => {
    if (!ref.current) return
    // 从输入框等外部改动时同步信纸显示；正在编辑时不打断光标
    const current = readText(ref.current)
    if ((value || '') !== current) {
      const html = (value || '').split('\n').map((l) => escapeHtml(l)).join('<br>\n')
      ref.current.innerHTML = html || '<br>'
    }
  }, [value])
  return React.createElement('div', {
    ref,
    contentEditable: true,
    suppressContentEditableWarning: true,
    style: { outline: 'none' },
    onInput: (e) => onChange(readText(e.currentTarget)),
  })
}

/* ---------- 便利贴（三种风格，文字可编辑） ---------- */
function StickyEditor({ comp, cls, onUpdate }) {
  const variant = comp.variant || 'ruled'
  const setVariant = (v) => onUpdate(comp.id, { variant: v })
  const editor = (
    <EnvelopeLetter
      value={comp.text || ''}
      onChange={(t) => onUpdate(comp.id, { text: t })}
    />
  )
  let body
  if (variant === 'grid') {
    body = (
      <div className="note-grid-wrapper">
        <div className="note-grid">{editor}</div>
      </div>
    )
  } else if (variant === 'yellow') {
    body = (
      <div className="sticky-note note-yellow">
        <div className="note-tape-white"></div>
        {editor}
      </div>
    )
  } else {
    body = (
      <div className="sticky-note note-ruled">
        <div className="note-tape-brown"></div>
        {editor}
      </div>
    )
  }
  return (
    <div>
      {body}
      <div className="comp-controls">
        <label>
          风格{' '}
          <select value={variant} onChange={(e) => setVariant(e.target.value)}>
            <option value="ruled">线圈横线</option>
            <option value="grid">复古网格</option>
            <option value="yellow">米黄撕边</option>
          </select>
        </label>
      </div>
    </div>
  )
}

/* ---------- 聊天窗口（iMessage 风格，消息可左右切换 + 逐条编辑） ---------- */
function ChatEditor({ comp, onUpdate }) {
  const msgs = Array.isArray(comp.messages) ? comp.messages : []
  const set = (patch) => onUpdate(comp.id, patch)
  const setMsg = (i, patch) =>
    set({ messages: msgs.map((m, k) => (k === i ? { ...m, ...patch } : m)) })
  const addMsg = () => set({ messages: [...msgs, { side: 'left', text: '', sub: '' }] })
  const removeMsg = (i) => set({ messages: msgs.filter((_, k) => k !== i) })
  const moveMsg = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= msgs.length) return
    const next = [...msgs]
    ;[next[i], next[j]] = [next[j], next[i]]
    set({ messages: next })
  }

  const avatar = comp.avatar || 'https://picsum.photos/seed/aoavatar/100/100'
  const name = comp.name || '测试'
  const status = comp.status || 'Online'
  const time = comp.time || '今天 18:51'
  const inputText = comp.inputText || 'iMessage 信息'

  return (
    <div>
      <div className="wa-ios-wrapper">
        <table className="wa-ios-header-table">
          <tbody>
            <tr>
              <td className="td-back">‹</td>
              <td className="td-avatar">
                <img className="wa-ios-avatar-img" src={avatar} alt="avatar" />
              </td>
              <td className="td-info">
                <div className="wa-ios-name">{name}</div>
                <div className="wa-ios-status">{status}</div>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="wa-ios-chat wa-clearfix">
          <div className="wa-ios-center-time">
            {inputText}
            <br />
            {time}
          </div>
          {msgs
            .filter((m) => m && (m.text || '').trim())
            .map((m, i) => (
              <div key={i} className="wa-ios-msg-group wa-clearfix">
                <div className={'wa-ios-msg ' + (m.side === 'left' ? 'wa-ios-left' : 'wa-ios-right')}>
                  {m.text}
                </div>
                {m.sub ? <div className="wa-ios-subtext-right">{m.sub}</div> : null}
              </div>
            ))}
        </div>
        <div className="wa-ios-footer">
          <div className="wa-ios-input-box">{inputText}</div>
        </div>
      </div>

      <div className="comp-controls">
        <label>
          名字{' '}
          <GrowInput value={comp.name || ''} placeholder="测试" onChange={(e) => set({ name: e.target.value })}  />
        </label>
        <label>
          状态{' '}
          <GrowInput value={comp.status || ''} placeholder="Online" onChange={(e) => set({ status: e.target.value })}  />
        </label>
        <label>
          头像URL{' '}
          <GrowInput value={comp.avatar || ''} placeholder="https://…" onChange={(e) => set({ avatar: e.target.value })}  />
        </label>
        <label>
          时间{' '}
          <GrowInput value={comp.time || ''} placeholder="今天 18:51" onChange={(e) => set({ time: e.target.value })}  />
        </label>
        <label>
          输入框文字{' '}
          <GrowInput value={comp.inputText || ''} placeholder="iMessage 信息" onChange={(e) => set({ inputText: e.target.value })}  />
        </label>
      </div>

      <div style={{ marginTop: 6 }}>
        {msgs.map((m, i) => (
          <div key={i} className="chat-msg-row">
            <select value={m.side} onChange={(e) => setMsg(i, { side: e.target.value })} title="气泡位置">
              <option value="left">◀ 左</option>
              <option value="right">右 ▶</option>
            </select>
            <GrowInput className="chat-msg-input"
              value={m.text || ''}
              placeholder="消息内容"
              onChange={(e) => setMsg(i, { text: e.target.value })}
             />
            <input
              className="chat-msg-sub"
              type="text"
              value={m.sub || ''}
              placeholder="送达状态(可选)"
              onChange={(e) => setMsg(i, { sub: e.target.value })}
            />
            <button type="button" className="btn" title="上移" onClick={() => moveMsg(i, -1)}>↑</button>
            <button type="button" className="btn" title="下移" onClick={() => moveMsg(i, 1)}>↓</button>
            <button type="button" className="btn danger" title="删除" onClick={() => removeMsg(i)}>✕</button>
          </div>
        ))}
        <button type="button" className="btn" style={{ marginTop: 6 }} onClick={addMsg}>
          ＋ 加一条消息
        </button>
      </div>
    </div>
  )
}

/* ---------- 游戏对话（背景立绘 + 逐句点击推进） ---------- */
function GalgameEditor({ comp, onUpdate }) {
  const lines = Array.isArray(comp.lines) ? comp.lines : []
  const visible = lines.filter((t) => t.trim())
  const set = (patch) => onUpdate(comp.id, patch)
  const setLine = (i, t) => set({ lines: lines.map((l, k) => (k === i ? t : l)) })
  const addLine = () => set({ lines: [...lines, ''] })
  const removeLine = (i) => set({ lines: lines.filter((_, k) => k !== i) })
  const moveLine = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= lines.length) return
    const next = [...lines]
    ;[next[i], next[j]] = [next[j], next[i]]
    set({ lines: next })
  }
  const bg = comp.bg || 'https://picsum.photos/seed/aobg/600/400'
  const name = comp.name || '角色名'

  return (
    <div>
      <div className="galgame-box">
        <img className="galgame-bg-img" src={bg} alt="Galgame BG" />
        <div className="galgame-dialogue-area">
          <div className="galgame-name">{name}</div>
          {visible.map((t, i) =>
            i === visible.length - 1 ? (
              <div key={i} className="galgame-last-line">{t}</div>
            ) : (
              <div
                key={i}
                style={{
                  color: '#fff', fontSize: '0.88em', lineHeight: 1.4,
                  cursor: 'pointer', marginTop: i ? 6 : 0,
                }}
              >
                {t}
                <span style={{ float: 'right', color: '#aaa', fontSize: '0.7em', marginLeft: 5 }}>▼</span>
              </div>
            )
          )}
          {!visible.length && <div className="galgame-last-line">（在下方输入台词）</div>}
        </div>
      </div>

      <div className="comp-controls">
        <label>
          角色名{' '}
          <GrowInput value={comp.name || ''} placeholder="名字依" onChange={(e) => set({ name: e.target.value })}  />
        </label>
        <label>
          背景图URL{' '}
          <GrowInput value={comp.bg || ''} placeholder="https://…" onChange={(e) => set({ bg: e.target.value })}  />
        </label>
      </div>

      <div style={{ marginTop: 6 }}>
        {lines.map((t, i) => (
          <div key={i} className="chat-msg-row">
            <GrowInput className="chat-msg-input"
              value={t}
              placeholder={'第' + (i + 1) + '句台词'}
              onChange={(e) => setLine(i, e.target.value)}
             />
            <button type="button" className="btn" title="上移" onClick={() => moveLine(i, -1)}>↑</button>
            <button type="button" className="btn" title="下移" onClick={() => moveLine(i, 1)}>↓</button>
            <button type="button" className="btn danger" title="删除" onClick={() => removeLine(i)}>✕</button>
          </div>
        ))}
        <button type="button" className="btn" style={{ marginTop: 6 }} onClick={addLine}>
          ＋ 加一句台词
        </button>
      </div>
    </div>
  )
}

/* ---------- 朋友圈（微信朋友圈风格卡片） ---------- */
function MomentsEditor({ comp, onUpdate }) {
  const replies = Array.isArray(comp.replies) ? comp.replies : []
  const visible = replies.filter((r) => r && (r.text || '').trim())
  const set = (patch) => onUpdate(comp.id, patch)
  const setReply = (i, patch) => set({ replies: replies.map((r, k) => (k === i ? { ...r, ...patch } : r)) })
  const addReply = () => set({ replies: [...replies, { who: '', text: '' }] })
  const removeReply = (i) => set({ replies: replies.filter((_, k) => k !== i) })
  const moveReply = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= replies.length) return
    const next = [...replies]
    ;[next[i], next[j]] = [next[j], next[i]]
    set({ replies: next })
  }
  const avatar = comp.avatar || 'https://picsum.photos/seed/aoavatar/80/80'

  return (
    <div>
      <div className="moments-card">
        <div className="moments-head">
          <img className="moments-avatar" src={avatar} alt="avatar" />
          <div className="moments-meta">
            <div className="moments-name">{comp.name || '名字'}</div>
            <div className="moments-time">{comp.time || '昨天 14:32'}</div>
          </div>
        </div>
        <div className="moments-text">{comp.text || ''}</div>
        {comp.photo ? (
          <img className="moments-photo" src={comp.photo} alt="photo" />
        ) : null}
        <div className="moments-actions">
          <span className="moments-like">♥ {comp.likes || ''}</span>
          <span className="moments-comment">评论</span>
        </div>
        {visible.length > 0 && (
          <div className="moments-replies">
            {visible.map((r, i) => (
              <div key={i} className="moments-reply">
                <span className="moments-reply-who">{r.who || ''}：</span>
                {r.text}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="comp-controls">
        <label>
          名字{' '}
          <GrowInput value={comp.name || ''} placeholder="林晚" onChange={(e) => set({ name: e.target.value })}  />
        </label>
        <label>
          头像URL{' '}
          <GrowInput value={comp.avatar || ''} placeholder="https://…" onChange={(e) => set({ avatar: e.target.value })}  />
        </label>
        <label>
          时间{' '}
          <GrowInput value={comp.time || ''} placeholder="昨天 14:32" onChange={(e) => set({ time: e.target.value })}  />
        </label>
        <label>
          点赞数{' '}
          <GrowInput value={comp.likes || ''} placeholder="12" onChange={(e) => set({ likes: e.target.value })}  />
        </label>
        <label>
          配图URL{' '}
          <GrowInput value={comp.photo || ''} placeholder="https://…（可空）" onChange={(e) => set({ photo: e.target.value })}  />
        </label>
      </div>
      <div style={{ marginTop: 6 }}>
        <GrowInput className="chat-msg-input"
          style={{ width: '100%', minHeight: 48 }}
          value={comp.text || ''}
          placeholder="朋友圈正文…"
          onChange={(e) => set({ text: e.target.value })}
         />
      </div>
      <div style={{ marginTop: 6 }}>
        {replies.map((r, i) => (
          <div key={i} className="chat-msg-row">
            <input
              className="chat-msg-sub"
              style={{ width: 90 }}
              type="text"
              value={r.who || ''}
              placeholder="回复人"
              onChange={(e) => setReply(i, { who: e.target.value })}
            />
            <GrowInput className="chat-msg-input"
              value={r.text || ''}
              placeholder="回复内容"
              onChange={(e) => setReply(i, { text: e.target.value })}
             />
            <button type="button" className="btn" title="上移" onClick={() => moveReply(i, -1)}>↑</button>
            <button type="button" className="btn" title="下移" onClick={() => moveReply(i, 1)}>↓</button>
            <button type="button" className="btn danger" title="删除" onClick={() => removeReply(i)}>✕</button>
          </div>
        ))}
        <button type="button" className="btn" style={{ marginTop: 6 }} onClick={addReply}>
          ＋ 加一条回复
        </button>
      </div>
    </div>
  )
}

/* ---------- 论坛体（BBS 帖子风格） ---------- */
function ForumEditor({ comp, onUpdate }) {
  const replies = Array.isArray(comp.replies) ? comp.replies : []
  const set = (patch) => onUpdate(comp.id, patch)
  const setReply = (i, patch) => set({ replies: replies.map((r, k) => (k === i ? { ...r, ...patch } : r)) })
  const addReply = () => set({ replies: [...replies, { user: '', time: '', text: '' }] })
  const removeReply = (i) => set({ replies: replies.filter((_, k) => k !== i) })
  const moveReply = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= replies.length) return
    const next = [...replies]
    ;[next[i], next[j]] = [next[j], next[i]]
    set({ replies: next })
  }
  const avatar = comp.avatar || 'https://picsum.photos/seed/aoavatar/72/72'

  return (
    <div>
      <div className="forum-post">
        <div className="forum-head">
          <img className="forum-avatar" src={avatar} alt="avatar" />
          <div className="forum-userbox">
            <div className="forum-username">{comp.username || '楼主'}</div>
            <div className="forum-time">{comp.time || '发表于 2026-08-19 02:00'}</div>
          </div>
          <span className="forum-floor">楼主</span>
        </div>
        <div className="forum-title">{comp.title || ''}</div>
        <div className="forum-content">{comp.content || ''}</div>
        <div className="forum-replies">
          {replies.filter((r) => r && (r.text || '').trim()).map((r, i) => (
            <div key={i} className="forum-reply">
              <div className="forum-reply-head">
                <span className="forum-reply-user">{i + 1}楼 · {r.user || ''}</span>
                <span className="forum-reply-time">{r.time || ''}</span>
              </div>
              <div className="forum-reply-text">{r.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="comp-controls">
        <label>
          用户名{' '}
          <GrowInput value={comp.username || ''} placeholder="楼主ID" onChange={(e) => set({ username: e.target.value })}  />
        </label>
        <label>
          头像URL{' '}
          <GrowInput value={comp.avatar || ''} placeholder="https://…" onChange={(e) => set({ avatar: e.target.value })}  />
        </label>
        <label>
          时间{' '}
          <GrowInput value={comp.time || ''} placeholder="发表于 2026-08-19 02:00" onChange={(e) => set({ time: e.target.value })}  />
        </label>
      </div>
      <div style={{ marginTop: 6 }}>
        <GrowInput className="chat-msg-input"
          style={{ width: '100%' }}
          value={comp.title || ''}
          placeholder="帖子标题，如：【讨论】来聊聊…"
          onChange={(e) => set({ title: e.target.value })}
         />
        <GrowInput className="chat-msg-input"
          style={{ width: '100%', minHeight: 48, marginTop: 6 }}
          value={comp.content || ''}
          placeholder="帖子正文…"
          onChange={(e) => set({ content: e.target.value })}
         />
      </div>
      <div style={{ marginTop: 6 }}>
        {replies.map((r, i) => (
          <div key={i} className="chat-msg-row">
            <input
              className="chat-msg-sub"
              style={{ width: 84 }}
              type="text"
              value={r.user || ''}
              placeholder="ID"
              onChange={(e) => setReply(i, { user: e.target.value })}
            />
            <input
              className="chat-msg-sub"
              style={{ width: 80 }}
              type="text"
              value={r.time || ''}
              placeholder="时间"
              onChange={(e) => setReply(i, { time: e.target.value })}
            />
            <GrowInput className="chat-msg-input"
              value={r.text || ''}
              placeholder="回复内容"
              onChange={(e) => setReply(i, { text: e.target.value })}
             />
            <button type="button" className="btn" title="上移" onClick={() => moveReply(i, -1)}>↑</button>
            <button type="button" className="btn" title="下移" onClick={() => moveReply(i, 1)}>↓</button>
            <button type="button" className="btn danger" title="删除" onClick={() => removeReply(i)}>✕</button>
          </div>
        ))}
        <button type="button" className="btn" style={{ marginTop: 6 }} onClick={addReply}>
          ＋ 加一条回复
        </button>
      </div>
    </div>
  )
}

/* ---------- 打印机小票（悬停展开，模拟打印小票） ---------- */
function PrinterEditor({ comp, onUpdate }) {
  const rows = Array.isArray(comp.rows) ? comp.rows : []
  const set = (patch) => onUpdate(comp.id, patch)
  const setRow = (i, patch) => set({ rows: rows.map((r, k) => (k === i ? { ...r, ...patch } : r)) })
  const addRow = () => set({ rows: [...rows, { label: '', amount: '' }] })
  const removeRow = (i) => set({ rows: rows.filter((_, k) => k !== i) })
  const moveRow = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= rows.length) return
    const next = [...rows]
    ;[next[i], next[j]] = [next[j], next[i]]
    set({ rows: next })
  }
  const txt = (key, fallback) => comp[key] || fallback

  return (
    <div>
      <div className="printer-wrapper">
        <div className="printer-card">
          <div className="printer-header">
            <div className="printer-date-info">
              <div className="printer-date-title"><p>{txt('dateTitle', '8月20日 周四')}</p></div>
              <div className="printer-date-sub"><p>{txt('dateSub', '2026年')}</p></div>
            </div>
            <div className="printer-right-info">
              <div><p>{txt('rightLabel', '记录')}</p></div>
              <div className="printer-count"><p>{txt('count', '2')}</p></div>
            </div>
          </div>
          <div className="printer-status-bar"><p><span className="printer-loading-icon">↻</span> {txt('statusText', '点击为你打印小票...')}</p></div>
          <div className="printer-slot"></div>
        </div>
        <div className="receipt-paper">
          <div className="receipt-title"><p>{txt('receiptTitle', 'ANYLOG')}</p></div>
          <div className="receipt-subtitle"><p>{txt('receiptSubtitle', '记录小票')}</p></div>
          <div className="receipt-divider"></div>
          <table className="receipt-table"><tbody><tr>
            <td>日期</td>
            <td className="amount">{txt('dateRow', '2026年8月20日 星期四')}</td>
          </tr></tbody></table>
          <div className="receipt-divider"></div>
          <table className="receipt-table"><tbody>
            {rows.filter((r) => r && (r.label || '').trim()).map((r, i) => (
              <tr key={i}>
                <td>{r.label}</td>
                <td className="amount">{r.amount || ''}</td>
              </tr>
            ))}
          </tbody></table>
          <div className="receipt-divider"></div>
          <table className="receipt-table"><tbody><tr>
            <td>合计</td>
            <td className="amount">{txt('total', '')}</td>
          </tr></tbody></table>
          <div className="receipt-divider"></div>
          <div className="receipt-barcode-box">
            <div className="receipt-barcode-lines"></div>
            <div className="receipt-barcode-num"><p>{txt('barcodeNum', '')}</p></div>
          </div>
          <div className="receipt-subtitle"><p>{txt('footer', '* KEEP THIS RECEIPT FOR YOUR MEMORY *')}</p></div>
        </div>
        <div className="receipt-paper-jagged"></div>
      </div>

      <div className="comp-controls">
        <label>日期 <GrowInput value={comp.dateTitle || ''} placeholder="8月20日 周四" onChange={(e) => set({ dateTitle: e.target.value })}  /></label>
        <label>年份 <GrowInput value={comp.dateSub || ''} placeholder="2026年" onChange={(e) => set({ dateSub: e.target.value })}  /></label>
        <label>右上标签 <GrowInput value={comp.rightLabel || ''} placeholder="记录" onChange={(e) => set({ rightLabel: e.target.value })}  /></label>
        <label>计数 <GrowInput value={comp.count || ''} placeholder="2" onChange={(e) => set({ count: e.target.value })}  /></label>
        <label>状态提示 <GrowInput value={comp.statusText || ''} placeholder="点击为你打印小票..." onChange={(e) => set({ statusText: e.target.value })}  /></label>
      </div>
      <div className="comp-controls">
        <label>小票标题 <GrowInput value={comp.receiptTitle || ''} placeholder="ANYLOG" onChange={(e) => set({ receiptTitle: e.target.value })}  /></label>
        <label>副标题 <GrowInput value={comp.receiptSubtitle || ''} placeholder="记录小票" onChange={(e) => set({ receiptSubtitle: e.target.value })}  /></label>
        <label>日期行 <GrowInput value={comp.dateRow || ''} placeholder="2026年8月20日 星期四" onChange={(e) => set({ dateRow: e.target.value })}  /></label>
        <label>合计 <GrowInput value={comp.total || ''} placeholder="2 条记录" onChange={(e) => set({ total: e.target.value })}  /></label>
        <label>条形码号 <GrowInput value={comp.barcodeNum || ''} placeholder="NO. 20260820" onChange={(e) => set({ barcodeNum: e.target.value })}  /></label>
        <label>页脚 <GrowInput value={comp.footer || ''} placeholder="* KEEP THIS RECEIPT ..." onChange={(e) => set({ footer: e.target.value })}  /></label>
      </div>
      <div style={{ marginTop: 6 }}>
        {rows.map((r, i) => (
          <div key={i} className="chat-msg-row">
            <GrowInput className="chat-msg-input" value={r.label || ''} placeholder="项目（如 08:14 💤 睡眠记录）" onChange={(e) => setRow(i, { label: e.target.value })}  />
            <input className="chat-msg-sub" type="text" value={r.amount || ''} placeholder="数值" onChange={(e) => setRow(i, { amount: e.target.value })} />
            <button type="button" className="btn" title="上移" onClick={() => moveRow(i, -1)}>↑</button>
            <button type="button" className="btn" title="下移" onClick={() => moveRow(i, 1)}>↓</button>
            <button type="button" className="btn danger" title="删除" onClick={() => removeRow(i)}>✕</button>
          </div>
        ))}
        <button type="button" className="btn" style={{ marginTop: 6 }} onClick={addRow}>
          ＋ 加一条记录
        </button>
      </div>
    </div>
  )
}

/* ---------- 报纸剪报（竖排明朝体复古报纸） ---------- */
function NewspaperEditor({ comp, onUpdate }) {
  const barTags = Array.isArray(comp.barTags) ? comp.barTags : []
  const barPlain = Array.isArray(comp.barPlain) ? comp.barPlain : []
  const paras = Array.isArray(comp.paragraphs) ? comp.paragraphs : []
  const set = (patch) => onUpdate(comp.id, patch)
  const txt = (key, fallback) => comp[key] || fallback

  const editList = (key, list, placeholder) => (
    <div style={{ marginTop: 6 }}>
      {list.map((v, i) => (
        <div key={i} className="chat-msg-row">
          <GrowInput className="chat-msg-input"
            value={v || ''}
            placeholder={placeholder}
            onChange={(e) => {
              const next = [...list]
              next[i] = e.target.value
              set({ [key]: next })
            }}
           />
          <button type="button" className="btn danger" title="删除" onClick={() => set({ [key]: list.filter((_, k) => k !== i) })}>✕</button>
        </div>
      ))}
      <button type="button" className="btn" style={{ marginTop: 4 }} onClick={() => set({ [key]: [...list, ''] })}>
        ＋ 加一项
      </button>
    </div>
  )

  return (
    <div>
      <div className="np-card">
        <div className="np-head-title"><p>{txt('headTitle', '東岸上流週報')}</p></div>
        <table className="np-bar-table"><tbody><tr>
          {barTags.map((t, i) => <td key={'t' + i}><span className="np-tag">{t}</span></td>)}
          {barPlain.map((t, i) => <td key={'p' + i}>{t}</td>)}
        </tr></tbody></table>
        <div className="np-main-title"><p>{txt('mainTitle', '')}</p></div>
        <div className="np-sub-title"><p>{txt('subTitle', '')}</p></div>
        <table className="np-meta-table"><tbody><tr>
          <td>{txt('metaLeft', '')}</td>
          <td>{txt('metaRight', '')}</td>
        </tr></tbody></table>
        <div className="np-body">
          {paras.filter((p) => (p || '').trim()).map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {comp.imgSrc ? (
          <div className="np-img-frame">
            <p><img src={comp.imgSrc} alt={comp.imgAlt || ''} /></p>
            {comp.imgCaption ? <div className="np-img-caption"><p>{comp.imgCaption}</p></div> : null}
          </div>
        ) : null}
      </div>

      <div className="comp-controls">
        <label>报头 <GrowInput value={comp.headTitle || ''} placeholder="東岸上流週報" onChange={(e) => set({ headTitle: e.target.value })}  /></label>
        <label>主标题 <GrowInput value={comp.mainTitle || ''} placeholder="主标题" onChange={(e) => set({ mainTitle: e.target.value })}  /></label>
        <label>副标题 <GrowInput value={comp.subTitle || ''} placeholder="副标题" onChange={(e) => set({ subTitle: e.target.value })}  /></label>
        <label>撰稿 <GrowInput value={comp.metaLeft || ''} placeholder="特約撰稿：…" onChange={(e) => set({ metaLeft: e.target.value })}  /></label>
        <label>日期 <GrowInput value={comp.metaRight || ''} placeholder="2026年8月18日" onChange={(e) => set({ metaRight: e.target.value })}  /></label>
      </div>
      <div className="comp-controls">
        <label>图片地址 <GrowInput value={comp.imgSrc || ''} placeholder="https://…（可空）" onChange={(e) => set({ imgSrc: e.target.value })}  /></label>
        <label>图片说明 <GrowInput value={comp.imgCaption || ''} placeholder="图注（可空）" onChange={(e) => set({ imgCaption: e.target.value })}  /></label>
      </div>
      <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text-2)' }}>报头栏标签（带底色）：</div>
      {editList('barTags', barTags, '如 VOL. CXIV')}
      <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text-2)' }}>报头栏普通文字：</div>
      {editList('barPlain', barPlain, '如 2026')}
      <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text-2)' }}>正文段落：</div>
      {paras.map((p, i) => (
        <div key={i} className="chat-msg-row">
          <GrowInput className="chat-msg-input"
            value={p || ''}
            placeholder="段落正文"
            onChange={(e) => {
              const next = [...paras]
              next[i] = e.target.value
              set({ paragraphs: next })
            }}
           />
          <button type="button" className="btn" title="上移" onClick={() => {
            if (i === 0) return
            const next = [...paras]
            ;[next[i - 1], next[i]] = [next[i], next[i - 1]]
            set({ paragraphs: next })
          }}>↑</button>
          <button type="button" className="btn" title="下移" onClick={() => {
            if (i === paras.length - 1) return
            const next = [...paras]
            ;[next[i + 1], next[i]] = [next[i], next[i + 1]]
            set({ paragraphs: next })
          }}>↓</button>
          <button type="button" className="btn danger" title="删除" onClick={() => set({ paragraphs: paras.filter((_, k) => k !== i) })}>✕</button>
        </div>
      ))}
      <button type="button" className="btn" style={{ marginTop: 6 }} onClick={() => set({ paragraphs: [...paras, ''] })}>
        ＋ 加一段正文
      </button>
    </div>
  )
}

/* ---------- 左侧组件库（按分类分组） ---------- */
/* ---------- 圣诞贺卡（<details> 点击展开，内页祝福文字可编辑） ---------- */
const XMAS_TREE_PRESETS = [
  { label: '立体', url: 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Christmas%20tree/3D/christmas_tree_3d.png' },
  { label: '手绘', url: 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Christmas%20tree/Color/christmas_tree_color.svg' },
  { label: '简约', url: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f384.svg' },
]
function XmasEditor({ comp, onUpdate }) {
  const paras = Array.isArray(comp.paragraphs) ? comp.paragraphs : []
  const set = (patch) => onUpdate(comp.id, patch)
  const txt = (key, fallback) => comp[key] || fallback
  return (
    <div>
      <details className="xmas-card xmas-edit">
        <summary>
          <div className="xmas-paper">
          <div className="xmas-paper-note">{txt('paperTop', '"With you here, I am merry."')}</div>
          <div className="xmas-cover">
            <span className="xmas-corner-star st-tl">✦</span>
            <span className="xmas-corner-star st-tr">✦</span>
            <span className="xmas-corner-star st-bl">✦</span>
            <span className="xmas-corner-star st-br">✦</span>
            <div className="xmas-snows">{['❄','❅','❆','❄','❅','❆','❄','❅','❆','❄','❅','❆','❄','❅'].map((f, i) => <span key={i} className="xmas-snow">{f}</span>)}</div>
            <div className="xmas-globe-wrap">
              <div className="xmas-globe">
                <div className="xmas-globe-flakes">{['❄', '❅', '✦', '❄', '❅', '✦', '❄', '✦', '❅', '❄'].map((f, i) => <span key={i} className="xmas-globe-flake">{f}</span>)}</div>
                <div className="xmas-globe-sparks">{['✦','✦','✦','✦','✦','✦','✦'].map((s, i) => <span key={i} className="xmas-globe-spark">{s}</span>)}</div>
                <div className="xmas-globe-tree">
                  <div className="xmas-globe-tree-l1" />
                  <div className="xmas-globe-tree-l2" />
                  <div className="xmas-globe-tree-l3" />
                </div>
                <div className="xmas-globe-gifts">🎁</div>
                <div className="xmas-globe-gifts-r">🧸</div>
                <div className="xmas-globe-snowground" />
              </div>
            </div>
            <div className="xmas-script">{txt('scriptTop', 'Merry')}<small>{txt('scriptBottom', 'Christmas')}</small></div>
            <div className="xmas-people">
              <div className="xmas-person">
                {comp.personAAvatar ? <img className="xmas-avatar" src={comp.personAAvatar} alt="" /> : <div className="xmas-avatar-fallback">🐱</div>}
                <div className="xmas-name">{txt('personAName', '')}</div>
              </div>
              <span className="xmas-amp">&amp;</span>
              <div className="xmas-person">
                {comp.personBAvatar ? <img className="xmas-avatar" src={comp.personBAvatar} alt="" /> : <div className="xmas-avatar-fallback">🐱</div>}
                <div className="xmas-name">{txt('personBName', '')}</div>
              </div>
            </div>
            <div className="xmas-cover-hint">{txt('coverHint', '点击打开贺卡 ✦')}</div>
          </div>
          <div className="xmas-paper-note2">{txt('paperBottom', 'They say, “Merry Christmas.” What I want to say to you is,')}</div>
          </div>
        </summary>
        <div className="xmas-inside">
          <div className="xmas-tree-stage">
            <div className="xmas-tree">
              <div className="xmas-tree-star">★</div>
              <div className="xmas-tree-balls" />
              <div className="xmas-tree-l1" />
              <div className="xmas-tree-l2" />
              <div className="xmas-tree-l3" />
              <div className="xmas-tree-trunk" />
            </div>
          </div>
          <div className="xmas-inside-title">{txt('insideTitle', '圣诞快乐')}</div>
          <div className="xmas-inside-text">
            {paras.filter((p) => (p || '').trim()).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="xmas-inside-sign">{txt('sign', '')}</div>
        </div>
      </details>

      <div className="comp-controls">
        <label>信纸顶部小字 <GrowInput value={comp.paperTop || ''} placeholder="Last time I saw you…" onChange={(e) => set({ paperTop: e.target.value })}  /></label>
        <label>信纸底部小字 <GrowInput value={comp.paperBottom || ''} placeholder="Figure 2. at Moscow…" onChange={(e) => set({ paperBottom: e.target.value })}  /></label>
        <label>手写标题上行 <GrowInput value={comp.scriptTop || ''} placeholder="Merry" onChange={(e) => set({ scriptTop: e.target.value })}  /></label>
        <label>手写标题下行 <GrowInput value={comp.scriptBottom || ''} placeholder="Christmas" onChange={(e) => set({ scriptBottom: e.target.value })}  /></label>
        <label>左名字 <GrowInput value={comp.personAName || ''} placeholder="风筝" onChange={(e) => set({ personAName: e.target.value })}  /></label>
        <label>左头像URL <GrowInput value={comp.personAAvatar || ''} placeholder="https://…" onChange={(e) => set({ personAAvatar: e.target.value })}  /></label>
        <label>右名字 <GrowInput value={comp.personBName || ''} placeholder="三月鲤" onChange={(e) => set({ personBName: e.target.value })}  /></label>
        <label>右头像URL <GrowInput value={comp.personBAvatar || ''} placeholder="https://…" onChange={(e) => set({ personBAvatar: e.target.value })}  /></label>
        <label>封面提示 <GrowInput value={comp.coverHint || ''} placeholder="点击打开贺卡 ✦" onChange={(e) => set({ coverHint: e.target.value })}  /></label>
        <label>内页标题 <GrowInput value={comp.insideTitle || ''} placeholder="圣诞快乐" onChange={(e) => set({ insideTitle: e.target.value })}  /></label>
        <label>落款 <GrowInput value={comp.sign || ''} placeholder="— from yn —" onChange={(e) => set({ sign: e.target.value })}  /></label>
      </div>
      <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-2)' }}>内页祝福文字：</div>
      {paras.map((p, i) => (
        <div key={i} className="chat-msg-row">
          <GrowInput className="chat-msg-input"
            value={p || ''}
            placeholder="写一句祝福…"
            onChange={(e) => {
              const next = [...paras]
              next[i] = e.target.value
              set({ paragraphs: next })
            }}
           />
          <button type="button" className="btn" title="上移" onClick={() => {
            if (i === 0) return
            const next = [...paras]; [next[i - 1], next[i]] = [next[i], next[i - 1]]
            set({ paragraphs: next })
          }}>↑</button>
          <button type="button" className="btn" title="下移" onClick={() => {
            if (i === paras.length - 1) return
            const next = [...paras]; [next[i + 1], next[i]] = [next[i], next[i + 1]]
            set({ paragraphs: next })
          }}>↓</button>
          <button type="button" className="btn danger" title="删除" onClick={() => set({ paragraphs: paras.filter((_, k) => k !== i) })}>✕</button>
        </div>
      ))}
      <button type="button" className="btn" style={{ marginTop: 6 }} onClick={() => set({ paragraphs: [...paras, ''] })}>
        ＋ 加一句祝福
      </button>
    </div>
  )
}

function Palette({ onDragStart, onDragEnd, onHome }) {
  return (
    <aside id="palette">
      <div className="palette-brand">
        <button className="back-home" onClick={onHome} title="返回首页">←</button>
        <span className="home-logo">ao</span>
        <span className="palette-brand-name">ao代码编辑</span>
      </div>
      <div id="palette-list">
        {PALETTE_CATS.map((cat) => {
          const items = PALETTE.filter((p) => p.cat === cat.key)
          if (!items.length) return null
          return (
            <div key={cat.key} className="palette-cat">
              <div className="palette-cat-title">{cat.name}</div>
              {items.map((p) => (
                <div
                  key={p.type}
                  className="palette-item"
                  draggable
                  onDragStart={(e) => onDragStart(e, p.type)}
                  onDragEnd={onDragEnd}
                >
                  <span className="ico"><ComponentIcon type={p.type} size={20} /></span>
                  <span>{p.name}</span>
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </aside>
  )
}

/* ---------- 中间画布中的单个组件 ---------- */
function ComponentItem({
  comp, index, onUpdate, onRemove, onDragStart, onDragOver, onDragEnd,
  isDragging, selected, onSelect,
}) {
  const cls = 'ws-' + comp.id
  const isText = EDITABLE.includes(comp.type)
  const [imgErr, setImgErr] = useState(false)
  return (
    <div
      className={'ws-item' + (isDragging ? ' dragging' : '') + (selected ? ' selected' : '')}
      draggable
      onDragStart={(e) => onDragStart(e, comp.id)}
      onDragOver={(e) => onDragOver(e, index)}
      onDragEnd={onDragEnd}
      onClick={(e) => { if (isText) { e.stopPropagation(); onSelect(comp.id) } }}
    >
      <div className="handle">⠿</div>
      <div className="del" title="删除" onClick={() => onRemove(comp.id)}>×</div>

      {comp.type === 'divider' && <hr className={cls} />}

      {comp.type === 'image' && (
        <div>
          {(() => {
            const src = (comp.src || '').trim()
            if (!src) return <div className="media-placeholder">在下方粘贴图片地址以预览</div>
            if (imgErr) return (
              <div className="media-placeholder" style={{ color: '#c0392b' }}>
                图片加载失败，请检查地址是否有效 / 是否被防盗链限制：<br />
                <span style={{ wordBreak: 'break-all', fontSize: 11 }}>{src}</span>
              </div>
            )
            return (
              <p className={cls}>
                <img
                  src={src}
                  alt=""
                  onError={() => setImgErr(true)}
                  onLoad={() => setImgErr(false)}
                  style={{ maxWidth: '100%', width: comp.width ? comp.width + 'px' : '', display: 'block', margin: '0 auto' }}
                />
              </p>
            )
          })()}
          <div className="comp-controls">
            <label>
              图片地址{' '}
              <GrowInput
                value={comp.src}
                placeholder="https://..."
                onChange={(e) => onUpdate(comp.id, { src: e.target.value })}
               />
            </label>
            <label>
              宽度{' '}
              <input
                type="number"
                value={comp.width}
                placeholder="如400"
                onChange={(e) => onUpdate(comp.id, { width: e.target.value })}
              />{' '}
              px
            </label>
          </div>
        </div>
      )}

      {comp.type === 'music' && (
        <div>
          <div className={cls + ' glass-music-card'}>
            <p>
              {comp.cover ? (
                <img src={comp.cover} alt={comp.title} className="album-cover" />
              ) : (
                <div className="album-cover media-placeholder" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#fff' }}>
                  封面
                </div>
              )}
            </p>
            <div className="music-info">
              <div className="music-title"><p>{comp.title || '歌曲名'}</p></div>
              <div className="music-artist"><p>{comp.artist || '歌手'}</p></div>
              {comp.src ? (
                <audio controls preload="metadata" crossOrigin="anonymous" src={comp.src} style={{ width: '100%', height: 32, marginTop: 4 }} />
              ) : (
                <div className="media-placeholder" style={{ fontSize: 10, marginTop: 4, color: '#fff' }}>请填写音频地址</div>
              )}
            </div>
          </div>
          <div className="comp-controls">
            <label>
              封面地址{' '}
              <GrowInput value={comp.cover} placeholder="https://.../cover.jpg" onChange={(e) => onUpdate(comp.id, { cover: e.target.value })}  />
            </label>
            <label>
              标题{' '}
              <GrowInput value={comp.title} placeholder="歌曲名" onChange={(e) => onUpdate(comp.id, { title: e.target.value })}  />
            </label>
            <label>
              艺术家{' '}
              <GrowInput value={comp.artist} placeholder="歌手" onChange={(e) => onUpdate(comp.id, { artist: e.target.value })}  />
            </label>
            <label>
              音频地址{' '}
              <GrowInput value={comp.src} placeholder="https://.../music.mp3" onChange={(e) => onUpdate(comp.id, { src: e.target.value })}  />
            </label>
          </div>
          <p className="media-tip">
            音频建议用 catbox.moe 等可直接外链的 mp3；AO3 支持音频播放，发布后读者可直接试听。
          </p>
        </div>
      )}

      {comp.type === 'envelope' && (
        <div>
          <details className={cls + ' envelope-wrapper'} open>
            <summary>
              <div className="envelope-back"></div>
              <div className="envelope-flap"></div>
              <div className="envelope-front"></div>
            </summary>
            <div className="envelope-letter">
              <div className="envelope-letter-content" lang="zh">
                <EnvelopeLetter
                  value={comp.text}
                  onChange={(t) => onUpdate(comp.id, { text: t })}
                />
              </div>
            </div>
          </details>
          <div className="comp-controls">
            <label>信件内容
              <GrowInput
                value={comp.text || ''}
                placeholder="亲爱的阁下：…（用换行分段）"
                onChange={(e) => onUpdate(comp.id, { text: e.target.value })}
              />
            </label>
          </div>
          <p style={{ textAlign: 'center', color: '#888', fontSize: 13, marginTop: 10 }}>
            ( 点击信封开启 / 再次点击收回 )
          </p>
        </div>
      )}

      {comp.type === 'sticky' && (
        <StickyEditor comp={comp} cls={cls} onUpdate={onUpdate} />
      )}

      {comp.type === 'chat' && (
        <ChatEditor comp={comp} onUpdate={onUpdate} />
      )}

      {comp.type === 'galgame' && (
        <GalgameEditor comp={comp} onUpdate={onUpdate} />
      )}

      {comp.type === 'moments' && (
        <MomentsEditor comp={comp} onUpdate={onUpdate} />
      )}

      {comp.type === 'forum' && (
        <ForumEditor comp={comp} onUpdate={onUpdate} />
      )}

      {comp.type === 'printer' && (
        <PrinterEditor comp={comp} onUpdate={onUpdate} />
      )}

      {comp.type === 'newspaper' && (
        <NewspaperEditor comp={comp} onUpdate={onUpdate} />
      )}

      {comp.type === 'xmas' && (
        <XmasEditor comp={comp} onUpdate={onUpdate} />
      )}

      {isText && (
        <EditableText
          as={TAG_FOR[comp.type]}
          className={cls + (comp.type === 'spoiler' ? ' spoiler-blur' : '')}
          value={comp.text}
          onChange={(t) => onUpdate(comp.id, { text: t })}
        />
      )}
    </div>
  )
}

/* ---------- 选中文字组件后浮出的格式工具栏（画布顶部） ---------- */
function FormatToolbar({ comp, onUpdate }) {
  if (!comp) return null
  if (!EDITABLE.includes(comp.type)) return null // 图片/音乐/分隔线无文字格式
  const set = (patch) => onUpdate(comp.id, patch)
  return (
    <div className="format-bar">
      <span className="fmt-label">已选中：{PALETTE.find((p) => p.type === comp.type)?.name}</span>
      <label>
        字体
        <select
          value={comp.fontFamily || ''}
          onChange={(e) => set({ fontFamily: e.target.value })}
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>
      </label>
      <label>
        字号
        <input
          type="number"
          min="1"
          value={comp.fontSize ? parseInt(comp.fontSize, 10) || '' : ''}
          onChange={(e) => set({ fontSize: e.target.value ? e.target.value + 'px' : '' })}
        />
        px
      </label>
      <label>
        颜色
        <input
          type="color"
          value={comp.color}
          onChange={(e) => set({ color: e.target.value })}
        />
      </label>
    </div>
  )
}

/* ---------- 右侧代码卡片 ---------- */
function CodePanel({ html, css }) {
  const [copied, setCopied] = useState({})
  const mark = (key, val) => {
    setCopied((c) => ({ ...c, [key]: val }))
    setTimeout(() => setCopied((c) => ({ ...c, [key]: false })), val === 'manual' ? 2500 : 1200)
  }
  // 三级回退：execCommand（移动端/微信最可靠）→ clipboard API → 选中提示手动复制
  const doCopy = (key, text) => {
    const el = document.getElementById(key === 'html' ? 'html-out' : 'css-out')
    // 1) 同步 execCommand：必须在用户手势调用栈内，移动端最稳
    try {
      if (el) {
        el.focus()
        el.select()
        if (el.setSelectionRange) el.setSelectionRange(0, text.length)
      }
      if (document.execCommand && document.execCommand('copy')) {
        if (el && el.blur) el.blur()
        mark(key, true)
        return
      }
    } catch (e) { /* 降到下一级 */ }
    // 2) 异步 clipboard API
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text)
        .then(() => { if (el && el.blur) el.blur(); mark(key, true) })
        .catch(() => mark(key, 'manual'))
      return
    }
    // 3) 兜底：保持选中，提示手动复制
    mark(key, 'manual')
  }
  return (
    <>
      <div className="code-card">
        <h3>
          HTML 代码{' '}
          <button className="copy-btn" onClick={() => doCopy('html', html)}>
            {copied.html === true ? '已复制 ✓' : copied.html === 'manual' ? '已选中·长按复制' : '复制'}
          </button>
        </h3>
        <textarea id="html-out" readOnly value={html} />
      </div>
      <div className="code-card">
        <h3>
          Workskin 代码 (CSS){' '}
          <button className="copy-btn" onClick={() => doCopy('css', css)}>
            {copied.css === true ? '已复制 ✓' : copied.css === 'manual' ? '已选中·长按复制' : '复制'}
          </button>
        </h3>
        <textarea id="css-out" readOnly value={css} />
      </div>
      <p className="tip">
        使用方法：<br />
        1. 把 <code>Workskin 代码</code> 粘贴到 AO3「皮肤 → 创建作品皮肤」的 CSS 框里并保存。<br />
        2. 把 <code>HTML 代码</code> 粘贴到作品编辑器的「HTML」模式里。<br />
        3. 发布时选择该作品皮肤即可生效。
      </p>
    </>
  )
}

/* ---------- 主应用 ---------- */
/* 首页示例：真实组件交互演示（用 generate 生成 HTML + 作用域 CSS，hover/点击即可试） */
function ExampleDemo({ ex }) {
  const comps = (ex.parts || []).map(([type, extra]) => makeComponent(type, extra || {}))
  const { html, preview } = generate(comps)
  const scoped = preview.replace(/#preview/g, '.ex-demo-' + ex.id)
  return (
    <div className={'ex-demo ex-demo-' + ex.id}>
      <style>{scoped}</style>
      <div className="ex-demo-inner" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}

/* 首页：鼠标移动闪光拖尾（原生 DOM，避免 React 频繁重渲染） */
function SparkleTrail() {
  const glowRef = useRef(null)
  const layerRef = useRef(null)
  useEffect(() => {
    const glow = glowRef.current
    const layer = layerRef.current
    if (!glow || !layer) return
    let tx = -300, ty = -300, cx = -300, cy = -300
    let lastX = -999, lastY = -999, raf = 0
    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      const dx = tx - lastX, dy = ty - lastY
      if (dx * dx + dy * dy > 900) {
        lastX = tx; lastY = ty
        const dot = document.createElement('span')
        dot.className = 'sparkle-heart'
        dot.textContent = Math.random() > 0.5 ? '♡' : '♥'
        dot.style.left = tx + 'px'
        dot.style.top = ty + 'px'
        dot.style.setProperty('--sc', (0.5 + Math.random() * 0.6).toFixed(2))
        dot.style.setProperty('--dx', ((Math.random() - 0.5) * 24).toFixed(0) + 'px')
        layer.appendChild(dot)
        setTimeout(() => dot.remove(), 850)
      }
    }
    const loop = () => {
      cx += (tx - cx) * 0.16
      cy += (ty - cy) * 0.16
      glow.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <>
      <div className="cursor-glow" ref={glowRef} />
      <div className="sparkle-layer" ref={layerRef} />
    </>
  )
}

/* ---------- 首页：单屏极简（Snog 风格），环绕示例入口 ---------- */
function Home({ onOpenExample, onStartBlank }) {
  // 环绕中心的示例卡片，按 id 匹配示例数据
  const orbit = [
    { ids: 'envelope', pos: 'oc-1' },
    { ids: 'newspaper', pos: 'oc-2' },
    { ids: 'chat', pos: 'oc-3' },
    { ids: 'galgame', pos: 'oc-4' },
    { ids: 'receipt', pos: 'oc-5' },
    { ids: 'moments', pos: 'oc-6' },
    { ids: 'xmas', pos: 'oc-7' },
  ]
  return (
    <div className="home">
      <SparkleTrail />
      <div className="home-corner-brand">ao代码编辑</div>
      <nav className="home-nav">
        <div className="home-brand"><span className="home-logo">ao</span><span>ao代码编辑</span></div>
        <div className="home-nav-links">
          <button className="home-nav-text" onClick={onStartBlank}>示例</button>
          <button className="home-cta" onClick={onStartBlank}>开始创作 ↗</button>
        </div>
      </nav>

      <section className="hero-single">
        <div className="hero-glow hero-glow-a" />
        <div className="hero-glow hero-glow-b" />

        <div className="orbit-wrap">
          {orbit.map(({ ids, pos }) => {
            const ex = EXAMPLES.find((e) => e.id === ids)
            if (!ex) return null
            return (
              <button key={ids} className={'orbit-card ' + pos} onClick={() => onOpenExample(ex)}>
                <div className="orbit-demo"><ExampleDemo ex={ex} /></div>
                <span className="orbit-label">{ex.title}</span>
              </button>
            )
          })}

          <div className="orbit-center">
            <p className="hero-eyebrow">AO3 WORKSKIN STUDIO</p>
            <h1 className="hero-title">
              Designing artifacts<br />that <em>feel alive.</em>
            </h1>
            <p className="hero-desc">
              把文字、信封、聊天窗和游戏对话，像搭积木一样拼起来。<br />
              不用懂代码，拖一拖、改一改，就能生成 AO3 可用的 HTML 与 Workskin。
            </p>
            <div className="hero-actions">
              <button className="home-cta big" onClick={onStartBlank}>开始创作 <span>↗</span></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ==================== 手机端布局 ==================== */
// 手机端首页：规整示例网格（参考图1：卡片阵列，不乱放）
function MobileHome({ onOpenExample, onStartBlank }) {
  // 音乐卡片和贺卡卡片排最前
  const first = ['music', 'xmas']
  const examples = [
    ...first.map((id) => EXAMPLES.find((e) => e.id === id)).filter(Boolean),
    ...EXAMPLES.filter((e) => !first.includes(e.id)),
  ]
  return (
    <div className="m-home">
      <div className="m-home-head">
        <p className="m-eyebrow">AO3 WORKSKIN STUDIO</p>
        <h1>Designing artifacts<br />that <em>feel alive.</em></h1>
        <p className="m-desc">
          把文字、信封、聊天窗和游戏对话，像搭积木一样拼起来。<br />
          不用懂代码，拖一拖、改一改，就能生成 AO3 可用的 HTML 与 Workskin。
        </p>
        <button className="m-primary" onClick={onStartBlank}>开始创作 ↗</button>
      </div>
      <div className="m-examples-title">示例模板 <span>{EXAMPLES.length} 个</span></div>
      <div className="m-examples-grid">
        {examples.map((ex) => (
          <button key={ex.id} className="m-ex-card" onClick={() => onOpenExample(ex)}>
            <div className="m-ex-thumb"><ExampleDemo ex={ex} /></div>
            <div className="m-ex-name">{ex.title}</div>
            <div className="m-ex-sub">{ex.subtitle}</div>
          </button>
        ))}
      </div>
      <div className="m-home-foot">AO3 Workskin 可视化编辑器</div>
    </div>
  )
}

// 手机端编辑器：上方编辑画布 + 下方代码（参考图2），无左侧拖拽栏
function MobileEditor({
  components, selectedId, html, css, selected,
  onSelect, onUpdate, onRemove, onHome, onAdd,
}) {
  const [tab, setTab] = useState('edit') // edit | code
  const [sheetOpen, setSheetOpen] = useState(false)
  const noop = () => {}
  const add = (type) => {
    if (onAdd) onAdd(type)
    setSheetOpen(false)
  }
  return (
    <div className="m-editor">
      <div className="m-topbar">
        <button className="m-back" onClick={onHome} title="返回首页">←</button>
        <span className="m-top-title">ao代码编辑</span>
        <button className="m-top-btn" onClick={() => setSheetOpen(true)}>添加组件</button>
        <button className="m-top-btn" onClick={() => setTab(tab === 'edit' ? 'code' : 'edit')}>
          {tab === 'edit' ? '浏览代码' : '返回编辑'}
        </button>
      </div>

      {tab === 'edit' ? (
        <div className="m-edit-area">
          <div id="preview" className="m-edit-scroll" onClick={() => onSelect(null)}>
            {components.length === 0 && (
              <div className="m-placeholder">点「添加组件」开始创作</div>
            )}
            {components.map((c, i) => (
              <ComponentItem
                key={c.id}
                comp={c}
                index={i}
                onUpdate={onUpdate}
                onRemove={onRemove}
                onDragStart={noop}
                onDragOver={noop}
                onDragEnd={noop}
                isDragging={false}
                selected={selectedId === c.id}
                onSelect={onSelect}
              />
            ))}
          </div>
          {selected && <FormatToolbar comp={selected} onUpdate={onUpdate} />}
        </div>
      ) : (
        <div className="m-code-area">
          <CodePanel html={html} css={css} />
        </div>
      )}

      {sheetOpen && (
        <div className="m-sheet-mask" onClick={() => setSheetOpen(false)}>
          <div className="m-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="m-sheet-head">
              <strong>添加组件</strong>
              <button onClick={() => setSheetOpen(false)}>✕</button>
            </div>
            {PALETTE_CATS.map((cat) => {
              const items = PALETTE.filter((p) => p.cat === cat.key)
              if (!items.length) return null
              return (
                <div key={cat.key} className="m-sheet-cat">
                  <div className="m-sheet-cat-title">{cat.name}</div>
                  <div className="m-sheet-items">
                    {items.map((p) => (
                      <button key={p.type} className="m-sheet-item" onClick={() => add(p.type)}>
                        <span className="m-sheet-item-ico"><ComponentIcon type={p.type} size={18} /></span>
                        <span>{p.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [view, setView] = useState('home')
  const [codeCollapsed, setCodeCollapsed] = useState(true)
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  const [components, setComponents] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [draggingId, setDraggingId] = useState(null)
  const [overIndex, setOverIndex] = useState(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const dragRef = useRef(null)

  const { html, css, preview } = generate(components)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const startBlank = () => {
    setComponents([])
    setSelectedId(null)
    setView('editor')
  }
  const openExample = (ex) => {
    const built = (ex.parts || []).map(([type, extra]) => makeComponent(type, extra || {}))
    setComponents(built)
    setSelectedId(null)
    setView('editor')
  }
  const goHome = () => {
    setView('home')
    setSelectedId(null)
  }

  const resetDrag = () => {
    dragRef.current = null
    setDraggingId(null)
    setOverIndex(null)
    setIsDragOver(false)
  }

  const addComponent = (type, index, extra = {}) => {
    const comp = makeComponent(type, extra)
    setComponents((prev) => {
      const next = [...prev]
      const i = index == null ? next.length : index
      next.splice(i, 0, comp)
      return next
    })
    setSelectedId(comp.id)
  }

  const updateComponent = (id, patch) => {
    setComponents((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  }

  const removeComponent = (id) => {
    setComponents((prev) => prev.filter((c) => c.id !== id))
    setSelectedId((cur) => (cur === id ? null : cur))
  }

  const moveComponent = (id, pos) => {
    setComponents((prev) => {
      const from = prev.findIndex((c) => c.id === id)
      if (from < 0) return prev
      const next = prev.filter((c) => c.id !== id)
      let p = pos == null ? next.length : pos
      if (from < p) p--
      if (p < 0) p = 0
      if (p > next.length) p = next.length
      next.splice(p, 0, prev[from])
      return next
    })
  }

  const onPaletteDragStart = (e, type) => {
    e.dataTransfer.setData('text/plain', type)
    e.dataTransfer.effectAllowed = 'copy'
    dragRef.current = { source: 'palette', type }
  }

  const onItemDragStart = (e, id) => {
    e.dataTransfer.setData('text/plain', 'move')
    e.dataTransfer.effectAllowed = 'move'
    dragRef.current = { source: 'move', id }
    setDraggingId(id)
  }

  const onItemDragOver = (e, index) => {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    const after = e.clientY > rect.top + rect.height / 2
    setOverIndex(after ? index + 1 : index)
  }

  const onCanvasDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const onCanvasDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setIsDragOver(false)
  }

  const onDrop = (e) => {
    e.preventDefault()
    const info = dragRef.current
    if (info) {
      if (info.source === 'palette') addComponent(info.type, overIndex)
      else if (info.source === 'move') moveComponent(info.id, overIndex)
    }
    resetDrag()
  }

  if (view === 'home') {
    return isMobile
      ? <MobileHome onOpenExample={openExample} onStartBlank={startBlank} />
      : <Home onOpenExample={openExample} onStartBlank={startBlank} />
  }

  if (isMobile) {
    return (
      <>
        <MobileEditor
          components={components}
          selectedId={selectedId}
          html={html}
          css={css}
          selected={components.find((c) => c.id === selectedId) || null}
          onSelect={setSelectedId}
          onUpdate={updateComponent}
          onRemove={removeComponent}
          onHome={goHome}
          onAdd={(type) => addComponent(type)}
        />
        <style>{preview}</style>
      </>
    )
  }

  return (
    <div className="app">
      <main>
        <Palette onDragStart={onPaletteDragStart} onDragEnd={resetDrag} onHome={goHome} />

        <section id="canvas">
          <div className="canvas-bar">
            <FormatToolbar
              comp={components.find((c) => c.id === selectedId) || null}
              onUpdate={updateComponent}
            />
            <span className="hint">点击文字组件可选中并调整字体 / 字号 / 颜色</span>
            {codeCollapsed && (
              <button className="btn code-open" onClick={() => setCodeCollapsed(false)} title="展开代码面板">
                &lt; 代码
              </button>
            )}
            <button className="btn danger" onClick={() => setComponents([])}>
              清空画布
            </button>
          </div>
          <div
            id="preview"
            className={'dropzone' + (isDragOver ? ' drag-over' : '')}
            onDragOver={onCanvasDragOver}
            onDragLeave={onCanvasDragLeave}
            onDrop={onDrop}
            onClick={() => setSelectedId(null)}
          >
            {components.length === 0 && (
              <div className="placeholder">把左侧组件拖到这里 ↓</div>
            )}
            {components.map((c, i) => (
              <ComponentItem
                key={c.id}
                comp={c}
                index={i}
                onUpdate={updateComponent}
                onRemove={removeComponent}
                onDragStart={onItemDragStart}
                onDragOver={onItemDragOver}
                onDragEnd={resetDrag}
                isDragging={draggingId === c.id}
                selected={selectedId === c.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>
        </section>

        {!codeCollapsed && (
          <aside id="code">
            <button className="code-collapse" onClick={() => setCodeCollapsed(true)} title="收起代码面板">
              代码 ›
            </button>
            <CodePanel html={html} css={css} />
          </aside>
        )}
      </main>
      <style>{preview}</style>
    </div>
  )
}
