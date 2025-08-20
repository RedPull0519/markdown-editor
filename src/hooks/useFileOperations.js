import { useRef, useMemo } from 'react';
import TurndownService from 'turndown';
import { marked } from 'marked';

export const useFileOperations = (editor) => {
  const fileInputRef = useRef(null);

  const turndownService = useMemo(() => new TurndownService(), []);

  const handleNewDocument = () => {
    if (window.confirm('現在の内容を破棄して、新しく始めますか？')) {
      editor.chain().focus().clearContent().run();
    }
  };

  const handleSave = () => {
    const markdown = turndownService.turndown(editor.getHTML());
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleLoadClick = () => {
    if (window.confirm('現在の内容を破棄してファイルを読み込みますか？')) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      const html = marked(content);
      editor.chain().focus().setContent(html, { emitUpdate: true }).run();
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return {
    fileInputRef,
    handleNewDocument,
    handleSave,
    handleLoadClick,
    handleFileChange,
  };
};
