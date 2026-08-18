import React, { useState, useRef, useEffect } from 'react'
import { PALETTE, PALETTE_CATS, DEFAULT_TEXT, STYLE_DEFAULTS, FONT_OPTIONS, generate } from './generate'

let idCounter = 0
const newId = () => ++idCounter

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
    if (!mounted.current && ref.current) {
      mounted.current = true
      const html = (value || '').split('\n').map((l) => escapeHtml(l)).join('<br>\n')
      ref.current.innerHTML = html || '<br>'
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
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

  const avatar = comp.avatar || 'https://via.placeholder.com/100'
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
          <input type="text" value={comp.name || ''} placeholder="测试" onChange={(e) => set({ name: e.target.value })} />
        </label>
        <label>
          状态{' '}
          <input type="text" value={comp.status || ''} placeholder="Online" onChange={(e) => set({ status: e.target.value })} />
        </label>
        <label>
          头像URL{' '}
          <input type="text" value={comp.avatar || ''} placeholder="https://…" onChange={(e) => set({ avatar: e.target.value })} />
        </label>
        <label>
          时间{' '}
          <input type="text" value={comp.time || ''} placeholder="今天 18:51" onChange={(e) => set({ time: e.target.value })} />
        </label>
        <label>
          输入框文字{' '}
          <input type="text" value={comp.inputText || ''} placeholder="iMessage 信息" onChange={(e) => set({ inputText: e.target.value })} />
        </label>
      </div>

      <div style={{ marginTop: 6 }}>
        {msgs.map((m, i) => (
          <div key={i} className="chat-msg-row">
            <select value={m.side} onChange={(e) => setMsg(i, { side: e.target.value })} title="气泡位置">
              <option value="left">◀ 左</option>
              <option value="right">右 ▶</option>
            </select>
            <textarea
              className="chat-msg-input"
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
  const bg = comp.bg || 'https://via.placeholder.com/600x400'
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
          <input type="text" value={comp.name || ''} placeholder="名字依" onChange={(e) => set({ name: e.target.value })} />
        </label>
        <label>
          背景图URL{' '}
          <input type="text" value={comp.bg || ''} placeholder="https://…" onChange={(e) => set({ bg: e.target.value })} />
        </label>
      </div>

      <div style={{ marginTop: 6 }}>
        {lines.map((t, i) => (
          <div key={i} className="chat-msg-row">
            <textarea
              className="chat-msg-input"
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
  const avatar = comp.avatar || 'https://via.placeholder.com/80'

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
          <input type="text" value={comp.name || ''} placeholder="林晚" onChange={(e) => set({ name: e.target.value })} />
        </label>
        <label>
          头像URL{' '}
          <input type="text" value={comp.avatar || ''} placeholder="https://…" onChange={(e) => set({ avatar: e.target.value })} />
        </label>
        <label>
          时间{' '}
          <input type="text" value={comp.time || ''} placeholder="昨天 14:32" onChange={(e) => set({ time: e.target.value })} />
        </label>
        <label>
          点赞数{' '}
          <input type="text" value={comp.likes || ''} placeholder="12" onChange={(e) => set({ likes: e.target.value })} />
        </label>
        <label>
          配图URL{' '}
          <input type="text" value={comp.photo || ''} placeholder="https://…（可空）" onChange={(e) => set({ photo: e.target.value })} />
        </label>
      </div>
      <div style={{ marginTop: 6 }}>
        <textarea
          className="chat-msg-input"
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
            <input
              className="chat-msg-input"
              type="text"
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
  const avatar = comp.avatar || 'https://via.placeholder.com/72'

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
          <input type="text" value={comp.username || ''} placeholder="楼主ID" onChange={(e) => set({ username: e.target.value })} />
        </label>
        <label>
          头像URL{' '}
          <input type="text" value={comp.avatar || ''} placeholder="https://…" onChange={(e) => set({ avatar: e.target.value })} />
        </label>
        <label>
          时间{' '}
          <input type="text" value={comp.time || ''} placeholder="发表于 2026-08-19 02:00" onChange={(e) => set({ time: e.target.value })} />
        </label>
      </div>
      <div style={{ marginTop: 6 }}>
        <input
          className="chat-msg-input"
          style={{ width: '100%' }}
          type="text"
          value={comp.title || ''}
          placeholder="帖子标题，如：【讨论】来聊聊…"
          onChange={(e) => set({ title: e.target.value })}
        />
        <textarea
          className="chat-msg-input"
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
            <input
              className="chat-msg-input"
              type="text"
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

/* ---------- 左侧组件库（按分类分组） ---------- */
function Palette({ onDragStart, onDragEnd }) {
  return (
    <aside id="palette">
      <h2>组件库 · 拖到中间画布</h2>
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
                  <span className="ico">{p.ico}</span>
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
              <input
                type="text"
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
              <input type="text" value={comp.cover} placeholder="https://.../cover.jpg" onChange={(e) => onUpdate(comp.id, { cover: e.target.value })} />
            </label>
            <label>
              标题{' '}
              <input type="text" value={comp.title} placeholder="歌曲名" onChange={(e) => onUpdate(comp.id, { title: e.target.value })} />
            </label>
            <label>
              艺术家{' '}
              <input type="text" value={comp.artist} placeholder="歌手" onChange={(e) => onUpdate(comp.id, { artist: e.target.value })} />
            </label>
            <label>
              音频地址{' '}
              <input type="text" value={comp.src} placeholder="https://.../music.mp3" onChange={(e) => onUpdate(comp.id, { src: e.target.value })} />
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
  const doCopy = (key, text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied((c) => ({ ...c, [key]: true }))
      setTimeout(() => setCopied((c) => ({ ...c, [key]: false })), 1200)
    }).catch(() => {})
  }
  return (
    <>
      <div className="code-card">
        <h3>
          HTML 代码{' '}
          <button className="copy-btn" onClick={() => doCopy('html', html)}>
            {copied.html ? '已复制 ✓' : '复制'}
          </button>
        </h3>
        <textarea id="html-out" readOnly value={html} />
      </div>
      <div className="code-card">
        <h3>
          Workskin 代码 (CSS){' '}
          <button className="copy-btn" onClick={() => doCopy('css', css)}>
            {copied.css ? '已复制 ✓' : '复制'}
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
export default function App() {
  const [components, setComponents] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [draggingId, setDraggingId] = useState(null)
  const [overIndex, setOverIndex] = useState(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const dragRef = useRef(null)

  const { html, css, preview } = generate(components)

  const resetDrag = () => {
    dragRef.current = null
    setDraggingId(null)
    setOverIndex(null)
    setIsDragOver(false)
  }

  const addComponent = (type, index, extra = {}) => {
    const style = STYLE_DEFAULTS[type] || {}
    const comp = {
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
      ...extra,
    }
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

  return (
    <div className="app">
      <header>
        <span className="logo">ao</span>
        <span className="title">ao代码编辑</span>
        <small>拖组件 · 改文字 · 自动生成 HTML 与 Workskin 代码</small>
      </header>
      <main>
        <Palette onDragStart={onPaletteDragStart} onDragEnd={resetDrag} />

        <section id="canvas">
          <div className="canvas-bar">
            <FormatToolbar
              comp={components.find((c) => c.id === selectedId) || null}
              onUpdate={updateComponent}
            />
            <span className="hint">点击文字组件可选中并调整字体 / 字号 / 颜色</span>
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

        <aside id="code">
          <CodePanel html={html} css={css} />
        </aside>
      </main>
      <style>{preview}</style>
    </div>
  )
}
