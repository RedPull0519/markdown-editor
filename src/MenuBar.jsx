// ボタンの情報を配列で一元管理
const menuItems = [
  {
    id: 'selectAll',
    icon: 'fas fa-border-all',
    title: 'すべて選択',
    action: (editor) => editor.chain().focus().selectAll().run(),
  },
  {
    id: 'undo',
    icon: 'fas fa-undo',
    title: '元に戻す',
    action: (editor) => editor.chain().focus().undo().run(),
    isDisabled: (editor) => !editor.can().undo(),
  },
  {
    id: 'redo',
    icon: 'fas fa-redo',
    title: 'やり直す',
    action: (editor) => editor.chain().focus().redo().run(),
    isDisabled: (editor) => !editor.can().redo(),
  },
  {
    id: 'bold',
    icon: 'fas fa-bold',
    text: '太字',
    title: '太字',
    action: (editor) => editor.chain().focus().toggleBold().run(),
    isActive: (editor) => editor.isActive('bold'),
    isDisabled: (editor) => !editor.can().chain().focus().toggleBold().run(),
  },
  {
    id: 'italic',
    icon: 'fas fa-italic',
    text: '斜体',
    title: '斜体',
    action: (editor) => editor.chain().focus().toggleItalic().run(),
    isActive: (editor) => editor.isActive('italic'),
    isDisabled: (editor) => !editor.can().chain().focus().toggleItalic().run(),
  },
  {
    id: 'strike',
    icon: 'fas fa-strikethrough',
    text: '打ち消し線',
    title: '打ち消し線',
    action: (editor) => editor.chain().focus().toggleStrike().run(),
    isActive: (editor) => editor.isActive('strike'),
    isDisabled: (editor) => !editor.can().chain().focus().toggleStrike().run(),
  },
  {
    id: 'paragraph',
    icon: 'fas fa-paragraph',
    text: '段落',
    title: '段落',
    action: (editor) => editor.chain().focus().setParagraph().run(),
    isActive: (editor) => editor.isActive('paragraph'),
  },
  {
    id: 'h1',
    text: 'H1',
    title: '見出し1',
    action: (editor) => editor.chain().focus().toggleHeading({ level: 1 }).run(),
    isActive: (editor) => editor.isActive('heading', { level: 1 }),
  },
  {
    id: 'h2',
    text: 'H2',
    title: '見出し2',
    action: (editor) => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    isActive: (editor) => editor.isActive('heading', { level: 2 }),
  },
  {
    id: 'bulletList',
    icon: 'fas fa-list-ul',
    text: '箇条書き',
    title: '箇条書き',
    action: (editor) => editor.chain().focus().toggleBulletList().run(),
    isActive: (editor) => editor.isActive('bulletList'),
  },
  {
    id: 'orderedList',
    icon: 'fas fa-list-ol',
    text: '番号リスト',
    title: '番号リスト',
    action: (editor) => editor.chain().focus().toggleOrderedList().run(),
    isActive: (editor) => editor.isActive('orderedList'),
  },
  {
    id: 'codeBlock',
    icon: 'fas fa-code',
    text: 'コードブロック',
    title: 'コードブロック',
    action: (editor) => editor.chain().focus().toggleCodeBlock().run(),
    isActive: (editor) => editor.isActive('codeBlock'),
  },
];

export const MenuBar = ({ editor }) => {
  if (!editor) {
    return null
  }

  return (
    <div className="menu-bar">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => item.action(editor)}
          disabled={item.isDisabled ? item.isDisabled(editor) : false}
          className={item.isActive && item.isActive(editor) ? 'is-active' : ''}
          title={item.title}
        >
          {item.icon && <i className={item.icon}></i>}
          {item.text}
        </button>
      ))}
    </div>
  )
}
