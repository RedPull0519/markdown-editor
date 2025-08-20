import { useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import CharacterCount from '@tiptap/extension-character-count'
import { createLowlight } from 'lowlight'
import javascript from 'highlight.js/lib/languages/javascript'
import css from 'highlight.js/lib/languages/css'
import html from 'highlight.js/lib/languages/xml' // for HTML
import { useDebouncedCallback } from 'use-debounce'

import { MenuBar } from './MenuBar'
import { SidePanel } from './SidePanel'
import { StatusBar } from './StatusBar'
import { SlashCommand } from './slashCommand'

// lowlightのインスタンスを作成し、言語を登録
const lowlight = createLowlight()
lowlight.register('javascript', javascript)
lowlight.register('css', css)
lowlight.register('html', html)

const TiptapEditor = ({ editor }) => {
  return (
    <div className="editor-container">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
      <StatusBar editor={editor} />
    </div>
  )
}

function App() {
  const [isPanelOpen, setIsPanelOpen] = useState(true);

  const debouncedSave = useDebouncedCallback(({ editor }) => {
    localStorage.setItem('tiptap-content', JSON.stringify(editor.getJSON()));
  }, 3000);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // デフォルトのcodeBlockを無効化
        codeBlock: false,
      }),
      CodeBlockLowlight.configure({
        lowlight,
      }),
      CharacterCount,
      SlashCommand,
    ],
    content: JSON.parse(localStorage.getItem('tiptap-content')) || `
      <h1>Tiptap Editor</h1>
      <p>ここにテキストを入力してください...</p>
      <p>この内容は、リロードしても保持されます。</p>
      <pre><code class="language-javascript">// シンタックスハイライトが有効になりました\nconsole.log("Hello, world!");</code></pre>
    `,
    autofocus: true,
    onUpdate: debouncedSave,
  })

  const togglePanel = () => {
    setIsPanelOpen(!isPanelOpen);
  };

  return (
    <div className={`app-layout ${isPanelOpen ? '' : 'panel-closed'}`}>
      <button onClick={togglePanel} className="panel-toggle-btn">
        <i className={`fas ${isPanelOpen ? '' : 'panel-closed' ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
      </button>
      <SidePanel editor={editor} />
      <TiptapEditor editor={editor} />
    </div>
  )
}

export default App
